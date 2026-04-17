'use client';

import React, { useEffect, useRef, useState } from 'react';

interface StorySectionProps {
  id?: string;
  time: string;
  caption: string;
  subCaption?: string;
  image: string;
  imageAlt: string;
  /** Align caption: left (default) or right */
  align?: 'left' | 'right';
  /** Optional decorative label above caption */
  label?: string;
}

const StorySection: React.FC<StorySectionProps> = ({
  id,
  time,
  caption,
  subCaption,
  image,
  imageAlt,
  align = 'left',
  label,
}) => {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isRight = align === 'right';

  return (
    <section
      id={id}
      ref={ref}
      className="story-section"
      aria-label={`${time} — ${label ?? ''}`}
    >
      {/* Full-bleed photograph */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt={imageAlt}
        className="story-image"
        loading="lazy"
        decoding="async"
      />

      {/* Gradient overlay */}
      <div className="story-overlay-gradient" />

      {/* Content — bottom of section */}
      <div
        className={`relative z-10 w-full px-8 md:px-16 lg:px-24 pb-14 md:pb-20 flex ${
          isRight ? 'justify-end' : 'justify-start'
        }`}
      >
        <div
          className={`max-w-lg ${
            revealed ? 'reveal-up revealed' : 'reveal-up'
          }`}
          style={{
            animationDelay: revealed ? '0.1s' : undefined,
          }}
        >
          {/* Timestamp badge */}
          <div className="glass-card inline-flex items-center gap-3 px-4 py-2 rounded-full mb-5">
            <span
              className="block w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: '#C97B63' }}
            />
            <span className="timestamp-badge text-sand-light/80 tracking-[0.2em]">
              {time}
            </span>
          </div>

          {/* Optional label */}
          {label && (
            <p className="text-sand-light/45 text-[10px] tracking-[0.26em] uppercase font-medium mb-3">
              {label}
            </p>
          )}

          {/* Italic caption */}
          <p
            className="story-caption text-sand-light"
            style={{
              fontSize: 'clamp(1.05rem, 2vw, 1.4rem)',
              fontWeight: 400,
            }}
          >
            {caption}
          </p>

          {/* Sub-caption */}
          {subCaption && (
            <p className="mt-3 text-sand-light/50 text-sm font-light leading-relaxed">
              {subCaption}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default StorySection;