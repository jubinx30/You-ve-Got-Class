import { useRef, useState } from 'react';

const SLIDES = [
  {
    id: 'skills',
    title: 'Learn new skills\nevery day!',
    subtitle: 'Master business, social, and formal dining etiquette with poise.',
    Illustration: () => (
      <svg viewBox="0 0 260 210" width="230" height="186" aria-hidden="true">
        <ellipse cx="130" cy="180" rx="108" ry="12" fill="#e5ddf7" />
        <circle cx="130" cy="40" r="14" fill="#fde68a" />
        <path d="M124 52 h12 v6 h-12 z" fill="#7c3aed" />
        <line x1="130" y1="16" x2="130" y2="22" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="108" y1="26" x2="113" y2="30" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="152" y1="26" x2="147" y2="30" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="44" y="64" width="52" height="28" rx="6" fill="#ddd6fe" />
        <line x1="52" y1="74" x2="86" y2="74" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="52" y1="82" x2="76" y2="82" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="174" y="72" width="32" height="26" rx="6" fill="#e9d5ff" />
        <path d="M186 88 v-7 l4-4 v11 z M190 88 h5 l2-6 h-7 z" fill="#7c3aed" />
        <circle cx="136" cy="94" r="18" fill="#fbd5c5" />
        <path d="M119 88 c2-14 32-16 35 0 c-6-5-26-5-35 0 z" fill="#1e212b" />
        <path d="M98 168 c4-34 20-48 38-48 c18 0 34 14 38 48 z" fill="#f27a7d" />
        <path d="M84 128 l-8-26" stroke="#fbd5c5" strokeWidth="10" strokeLinecap="round" />
        <path d="M74 176 l10-42 h54 l-10 42 z" fill="#5b21b6" />
        <circle cx="176" cy="126" r="5" fill="none" stroke="#f27a7d" strokeWidth="2" />
        <polygon points="88,128 96,123 96,133" fill="none" stroke="#f27a7d" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'tutor',
    title: 'Communicate\nwith a tutor.',
    subtitle: 'Book 1-on-1 coaching and live workshops with Ms. Tee.',
    Illustration: () => (
      <svg viewBox="0 0 260 210" width="230" height="186" aria-hidden="true">
        <circle cx="156" cy="76" r="46" fill="#f3e8ff" />
        <circle cx="104" cy="138" r="44" fill="#ede9fe" />
        <rect x="64" y="42" width="54" height="24" rx="6" fill="#5b21b6" />
        <line x1="74" y1="51" x2="108" y2="51" stroke="#ddd6fe" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="74" y1="58" x2="98" y2="58" stroke="#ddd6fe" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="44" y="96" width="44" height="20" rx="5" fill="#fde68a" />
        <circle cx="158" cy="64" r="14" fill="#fbd5c5" />
        <path d="M144 62 c2-12 26-12 28 2 c-4-4-20-4-28-2 z" fill="#f27a7d" />
        <path d="M138 112 c2-22 10-30 20-30 c10 0 18 8 20 30 z" fill="#4338ca" />
        <circle cx="102" cy="126" r="14" fill="#fbd5c5" />
        <path d="M88 122 c2-10 24-12 26 0 c-4-3-18-3-26 0 z" fill="#1e212b" />
        <path d="M82 178 c2-24 10-34 20-34 c10 0 18 10 20 34 z" fill="#5b21b6" />
        <circle cx="192" cy="118" r="5" fill="none" stroke="#7c3aed" strokeWidth="2" />
        <polygon points="74,158 84,152 84,164" fill="none" stroke="#f27a7d" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'home',
    title: 'Stay poised.\nLearn anywhere!',
    subtitle: 'Access downloadable guides and track your progress on the go.',
    Illustration: () => (
      <svg viewBox="0 0 260 210" width="230" height="186" aria-hidden="true">
        <path
          d="M52 130 c-10-42 26-74 66-66 c32 6 58-14 82 10 c22 22 14 70-18 82 c-36 14-120 16-130-26 z"
          fill="#ede9fe"
        />
        <circle cx="88" cy="96" r="14" fill="#fbd5c5" />
        <path d="M74 96 c0-14 26-16 28 0 c-6-4-20-4-28 0 z" fill="#1e212b" />
        <path d="M68 144 c4-22 12-30 22-30 c10 0 18 8 20 30 z" fill="#fde047" />
        <path d="M64 156 c20 14 86 14 116 4 l-8-18 l-76 6 z" fill="#4c1d95" />
        <path d="M108 142 l10-24 h36 l-10 24 z" fill="#94a3b8" />
        <rect x="166" y="72" width="22" height="16" rx="3" fill="#ddd6fe" transform="rotate(14 166 72)" />
        <circle cx="152" cy="108" r="4" fill="#f27a7d" />
        <polygon points="184,126 194,120 194,132" fill="none" stroke="#f27a7d" strokeWidth="2" />
      </svg>
    ),
  },
];

export function SplashScreen({ brandConfig, onContinue, onSignIn }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeIndex && idx >= 0 && idx < SLIDES.length) {
      setActiveIndex(idx);
    }
  };

  const goToSlide = (idx) => {
    setActiveIndex(idx);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: idx * trackRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const currentSlide = SLIDES[activeIndex];

  return (
    <div className="splash-screen">
      <div className="splash-top-bar">
        <img
          src={brandConfig?.logoUrl || '/images/ygc-logo.png'}
          alt="Company logo"
          className="splash-logo-badge"
        />
        <button
          type="button"
          className="text-link"
          style={{ fontSize: 12, color: '#64748b' }}
          onClick={onContinue}
        >
          Skip
        </button>
      </div>

      <div
        ref={trackRef}
        className="splash-carousel"
        onScroll={handleScroll}
      >
        {SLIDES.map(({ id, Illustration }) => (
          <div key={id} className="splash-slide">
            <Illustration />
          </div>
        ))}
      </div>

      <div className="splash-dots" role="tablist" aria-label="Onboarding slides">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            className={`splash-dot ${idx === activeIndex ? 'active' : ''}`}
            onClick={() => goToSlide(idx)}
          />
        ))}
      </div>

      <div className="splash-copy">
        <h1 className="splash-title">
          {currentSlide.title.split('\n').map((line, idx) => (
            <span key={idx}>
              {line}
              {idx === 0 && <br />}
            </span>
          ))}
        </h1>
        <p className="splash-subtitle">{currentSlide.subtitle}</p>
      </div>

      <div className="splash-actions">
        <button
          type="button"
          className="btn splash-cta-btn"
          onClick={() => {
            if (activeIndex < SLIDES.length - 1) {
              goToSlide(activeIndex + 1);
            } else {
              onContinue();
            }
          }}
        >
          {activeIndex < SLIDES.length - 1 ? 'Next' : 'Get Started'}
        </button>

        <div className="splash-signin-row">
          <span>Already have an account? </span>
          <button
            type="button"
            className="splash-signin-link"
            onClick={onSignIn}
          >
            Sign in!
          </button>
        </div>
      </div>
    </div>
  );
}
