import { useState } from 'react';
import { CupMark } from '../ui/Logo.jsx';
import Button from '../ui/Button.jsx';
import { Field, ErrorText } from '../ui/Field.jsx';

export default function SignInScreen({ onSignIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!username.trim() || !password) { setError('Enter your username and password.'); return; }
    setBusy(true);
    setError(await onSignIn(username, password));
    setBusy(false);
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-7 py-10">
      <CupMark size={56} />
      <h1 className="mb-7 mt-4 font-display text-display font-extrabold tracking-tight">What&rsquo;s The Tea</h1>
      <form onSubmit={submit} noValidate>
        <Field label="Username">
          {(id, cls) => (
            <input id={id} className={cls} value={username} onChange={(e) => setUsername(e.target.value)}
              autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
          )}
        </Field>
        <Field label="Password">
          {(id, cls) => (
            <input id={id} className={cls} type="password" value={password}
              onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          )}
        </Field>
        <ErrorText>{error}</ErrorText>
        <Button type="submit" block disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
      </form>
      <p className="mt-5 text-center text-meta text-ink-2">Need an account? Ask the site manager.</p>
    </main>
  );
}
