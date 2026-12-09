// Shared by the browser app and the admin function.
// Firebase Auth needs an email, but members only have a username, so each
// username maps to an internal address that never receives mail.
export const USERNAME_DOMAIN = 'whatsthetea.example.com';
export const USERNAME_PATTERN = /^[a-z0-9][a-z0-9._-]{1,19}$/;

export function normalizeUsername(raw) {
  return String(raw ?? '').trim().toLowerCase();
}
export function usernameToEmail(username) {
  return `${normalizeUsername(username)}@${USERNAME_DOMAIN}`;
}
export function emailToUsername(email) {
  const s = String(email ?? '');
  return s.endsWith(`@${USERNAME_DOMAIN}`) ? s.slice(0, -USERNAME_DOMAIN.length - 1) : s.split('@')[0];
}
