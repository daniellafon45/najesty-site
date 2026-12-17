import { useEffect, useState } from 'react';

const INTERVAL_MS = 4800;

type Slide = {
  src: string;
  alt: string;
};

type Props = {
  slides: Slide[];
  label: string;
  caption?: string;
};

export default function FounderCarousel({
  slides,
  label,
  caption,
}: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;

    function schedule() {
      window.clearInterval(timer);
      if (!reducedMotion.matches) {
        timer = window.setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
      }
    }

    schedule();
    reducedMotion.addEventListener('change', schedule);
    return () => {
      window.clearInterval(timer);
      reducedMotion.removeEventListener('change', schedule);
    };
  }, [count, paused]);

  if (!count) return null;

  return (
    <div
      className="founder-carousel"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="founder-carousel__frame">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`founder-carousel__slide${i === index ? ' is-active' : ''}`}
            aria-hidden={i !== index}
          >
            <img
              src={slide.src}
              alt={i === index ? slide.alt : ''}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </div>
        ))}
      </div>

      {caption && <p className="founder-carousel__caption">{caption}</p>}

      {count > 1 && (
        <div className="founder-carousel__dots" role="group" aria-label={label}>
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              className={`founder-carousel__dot${i === index ? ' is-active' : ''}`}
              aria-label={`${i + 1} / ${count}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
