'use client';

import React, { useEffect, useRef, useState } from 'react';

const CoordinatorIntro: React.FC = () => {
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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 md:py-36 px-6 md:px-10"
      style={{ backgroundColor: '#1A2332' }}
      aria-label="About the team"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Photo */}
        <div
          className={`relative transition-all duration-[1200ms] ${
            revealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}
          style={{ transitionDelay: '0.1s' }}
        >
          <div className="relative overflow-hidden rounded-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://picsum.photos/seed/planner/800/1067"
              alt="Event planner reviewing details at an elegant workspace with soft natural light"
              className="w-full aspect-[3/4] object-cover"
            />

            {/* Coral tint overlay on hover */}
            <div
              className="absolute inset-0 opacity-0 hover:opacity-10 transition-opacity duration-700"
              style={{ backgroundColor: '#C97B63' }}
            />
          </div>

          {/* Floating quote card */}
          <div className="absolute -bottom-8 -right-4 md:-right-10 glass-card-light p-6 max-w-[220px] rounded-sm">
            <p
              className="font-serif italic text-ink font-light leading-snug"
              style={{ fontSize: '0.95rem' }}
            >
              "We have orchestrated hundreds of celebrations. Each one tells its own story."
            </p>
            <p className="mt-3 text-[10px] tracking-[0.18em] uppercase text-sea font-medium">
              — Margot Williams, Lead Planner
            </p>
          </div>
        </div>

        {/* Text */}
        <div
          className={`transition-all duration-[1200ms] ${
            revealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}
          style={{ transitionDelay: '0.3s' }}
        >
          <p
            className="text-[10px] tracking-[0.3em] uppercase font-medium mb-6"
            style={{ color: '#C97B63' }}
          >
            The team behind the magic
          </p>

          <h2
            className="font-serif italic font-light leading-tight mb-8"
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
              color: '#F7F4EF',
            }}
          >
            We've designed celebrations
            <br />
            across every season.
            <br />
            <span style={{ color: '#E8DDD0' }}>Yours will be unforgettable.</span>
          </h2>

          <p
            className="font-light leading-relaxed mb-6"
            style={{ color: '#A89888', fontSize: '1.0625rem' }}
          >
            Studio Merriment was founded for hosts who want their gatherings to
            feel effortless and deeply personal. From intimate dinners to grand
            celebrations, we translate your vision into seamless experiences.
          </p>

          <p
            className="font-light leading-relaxed mb-10"
            style={{ color: '#A89888', fontSize: '1.0625rem' }}
          >
            We arrive early, anticipate every need, and remain until the final
            detail is complete. Throughout, you remain fully present with your guests.
          </p>

          {/* Metrics */}
          <div
            className="grid grid-cols-3 gap-6 py-8 border-t border-b"
            style={{ borderColor: 'rgba(232, 221, 208, 0.12)' }}
          >
            {[
              { value: '150+', label: 'Events Curated' },
              { value: '12 yrs', label: 'Collective Experience' },
              { value: '98%', label: 'Client Referrals' },
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p
                  className="font-serif italic font-light"
                  style={{
                    fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                    color: '#F7F4EF',
                  }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-[10px] tracking-[0.14em] uppercase font-medium mt-1"
                  style={{ color: '#5D7A93' }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoordinatorIntro;