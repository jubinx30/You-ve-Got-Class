import {
  Bookmark,
  BookOpen,
  Check,
  Clock,
  FileText,
  Headphones,
  ListChecks,
  Video,
} from 'lucide-react';

export function ProgramDetailScreen({
  program,
  isSaved,
  completedLessonIds = [],
  onToggleSave,
  onStartLesson,
  onEnroll,
  onInquire,
}) {
  if (!program) return null;

  const modules = program.modules || [];
  const completedCount = modules.filter((m) =>
    completedLessonIds.includes(m.id),
  ).length;
  const totalMinutes = modules.reduce((acc, m) => {
    const mins = parseInt(m.duration, 10);
    return acc + (Number.isNaN(mins) ? 7 : mins);
  }, 0);

  return (
    <div>
      <div className="lesson-hero-panel">
        <img
          src={program.image}
          alt={program.title}
          className="lesson-hero-avatar"
        />
        <div className="lesson-level-pill">{program.category} Track</div>
        <h1 className="lesson-hero-title">{program.title}</h1>
      </div>

      <div className="lesson-sheet-body">
        <div className="stat-tiles-row">
          <div className="stat-tile stat-tile--blue">
            <BookOpen size={17} color="#2563eb" />
            <div className="stat-tile-num">{modules.length}</div>
            <div className="stat-tile-label">Lessons</div>
          </div>
          <div className="stat-tile stat-tile--peach">
            <ListChecks size={17} color="#ea580c" />
            <div className="stat-tile-num">{program.outcomes.length}</div>
            <div className="stat-tile-label">Outcomes</div>
          </div>
          <div className="stat-tile stat-tile--lavender">
            <Clock size={17} color="#9333ea" />
            <div className="stat-tile-num">{totalMinutes}m</div>
            <div className="stat-tile-label">Duration</div>
          </div>
        </div>

        <p className="detail-text" style={{ marginBottom: 14 }}>
          {program.overview}
        </p>

        <div className="section-header-row" style={{ marginBottom: 10 }}>
          <h2 className="section-heading" style={{ fontSize: 18 }}>
            Lessons
          </h2>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600 }}>
            {completedCount}/{modules.length} Done
          </span>
        </div>

        <div className="curriculum-list">
          {modules.map((mod, idx) => {
            const done = completedLessonIds.includes(mod.id);
            const ModIcon =
              mod.type === 'video'
                ? Video
                : mod.type === 'audio'
                  ? Headphones
                  : FileText;
            return (
              <button
                key={mod.id}
                type="button"
                className="modern-lesson-row"
                onClick={() => onStartLesson(program.id, idx)}
              >
                <div className="modern-lesson-icon">
                  <ModIcon size={17} />
                </div>
                <div className="program-card-body">
                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: '#151822',
                      marginBottom: 2,
                    }}
                  >
                    {mod.title}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    {mod.durationLabel}
                  </div>
                </div>
                <div
                  className={`lesson-status-dot ${
                    done ? 'lesson-status-dot--done' : ''
                  }`}
                >
                  {done && <Check size={13} strokeWidth={2.8} />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lesson-cta-bar">
          <button
            type="button"
            className="bookmark-square-btn"
            aria-label={isSaved ? 'Remove from saved' : 'Save program'}
            onClick={() => onToggleSave(program.id)}
          >
            <Bookmark
              size={19}
              fill={isSaved ? '#151822' : 'none'}
              color="#151822"
            />
          </button>
          <button
            type="button"
            className="btn btn-navy"
            style={{ background: '#151822', borderColor: '#151822' }}
            onClick={() => onStartLesson(program.id, 0)}
          >
            {completedCount > 0 ? 'Resume Lessons' : 'Start Lessons'}
          </button>
        </div>

        <div className="lesson-nav-row">
          <button
            type="button"
            className="btn btn-outline"
            style={{ padding: '10px 12px', fontSize: 12.5 }}
            onClick={() => onEnroll(program)}
          >
            Book Workshop
          </button>
          <button
            type="button"
            className="btn btn-outline"
            style={{ padding: '10px 12px', fontSize: 12.5 }}
            onClick={() => onInquire(program.title)}
          >
            Inquire
          </button>
        </div>
      </div>
    </div>
  );
}
