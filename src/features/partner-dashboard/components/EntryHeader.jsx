import React from "react";
import { ChevronDown, Moon, Sun } from "lucide-react";
import { entryText } from "../data/entryCopy";
import "./partnerEntry.css";

const locales = { en: "English", es: "Español", fr: "Français", ht: "Kreyòl ayisyen" };

export default function EntryHeader({ language = "en", onLanguageChange, darkMode, onToggleTheme, children }) {
  const tx = (value) => entryText(language, value);
  const ThemeIcon = darkMode ? Sun : Moon;
  return (
    <header className="ph-entry-header" data-no-translate="true">
      <div className="ph-entry-bar">
        <a className="ph-entry-brand" href="/" aria-label={tx("Site home") + " · Partner Hub"}>
          <img src="/assets/partner-wordmark.webp" alt="Dieudonne" />
          <span>Partner Hub</span>
        </a>
        <div className="ph-entry-options">
          {onLanguageChange && (
            <label className="ph-language">
              <span aria-hidden="true">{language.toUpperCase()}</span>
              <ChevronDown size={16} aria-hidden="true" />
              <select value={language} aria-label={tx("Language")} onChange={(event) => onLanguageChange(event.target.value)}>
                {Object.entries(locales).map(([code, name]) => <option key={code} value={code} lang={code}>{name}</option>)}
              </select>
            </label>
          )}
          {onToggleTheme && (
            <button type="button" onClick={onToggleTheme} aria-label={tx(darkMode ? "Light mode" : "Dark mode")}>
              <ThemeIcon size={22} aria-hidden="true" />
            </button>
          )}
          {children}
        </div>
      </div>
    </header>
  );
}
