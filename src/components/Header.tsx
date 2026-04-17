'use client';

import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-sand/92 backdrop-blur-md border-b border-warm-dark/30 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#top"
          className="flex items-center gap-2 group"
          aria-label="Studio Merriment — return to top"
        >
          <span
            className={`font-serif text-xl tracking-tight transition-colors duration-500 ${
              scrolled ? 'text-ink' : 'text-sand-light'
            }`}
          >
            Studio Merriment
          </span>
        </a>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex items-center gap-10" aria-label="Primary navigation">
          {[
            { label: 'Approach', href: '#approach' },
            { label: 'Process', href: '#process' },
            { label: 'Stories', href: '#stories' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
                scrolled
                  ? 'text-ink/60 hover:text-coral'
                  : 'text-sand-light/75 hover:text-sand-light'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#inquire"
          className={`hidden md:inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 ${
            scrolled
              ? 'text-coral border-b border-coral/40 hover:border-coral pb-0.5'
              : 'text-sand-light/85 border-b border-sand-light/30 hover:border-sand-light/70 pb-0.5'
          }`}
        >
          Start a Conversation
        </a>
      </div>
    </header>
  );
};

export default Header;