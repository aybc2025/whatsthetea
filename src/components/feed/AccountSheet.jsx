import { useEffect, useState } from 'react';
import Sheet from '../ui/Sheet.jsx';
import Button from '../ui/Button.jsx';
import { Field, ErrorText } from '../ui/Field.jsx';
import { LIMITS } from '../../config/constants.js';

export default function AccountSheet({ open, onClose, me, username, isAdmin, onRename, onAdmin, onSignOut }) {
  const [name, setName] = useState(me?.displayName ?? '');
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (open) { setName(me?.displayName ?? ''); setMsg(null); } }, [open, me]);

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    const problem = await onRename(name);
    setBusy(false);
    setMsg(problem ? { error: problem } : { ok: 'Saved.' });
  }

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()} title="Account" autoFocus={false}>
      <p className="-mt-2 mb-4 text-body text-ink-2">Signed in as <b className="text-ink">{username}</b></p>
      <form onSubmit={save} noValidate>
        <Field label="Your name">
          {(id, cls) => <input id={id} className={cls} value={name} onChange={(e) => setName(e.target.value)} maxLength={LIMITS.name} autoComplete="nickname" />}
        </Field>
        <ErrorText>{msg?.error}</ErrorText>
        {msg?.ok && <p role="status" className="mb-3 text-body text-matcha">{msg.ok}</p>}
        <Button type="submit" variant="secondary" block disabled={busy}>Save name</Button>
      </form>
      <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4">
        {isAdmin && <Button block onClick={onAdmin}>Manage members</Button>}
        <Button variant="quiet" block onClick={onSignOut}>Sign out</Button>
      </div>
    </Sheet>
  );
}
