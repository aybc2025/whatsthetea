import { useState } from 'react';
import TopBar from '../ui/TopBar.jsx';
import Button from '../ui/Button.jsx';
import { PlusIcon } from '../ui/Icons.jsx';
import NowDrinkingStrip from './NowDrinkingStrip.jsx';
import DayGroup from './DayGroup.jsx';
import EmptyFeed from './EmptyFeed.jsx';
import AccountSheet from './AccountSheet.jsx';
import EntrySheet from '../entry/EntrySheet.jsx';
import { useFeed } from '../../hooks/useFeed.js';
import { useEntryActions } from '../../hooks/useEntryActions.js';
import { useRecentTeas } from '../../hooks/useRecentTeas.js';
import { useProfileActions } from '../../hooks/useProfileActions.js';

export default function FeedScreen({ user, username, me, members, isAdmin, onAdmin, onSignOut }) {
  const feed = useFeed(true);
  const { save, remove } = useEntryActions(user.uid);
  const { rename } = useProfileActions(user.uid);
  const suggestions = useRecentTeas(feed.entries, user.uid);
  const [sheet, setSheet] = useState(null);
  const [account, setAccount] = useState(false);

  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col pb-28">
      <TopBar name={me.displayName} onAccount={() => setAccount(true)} />
      <NowDrinkingStrip entries={feed.drinkingNow} members={members} myUid={user.uid} />
      {feed.error && <p role="alert" className="mx-4 mb-3 rounded-input bg-danger-soft px-3.5 py-2.5 text-body text-danger">{feed.error}</p>}
      {!feed.loading && !feed.entries.length && !feed.error && <EmptyFeed />}
      {feed.groups.map((g) => (
        <DayGroup key={g.key} group={g} members={members} myUid={user.uid} onEdit={setSheet} />
      ))}
      {feed.hasMore && (
        <div className="px-4 pt-2"><Button variant="secondary" block onClick={feed.loadMore}>Load older</Button></div>
      )}

      <button type="button" onClick={() => setSheet('new')}
        className="press fixed z-30 flex min-h-12 items-center gap-2 rounded-full bg-matcha px-5 font-bold text-input text-paper shadow-float hover:bg-matcha-deep"
        style={{ insetInlineEnd: 'max(18px, calc((100vw - 32rem) / 2 + 18px))', bottom: 'max(24px, env(safe-area-inset-bottom))' }}>
        <PlusIcon /> Log tea
      </button>

      <EntrySheet entry={sheet} onClose={() => setSheet(null)} onSave={save} onDelete={remove} suggestions={suggestions} />
      <AccountSheet open={account} onClose={() => setAccount(false)} me={me} username={username}
        isAdmin={isAdmin} onRename={rename} onAdmin={() => { setAccount(false); onAdmin(); }} onSignOut={onSignOut} />
    </div>
  );
}
