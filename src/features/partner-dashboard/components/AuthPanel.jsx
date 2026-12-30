import React, { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Eye, EyeOff } from "lucide-react";
import { usePartnerDashboard } from "../state/PartnerDashboardContext";
import { isGoogleLoginConfigured, isSupabaseAuthEnabled } from "../services/authService";
import { entryText } from "../data/entryCopy";
import EntryHeader from "./EntryHeader";

const confirmation = "Account created. Check your email to confirm your account, then sign in.";
const tryAgain = "We couldn’t complete that request. Please try again.";

export default function AuthPanel({
  darkMode = false, language = "en", onLanguageChange, onToggleTheme,
  authRedirectPath = "/partner-dashboard",
}) {
  const tx = (value) => entryText(language, value);
  const managed = isSupabaseAuthEnabled();
  const googleEnabled = isGoogleLoginConfigured();
  const partner = authRedirectPath === "/partner-dashboard";
  const { login, register, loginGoogle, requestReset, confirmReset } = usePartnerDashboard();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [registration, setRegistration] = useState({});
  const [localCode, setLocalCode] = useState("");
  const [reveal, setReveal] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const form = useRef(null);
  const focusTitle = useRef(false);
  const signingIn = mode === "login";
  const registering = mode === "register";
  const resetting = mode === "reset";
  const confirming = resetting && !managed && Boolean(localCode);
  const title = resetting ? "Reset password" : !partner ? "Partner Hub admin"
    : registering ? "Create account" : "Welcome to Partner Hub";
  const submitLabel = signingIn ? "Sign in" : registering ? "Create account"
    : confirming ? "Reset password" : managed ? "Send reset email" : "Get reset code";

  useLayoutEffect(() => {
    if (focusTitle.current) document.getElementById("ph-auth-title")?.focus();
    focusTitle.current = false;
    if (localCode) form.current?.elements.code?.focus();
  }, [mode, localCode]);

  function switchTo(next) {
    if (busy || mode === next) return;
    // Retain only non-secret drafts while switching tabs. Passwords and codes
    // stay in the current form and are discarded whenever its mode changes.
    if (registering) {
      const { displayName, organizationName } = form.current.elements;
      setRegistration({
        name: displayName.value,
        organization: organizationName.value,
        expanded: organizationName.closest("details").open,
      });
    }
    focusTitle.current = resetting || next === "reset";
    setMode(next);
    setReveal(false);
    setLocalCode("");
    setNotice(null);
  }

  async function run(action) {
    if (busy) return;
    setBusy(true);
    setNotice(null);
    try {
      await action();
    } catch (error) {
      if (registering && error?.message === confirmation) {
        setRegistration({});
        setMode("login");
        setReveal(false);
        setNotice({ message: confirmation });
      } else {
        const message = signingIn && /invalid (login credentials|email or password)/i.test(error?.message)
          ? "Check your email and password and try again."
          : confirming ? "Check the code or request a new one." : tryAgain;
        setNotice({ message, error: true });
      }
    } finally {
      setBusy(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    function invalid(field, message) {
      setNotice({ field: field.name, error: true, message });
      field.focus();
    }
    if (registering && !fields.displayName.value.trim()) return invalid(fields.displayName, "Enter your name.");
    if (!fields.email.validity.valid) return invalid(fields.email, "Enter a valid email address.");
    if (resetting && !confirming) {
      return run(async () => {
        const response = await requestReset(email, authRedirectPath);
        if (import.meta.env.DEV && !managed && response?.code) {
          setLocalCode(response.code);
        } else {
          setNotice({ message: "Check your inbox for a link to reset your password." });
        }
      });
    }
    if (confirming && !fields.code.value.trim()) return invalid(fields.code, "Check the code or request a new one.");
    const password = fields.password.value;
    if (!password) return invalid(fields.password, "Enter your password.");
    if (!signingIn && password.length < 8) return invalid(fields.password, "Use at least 8 characters.");
    if (signingIn) return run(() => login({ email, password }));
    if (confirming) return run(() => confirmReset({ email, code: fields.code.value.trim(), newPassword: password }));
    if (fields.confirmPassword.value !== password) return invalid(fields.confirmPassword, "Enter the same password in both fields.");
    return run(() => register({
      displayName: fields.displayName.value.trim(), email, password,
      organizationName: fields.organizationName.closest("details").open ? fields.organizationName.value.trim() : "",
    }));
  }

  const fieldProps = (name) => ({
    id: "ph-" + name, name, required: true, readOnly: busy,
    "aria-invalid": notice?.field === name || undefined,
    "aria-describedby": notice?.field === name ? "ph-auth-notice" : undefined,
  });
  const Visibility = reveal ? EyeOff : Eye;
  const Frame = partner ? "main" : "div";
  return (
    <div className="ph-entry" data-entry-mode={mode} data-entry-theme={darkMode ? "dark" : "light"} data-no-translate="true">
      {partner && <EntryHeader {...{ language, onLanguageChange, darkMode, onToggleTheme }} />}
      <Frame className={partner ? "ph-auth-layout" : "ph-auth-admin"}>
        {partner && (
          <img className="ph-auth-photo" src="/assets/family-first.webp" alt=""
            srcSet="/assets/family-first-768.webp 768w, /assets/family-first.webp 1536w"
            sizes="(min-width: 900px) 48vw, (min-width: 560px) 520px, 96vw" />
        )}
        <div className="ph-auth-body">
          <h1 id="ph-auth-title" tabIndex={-1}>{tx(title)}</h1>
          {partner && <p>{tx(resetting ? "Enter the email you use to sign in." : registering
            ? "Create an account to save your progress." : "Sign in to save your progress and pick up where you left off.")}</p>}
          {resetting ? (
            <button type="button" className="ph-text-action" disabled={busy} onClick={() => switchTo("login")}>
              <ArrowLeft size={17} aria-hidden="true" />{tx("Back to sign in")}
            </button>
          ) : (
            <div className="ph-entry-modes">
              {["login", "register"].map((key) => (
                <button key={key} type="button" aria-pressed={mode === key} disabled={busy} onClick={() => switchTo(key)}>
                  {tx(key === "login" ? "Sign in" : "Create account")}
                </button>
              ))}
            </div>
          )}
          <form key={mode} ref={form} onSubmit={submit} noValidate aria-busy={busy}
            onInput={() => { if (notice?.error) setNotice(null); }}>
            {registering && <label>{tx("Name")}<input {...fieldProps("displayName")} autoComplete="name" defaultValue={registration.name} /></label>}
            <label>{tx("Email")}
              <input {...fieldProps("email")} type="email" autoComplete="username" value={email} readOnly={busy || confirming}
                onChange={(event) => setEmail(event.target.value)} />
            </label>
            {confirming && (
              <label>{tx("Reset code")}
                <span role="status">{tx("Local preview code")}: {localCode}</span>
                <input {...fieldProps("code")} autoComplete="one-time-code" inputMode="numeric" />
              </label>
            )}
            {(!resetting || confirming) && (
              <div>
                <div className="ph-password-label">
                  <label htmlFor="ph-password">{tx(confirming ? "New password" : "Password")}</label>
                  {signingIn && <button type="button" className="ph-text-action" disabled={busy} onClick={() => switchTo("reset")}>
                    {tx("Forgot password?")}
                  </button>}
                </div>
                <div className="ph-password">
                  <input {...fieldProps("password")} type={reveal ? "text" : "password"}
                    minLength={signingIn ? undefined : 8} autoComplete={signingIn ? "current-password" : "new-password"}
                    aria-describedby={notice?.field === "password" ? "ph-auth-notice" : signingIn ? undefined : "ph-password-hint"} />
                  <button type="button" aria-label={tx(reveal ? "Hide password" : "Show password")} onClick={() => setReveal(!reveal)}>
                    <Visibility size={20} aria-hidden="true" />
                  </button>
                </div>
                {!signingIn && <small id="ph-password-hint">{tx("Use at least 8 characters.")}</small>}
              </div>
            )}
            {registering && (
              <>
                <label>{tx("Confirm password")}
                  <input {...fieldProps("confirmPassword")} type="password" autoComplete="new-password" minLength={8} />
                </label>
                <details open={registration.expanded}>
                  <summary>{tx("Add an organization (optional)")}</summary>
                  <label>{tx("Organization")}<input name="organizationName" autoComplete="organization" readOnly={busy} defaultValue={registration.organization} /></label>
                </details>
              </>
            )}
            {notice && <p id="ph-auth-notice" role={notice.error ? "alert" : "status"}>{tx(notice.message)}</p>}
            <button className="ph-primary" type="submit" disabled={busy}>
              {tx(busy ? "Please wait…" : submitLabel)}<ArrowRight size={19} aria-hidden="true" />
            </button>
            {!resetting && (
              <div className="ph-google">
                <button type="button" className="ph-secondary" disabled={busy || !googleEnabled}
                  aria-describedby={!googleEnabled ? "ph-google-status" : undefined}
                  onClick={() => run(() => loginGoogle({ redirectPath: authRedirectPath }))}>
                  {tx("Continue with Google")}
                </button>
                {!googleEnabled && <small id="ph-google-status">{tx(import.meta.env.DEV
                  ? "Google sign-in is unavailable in this local preview." : "Google sign-in is unavailable right now.")}</small>}
              </div>
            )}
          </form>
          {partner && <a href="/guide/prenatal" className="ph-text-action ph-guide-link">
            <BookOpen size={19} aria-hidden="true" />{tx("Explore the guide")}
          </a>}
        </div>
      </Frame>
    </div>
  );
}
