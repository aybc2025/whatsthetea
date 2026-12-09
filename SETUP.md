# Setup — one time, about 25 minutes, free plans only

Do the parts in order. Bold words are the exact buttons and menu names. Type the `code` text exactly.

## Part 0 — Put the site on Netlify

1. Go to **app.netlify.com** and sign in (with GitHub is easiest).
2. Click **Add new project** (or **Add new site**) → **Import an existing project** → **GitHub**.
3. Pick the repo **whatsthetea**. If you can't see it, click **Configure the Netlify app on GitHub** and give it access to that repo.
4. Leave the build settings as they are (they come from `netlify.toml`). Click **Deploy**.
5. Write down the site address it shows, like `https://something.netlify.app`. The first deploy shows an "Almost there" page. That is expected until Part 6.

## Part 1 — Create the Firebase project

1. Go to **console.firebase.google.com** → **Create a project**.
2. Name: `whats-the-tea` → **Continue**.
3. Turn **Google Analytics off** → **Create project** (skip Gemini if offered) → **Continue**.

## Part 2 — Register the web app and copy its config

1. On the project home page click the **`</>`** (Web) icon.
2. Nickname: `web`. **Don't** tick Firebase Hosting. Click **Register app**.
3. You'll see a `firebaseConfig` block. Keep this tab open: you need `apiKey`, `authDomain`, `projectId` and `appId` in Part 6.

## Part 3 — Turn on sign-in, and turn off self sign-up

1. Left menu: **Build → Authentication → Get started**.
2. **Sign-in method** tab → **Email/Password** → switch **Enable** on (leave "Email link" off) → **Save**.
3. **Settings** tab → **User actions** → **untick "Enable create (sign-up)"** → **Save**.
   This stops anyone making their own account. (The database rules also lock out any account you didn't create, so you're covered even if this option looks different.)

## Part 4 — Create your own manager account

Members log in with a username. Behind the scenes, username `assaf` is stored as `assaf@whatsthetea.example.com` (no email is ever sent).

1. **Authentication → Users → Add user**.
2. Email: `assaf@whatsthetea.example.com` (use your chosen username before the `@`, lowercase).
3. Password: one you'll remember, at least 8 characters → **Add user**.

## Part 5 — Create the database and paste the rules

1. Left menu: **Build → Firestore Database → Create database**.
2. Edition **Standard**, Database ID `(default)`.
3. Location: **us-west1 (Oregon)**. ⚠️ This can't be changed later.
4. **Start in production mode** → **Create**.
5. Open the **Rules** tab. Delete everything there, paste the whole `firestore.rules` file, and click **Publish**.

## Part 6 — Give Netlify the values, then redeploy

First get the server key for the admin page:

1. Firebase: gear icon ⚙️ → **Project settings** → **Service accounts** tab → **Generate new private key** → **Generate key**. A `.json` file downloads.
2. Open it in a text editor. You need `project_id`, `client_email` and `private_key`. ⚠️ This file is a password for your whole database. Don't email it or put it in the repo. Delete it from Downloads when you're done.

Now in Netlify: your site → **Site configuration** (or **Project configuration**) → **Environment variables** → **Add a variable** → **Add a single variable**, once for each row. Paste values **without quotation marks**.

| Key | Value | Where it comes from |
|---|---|---|
| `VITE_FIREBASE_API_KEY` | e.g. `AIza…` | Part 2, `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | e.g. `whats-the-tea.firebaseapp.com` | Part 2, `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | e.g. `whats-the-tea` | Part 2, `projectId` |
| `VITE_FIREBASE_APP_ID` | e.g. `1:123…:web:abc…` | Part 2, `appId` |
| `FIREBASE_PROJECT_ID` | same as above | JSON file, `project_id` |
| `FIREBASE_CLIENT_EMAIL` | `firebase-adminsdk-…@….iam.gserviceaccount.com` | JSON file, `client_email` |
| `FIREBASE_PRIVATE_KEY` | a long value that starts with the words BEGIN PRIVATE KEY | JSON file, `private_key`: copy everything between the quotes, `\n`s included |
| `ADMIN_USERNAMES` | `assaf` | Your username from Part 4 (comma-separate several managers) |

- The four `VITE_` values are public by design (they end up in the web page). The last four are **server-only**. For `FIREBASE_PRIVATE_KEY`, tick **Contains secret values** if Netlify offers it.
- Then: **Deploys → Trigger deploy → Deploy site**. Nothing changes until this redeploy finishes, because the values are baked in at build time.

## Part 7 — Test it (2 minutes)

1. Open your site. Sign in with username `assaf` and your password.
2. Tap your initial (top right) → **Manage members** → **Add** → add a test member. Copy the username and password it shows.
3. Log a tea. On a second phone (or a private window), sign in as the test member: you should see your tea, and tapping it does nothing. Log one as the test member and check it shows up on the first phone.
4. To install on Android: Chrome **⋮ → Install app** (not "Add to home screen"). On iPhone: Safari **Share → Add to Home Screen**.

## If something goes wrong

| What you see | Fix |
|---|---|
| "Almost there" page | The `VITE_` variables are missing or misspelled, or you didn't redeploy after adding them (Part 6). |
| "Wrong username or password" for yourself | The user in Part 4 must be `yourname@whatsthetea.example.com`, lowercase, and Email/Password must be enabled (Part 3). |
| "Account not set up" for yourself | Your username isn't in `ADMIN_USERNAMES`, or the server variables are wrong. Fix them and redeploy. In Netlify, **Logs → Functions → admin** shows the error. |
| "Account not set up" for a member | They were added in the Firebase console instead of the in-app **Manage members** page. Remove them there and add them in the app. |
| "Couldn't load the feed" or saving fails | The rules weren't published (Part 5, step 5). |
| "Server is not configured" on Manage members | One of `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` is missing. |
| "This app is already installed" but no app | Remove the home-screen shortcut, uninstall any "What's The Tea" in Android **Settings → Apps**, then **⋮ → Install app** again. |

If the private key file ever leaks, go to **Project settings → Service accounts**, delete that key in Google Cloud (**Manage service account permissions → Keys**), make a new one and update `FIREBASE_PRIVATE_KEY`.
