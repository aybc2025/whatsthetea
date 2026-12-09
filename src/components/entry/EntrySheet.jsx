import { useEffect, useId, useState } from 'react';
import Sheet from '../ui/Sheet.jsx';
import Button from '../ui/Button.jsx';
import { Field, ErrorText } from '../ui/Field.jsx';
import TeaKindPicker from './TeaKindPicker.jsx';
import ConfirmDialog from '../ui/ConfirmDialog.jsx';
import { LIMITS } from '../../config/constants.js';
import { fromInputs, toDateInput, toTimeInput } from '../../lib/time.js';

function initial(entry) {
  const d = entry?.drankAt ?? new Date();
  return { tea: entry?.tea ?? '', kind: entry?.kind ?? 'green', date: toDateInput(d), time: toTimeInput(d), note: entry?.note ?? '' };
}

// entry === null: closed; entry === 'new': create; entry object: edit.
export default function EntrySheet({ entry, onClose, onSave, onDelete, suggestions }) {
  const editing = entry && entry !== 'new';
  const [v, setV] = useState(() => initial(editing ? entry : null));
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const listId = useId();

  useEffect(() => {
    if (entry) { setV(initial(editing ? entry : null)); setError(null); setBusy(false); }
  }, [entry]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  function pickTea(name) {
    const match = suggestions.find((s) => s.tea.toLowerCase() === name.trim().toLowerCase());
    setV((s) => ({ ...s, tea: name, kind: match ? match.kind : s.kind }));
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const problem = await onSave(editing ? entry.id : null, { ...v, drankAt: fromInputs(v.date, v.time) });
    setBusy(false);
    if (problem) setError(problem); else onClose();
  }

  async function doDelete() {
    setBusy(true);
    const problem = await onDelete(entry.id);
    setBusy(false);
    setConfirm(false);
    if (problem) setError(problem); else onClose();
  }

  return (
    <Sheet open={Boolean(entry)} onOpenChange={(o) => !o && onClose()} title={editing ? 'Edit entry' : 'Log tea'} autoFocus={!editing}>
      <form onSubmit={submit} noValidate>
        <Field label="Tea">
          {(id, cls) => (
            <>
              <input id={id} className={cls} value={v.tea} onChange={(e) => pickTea(e.target.value)}
                maxLength={LIMITS.tea} list={listId} placeholder="e.g. Sencha" autoComplete="off" />
              <datalist id={listId}>{suggestions.map((s) => <option key={s.tea} value={s.tea} />)}</datalist>
            </>
          )}
        </Field>
        <TeaKindPicker value={v.kind} onChange={(kind) => setV((s) => ({ ...s, kind }))} />
        <div className="grid grid-cols-2 gap-2.5">
          <Field label="Date">{(id, cls) => <input id={id} type="date" className={cls} value={v.date} onChange={set('date')} max={toDateInput(new Date())} />}</Field>
          <Field label="Time">{(id, cls) => <input id={id} type="time" className={cls} value={v.time} onChange={set('time')} />}</Field>
        </div>
        <Field label="Note (optional)">
          {(id, cls) => <textarea id={id} rows={2} className={`${cls} resize-none`} value={v.note} onChange={set('note')} maxLength={LIMITS.note} placeholder="How is it?" />}
        </Field>
        <ErrorText>{error}</ErrorText>
        <Button type="submit" block disabled={busy}>{editing ? 'Save changes' : 'Save'}</Button>
        {editing && <Button variant="danger" block className="mt-2" onClick={() => setConfirm(true)}>Delete entry</Button>}
      </form>
      {editing && (
        <ConfirmDialog open={confirm} onOpenChange={setConfirm} title="Delete this entry?"
          body={`“${entry.tea}” will be removed for everyone.`} confirmLabel="Delete" onConfirm={doDelete} busy={busy} />
      )}
    </Sheet>
  );
}
