// Admin API for the site manager. Every request must carry a Firebase ID token
// of a user listed in ADMIN_USERNAMES; everything else is refused.
import { adminAuth, adminUsernames } from './_lib/firebaseAdmin.mjs';
import { emailToUsername } from '../../src/config/usernames.js';
import * as actions from './_lib/actions.mjs';

const json = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});

const HANDLERS = {
  whoami: (_, caller) => actions.whoami(caller),
  list: () => actions.listMembers(),
  create: (p) => actions.createMember(p),
  setPassword: (p) => actions.setPassword(p),
  rename: (p) => actions.renameMember(p),
  delete: (p, caller) => actions.deleteMember(p, caller),
};

async function authenticate(request) {
  const header = request.headers.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  try {
    const decoded = await adminAuth().verifyIdToken(token, true);
    return { uid: decoded.uid, username: emailToUsername(decoded.email) };
  } catch {
    return null;
  }
}

export default async (request) => {
  if (request.method !== 'POST') return json(405, { error: 'Method not allowed' });
  try {
    const caller = await authenticate(request);
    if (!caller) return json(401, { error: 'Please sign in again.' });
    if (!adminUsernames().includes(caller.username)) return json(403, { error: 'Not allowed.' });

    const body = await request.json().catch(() => ({}));
    const handler = HANDLERS[body?.action];
    if (!handler) return json(400, { error: 'Unknown action.' });
    return json(200, await handler(body.payload ?? {}, caller));
  } catch (err) {
    if (err.expose) return json(err.status || 400, { error: err.message });
    console.error('admin function error', err?.code || err?.message);
    return json(500, { error: 'Something went wrong.' });
  }
};
