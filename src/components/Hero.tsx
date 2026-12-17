import { useEffect, useRef, useState } from 'react';
import type { HomeContent } from '../data/home';
import type { HeroSlide, Locale } from '../data/types';

const IMAGE_INTERVAL_MS = 6500;
const VIDEO_FALLBACK_MS = 16000;

type Props = {
  slides: Pick<HeroSlide, 'id' | 'title' | 'image' | 'mobileImage' | 'video'>[];
  copy: HomeContent['hero'];
  locale: Locale;
  primaryHref: string;
  secondaryHref: string;
};

export default function Hero({ slides, copy, locale, primaryHref, secondaryHref }: Props) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failedIndex, setFailedIndex] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isFrench = locale === 'fr';

  const active = slides[index];
  const showsVideo = Boolean(active.video) && failedIndex !== index && !reducedMotion;
  const auto = !reducedMotion && !hovered && !focused;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!auto || showsVideo || slides.length < 2) return;
    const id = window.setTimeout(() => setIndex((current) => (current + 1) % slides.length), IMAGE_INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [auto, showsVideo, index, slides.length]);

  useEffect(() => {
    const video = videoRef.current;
    if (!showsVideo || !video) return;

    let disposed = false;
    let timeout = 0;
    const advance = () => {
      if (disposed) return;
      disposed = true;
      setIndex((current) => (current + 1) % slides.length);
    };
    const fail = () => {
      if (disposed) return;
      disposed = true;
      setFailedIndex(index);
    };
    const armTimeout = () => {
      window.clearTimeout(timeout);
      const remaining = video.duration - video.currentTime;
      timeout = window.setTimeout(advance,
        Number.isFinite(remaining) && remaining > 0 ? remaining * 1000 + 2000 : VIDEO_FALLBACK_MS);
    };

    video.addEventListener('ended', advance);
    video.addEventListener('error', fail);
    video.addEventListener('playing', armTimeout);
    armTimeout();
    video.play().catch((error: unknown) => {
      if ((error as { name?: string } | null)?.name !== 'AbortError') fail();
    });

    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      video.removeEventListener('ended', advance);
      video.removeEventListener('error', fail);
      video.removeEventListener('playing', armTimeout);
      video.pause();
    };
  }, [showsVideo, index, slides.length]);

  return (
    <section
      id="hero"
      className={`home-hero${showsVideo ? ' home-hero--video' : ''}`}
      aria-labelledby="home-title"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false); }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div className="home-hero__slides">
        {slides.map((slide, position) => {
          const isActive = position === index;
          return (
            <div
              key={slide.id}
              className={`home-hero__image${isActive ? ' is-active' : ''}`}
              aria-hidden="true"
            >
              {slide.image && (
                <picture>
                  {slide.mobileImage && (
                    <source media="(max-width: 639px) and (orientation: portrait)" srcSet={slide.mobileImage} />
                  )}
                  <img
                    src={slide.image}
                    alt=""
                    width={1920}
                    height={1080}
                    loading={position === 0 ? 'eager' : 'lazy'}
                    decoding={position === 0 ? 'sync' : 'async'}
                    fetchPriority={position === 0 ? 'high' : 'low'}
                  />
                </picture>
              )}
              {isActive && showsVideo && slide.video && (
                <video ref={videoRef} src={slide.video} poster={slide.image} muted playsInline preload="none" />
              )}
            </div>
          );
        })}
      </div>

      <div className="home-shell home-hero__copy">
        <div className="home-hero__content">
          <p className="home-kicker">{copy.eyebrow}</p>
          <h1 id="home-title">{copy.title}</h1>
          <p className="home-hero__intro">{copy.body}</p>
          <div className="home-actions">
            <a className="home-button home-button--light" href={primaryHref}>{copy.primary}</a>
            <a className="home-button home-button--outline" href={secondaryHref}>{copy.secondary}</a>
          </div>
          <p className="home-hero__location">{copy.location}</p>
        </div>
        <div className="home-hero__controls" role="group" aria-label={isFrench ? 'Images de l’accueil' : 'Homepage images'}>
          {slides.map((slide, position) => (
            <button
              key={slide.id}
              className="home-hero__dot"
              type="button"
              aria-label={`${position + 1}. ${slide.title}`}
              aria-pressed={position === index}
              onClick={() => setIndex(position)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
