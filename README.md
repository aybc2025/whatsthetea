# What's The Tea

A small private web app where members log the tea they're drinking and see what everyone else is having.

- Members sign in with a username and password created by the site manager. There is no public sign-up.
- Everyone signed in sees the shared feed and a "Drinking now" strip.
- Each member can add, edit and delete only their own entries. This is enforced by Firestore security rules (`firestore.rules`).
- Managers add members, rename them, reset passwords and remove them from **Manage members** (served by a Netlify Function).
- Installable on phones (PWA).

**First-time setup:** see [SETUP.md](SETUP.md).

## Commands

```bash
npm install          # also wires up the git hooks
npm run dev          # local dev server (needs a .env with the VITE_ values)
npm run build        # production build into dist/
npm test             # security rules + admin function tests on the Firebase emulators (needs Java)
```

Stack: React + Vite, Tailwind CSS, Firebase Auth + Firestore, Netlify (hosting + one function).
