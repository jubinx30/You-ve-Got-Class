import { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';

const BOOKING_TYPES = ['All', 'Workshops', 'Consultations', 'Classes'];

export function ScheduleScreen({
  workshops,
  enrolledIds,
  onSelectWorkshop,
  onLearnMoreCustom,
}) {
  const [selectedKind, setSelectedKind] = useState('All');

  const filtered = workshops.filter(
    (ws) => selectedKind === 'All' || ws.kind === selectedKind,
  );

  return (
    <div className="page-body">
      <h1 className="serif-title">Schedule &amp; Booking</h1>
      <p className="page-subtitle">
        Reserve workshops, 1-on-1 consultations, or group classes.
      </p>

      <div className="filter-row">
        {BOOKING_TYPES.map((kind) => (
          <button
            key={kind}
            type="button"
            className={`filter-pill ${selectedKind === kind ? 'active' : ''}`}
            onClick={() => setSelectedKind(kind)}
          >
            {kind}
          </button>
        ))}
      </div>

      <div className="program-list">
        {filtered.map((ws) => {
          const isEnrolled = enrolledIds.includes(ws.id);
          return (
            <button
              key={ws.id}
              type="button"
              className="workshop-card"
              onClick={() => onSelectWorkshop(ws)}
            >
              <div
                className="date-badge"
                style={{
                  background:
                    ws.kind === 'Workshops'
                      ? '#f3e8ff'
                      : ws.kind === 'Consultations'
                        ? '#e6f3ff'
                        : '#fff1e6',
                }}
              >
                <span
                  className="date-month"
                  style={{
                    color:
                      ws.kind === 'Workshops'
                        ? '#7c3aed'
                        : ws.kind === 'Consultations'
                          ? '#2563eb'
                          : '#ea580c',
                  }}
                >
                  {ws.month}
                </span>
                <span className="date-day">{ws.day}</span>
              </div>

              <div className="program-card-body">
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: 'var(--gold-hover)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: 1,
                  }}
                >
                  {ws.kind.slice(0, -1)} &bull; {ws.spotsLeft} spots left
                </div>
                <h2
                  className="program-card-title"
                  style={{ fontSize: 16, margin: '0 0 2px' }}
                >
                  {ws.title}
                </h2>
                <div className="workshop-meta">
                  <div>{ws.time}</div>
                  <div>{ws.location}</div>
                  {isEnrolled && (
                    <span
                      style={{
                        display: 'inline-block',
                        marginTop: 3,
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: '#1b6e42',
                      }}
                    >
                      Booked &amp; Confirmed
                    </span>
                  )}
                </div>
              </div>

              <ChevronRight size={18} color="#8c8577" />
            </button>
          );
        })}
      </div>

      <div className="promo-card">
        <img
          src="/images/hero-presenter.jpg"
          alt="Customized corporate etiquette workshop"
          className="promo-card-bg"
        />
        <div className="promo-card-content">
          <h2 className="promo-title">Customized Workshops</h2>
          <p className="promo-copy">
            Bring our expertise to your team or organization.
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
            onClick={onLearnMoreCustom}
          >
            <span>Learn More</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
