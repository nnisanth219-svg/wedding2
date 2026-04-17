'use client';

import React, { useEffect, useRef, useState } from 'react';

const TestimonialPull: React.FC = () => {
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
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-20 md:py-28 px-6 md:px-10"
      style={{ backgroundColor: '#EDE8E0' }}
      aria-label="Testimonial"
    >
      <div
        className={`max-w-3xl mx-auto text-center transition-all duration-[1200ms] ${
          revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Decorative mark */}
        <div
          className="font-serif italic text-6xl leading-none mb-6 select-none"
          style={{ color: '#D4C5B5' }}
          aria-hidden="true"
        >
          "
        </div>

        <blockquote>
          <p
            className="font-serif italic font-light leading-relaxed mb-8"
            style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 1.75rem)',
              color: '#1A2332',
            }}
          >
            I never once worried about the schedule, the vendors, or whether
            the flowers would arrive on time. I simply laughed with my family,
            danced with old friends, and soaked in every minute.
          </p>
        </blockquote>

        <div
          className="w-8 h-px mx-auto mb-5"
          style={{ backgroundColor: '#D4C5B5' }}
        />

        <p
          className="text-[10px] tracking-[0.24em] uppercase font-medium"
          style={{ color: '#3D5A73' }}
        >
          Eleanor & David Chen — March 2026
        </p>
      </div>
    </section>
  );
};

export default TestimonialPull;