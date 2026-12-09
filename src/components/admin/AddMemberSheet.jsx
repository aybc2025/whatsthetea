import { useEffect, useState } from 'react';
import Sheet from '../ui/Sheet.jsx';
import Button from '../ui/Button.jsx';
import { Field, ErrorText } from '../ui/Field.jsx';
import CredentialsNote from './CredentialsNote.jsx';
import { LIMITS } from '../../config/constants.js';
import { generatePassword } from '../../lib/validate.js';

const empty = () => ({ displayName: '', username: '', password: generatePassword() });

export default function AddMemberSheet({ open, onClose, onCreate }) {
  const [v, setV] = useState(empty);
  const [error, setError] = useState(null);
  const [done, setDone] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (open) { setV(empty()); setError(null); setDone(null); } }, [open]);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const username = v.username.trim().toLowerCase();
    const problem = await onCreate({ ...v, username });
    setBusy(false);
    if (problem) { setError(problem); return; }
    setDone({ username, password: v.password });
    setV(empty());
    setError(null);
  }

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()} title="Add member">
      {done && <CredentialsNote {...done} />}
      <form onSubmit={submit} noValidate>
        <Field label="Name">
          {(id, cls) => <input id={id} className={cls} value={v.displayName} onChange={set('displayName')} maxLength={LIMITS.name} placeholder="Noa" autoComplete="off" />}
        </Field>
        <Field label="Username" hint="Lowercase letters, numbers, dot, dash or underscore.">
          {(id, cls) => <input id={id} className={cls} value={v.username} onChange={set('username')} maxLength={20} placeholder="noa" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" />}
        </Field>
        <Field label="Password" hint={`At least ${LIMITS.passwordMin} characters.`}>
          {(id, cls) => (
            <div className="flex gap-2">
              <input id={id} className={cls} value={v.password} onChange={set('password')} autoComplete="new-password" autoCapitalize="none" spellCheck={false} />
              <Button variant="secondary" onClick={() => setV((s) => ({ ...s, password: generatePassword() }))}>New</Button>
            </div>
          )}
        </Field>
        <ErrorText>{error}</ErrorText>
        <Button type="submit" block disabled={busy}>{busy ? 'Adding…' : 'Add member'}</Button>
      </form>
    </Sheet>
  );
}
