import { LIMITS, TEA_KINDS } from '../config/constants.js';

export function validateEntry({ tea, kind, drankAt, note }) {
  const t = tea.trim();
  if (!t) return 'Add the tea’s name.';
  if (t.length > LIMITS.tea) return `Keep the name under ${LIMITS.tea} characters.`;
  if (!TEA_KINDS.some((k) => k.id === kind)) return 'Pick a kind.';
  if (!(drankAt instanceof Date) || Number.isNaN(drankAt.getTime())) return 'Check the date and time.';
  if (drankAt.getTime() > Date.now() + 60 * 60 * 1000) return 'That time is in the future.';
  if (note.trim().length > LIMITS.note) return `Keep the note under ${LIMITS.note} characters.`;
  return null;
}

export function validateName(name) {
  const n = name.trim();
  if (!n) return 'Add a name.';
  if (n.length > LIMITS.name) return `Keep it under ${LIMITS.name} characters.`;
  return null;
}

export function initials(name) {
  return (name || '?').trim().charAt(0).toUpperCase() || '?';
}

export function generatePassword() {
  const words = 'sencha matcha oolong chai rooibos assam darjeeling jasmine hojicha genmai mint ginger lemon honey'.split(' ');
  const buf = new Uint32Array(3);
  crypto.getRandomValues(buf);
  return `${words[buf[0] % words.length]}-${words[buf[1] % words.length]}-${(buf[2] % 900) + 100}`;
}
