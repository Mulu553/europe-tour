import { useState, useEffect, useRef } from 'react';
import Hotspot from './Hotspot';
import CarouselControls from './CarouselControls';
import './SceneView.css';

export default function SceneView({
  cityData,
  currentSlide,
  currentSlideData,
  slides,
  isPlaying,
  cities,
  currentCity,
  onSelectCity,
  onPrevSlide,
  onNextSlide,
  onGoToSlide,
  onTogglePlay,
  onOpenLandmark,
}) {
  const [prevSlide, setPrevSlide] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const slideTimer = useRef(null);

  useEffect(() => {
    if (!currentSlideData) return;
    setPrevSlide(currentSlideData);
    setTransitioning(true);
    if (slideTimer.current) clearTimeout(slideTimer.current);
    slideTimer.current = setTimeout(() => {
      setTransitioning(false);
    }, 750);
    return () => {
      if (slideTimer.current) clearTimeout(slideTimer.current);
    };
  }, [currentSlideData]);

  if (!cityData || !currentSlideData) {
    return (
      <div className="scene-view scene-placeholder">
        <div className="scene-placeholder-content">
          <h2 className="scene-placeholder-title">Select a destination</h2>
          <p className="scene-placeholder-cn">请选择一个目的地开始探索</p>
          <div className="scene-quick-nav">
            {cities.map(city => (
              <button
                key={city.id}
                className="scene-quick-btn"
                onClick={() => onSelectCity(city.id)}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="scene-view">
      {/* Background slides */}
      <div className="scene-bg-layer">
        {prevSlide && transitioning && (
          <div className="scene-bg leaving">
            <img src={prevSlide.image} alt="" className="scene-bg-img" />
          </div>
        )}
        <div className={`scene-bg ${transitioning ? 'entering' : 'active'}`}>
          <img src={currentSlideData.image} alt="" className="scene-bg-img" />
        </div>
        <div className="scene-gradient" />
      </div>

      {/* Hotspots */}
      <div className="scene-hotspots">
        {currentSlideData.hotspots.map(hotspot => (
          <Hotspot
            key={hotspot.id}
            x={hotspot.x}
            y={hotspot.y}
            label={hotspot.label}
            onClick={() => onOpenLandmark(hotspot.id)}
          />
        ))}
      </div>

      {/* Scene info card */}
      <div className="scene-info" key={currentSlide}>
        <span className="scene-info-caption">{cityData.caption}</span>
        <h2 className="scene-info-city">
          {cityData.name}
          <span className="scene-info-cn">{cityData.cn}</span>
        </h2>
        <p className="scene-info-tagline">{currentSlideData.caption}</p>
      </div>

      {/* Right side city selector */}
      <div className="scene-city-nav">
        {cities.map(city => (
          <button
            key={city.id}
            className={`scene-city-dot ${city.id === currentCity ? 'active' : ''}`}
            onClick={() => onSelectCity(city.id)}
            title={city.name}
          >
            <span className="scene-city-dot-label">{city.name}</span>
          </button>
        ))}
      </div>

      {/* Carousel controls */}
      <CarouselControls
        total={slides.length}
        current={currentSlide}
        isPlaying={isPlaying}
        onPrev={onPrevSlide}
        onNext={onNextSlide}
        onGoTo={onGoToSlide}
        onTogglePlay={onTogglePlay}
      />
    </div>
  );
}
