import Logo from './Logo.jsx';
import Avatar from './Avatar.jsx';

export default function TopBar({ name, onAccount }) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between bg-mist/95 px-4 pb-3 backdrop-blur"
      style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}>
      <Logo />
      <button type="button" onClick={onAccount} aria-label="Account" className="press grid size-11 place-items-center rounded-full">
        <Avatar name={name} tone="dark" size={34} />
      </button>
    </header>
  );
}
