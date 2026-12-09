export function CupMark({ size = 26, muted = false }) {
  const cup = muted ? 'var(--color-matcha-soft)' : 'var(--color-matcha)';
  const steam = muted ? 'var(--color-line)' : 'var(--color-oolong)';
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <path d="M4 9h15v6a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7z" fill={cup} />
      <path d="M19 11h1.5a3 3 0 0 1 0 6H18" stroke={cup} strokeWidth="2" fill="none" />
      <path d="M9 3c-1 1.5 1 2.5 0 4M13 3c-1 1.5 1 2.5 0 4" stroke={steam} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2 font-display text-title font-extrabold tracking-tight">
      <CupMark />
      What&rsquo;s The Tea
    </span>
  );
}
