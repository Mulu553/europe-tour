import { useRef, useEffect } from 'react';
import './CarouselControls.css';

export default function CarouselControls({
  total,
  current,
  isPlaying,
  onPrev,
  onNext,
  onGoTo,
  onTogglePlay,
}) {
  const progressRefs = useRef([]);

  // RAF-driven progress bars
  useEffect(() => {
    if (!isPlaying) return;
    const startTime = performance.now();
    const duration = 6000;
    let raf;

    const tick = (now) => {
      const elapsed = (now - startTime) % duration;
      const progress = elapsed / duration;

      // Fill bars: all before current are full, current fills up
      progressRefs.current.forEach((bar, i) => {
        if (!bar) return;
        if (i < current) {
          bar.style.transform = 'scaleX(1)';
          bar.style.transition = 'none';
        } else if (i === current) {
          bar.style.transform = `scaleX(${progress})`;
          bar.style.transition = 'none';
        } else {
          bar.style.transform = 'scaleX(0)';
          bar.style.transition = 'none';
        }
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, current, total]);

  // Reset bars when slide changes manually
  useEffect(() => {
    if (!isPlaying) {
      progressRefs.current.forEach((bar, i) => {
        if (!bar) return;
        if (i < current) {
          bar.style.transform = 'scaleX(1)';
        } else if (i === current) {
          bar.style.transform = 'scaleX(0)';
        } else {
          bar.style.transform = 'scaleX(0)';
        }
      });
    }
  }, [current, isPlaying]);

  return (
    <div className="carousel">
      {/* Progress bars */}
      <div className="carousel-progress">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            className="carousel-progress-track"
            onClick={() => onGoTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          >
            <span
              className={`carousel-progress-fill ${i === current ? 'active' : ''}`}
              ref={el => (progressRefs.current[i] = el)}
            />
          </button>
        ))}
      </div>

      {/* Controls row */}
      <div className="carousel-controls">
        <button className="carousel-btn" onClick={onPrev} aria-label="Previous slide">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <button className="carousel-btn carousel-btn-play" onClick={onTogglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? (
            <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
              <rect x="0" y="0" width="3" height="12" rx="0.5" fill="currentColor"/>
              <rect x="7" y="0" width="3" height="12" rx="0.5" fill="currentColor"/>
            </svg>
          ) : (
            <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
              <path d="M0 0l10 6-10 6V0z" fill="currentColor"/>
            </svg>
          )}
        </button>

        <button className="carousel-btn" onClick={onNext} aria-label="Next slide">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <span className="carousel-counter">
          <span className="carousel-counter-current">
            {String(current + 1).padStart(2, '0')}
          </span>
          <span className="carousel-counter-sep"> / </span>
          <span className="carousel-counter-total">
            {String(total).padStart(2, '0')}
          </span>
        </span>
      </div>
    </div>
  );
}
