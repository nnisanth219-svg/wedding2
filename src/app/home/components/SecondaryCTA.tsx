'use client';

import React, { useEffect, useRef, useState } from 'react';

const SecondaryCTA: React.FC = () => {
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
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 px-6 md:px-10 text-center"
      style={{ backgroundColor: '#F7F4EF' }}
      aria-label="Explore event stories and inquire"
    >
      {/* Warm divider top */}
      <div
        className="w-12 h-px mx-auto mb-12"
        style={{ backgroundColor: '#D4C5B5' }}
      />

      <div
        className={`transition-all duration-[1000ms] ${
          revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
        style={{ transitionDelay: '0.1s' }}
      >
        <p
          className="text-[10px] tracking-[0.3em] uppercase font-medium mb-5"
          style={{ color: '#C97B63' }}
        >
          Real celebrations
        </p>

        <h2
          className="font-serif italic font-light leading-tight mb-6 mx-auto max-w-2xl"
          style={{
            fontSize: 'clamp(1.7rem, 3.5vw, 3rem)',
            color: '#1A2332',
          }}
        >
          Discover how others
          <br />
          brought their vision to life.
        </h2>

        <p
          className="font-light max-w-md mx-auto leading-relaxed mb-10"
          style={{ color: '#4A5568', fontSize: '1.0625rem' }}
        >
          Complete event stories — from early preparations to the final toast —
          shared through the voices of hosts who remained present for every
          cherished moment.
        </p>
      </div>

      <div
        className={`flex flex-col sm:flex-row items-center justify-center gap-5 transition-all duration-[1000ms] ${
          revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        style={{ transitionDelay: '0.35s' }}
      >
        {/* Secondary CTA */}
        <a
          href="#stories"
          className="inline-flex items-center gap-3 px-10 py-4 text-xs font-medium tracking-[0.16em] uppercase border transition-all duration-400 hover:bg-ink hover:text-sand-light group rounded-sm"
          style={{
            borderColor: '#1A2332',
            color: '#1A2332',
          }}
          aria-label="Browse celebration stories"
        >
          Browse Celebration Stories
          <span className="transition-transform duration-400 group-hover:translate-x-1">
            →
          </span>
        </a>

        {/* Inquire link */}
        <a
          href="#inquire"
          className="text-xs font-medium tracking-[0.16em] uppercase border-b pb-0.5 transition-all duration-400 hover:border-coral"
          style={{ color: '#C97B63', borderColor: 'rgba(201, 123, 99, 0.35)' }}
          aria-label="Start planning conversation"
        >
          Begin Your Planning
        </a>
      </div>

      {/* Warm divider bottom */}
      <div
        className="w-12 h-px mx-auto mt-12"
        style={{ backgroundColor: '#D4C5B5' }}
      />
    </section>
  );
};

export default SecondaryCTA;