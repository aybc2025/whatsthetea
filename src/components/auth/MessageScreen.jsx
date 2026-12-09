import { CupMark } from '../ui/Logo.jsx';
import Button from '../ui/Button.jsx';

// Full-screen message: loading, account not set up, missing config.
export default function MessageScreen({ title, body, action, onAction }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center px-8 text-center">
      <CupMark size={56} muted={!title} />
      {title && <h1 className="mt-4 font-display text-heading font-bold">{title}</h1>}
      {body && <p className="mt-2 text-body text-ink-2">{body}</p>}
      {action && <Button variant="secondary" className="mt-6" onClick={onAction}>{action}</Button>}
    </main>
  );
}
