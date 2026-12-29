import {
  Bell,
  Bookmark,
  CalendarCheck,
  ChevronRight,
  FileText,
  HelpCircle,
  Info,
  LogOut,
  Palette,
  PhoneCall,
} from 'lucide-react';

export function ProfileScreen({
  user,
  completedCount,
  totalModules,
  onMenuSelect,
  onNeedHelp,
}) {
  const menuItems = [
    { id: 'whitelabel', label: 'White-Label Branding', Icon: Palette },
    { id: 'guides', label: 'Reference Guides', Icon: FileText },
    { id: 'registrations', label: 'My Registrations', Icon: CalendarCheck },
    { id: 'saved', label: 'Saved Programs', Icon: Bookmark },
    { id: 'notifications', label: 'Notification Preferences', Icon: Bell },
    { id: 'contact', label: 'Contact Us', Icon: PhoneCall },
    { id: 'faq', label: 'FAQ', Icon: HelpCircle },
    { id: 'about', label: "About You've Got Class", Icon: Info },
    { id: 'logout', label: 'Log Out', Icon: LogOut },
  ];

  return (
    <div className="page-body">
      <div className="profile-header-block">
        <img src={user.avatar} alt={user.name} className="profile-avatar" />
        <h1 className="profile-name">{user.name}</h1>
        <div className="profile-email">{user.email}</div>
        <div className="stat-tiles-row" style={{ width: '100%', marginTop: 14, marginBottom: 4 }}>
          <div className="stat-tile stat-tile--lavender" style={{ textAlign: 'center' }}>
            <div className="stat-tile-num" style={{ marginTop: 0 }}>
              {completedCount}/{totalModules}
            </div>
            <div className="stat-tile-label">Lessons Done</div>
          </div>
          <div className="stat-tile stat-tile--blue" style={{ textAlign: 'center' }}>
            <div className="stat-tile-num" style={{ marginTop: 0 }}>10</div>
            <div className="stat-tile-label">Day Streak</div>
          </div>
          <div className="stat-tile stat-tile--peach" style={{ textAlign: 'center' }}>
            <div className="stat-tile-num" style={{ marginTop: 0 }}>3</div>
            <div className="stat-tile-label">Guides</div>
          </div>
        </div>
      </div>

      <div className="menu-list">
        {menuItems.map(({ id, label, Icon }) => {
          const isLogout = id === 'logout';
          return (
            <button
              key={id}
              type="button"
              className={`menu-row${isLogout ? ' menu-row--logout' : ''}`}
              onClick={() => onMenuSelect(id)}
            >
              <span className="menu-row-left">
                <Icon size={17} color={isLogout ? '#5B21B6' : 'var(--navy)'} />
                <span>{label}</span>
              </span>
              <ChevronRight size={17} color={isLogout ? '#5B21B6' : '#8c8577'} />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="menu-row menu-row--logout menu-row--centered"
        onClick={onNeedHelp}
      >
        <span className="menu-row-left">
          <PhoneCall size={17} color="#5B21B6" />
          <span>Contact Us</span>
        </span>
        <ChevronRight size={17} color="#5B21B6" />
      </button>
    </div>
  );
}
