import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Download,
  FileText,
  Rocket,
  Zap,
} from 'lucide-react';

const WEEKLY_DATA = [
  { day: 'Mon', hours: 2.5, label: '2.5 hrs' },
  { day: 'Tue', hours: 1.8, label: '1.8 hrs' },
  { day: 'Wed', hours: 1.6, label: '1.6 hrs' },
  { day: 'Thu', hours: 1.1, label: '1.1 hrs' },
  { day: 'Fri', hours: 4.0, label: '4 hours' },
  { day: 'Sat', hours: 1.3, label: '1.3 hrs' },
  { day: 'Sun', hours: 2.0, label: '2.0 hrs' },
];

export function MyLearningScreen({
  programs,
  workshops,
  guides,
  enrolledIds,
  savedIds,
  completedLessonIds,
  onToggleSave,
  onViewWorkshopDetails,
  onViewAllPrograms,
  onSelectProgram,
  onDownloadGuide,
}) {
  const [selectedDay, setSelectedDay] = useState('Fri');
  const [period, setPeriod] = useState('Weekly');

  const upcomingWorkshop =
    workshops.find((w) => enrolledIds.includes(w.id)) || workshops[0];
  const savedPrograms = programs.filter((p) => savedIds.includes(p.id));

  const totalLessons = programs.reduce(
    (sum, p) => sum + (p.modules?.length || 0),
    0,
  );
  const masteryPct =
    totalLessons > 0
      ? Math.round((completedLessonIds.length / totalLessons) * 100)
      : 0;

  return (
    <div className="page-body">
      <div className="chart-card" style={{ paddingTop: 14 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 22,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: 'var(--navy)',
            }}
          >
            Study Activity
          </span>
          <button
            type="button"
            className="period-pill"
            onClick={() =>
              setPeriod((p) => (p === 'Weekly' ? 'Monthly' : 'Weekly'))
            }
          >
            <span>{period}</span>
            <ChevronDown size={14} />
          </button>
        </div>
        <div className="bar-chart-grid">
          {WEEKLY_DATA.map((item) => {
            const isActive = selectedDay === item.day;
            const heightPx = Math.max(24, Math.round((item.hours / 4.2) * 96));
            return (
              <button
                key={item.day}
                type="button"
                className="bar-col"
                onClick={() => setSelectedDay(item.day)}
              >
                {isActive && <span className="bar-tooltip">{item.label}</span>}
                <div
                  className={`bar-pill ${isActive ? 'bar-pill--active' : ''}`}
                  style={{ height: `${heightPx}px` }}
                />
                <span
                  className={`bar-day-label ${
                    isActive ? 'bar-day-label--active' : ''
                  }`}
                >
                  {item.day}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="overview-bento-grid">
        <div className="bento-card bento-card--purple">
          <div className="bento-icon-pill">
            <ClipboardCheck size={18} color="#ffffff" />
          </div>
          <div>
            <div className="bento-kicker">{period} learning time</div>
            <div className="bento-value">
              {period === 'Weekly' ? '3h 45m' : '14h 20m'}
            </div>
          </div>
        </div>

        <div className="bento-card bento-card--blue">
          <div className="bento-icon-pill">
            <Rocket size={18} color="#ffffff" />
          </div>
          <div>
            <div className="bento-kicker">Skill Master Chart</div>
            <div className="bento-value">Poise {Math.max(masteryPct, 75)}%</div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="streak-card"
        onClick={() => onSelectProgram(programs[0].id)}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              background: '#fef3c7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#d97706',
              flexShrink: 0,
            }}
          >
            <Zap size={18} fill="#f59e0b" color="#d97706" />
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              Streak tracker
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#151822' }}>
              10-day learning streak!
            </div>
          </div>
        </div>
        <ChevronRight size={17} color="#8c8577" />
      </button>

      <div className="upcoming-card">
        <img
          src="/images/business-etiquette.jpg"
          alt={upcomingWorkshop.title}
          className="upcoming-thumb"
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="upcoming-kicker">Upcoming Session</div>
          <h2 className="upcoming-title">{upcomingWorkshop.title}</h2>
          <div className="upcoming-time">
            {upcomingWorkshop.dateLabel} &bull; {upcomingWorkshop.startTime}
          </div>
          <button
            type="button"
            className="btn btn-gold hero-cta"
            style={{ padding: '7px 13px', fontSize: 11.5 }}
            onClick={() => onViewWorkshopDetails(upcomingWorkshop)}
          >
            <span>View Details</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      <h2 className="section-heading" style={{ marginBottom: 10 }}>
        Downloadable Reference Guides
      </h2>
      <div className="program-list" style={{ marginBottom: 18 }}>
        {guides.map((guide) => (
          <div key={guide.id} className="guide-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                minWidth: 0,
              }}
            >
              <div className="module-icon-box">
                <FileText size={16} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: 'var(--navy)',
                    lineHeight: 1.25,
                    marginBottom: 2,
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
              onClick={() => onDownloadGuide(guide)}
            >
              <Download size={13} />
              <span>Save</span>
            </button>
          </div>
        ))}
      </div>

      <div className="section-header-row">
        <h2 className="section-heading">Saved Programs</h2>
        <button
          type="button"
          className="text-link"
          onClick={onViewAllPrograms}
        >
          <span>View All</span>
          <ArrowRight size={13} />
        </button>
      </div>

      <div className="program-list">
        {savedPrograms.length === 0 ? (
          <div
            className="program-card"
            style={{ justifyContent: 'center', padding: 18 }}
          >
            <p className="program-card-desc">
              No saved programs yet. Tap the bookmark icon on any program.
            </p>
          </div>
        ) : (
          savedPrograms.map((program) => (
            <div
              key={program.id}
              className="program-card"
              onClick={() => onSelectProgram(program.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelectProgram(program.id);
              }}
            >
              <img
                src={program.image}
                alt={program.title}
                className="program-thumb"
                style={{ width: 62, height: 56 }}
              />
              <div className="program-card-body">
                <h3 className="program-card-title" style={{ fontSize: 16.5 }}>
                  {program.title}
                </h3>
                <p className="program-card-desc">{program.shortDesc}</p>
              </div>
              <button
                type="button"
                className="header-btn"
                aria-label="Remove saved program"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(program.id);
                }}
              >
                <Bookmark size={18} fill="var(--navy)" color="var(--navy)" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
