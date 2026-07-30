import './Hotspot.css';

export default function Hotspot({ x, y, label, onClick }) {
  return (
    <button
      className="hotspot"
      style={{ left: `${x}%`, top: `${y}%` }}
      onClick={onClick}
      aria-label={label}
    >
      <span className="hotspot-ring" />
      <span className="hotspot-dot" />
      <span className="hotspot-label">{label}</span>
    </button>
  );
}
