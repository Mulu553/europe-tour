import { coverBackground } from '../data/scenes';
import './Cover.css';

export default function Cover({ cities, onSelectCity }) {
  return (
    <div className="cover">
      <div className="cover-bg">
        <img
          src={coverBackground}
          alt=""
          className="cover-bg-img"
        />
        <div className="cover-gradient" />
      </div>

      <div className="cover-content">
        <div className="cover-header">
          <h1 className="cover-title">
            <span className="cover-title-line">European</span>
            <span className="cover-title-line accent">Grand Tour</span>
          </h1>
          <p className="cover-subtitle">
            Four cities. Twelve scenes. One unforgettable journey through the
            <span className="cover-subtitle-cn"> 穿越欧洲之心</span>
          </p>
        </div>

        <div className="cover-city-grid">
          {cities.map((city, i) => (
            <button
              key={city.id}
              className="cover-city-card"
              onClick={() => onSelectCity(city.id)}
              style={{ animationDelay: `${0.3 + i * 0.12}s` }}
            >
              <span className="cover-city-index">0{i + 1}</span>
              <span className="cover-city-name">{city.name}</span>
              <span className="cover-city-subtitle">{city.subtitle}</span>
              <span className="cover-city-cn">{city.cn}</span>
            </button>
          ))}
        </div>

        <div className="cover-scroll-hint" aria-hidden="true">
          <span className="cover-scroll-text">Scroll to explore</span>
          <div className="cover-scroll-mouse">
            <div className="cover-scroll-wheel" />
          </div>
        </div>
      </div>
    </div>
  );
}
