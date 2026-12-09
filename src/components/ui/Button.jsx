const VARIANTS = {
  primary: 'bg-matcha text-paper hover:bg-matcha-deep disabled:opacity-60',
  secondary: 'bg-paper text-ink border border-line hover:border-ink-2',
  danger: 'bg-paper text-danger hover:bg-danger-soft',
  dangerSolid: 'bg-danger text-paper disabled:opacity-60',
  quiet: 'text-ink-2 hover:text-ink',
};

export default function Button({ variant = 'primary', block = false, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`press min-h-11 rounded-input px-4 font-bold text-input ${VARIANTS[variant]} ${block ? 'w-full' : ''} ${className}`}
      {...props}
    />
  );
}
