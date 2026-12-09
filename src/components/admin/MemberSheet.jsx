import { useEffect, useState } from 'react';
import Sheet from '../ui/Sheet.jsx';
import Button from '../ui/Button.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import { Field, ErrorText } from '../ui/Field.jsx';
import CredentialsNote from './CredentialsNote.jsx';
import { LIMITS } from '../../config/constants.js';
import { generatePassword } from '../../lib/validate.js';

export default function MemberSheet({ member, isSelf, onClose, onRename, onSetPassword, onDelete }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState(null);
  const [creds, setCreds] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (member) { setName(member.displayName ?? ''); setPassword(generatePassword()); setMsg(null); setCreds(null); }
  }, [member]);

  async function act(fn, after) {
    setBusy(true);
    const problem = await fn();
    setBusy(false);
    if (problem) setMsg({ error: problem }); else after();
  }

  return (
    <Sheet open={Boolean(member)} onOpenChange={(o) => !o && onClose()} title={member?.displayName || member?.username || ''} autoFocus={false}>
      <p className="-mt-2 mb-4 text-body text-ink-2">Username <b className="text-ink">{member?.username}</b></p>
      {creds && <CredentialsNote {...creds} />}
      <ErrorText>{msg?.error}</ErrorText>
      {msg?.ok && <p role="status" className="mb-3 text-body text-matcha">{msg.ok}</p>}

      <form noValidate onSubmit={(e) => { e.preventDefault(); act(() => onRename(member.uid, name), () => setMsg({ ok: 'Name saved.' })); }}>
        <Field label="Name">{(id, cls) => <input id={id} className={cls} value={name} onChange={(e) => setName(e.target.value)} maxLength={LIMITS.name} />}</Field>
        <Button type="submit" variant="secondary" block disabled={busy}>Save name</Button>
      </form>

      <form noValidate className="mt-5 border-t border-line pt-4"
        onSubmit={(e) => { e.preventDefault(); act(() => onSetPassword(member.uid, password), () => { setCreds({ username: member.username, password }); setMsg(null); }); }}>
        <Field label="New password" hint="They’ll be signed out on their devices.">
          {(id, cls) => (
            <div className="flex gap-2">
              <input id={id} className={cls} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" autoCapitalize="none" spellCheck={false} />
              <Button variant="secondary" onClick={() => setPassword(generatePassword())}>New</Button>
            </div>
          )}
        </Field>
        <Button type="submit" variant="secondary" block disabled={busy}>Set password</Button>
      </form>

      {!isSelf && (
        <div className="mt-5 border-t border-line pt-4">
          <Button variant="danger" block onClick={() => setConfirm(true)}>Remove member</Button>
        </div>
      )}
      <ConfirmDialog open={confirm} onOpenChange={setConfirm} title={`Remove ${member?.displayName || member?.username}?`}
        body="Their account and all their tea entries will be deleted. This can’t be undone." confirmLabel="Remove" busy={busy}
        onConfirm={() => act(() => onDelete(member.uid), () => { setConfirm(false); onClose(); })} />
    </Sheet>
  );
}
