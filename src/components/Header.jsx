import {
  Bell,
  ChevronLeft,
  Search,
  Share2,
  Calendar,
  Settings,
  User,
} from 'lucide-react';

export function Header({
  variant = 'light',
  showBack = false,
  showGreeting = false,
  leftAlignBrand = false,
  rightAction = null,
  unreadCount = 0,
  title = '',
  brandConfig,
  user = null,
  onBack,
  onBrandClick,
  onProfileClick,
  onRightAction,
}) {
  const brandTop = brandConfig?.brandTop || "YOU'VE GOT";
  const brandBottom = brandConfig?.brandBottom || 'CLASS';
  const logoUrl = brandConfig?.logoUrl || '/images/ygc-logo.png';
  const isDark = variant === 'dark';

  const renderRightIcon = () => {
    switch (rightAction) {
      case 'notifications':
        return <Bell size={20} />;
      case 'search':
        return <Search size={20} />;
      case 'share':
        return <Share2 size={19} />;
      case 'calendar':
        return <Calendar size={19} />;
      case 'settings':
        return <Settings size={20} />;
      default:
        return null;
    }
  };

  return (
    <header className={`app-header ${isDark ? 'app-header--dark' : 'app-header--light'}`}>
      {showBack ? (
        <button
          type="button"
          className="header-btn"
          aria-label="Go back"
          onClick={onBack}
        >
          <ChevronLeft size={22} />
        </button>
      ) : showGreeting ? (
        <button
          type="button"
          className="header-btn"
          onClick={onProfileClick}
          aria-label={`Open profile for ${user?.name || 'user'}`}
        >
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name || 'Profile'}
              className="header-avatar"
            />
          ) : (
            <User size={20} />
          )}
        </button>
      ) : leftAlignBrand ? null : (
        <div style={{ width: 36 }} />
      )}

      {title ? (
        <div className="header-page-title">{title}</div>
      ) : (
        <div
          className={`brand-lockup ${
            leftAlignBrand ? 'brand-lockup--left' : 'brand-lockup--center'
          }`}
          onClick={onBrandClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onBrandClick?.();
          }}
        >
          <img
            src={logoUrl}
            alt={`${brandTop} ${brandBottom} logo`}
            className="brand-logo"
          />
          <div
            className={`brand-wordmark ${leftAlignBrand ? 'brand-wordmark--left' : ''}`}
          >
            <span className="brand-top">{brandTop}</span>
            <span className="brand-bottom">{brandBottom}</span>
          </div>
        </div>
      )}

      {rightAction ? (
        <button
          type="button"
          className={`header-btn${
            rightAction === 'notifications' ? ' header-btn--ring' : ''
          }`}
          aria-label={
            rightAction === 'notifications' && unreadCount > 0
              ? `Notifications (${unreadCount} unread)`
              : rightAction
          }
          onClick={onRightAction}
        >
          {renderRightIcon()}
          {rightAction === 'notifications' && unreadCount > 0 && (
            <span className="header-badge" aria-hidden="true">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>
      ) : (
        <div style={{ width: 36 }} />
      )}
    </header>
  );
}
