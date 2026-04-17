'use client';

import React, { useEffect, useRef, useState } from 'react';

const PrimaryCTA: React.FC = () => {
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
      className="relative overflow-hidden"
      style={{ backgroundColor: '#F7F4EF' }}
      aria-label="Begin planning call to action"
    >
      {/* Decorative background warm band */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #F2EBE2 0%, #F7F4EF 50%, #EDE8E0 100%)',
        }}
      />

      {/* Subtle top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ backgroundColor: '#D4C5B5' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center">
        {/* Label */}
        <p
          className={`text-[10px] tracking-[0.3em] uppercase font-medium mb-6 transition-all duration-700 ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ color: '#C97B63', transitionDelay: '0.1s' }}
        >
          Your celebration awaits
        </p>

        {/* Serif headline */}
        <h2
          className={`font-serif italic font-light leading-tight mb-6 transition-all duration-[1000ms] ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
            color: '#1A2332',
            transitionDelay: '0.25s',
          }}
        >
          The occasion you've envisioned
          <br />
          <span style={{ color: '#3D5A73' }}>deserves thoughtful care.</span>
        </h2>

        {/* Body */}
        <p
          className={`text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed mb-12 transition-all duration-[1000ms] ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ color: '#4A5568', transitionDelay: '0.4s' }}
        >
          From the first guest arrival to the final farewell, we manage every
          detail — so you can remain present with the people who matter most.
        </p>

        {/* Primary CTA button */}
        <div
          className={`transition-all duration-[1000ms] ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.55s' }}
        >
          <a
            href="#inquire"
            className="inline-flex items-center justify-center gap-3 cta-coral px-12 py-5 text-sm font-medium tracking-[0.16em] uppercase transition-all duration-500 hover:gap-5 group rounded-sm"
            style={{ letterSpacing: '0.16em' }}
            aria-label="Begin planning your celebration"
          >
            Start a Conversation
            <span className="transition-transform duration-400 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Fine print */}
        <p
          className={`mt-6 text-xs font-light tracking-wide transition-all duration-700 ${
            revealed ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ color: '#6B7280', transitionDelay: '0.7s' }}
        >
          Complimentary consultation — no commitment required
        </p>
      </div>

      {/* Subtle bottom divider */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ backgroundColor: '#D4C5B5' }}
      />
    </section>
  );
};

export default PrimaryCTA;