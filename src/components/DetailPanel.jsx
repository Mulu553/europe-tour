import { useEffect } from 'react';
import './DetailPanel.css';

export default function DetailPanel({ landmark, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!landmark) return null;

  return (
    <div className="detail-overlay" onClick={onClose}>
      {/* Close-up background */}
      <div className="detail-bg">
        <img src={landmark.closeUp} alt="" className="detail-bg-img" />
        <div className="detail-bg-gradient" />
      </div>

      {/* Glass card */}
      <div className="detail-card" onClick={e => e.stopPropagation()}>
        <button className="detail-close" onClick={onClose} aria-label="Close">
          <span className="detail-close-icon">+</span>
        </button>

        <div className="detail-card-content">
          <span className="detail-year">{landmark.year}</span>
          <h2 className="detail-name">
            {landmark.name}
            <span className="detail-cn">{landmark.cn}</span>
          </h2>
          <p className="detail-description">{landmark.description}</p>
          <div className="detail-fact">
            <span className="detail-fact-label">Did you know</span>
            <span className="detail-fact-text">{landmark.fact}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
