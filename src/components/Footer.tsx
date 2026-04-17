import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-warm-dark/35 bg-sand py-12 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Logo + tagline */}
        <div className="flex flex-col items-center md:items-start gap-1.5">
          <span className="font-serif text-lg tracking-tight text-ink">
            Studio Merriment
          </span>
          <p className="font-serif italic text-sea text-sm font-light">
            Celebrations, thoughtfully arranged.
          </p>
        </div>

        {/* Center: Links */}
        <nav
          className="flex flex-wrap justify-center gap-7 text-xs font-medium tracking-[0.14em] uppercase text-ink/45"
          aria-label="Footer navigation"
        >
          {[
            { label: 'Process', href: '#process' },
            { label: 'Stories', href: '#stories' },
            { label: 'Inquire', href: '#inquire' },
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-coral transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Copyright */}
        <p className="text-xs text-ink/30 tracking-wide font-light">
          © {currentYear} Studio Merriment
        </p>
      </div>
    </footer>
  );
};

export default Footer;