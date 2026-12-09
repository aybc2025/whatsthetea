import { useState } from 'react';
import { CopyIcon } from '../ui/Icons.jsx';

// Shown once after creating a member or setting a password, so the manager can pass it on.
export default function CredentialsNote({ username, password }) {
  const [copied, setCopied] = useState(false);
  const text = `What's The Tea\nUsername: ${username}\nPassword: ${password}\n${window.location.origin}`;
  async function copy() {
    try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); }
  }
  return (
    <div role="status" className="mb-4 rounded-card bg-matcha-soft p-4">
      <p className="text-body font-semibold">Send these to {username}:</p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-body">
        <dt className="text-ink-2">Username</dt><dd className="break-all font-bold">{username}</dd>
        <dt className="text-ink-2">Password</dt><dd className="break-all font-bold">{password}</dd>
      </dl>
      <button type="button" onClick={copy} className="press mt-3 inline-flex min-h-11 items-center gap-2 rounded-input bg-paper px-3.5 font-semibold">
        <CopyIcon /> {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
