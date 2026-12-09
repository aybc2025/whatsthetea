import { lazy, Suspense } from 'react';
import { isConfigured } from './config/firebase.js';
import { useAuth } from './hooks/useAuth.js';
import { useAdminStatus } from './hooks/useAdminStatus.js';
import { useMembers } from './hooks/useMembers.js';
import { useHashRoute } from './hooks/useHashRoute.js';
import SignInScreen from './components/auth/SignInScreen.jsx';
import MessageScreen from './components/auth/MessageScreen.jsx';
import FeedScreen from './components/feed/FeedScreen.jsx';
import UpdateBanner from './components/ui/UpdateBanner.jsx';

const AdminScreen = lazy(() => import('./components/admin/AdminScreen.jsx'));

function Main() {
  const { user, username, loading, signIn, signOut } = useAuth();
  const adminStatus = useAdminStatus(user);
  const { status, members, me } = useMembers(user, adminStatus.checked);
  const [route, go] = useHashRoute();

  if (!isConfigured) {
    return <MessageScreen title="Almost there" body="The site isn’t connected to its database yet. See SETUP.md, part 6." />;
  }
  if (loading) return <MessageScreen />;
  if (!user) return <SignInScreen onSignIn={signIn} />;
  if (!adminStatus.checked || status === 'loading') return <MessageScreen />;
  if (status === 'noAccess') {
    return <MessageScreen title="Account not set up" body="Ask the site manager to add you." action="Sign out" onAction={signOut} />;
  }
  if (status === 'error') {
    return <MessageScreen title="Can’t connect" body="Check your connection and try again." action="Retry" onAction={() => window.location.reload()} />;
  }
  if (route === 'admin' && adminStatus.isAdmin) {
    return <Suspense fallback={<MessageScreen />}><AdminScreen myUid={user.uid} onBack={() => go('feed')} /></Suspense>;
  }
  return (
    <FeedScreen user={user} username={username} me={me} members={members}
      isAdmin={adminStatus.isAdmin} onAdmin={() => go('admin')} onSignOut={signOut} />
  );
}

export default function App() {
  return (
    <>
      <UpdateBanner />
      <Main />
    </>
  );
}
