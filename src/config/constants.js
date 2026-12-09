export const TEA_KINDS = [
  { id: 'black', label: 'Black' },
  { id: 'green', label: 'Green' },
  { id: 'oolong', label: 'Oolong' },
  { id: 'white', label: 'White' },
  { id: 'herbal', label: 'Herbal' },
  { id: 'other', label: 'Other' },
];
export const KIND_LABEL = Object.fromEntries(TEA_KINDS.map((k) => [k.id, k.label]));

export const LIMITS = { tea: 80, note: 280, name: 30, passwordMin: 8 };
export const PAGE_SIZE = 50;
export const NOW_WINDOW_MS = 60 * 60 * 1000; // "Drinking now" = last hour
export const ADMIN_ENDPOINT = '/api/admin';
