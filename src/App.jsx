import { useState } from 'react';
import {
  X,
  Palette,
  Download,
  FileText,
} from 'lucide-react';
import {
  BRAND_INFO,
  FAQS,
  PROGRAMS,
  REFERENCE_GUIDES,
  USER_PROFILE,
  WHITE_LABEL_THEMES,
  WORKSHOPS,
} from './data/programs';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { ProgramsScreen } from './components/ProgramsScreen';
import { ProgramDetailScreen } from './components/ProgramDetailScreen';
import { LessonPlayerScreen } from './components/LessonPlayerScreen';
import { ScheduleScreen } from './components/ScheduleScreen';
import { InquiryScreen } from './components/InquiryScreen';
import { MyLearningScreen } from './components/MyLearningScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { WhiteLabelPanel } from './components/WhiteLabelModal';
import { SplashScreen } from './components/SplashScreen';
import { AuthScreen } from './components/AuthScreen';

const DEFAULT_BRAND = {
  brandTop: "YOU'VE GOT",
  brandBottom: 'CLASS',
  heroHeadline: 'Live with Grace. Lead with Confidence.',
  logoUrl: '/images/ygc-logo.png',
  themeId: 'navy-gold',
};

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Upcoming Workshop Reminder',
    body: 'Executive Presence Workshop starts tomorrow at 10:00 AM.',
    time: '12m ago',
    read: false,
  },
  {
    id: 'n2',
    title: 'New Reference Guide Added',
    body: 'Dining Etiquette Quick-Reference PDF is now available in Guides.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'n3',
    title: '10-Day Learning Streak!',
    body: "You've completed 3 of 14 lessons. Keep your momentum going.",
    time: 'Yesterday',
    read: false,
  },
  {
    id: 'n4',
    title: 'Registration Confirmed',
    body: 'Your seat for Business Networking Mastery is confirmed.',
    time: '3d ago',
    read: true,
  },
];

export function App() {
  const [entryView, setEntryView] = useState('splash');
  const [navStack, setNavStack] = useState([{ screen: 'home' }]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState(['social']);
  const [enrolledIds, setEnrolledIds] = useState(['ws-business']);
  const [completedLessonIds, setCompletedLessonIds] = useState([
    'bus-1',
    'bus-2',
    'bus-3',
  ]);
  const [brandConfig, setBrandConfig] = useState(DEFAULT_BRAND);
  const [activeSheet, setActiveSheet] = useState(null);
  const [toast, setToast] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const currentRoute = navStack[navStack.length - 1];
  const currentScreen = currentRoute.screen;

  const activeTheme =
    WHITE_LABEL_THEMES.find((t) => t.id === brandConfig.themeId) ||
    WHITE_LABEL_THEMES[0];

  const totalModules = PROGRAMS.reduce(
    (sum, p) => sum + (p.modules?.length || 0),
    0,
  );

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 2600);
  };

  const navigate = (screen, params = {}) => {
    setNavStack((prev) => [...prev, { screen, ...params }]);
  };

  const switchTab = (tab) => {
    setSearchOpen(false);
    setSearchQuery('');
    setNavStack([{ screen: tab }]);
  };

  const goBack = () => {
    if (navStack.length > 1) {
      setNavStack((prev) => prev.slice(0, -1));
    } else {
      switchTab('home');
    }
  };

  const toggleSave = (programId) => {
    setSavedIds((prev) => {
      const exists = prev.includes(programId);
      const next = exists
        ? prev.filter((id) => id !== programId)
        : [...prev, programId];
      showToast(exists ? 'Removed from Saved Programs' : 'Saved to My Learning');
      return next;
    });
  };

  const toggleLessonComplete = (lessonId) => {
    setCompletedLessonIds((prev) => {
      const exists = prev.includes(lessonId);
      const next = exists
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      showToast(exists ? 'Lesson marked incomplete' : 'Lesson completed!');
      return next;
    });
  };

  const handleToggleWorkshopEnroll = (wsId) => {
    setEnrolledIds((prev) => {
      const exists = prev.includes(wsId);
      const next = exists ? prev.filter((id) => id !== wsId) : [...prev, wsId];
      showToast(exists ? 'Booking cancelled' : 'Session booked & confirmed!');
      return next;
    });
  };

  const handleDownloadGuide = (guide) => {
    const blob = new Blob([guide.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${guide.id}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded "${guide.title}"`);
  };

  const isDarkHeader = currentScreen === 'home';

  const getActiveTab = () => {
    if (currentScreen === 'home') return 'home';
    if (
      currentScreen === 'programs' ||
      currentScreen === 'detail' ||
      currentScreen === 'lesson'
    ) {
      return 'programs';
    }
    if (currentScreen === 'learning' || currentScreen === 'schedule') {
      return 'learning';
    }
    if (currentScreen === 'profile') return 'profile';
    return 'programs';
  };

  const getHeaderProps = () => {
    switch (currentScreen) {
      case 'home':
        return {
          variant: 'dark',
          showGreeting: true,
          rightAction: 'notifications',
          onRightAction: () => setActiveSheet({ type: 'notifications-feed' }),
        };
      case 'programs':
        return {
          variant: 'light',
          showBack: true,
          title: 'Explore Programs',
          rightAction: 'search',
          onRightAction: () => setSearchOpen((prev) => !prev),
        };
      case 'detail':
        return {
          variant: 'light',
          showBack: true,
          title: 'Program Details',
          rightAction: 'share',
          onRightAction: () => showToast('Program link copied to clipboard'),
        };
      case 'lesson':
        return {
          variant: 'light',
          showBack: true,
          title: 'Lesson Player',
        };
      case 'schedule':
        return {
          variant: 'light',
          showBack: true,
          title: 'Schedule & Booking',
          rightAction: 'calendar',
          onRightAction: () => switchTab('learning'),
        };
      case 'inquiry':
        return {
          variant: 'light',
          showBack: true,
          title: 'Request Information',
        };
      case 'learning':
        return {
          variant: 'light',
          showBack: true,
          title: 'Learning Overview',
        };
      case 'profile':
        return {
          variant: 'light',
          showBack: true,
          title: 'Profile',
          rightAction: 'settings',
          onRightAction: () => setActiveSheet({ type: 'whitelabel' }),
        };
      default:
        return { variant: 'light', showBack: true };
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            programs={PROGRAMS}
            workshops={WORKSHOPS}
            brandConfig={brandConfig}
            onExplorePrograms={() => switchTab('programs')}
            onSelectProgram={(id) => navigate('detail', { programId: id })}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              switchTab('programs');
            }}
            onOpenSchedule={() => navigate('schedule')}
            onOpenInquiry={() =>
              navigate('inquiry', { initialProgram: 'Customized Workshops' })
            }
          />
        );
      case 'programs':
        return (
          <ProgramsScreen
            programs={PROGRAMS}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchOpen={searchOpen}
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            onCloseSearch={() => setSearchOpen(false)}
            onSelectProgram={(id) => navigate('detail', { programId: id })}
          />
        );
      case 'detail': {
        const program =
          PROGRAMS.find((p) => p.id === currentRoute.programId) || PROGRAMS[0];
        return (
          <ProgramDetailScreen
            program={program}
            isSaved={savedIds.includes(program.id)}
            completedLessonIds={completedLessonIds}
            onToggleSave={toggleSave}
            onStartLesson={(programId, moduleIndex) =>
              navigate('lesson', { programId, moduleIndex })
            }
            onEnroll={() => navigate('schedule')}
            onInquire={(title) =>
              navigate('inquiry', { initialProgram: title })
            }
          />
        );
      }
      case 'lesson': {
        const program =
          PROGRAMS.find((p) => p.id === currentRoute.programId) || PROGRAMS[0];
        return (
          <LessonPlayerScreen
            program={program}
            moduleIndex={currentRoute.moduleIndex || 0}
            completedIds={completedLessonIds}
            onToggleComplete={toggleLessonComplete}
            onSelectModule={(nextIdx) =>
              setNavStack((prev) => [
                ...prev.slice(0, -1),
                { screen: 'lesson', programId: program.id, moduleIndex: nextIdx },
              ])
            }
          />
        );
      }
      case 'schedule':
        return (
          <ScheduleScreen
            workshops={WORKSHOPS}
            enrolledIds={enrolledIds}
            onSelectWorkshop={(ws) =>
              setActiveSheet({ type: 'workshop', workshop: ws })
            }
            onLearnMoreCustom={() =>
              navigate('inquiry', { initialProgram: 'Customized Workshops' })
            }
          />
        );
      case 'inquiry':
        return (
          <InquiryScreen
            initialProgram={currentRoute.initialProgram || ''}
            onSubmitSuccess={() => showToast('Inquiry sent successfully')}
          />
        );
      case 'learning':
        return (
          <MyLearningScreen
            programs={PROGRAMS}
            workshops={WORKSHOPS}
            guides={REFERENCE_GUIDES}
            enrolledIds={enrolledIds}
            savedIds={savedIds}
            completedLessonIds={completedLessonIds}
            onToggleSave={toggleSave}
            onViewWorkshopDetails={(ws) =>
              setActiveSheet({ type: 'workshop', workshop: ws })
            }
            onViewAllPrograms={() => switchTab('programs')}
            onSelectProgram={(id) => navigate('detail', { programId: id })}
            onDownloadGuide={handleDownloadGuide}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            user={USER_PROFILE}
            completedCount={completedLessonIds.length}
            totalModules={totalModules}
            onNeedHelp={() => navigate('inquiry')}
            onMenuSelect={(id) => {
              if (id === 'registrations') navigate('schedule');
              else if (id === 'saved') switchTab('learning');
              else if (id === 'contact') navigate('inquiry');
              else if (id === 'logout') {
                setEntryView('splash');
                switchTab('home');
              } else setActiveSheet({ type: id });
            }}
          />
        );
      default:
        return null;
    }
  };

  const renderModalSheet = () => {
    if (!activeSheet) return null;

    return (
      <div
        className="modal-backdrop"
        onClick={() => setActiveSheet(null)}
        role="presentation"
      >
        <div
          className="modal-sheet"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
        >
          <div className="section-header-row">
            <h2 className="section-heading">
              {activeSheet.type === 'workshop' && activeSheet.workshop.title}
              {activeSheet.type === 'whitelabel' && 'White-Label Studio'}
              {activeSheet.type === 'guides' && 'Reference Guides'}
              {activeSheet.type === 'about' && "About You've Got Class"}
              {activeSheet.type === 'faq' && 'Frequently Asked Questions'}
              {activeSheet.type === 'notifications' &&
                'Notification Preferences'}
              {activeSheet.type === 'notifications-feed' && 'Notifications'}
            </h2>
            <button
              type="button"
              className="header-btn"
              onClick={() => setActiveSheet(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>

          {activeSheet.type === 'whitelabel' && (
            <WhiteLabelPanel
              brandConfig={brandConfig}
              onChangeBrand={setBrandConfig}
              onReset={() => {
                setBrandConfig(DEFAULT_BRAND);
                showToast('Restored default You’ve Got Class branding');
              }}
            />
          )}

          {activeSheet.type === 'guides' && (
            <div className="program-list">
              {REFERENCE_GUIDES.map((guide) => (
                <div key={guide.id} className="guide-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="module-icon-box">
                      <FileText size={16} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 12.5,
                          fontWeight: 600,
                          color: 'var(--navy)',
                        }}
                      >
                        {guide.title}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        {guide.pages}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="guide-download-btn"
                    onClick={() => handleDownloadGuide(guide)}
                  >
                    <Download size={13} />
                    <span>Save</span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSheet.type === 'workshop' && (
            <div>
              <p className="detail-text">
                <strong>Date:</strong> {activeSheet.workshop.dateLabel}
                <br />
                <strong>Time:</strong> {activeSheet.workshop.time}
                <br />
                <strong>Location:</strong> {activeSheet.workshop.location}
                <br />
                <strong>Availability:</strong> {activeSheet.workshop.spotsLeft}{' '}
                seats remaining
              </p>
              <div className="action-stack" style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className="btn btn-navy"
                  onClick={() => {
                    handleToggleWorkshopEnroll(activeSheet.workshop.id);
                    setActiveSheet(null);
                  }}
                >
                  {enrolledIds.includes(activeSheet.workshop.id)
                    ? 'Cancel Booking'
                    : 'Confirm Booking'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setActiveSheet(null);
                    navigate('inquiry', {
                      initialProgram: activeSheet.workshop.title.replace(
                        ' Workshop',
                        '',
                      ),
                    });
                  }}
                >
                  Ask a Question
                </button>
              </div>
            </div>
          )}

          {activeSheet.type === 'about' && (
            <div>
              <p className="detail-text">
                <strong>{BRAND_INFO.company}</strong>, founded and led by{' '}
                <strong>{BRAND_INFO.founder}</strong>, delivers customized
                social, corporate, and dining etiquette training for youth
                (13–17), adults (18+), families, entrepreneurs, and executive
                teams.
              </p>
              <p className="detail-text">
                <strong>Email:</strong> {BRAND_INFO.email}
                <br />
                <strong>Phone:</strong> {BRAND_INFO.phone}
              </p>
            </div>
          )}

          {activeSheet.type === 'faq' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FAQS.map((item) => (
                <div
                  key={item.q}
                  style={{
                    background: 'var(--white)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    padding: 12,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13,
                      color: 'var(--navy)',
                      marginBottom: 4,
                    }}
                  >
                    {item.q}
                  </div>
                  <div className="detail-text" style={{ margin: 0 }}>
                    {item.a}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSheet.type === 'notifications-feed' && (
            <div>
              {unreadCount > 0 && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginBottom: 10,
                  }}
                >
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => {
                      setNotifications((prev) =>
                        prev.map((n) => ({ ...n, read: true })),
                      );
                      showToast('All notifications marked as read');
                    }}
                  >
                    Mark all as read
                  </button>
                </div>
              )}

              <div className="notification-list">
                {notifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`notification-card ${
                      !item.read ? 'notification-card--unread' : ''
                    }`}
                    onClick={() => {
                      if (!item.read) {
                        setNotifications((prev) =>
                          prev.map((n) =>
                            n.id === item.id ? { ...n, read: true } : n,
                          ),
                        );
                      }
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          marginBottom: 3,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: item.read ? 600 : 700,
                            color: 'var(--navy)',
                          }}
                        >
                          {item.title}
                        </span>
                        <span
                          style={{
                            fontSize: 11,
                            color: 'var(--text-muted)',
                            flexShrink: 0,
                          }}
                        >
                          {item.time}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          lineHeight: 1.4,
                          color: 'var(--text-muted)',
                        }}
                      >
                        {item.body}
                      </div>
                    </div>
                    {!item.read && (
                      <span className="notification-dot" aria-label="Unread" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeSheet.type === 'notifications' && (
            <div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'var(--white)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  padding: '12px 14px',
                  fontSize: 13.5,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                <span>Workshop reminders &amp; new dates</span>
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={(e) => {
                    setNotificationsEnabled(e.target.checked);
                    showToast(
                      e.target.checked
                        ? 'Notifications enabled'
                        : 'Notifications paused',
                    );
                  }}
                />
              </label>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <div
        className="phone-shell"
        style={{
          '--navy': activeTheme.navy,
          '--navy-mid': activeTheme.navyMid,
          '--gold': activeTheme.gold,
          '--gold-hover': activeTheme.goldHover,
          '--cream': activeTheme.cream,
        }}
      >
        <div
          className={`status-bar ${
            isDarkHeader ? 'status-bar--dark' : 'status-bar--light'
          }`}
        >
          <div className="status-notch" />
        </div>

        {entryView === 'splash' ? (
          <SplashScreen
            brandConfig={brandConfig}
            onContinue={() => setEntryView('signup')}
            onSignIn={() => setEntryView('signin')}
          />
        ) : entryView === 'signin' || entryView === 'signup' ? (
          <AuthScreen
            initialMode={entryView}
            brandConfig={brandConfig}
            onBack={() => setEntryView('splash')}
            onSuccess={(mode) => {
              setEntryView('app');
              switchTab('home');
              showToast(
                mode === 'signup'
                  ? 'Welcome to You’ve Got Class!'
                  : 'Signed in as Jennifer Taylor',
              );
            }}
          />
        ) : (
          <>
            <Header
              {...getHeaderProps()}
              unreadCount={unreadCount}
              brandConfig={brandConfig}
              user={USER_PROFILE}
              onBack={goBack}
              onBrandClick={() => switchTab('home')}
              onProfileClick={() => switchTab('profile')}
            />

            <main className="screen-scroll">{renderScreen()}</main>

            <BottomNav activeTab={getActiveTab()} onSelectTab={switchTab} />
          </>
        )}

        {renderModalSheet()}

        {toast && (
          <div className="toast-banner" role="status">
            <span>{toast}</span>
          </div>
        )}
      </div>

      <button
        type="button"
        className="desktop-studio-pill"
        onClick={() => setActiveSheet({ type: 'whitelabel' })}
      >
        <Palette size={15} color={activeTheme.gold} />
        <span>White-Label Studio</span>
      </button>
    </>
  );
}

export default App;
