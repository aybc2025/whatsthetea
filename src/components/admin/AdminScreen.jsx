import { useState } from 'react';
import Button from '../ui/Button.jsx';
import Avatar from '../ui/Avatar.jsx';
import { BackIcon, PlusIcon } from '../ui/Icons.jsx';
import AddMemberSheet from './AddMemberSheet.jsx';
import MemberSheet from './MemberSheet.jsx';
import { useAdminMembers } from '../../hooks/useAdminMembers.js';
import { relativeShort } from '../../lib/time.js';

export default function AdminScreen({ myUid, onBack }) {
  const admin = useAdminMembers();
  const [adding, setAdding] = useState(false);
  const [selectedUid, setSelectedUid] = useState(null);
  const selected = admin.members.find((m) => m.uid === selectedUid) ?? null;

  return (
    <div className="mx-auto min-h-dvh max-w-lg pb-12">
      <header className="flex items-center gap-1 px-2 pb-3" style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}>
        <button type="button" onClick={onBack} aria-label="Back to feed" className="press grid size-11 place-items-center rounded-full"><BackIcon /></button>
        <h1 className="flex-1 font-display text-heading font-bold">Members</h1>
        <Button className="mr-2 inline-flex items-center gap-1.5" onClick={() => setAdding(true)}><PlusIcon /> Add</Button>
      </header>

      {admin.error && <p role="alert" className="mx-4 mb-3 rounded-input bg-danger-soft px-3.5 py-2.5 text-body text-danger">{admin.error}</p>}
      {admin.loading && <p className="px-4 text-body text-ink-2">Loading…</p>}

      <ul className="mx-4 overflow-hidden rounded-card border border-line bg-paper">
        {admin.members.map((m) => (
          <li key={m.uid} className="border-b border-line last:border-b-0">
            <button type="button" onClick={() => setSelectedUid(m.uid)} className="flex min-h-16 w-full items-center gap-3 px-3.5 py-2.5 text-left hover:bg-mist">
              <Avatar name={m.displayName || m.username} tone={m.uid === myUid ? 'me' : 'other'} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-bold">{m.displayName || m.username}{m.isAdmin && <span className="ml-2 text-meta font-semibold text-matcha">Manager</span>}</span>
                <span className="block truncate text-meta text-ink-2">
                  {m.username} · {m.lastSignIn ? `last in ${relativeShort(new Date(m.lastSignIn))}` : 'never signed in'}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AddMemberSheet open={adding} onClose={() => setAdding(false)} onCreate={admin.create} />
      <MemberSheet member={selected} isSelf={selected?.uid === myUid} onClose={() => setSelectedUid(null)}
        onRename={admin.rename} onSetPassword={admin.setPassword} onDelete={admin.remove} />
    </div>
  );
}
