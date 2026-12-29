import { Home, BookOpen, CalendarCheck2, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'programs', label: 'Programs', Icon: BookOpen },
  { id: 'learning', label: 'My Learning', Icon: CalendarCheck2 },
  { id: 'profile', label: 'Profile', Icon: User },
];

export function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => onSelectTab(id)}
          >
            <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
