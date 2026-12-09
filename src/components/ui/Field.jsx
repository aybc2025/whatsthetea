import { useId } from 'react';

const INPUT = 'w-full rounded-input border border-line bg-paper px-3 py-3 text-input text-ink placeholder:text-ink-2 focus:border-matcha';

export function Field({ label, hint, children }) {
  const id = useId();
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1.5 block text-meta font-semibold text-ink-2">{label}</label>
      {children(id, INPUT)}
      {hint && <p className="mt-1 text-meta text-ink-2">{hint}</p>}
    </div>
  );
}

export function ErrorText({ children }) {
  if (!children) return null;
  return <p role="alert" className="mb-3 text-body text-danger">{children}</p>;
}
