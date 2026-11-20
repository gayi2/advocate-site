
import { useEffect, useState } from 'react';

export default function PhotoSlideshow({ slides = [], interval = 5000 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = slides.length;

  useEffect(() => {
    if (paused || count < 2) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, interval);

    return () => clearInterval(timer);
  }, [paused, count, interval]);

  useEffect(() => {
    if (index >= count) {
      setIndex(0);
    }
  }, [index, count]);

  if (count === 0) {
    return (
      <p className="slideshow-empty">
        No gallery images available.
      </p>
    );
  }

  const goPrev = () => {
    setIndex((current) => (current - 1 + count) % count);
  };

  const goNext = () => {
    setIndex((current) => (current + 1) % count);
  };

  return (
    <div
      className="slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="slides" aria-roledescription="carousel">

        {slides.map((slide, i) => (
          <figure
            key={slide.src || i}
            className={`slide ${i === index ? 'active' : ''}`}
            aria-hidden={i !== index}
          >
            <img
              src={slide.src}
              alt={slide.alt || 'Gallery image'}
            />

            {slide.caption && (
              <figcaption>{slide.caption}</figcaption>
            )}
          </figure>
        ))}

        {count > 1 && (
          <>
            <button
              className="slide-btn prev"
              onClick={goPrev}
              aria-label="Previous photo"
            >
              &#8249;
            </button>

            <button
              className="slide-btn next"
              onClick={goNext}
              aria-label="Next photo"
            >
              &#8250;
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="dots">
          {slides.map((slide, i) => (
            <button
              key={slide.src || i}
              className={`dot ${i === index ? 'active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
