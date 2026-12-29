import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Headphones,
  Pause,
  Play,
  Video,
} from 'lucide-react';

function formatTime(totalSeconds) {
  const secs = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(secs / 60);
  const rem = secs % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export function LessonPlayerScreen({
  program,
  moduleIndex,
  completedIds,
  onToggleComplete,
  onSelectModule,
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrubber, setScrubber] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const videoRef = useRef(null);

  const modules = program?.modules || [];
  const mod = modules[moduleIndex];

  useEffect(() => {
    setIsPlaying(false);
    setScrubber(0);
    setDurationSec(0);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [mod?.id]);

  if (!program || !mod) return null;

  const videoSrc = mod.videoUrl || '/videos/demo-lesson.mp4';

  const handleTogglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
      return;
    }
    setIsPlaying((p) => !p);
  };

  const handleScrub = (nextVal) => {
    setScrubber(nextVal);
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime =
        (nextVal / 100) * videoRef.current.duration;
    }
  };

  const isCompleted = completedIds.includes(mod.id);
  const hasPrev = moduleIndex > 0;
  const hasNext = moduleIndex < modules.length - 1;

  const TypeIcon =
    mod.type === 'video' ? Video : mod.type === 'audio' ? Headphones : FileText;

  return (
    <div className="page-body" style={{ paddingTop: 12 }}>
      <div
        className="player-stage"
        style={{ borderRadius: 22, marginBottom: 16 }}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          poster={program.heroImage}
          playsInline
          preload="metadata"
          style={{ opacity: isPlaying ? 0.9 : 0.6 }}
          onLoadedMetadata={(e) => {
            const dur = e.currentTarget.duration;
            if (dur && Number.isFinite(dur)) {
              setDurationSec(dur);
            }
          }}
          onTimeUpdate={(e) => {
            const dur = e.currentTarget.duration;
            if (dur > 0) {
              setScrubber(Math.round((e.currentTarget.currentTime / dur) * 100));
            }
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => {
            setIsPlaying(false);
            setScrubber(100);
          }}
        />
        <div className="player-overlay">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 11,
              fontWeight: 600,
              color: '#e9d5ff',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <TypeIcon size={13} />
              <span>
                Module {moduleIndex + 1} of {modules.length} &bull;{' '}
                {mod.durationLabel}
              </span>
            </span>
            <span>{isPlaying ? 'Playing' : 'Paused'}</span>
          </div>

          <button
            type="button"
            className="player-center-btn"
            aria-label={isPlaying ? 'Pause lesson' : 'Play lesson'}
            onClick={handleTogglePlay}
          >
            {isPlaying ? <Pause size={22} /> : <Play size={22} style={{ marginLeft: 2 }} />}
          </button>

          <div>
            <input
              type="range"
              min="0"
              max="100"
              value={scrubber}
              onChange={(e) => handleScrub(Number(e.target.value))}
              className="player-scrubber"
              aria-label="Lesson progress"
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 10.5,
                color: 'rgba(255,255,255,0.78)',
                marginTop: 2,
              }}
            >
              <span>{scrubber}%</span>
              <span>{durationSec > 0 ? formatTime(durationSec) : mod.duration}</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--gold-hover)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 4,
          }}
        >
          {program.title}
        </div>
        <h1 className="serif-title" style={{ fontSize: 25 }}>
          {mod.title}
        </h1>
        <p className="detail-text">{mod.summary}</p>

        <h2 className="detail-section-title">Key Takeaways</h2>
        <ul className="outcome-list">
          {mod.takeaways.map((point) => (
            <li key={point} className="outcome-item">
              <CheckCircle2 size={15} className="outcome-check" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`btn ${isCompleted ? 'btn-outline' : 'btn-navy'}`}
          onClick={() => {
            onToggleComplete(mod.id);
            if (!isCompleted && hasNext) {
              setIsPlaying(false);
              setScrubber(0);
              onSelectModule(moduleIndex + 1);
            }
          }}
        >
          <CheckCircle2 size={16} />
          <span>
            {isCompleted
              ? 'Completed (Tap to Undo)'
              : hasNext
                ? 'Complete & Next Module'
                : 'Mark Lesson Complete'}
          </span>
        </button>

        <div className="lesson-nav-row">
          <button
            type="button"
            className="btn btn-outline"
            disabled={!hasPrev}
            style={{ opacity: hasPrev ? 1 : 0.45, padding: '10px 12px', fontSize: 12.5 }}
            onClick={() => {
              setIsPlaying(false);
              setScrubber(0);
              onSelectModule(moduleIndex - 1);
            }}
          >
            <ChevronLeft size={15} />
            <span>Previous</span>
          </button>
          <button
            type="button"
            className="btn btn-outline"
            disabled={!hasNext}
            style={{ opacity: hasNext ? 1 : 0.45, padding: '10px 12px', fontSize: 12.5 }}
            onClick={() => {
              setIsPlaying(false);
              setScrubber(0);
              onSelectModule(moduleIndex + 1);
            }}
          >
            <span>Next</span>
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
