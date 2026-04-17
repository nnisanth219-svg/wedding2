/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // New sophisticated palette: Deep navy + warm sand/coral
        sand: {
          DEFAULT: '#F7F4EF',
          dark: '#EDE8E0',
          light: '#FDFCF9',
        },
        ink: {
          DEFAULT: '#1A2332',
          light: '#2A3444',
          muted: '#4A5568',
        },
        coral: {
          DEFAULT: '#C97B63',
          light: '#D9917A',
          dark: '#B56A52',
        },
        sea: {
          DEFAULT: '#3D5A73',
          light: '#4D6A83',
          muted: '#5D7A93',
        },
        warm: {
          DEFAULT: '#E8DDD0',
          light: '#F2EBE2',
          dark: '#D4C5B5',
        },
        mist: '#F9F8F6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.8rem, 6vw, 5.5rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.2rem, 4.5vw, 4rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.6rem, 3vw, 2.6rem)', { lineHeight: '1.18' }],
        'caption-lg': ['clamp(1.05rem, 1.8vw, 1.35rem)', { lineHeight: '1.6' }],
      },
      letterSpacing: {
        'widest-plus': '0.2em',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-soft': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '1200': '1200ms',
        '1800': '1800ms',
        '400': '400ms',
      },
      backdropBlur: {
        xs: '4px',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'fade-in': 'fadeIn 1.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};