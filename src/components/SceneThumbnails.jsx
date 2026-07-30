import React from 'react';
import './SceneThumbnails.css';

/**
 * Semi-transparent thumbnail strip — top-right corner
 * Shows all slides for the current city; active slide highlighted
 */
export default function SceneThumbnails({
  slides,        // array of { image, label }
  current,       // active index
  onSelect,      // (idx) => void
}) {
  if (!slides || slides.length <= 1) return null;

  return (
    <div className="st">
      {slides.map((s, i) => (
        <button
          key={i}
          className={`st-item${i === current ? ' active' : ''}`}
          onClick={() => onSelect(i)}
          aria-label={s.label}
        >
          <img className="st-img" src={s.image} alt={s.label} loading="lazy" />
          <span className="st-label">{s.label}</span>
        </button>
      ))}
    </div>
  );
}
