import './Navigation.css';

export default function Navigation({ cities, currentCity, onSelectCity, onLogoClick, visible }) {
  return (
    <nav className={`nav ${visible ? 'nav-visible' : ''}`}>
      <button className="nav-logo" onClick={onLogoClick}>
        <span className="nav-logo-text">Grand Tour</span>
        <span className="nav-logo-cn">欧洲之旅</span>
      </button>

      <div className="nav-links">
        {cities.map(city => (
          <button
            key={city.id}
            className={`nav-link ${city.id === currentCity ? 'active' : ''}`}
            onClick={() => onSelectCity(city.id)}
          >
            {city.name}
          </button>
        ))}
      </div>
    </nav>
  );
}
