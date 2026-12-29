import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  ChevronRight,
  GraduationCap,
  Layers,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';

const AUDIENCES = [
  { label: 'Corporate', Icon: Briefcase, category: 'Business' },
  { label: 'Adults 18+', Icon: Users, category: 'Social' },
  { label: 'Youth 13–17', Icon: GraduationCap, category: 'Social' },
  { label: 'Dining', Icon: Utensils, category: 'Dining' },
];

const CARD_THEMES = ['deck-card--dark', 'deck-card--lavender', 'deck-card--peach'];
const CARD_COUNTS = ['+43', '+28', '+19'];

export function HomeScreen({
  programs,
  workshops,
  brandConfig,
  onExplorePrograms,
  onSelectProgram,
  onSelectCategory,
  onOpenSchedule,
  onOpenInquiry,
}) {
  const deckRef = useRef(null);
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    rafId: null,
    didDrag: false,
  });
  const [isDraggingDeck, setIsDraggingDeck] = useState(false);

  useEffect(() => {
    return () => {
      if (dragState.current.rafId) {
        cancelAnimationFrame(dragState.current.rafId);
      }
    };
  }, []);

  const handleDeckMouseDown = (e) => {
    if (e.button !== 0 || !deckRef.current) return;
    if (dragState.current.rafId) {
      cancelAnimationFrame(dragState.current.rafId);
      dragState.current.rafId = null;
    }
    const now = performance.now();
    dragState.current = {
      isDown: true,
      startX: e.pageX,
      scrollLeft: deckRef.current.scrollLeft,
      lastX: e.pageX,
      lastTime: now,
      velocity: 0,
      rafId: null,
      didDrag: false,
    };
    setIsDraggingDeck(true);
  };

  const handleDeckMouseMove = (e) => {
    if (!dragState.current.isDown || !deckRef.current) return;
    const now = performance.now();
    const dt = Math.max(now - dragState.current.lastTime, 1);
    const dx = e.pageX - dragState.current.lastX;
    dragState.current.velocity = dx / dt;
    dragState.current.lastX = e.pageX;
    dragState.current.lastTime = now;

    const walk = e.pageX - dragState.current.startX;
    if (Math.abs(walk) > 5) {
      dragState.current.didDrag = true;
    }
    if (dragState.current.didDrag) {
      e.preventDefault();
      deckRef.current.scrollLeft = dragState.current.scrollLeft - walk;
    }
  };

  const handleDeckMouseEnd = () => {
    if (!dragState.current.isDown) return;
    dragState.current.isDown = false;

    const el = deckRef.current;
    let velocity = dragState.current.velocity * 16; // px per ~16ms frame
    if (el && dragState.current.didDrag && Math.abs(velocity) > 0.6) {
      const glide = () => {
        if (!deckRef.current || Math.abs(velocity) < 0.35) {
          setIsDraggingDeck(false);
          dragState.current.rafId = null;
          return;
        }
        deckRef.current.scrollLeft -= velocity;
        velocity *= 0.92;
        dragState.current.rafId = requestAnimationFrame(glide);
      };
      dragState.current.rafId = requestAnimationFrame(glide);
    } else {
      setIsDraggingDeck(false);
    }

    setTimeout(() => {
      dragState.current.didDrag = false;
    }, 0);
  };

  const nextWorkshop = workshops?.[0];
  const totalLessons = programs.reduce(
    (sum, p) => sum + (p.modules?.length || 0),
    0,
  );

  return (
    <div>
      <section className="layered-home-hero">
        <img
          src="/images/hero-presenter.jpg"
          alt="Etiquette educator leading a professional development workshop"
          className="layered-hero-img"
        />
        <div className="layered-hero-content">
          <h1 className="layered-hero-title">
            {brandConfig?.heroHeadline || (
              <>
                Live with Grace.
                <br />
                Lead with Confidence.
              </>
            )}
          </h1>
          <p className="layered-hero-sub">
            Modern social, corporate &amp; dining etiquette led by Ms. Tee.
          </p>

          <div className="layered-hero-pills">
            <button
              type="button"
              className="hero-stat-pill hero-stat-pill--dark"
              onClick={onExplorePrograms}
            >
              <Layers size={14} />
              <span>{programs.length} Programs</span>
            </button>
            <button
              type="button"
              className="hero-stat-pill hero-stat-pill--soft"
              onClick={onExplorePrograms}
            >
              <BookOpen size={14} />
              <span>{totalLessons} Lessons</span>
            </button>
          </div>
        </div>
      </section>

      <section className="layered-sheet">
        <div className="sheet-grab-handle" />
        <div className="audience-scroll" style={{ marginBottom: 16 }}>
          {AUDIENCES.map(({ label, Icon, category }) => (
            <button
              key={label}
              type="button"
              className="audience-chip"
              onClick={() => onSelectCategory(category)}
            >
              <Icon size={14} color="var(--gold)" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="section-header-row">
          <h2 className="section-heading">Featured Tracks</h2>
          <button
            type="button"
            className="text-link"
            onClick={onExplorePrograms}
          >
            <span>Swipe or View All</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <div
          ref={deckRef}
          className={`swipable-deck ${
            isDraggingDeck ? 'swipable-deck--dragging' : ''
          }`}
          onMouseDown={handleDeckMouseDown}
          onMouseMove={handleDeckMouseMove}
          onMouseUp={handleDeckMouseEnd}
          onMouseLeave={handleDeckMouseEnd}
        >
          {programs.map((program, idx) => {
            const themeClass = CARD_THEMES[idx % CARD_THEMES.length];
            const CardIcon =
              program.category === 'Business'
                ? Briefcase
                : program.category === 'Social'
                  ? Sparkles
                  : Utensils;
            return (
              <button
                key={program.id}
                type="button"
                className={`deck-card ${themeClass}`}
                onClick={() => {
                  if (dragState.current.didDrag) return;
                  onSelectProgram(program.id);
                }}
              >
                <div className="deck-card-top">
                  <div className="deck-icon-circle">
                    <CardIcon size={17} />
                  </div>
                  <div className="deck-icon-circle">
                    <ArrowUpRight size={16} />
                  </div>
                </div>

                <div>
                  <div className="deck-kicker">
                    {program.category} Track &bull;{' '}
                    {program.modules?.length || 3} Lessons
                  </div>
                  <h3 className="deck-title">{program.title}</h3>
                </div>

                <div className="deck-card-bottom">
                  <div className="avatar-stack">
                    <img
                      src="/images/avatar-jennifer.jpg"
                      alt="Learner"
                      className="avatar-stack-img"
                    />
                    <img
                      src="/images/social-etiquette.jpg"
                      alt="Learner"
                      className="avatar-stack-img"
                    />
                    <img
                      src="/images/business-etiquette.jpg"
                      alt="Learner"
                      className="avatar-stack-img"
                    />
                    <span className="avatar-stack-count">
                      {CARD_COUNTS[idx % CARD_COUNTS.length]}
                    </span>
                  </div>
                  <div className="deck-go-btn">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {nextWorkshop && (
          <>
            <div className="section-header-row">
              <h2 className="section-heading">Next Live Workshop</h2>
              <button
                type="button"
                className="text-link"
                onClick={onOpenSchedule}
              >
                <span>Full Schedule</span>
                <ArrowRight size={13} />
              </button>
            </div>

            <button
              type="button"
              className="home-spotlight-card"
              onClick={onOpenSchedule}
            >
              <div className="date-badge">
                <span className="date-month">{nextWorkshop.month}</span>
                <span className="date-day">{nextWorkshop.day}</span>
              </div>
              <div className="program-card-body">
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: 'var(--gold-hover)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: 2,
                  }}
                >
                  {nextWorkshop.spotsLeft} Spots Remaining
                </div>
                <h3
                  className="program-card-title"
                  style={{ fontSize: 16.5, marginBottom: 2 }}
                >
                  {nextWorkshop.title}
                </h3>
                <div className="workshop-meta">
                  {nextWorkshop.time} &bull; {nextWorkshop.location}
                </div>
              </div>
              <ChevronRight size={18} color="#8c8577" />
            </button>
          </>
        )}

        <div className="home-quote-card">
          <div className="home-quote-kicker">Etiquette Insight</div>
          <p className="home-quote-text">
            &ldquo;True poise is not about perfection—it is the confidence that
            puts everyone in the room at ease.&rdquo;
          </p>
          <div className="home-quote-author">
            &mdash; T.W. DeBoe (&ldquo;Ms. Tee&rdquo;), Founder
          </div>
        </div>

        <div className="promo-card" style={{ marginTop: 0 }}>
          <img
            src="/images/business-etiquette.jpg"
            alt="Customized corporate workshops"
            className="promo-card-bg"
          />
          <div className="promo-card-content">
            <h2 className="promo-title">Customized Training</h2>
            <p className="promo-copy">
              Book private coaching or tailored workshops for your team.
            </p>
            <button
              type="button"
              className="btn hero-cta"
              style={{
                padding: '8px 14px',
                fontSize: 12,
                background: '#151822',
                color: '#ffffff',
                border: 'none',
              }}
              onClick={onOpenInquiry}
            >
              <span>Request Consultation</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
