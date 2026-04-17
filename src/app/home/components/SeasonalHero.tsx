'use client';

import React, { useState, useEffect } from 'react';

interface SeasonConfig {
  label: string;
  image: string;
  alt: string;
  tint: string;
}

const SEASONS: Record<string, SeasonConfig> = {
  spring: {
    label: 'Spring',
    image: 'https://picsum.photos/seed/spring/1920/1080',
    alt: 'Elegant garden venue with soft blooms and morning light',
    tint: 'rgba(201, 123, 99, 0.06)'
  },
  summer: {
    label: 'Summer',
    image: 'https://picsum.photos/seed/summer/1920/1080',
    alt: 'Sunlit outdoor reception space with natural light',
    tint: 'rgba(61, 90, 115, 0.05)'
  },
  autumn: {
    label: 'Autumn',
    image: 'https://picsum.photos/seed/autumn/1920/1080',
    alt: 'Warm golden tones surrounding an elegant gathering space',
    tint: 'rgba(201, 123, 99, 0.08)'
  },
  winter: {
    label: 'Winter',
    image: 'https://picsum.photos/seed/winter/1920/1080',
    alt: 'Elegant indoor venue with warm ambient glow',
    tint: 'rgba(26, 35, 50, 0.12)'
  }
};

function getSeason(): string {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'autumn';
  return 'winter';
}

const SeasonalHero: React.FC = () => {
  const [season] = useState<string>(getSeason());
  const config = SEASONS[season];

  return (
    <section
      id="top"
      className="hero-section"
      style={{ backgroundColor: '#2A3444' }}
      aria-label="Studio Merriment event planning — seasonal hero"
    >
      {/* Seasonal photograph */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={config.image}
        alt={config.alt}
        className="hero-image"
        fetchPriority="high"
      />

      {/* Gradient overlay */}
      <div className="hero-overlay" />

      {/* Season tint (subtle) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundColor: config.tint }}
      />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-end pb-20 md:pb-28 px-6 text-center">
        {/* Season indicator — top right */}
        <div className="absolute top-24 right-8 md:right-12">
          <span className="timestamp-badge text-sand-light/50 tracking-widest-plus">
            {config.label} 2026
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="hero-headline animate-hero-headline text-sand-light max-w-3xl"
          style={{
            fontSize: 'clamp(2.4rem, 5.5vw, 5rem)',
            lineHeight: '1.1',
            fontWeight: 400,
          }}
        >
          Gather beautifully.
          <br />
          <span style={{ fontWeight: 400 }}>Celebrate fully.</span>
        </h1>

        {/* Sub-descriptor */}
        <p className="animate-hero-sub mt-5 text-sand-light/65 font-light text-sm md:text-base tracking-[0.1em] uppercase max-w-md">
          Event design & coordination for meaningful moments
        </p>

        {/* Subtle CTA link */}
        <a
          href="#inquire"
          id="inquire"
          className="animate-hero-cta mt-8 text-sand-light/80 border-b border-sand-light/30 pb-0.5 text-xs tracking-[0.2em] uppercase font-medium hover:text-sand-light hover:border-sand-light/70 transition-all duration-400"
          aria-label="Begin planning your celebration"
        >
          Begin Your Planning
        </a>

        {/* Scroll hint */}
        <div className="animate-hero-cta absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-sand-light text-[9px] tracking-[0.3em] uppercase font-medium">
            Scroll
          </span>
          <div className="w-px h-8 bg-sand-light/50 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default SeasonalHero;