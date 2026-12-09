import { initials } from '../../lib/validate.js';

const TONES = {
  me: 'bg-matcha text-paper',
  other: 'bg-matcha-soft text-matcha-deep',
  dark: 'bg-ink text-paper',
  warm: 'bg-oolong text-ink',
};

export default function Avatar({ name, tone = 'other', size = 36 }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full font-bold ${size < 30 ? 'text-meta' : 'text-body'} ${TONES[tone]}`}
      style={{ width: size, height: size }}
    >
      {initials(name)}
    </span>
  );
}
