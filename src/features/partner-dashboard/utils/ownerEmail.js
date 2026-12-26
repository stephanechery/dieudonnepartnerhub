// Same owner eligibility for the existing navigation and the server's verified identity.
const DEFAULT_ADMIN_EMAILS = [
  "stephanchery@gmail.com",
  "stephanechery@dieudonnefoundation.org",
  "stephanechery@dieudonnefoudation.org",
];

export const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

export function isOwnerEmail(value, configured = "") {
  const email = normalizeEmail(value);
  return Boolean(email) && [...DEFAULT_ADMIN_EMAILS, ...(configured || "").split(",")]
    .map(normalizeEmail).includes(email);
}
