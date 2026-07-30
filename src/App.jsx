import { useState, useEffect, useCallback, useRef } from 'react';
import { cities } from './data/scenes';
import Cover from './components/Cover';
import SceneView from './components/SceneView';
import DetailPanel from './components/DetailPanel';
import Navigation from './components/Navigation';
import './App.css';

export default function App() {
  const [currentCity, setCurrentCity] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeLandmark, setActiveLandmark] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [coverVisible, setCoverVisible] = useState(true);
  const sceneRef = useRef(null);
  const coverRef = useRef(null);

  const cityData = cities.find(c => c.id === currentCity);
  const slides = cityData?.slides || [];
  const currentSlideData = slides[currentSlide];

  // Preload all images
  useEffect(() => {
    cities.forEach(city => {
      city.slides.forEach(slide => {
        const img = new Image();
        img.src = slide.image;
      });
      Object.values(city.landmarks).forEach(lm => {
        const img = new Image();
        img.src = lm.closeUp;
      });
    });
  }, []);

  // Observe cover visibility for navigation fade
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setCoverVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (coverRef.current) obs.observe(coverRef.current);
    return () => obs.disconnect();
  }, []);

  // Auto-play slides
  useEffect(() => {
    if (!isPlaying || !cityData) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying, cityData, slides.length]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setActiveLandmark(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const selectCity = useCallback((cityId) => {
    setCurrentCity(cityId);
    setCurrentSlide(0);
    setActiveLandmark(null);
    setIsPlaying(true);
    setTimeout(() => {
      sceneRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = useCallback((idx) => {
    setCurrentSlide(idx);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const openLandmark = useCallback((landmarkId) => {
    setActiveLandmark(landmarkId);
    setIsPlaying(false);
  }, []);

  const closeLandmark = useCallback(() => {
    setActiveLandmark(null);
    setIsPlaying(true);
  }, []);

  const scrollToTop = useCallback(() => {
    coverRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <Navigation
        cities={cities}
        currentCity={currentCity}
        onSelectCity={selectCity}
        onLogoClick={scrollToTop}
        visible={!coverVisible}
      />
      <div className="app-wrapper">
        <section className="cover-section" ref={coverRef}>
          <Cover
            cities={cities}
            onSelectCity={selectCity}
          />
        </section>

        <section className="scene-section" ref={sceneRef}>
          <SceneView
            cityData={cityData}
            currentSlide={currentSlide}
            currentSlideData={currentSlideData}
            slides={slides}
            isPlaying={isPlaying}
            cities={cities}
            currentCity={currentCity}
            onSelectCity={selectCity}
            onPrevSlide={prevSlide}
            onNextSlide={nextSlide}
            onGoToSlide={goToSlide}
            onTogglePlay={togglePlay}
            onOpenLandmark={openLandmark}
          />
        </section>
      </div>

      {activeLandmark && cityData && (
        <DetailPanel
          landmark={cityData.landmarks[activeLandmark]}
          onClose={closeLandmark}
        />
      )}
    </>
  );
}
