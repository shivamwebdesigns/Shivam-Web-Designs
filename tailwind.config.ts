import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#000000',
        foreground: '#FFFFFF',
        chess: {
          black: '#000000',
          deep: '#080808',
          charcoal: '#111111',
          darkGrey: '#1C1C1C',
          mediumGrey: '#777777',
          lightGrey: '#D0D0D0',
          white: '#FFFFFF',
          softWhite: '#F5F5F5',
        },
        surface: {
          DEFAULT: '#080808',
          card: '#111111',
          elevated: '#1C1C1C',
          border: 'rgba(255,255,255,0.10)',
          borderHover: 'rgba(255,255,255,0.24)',
        },
        muted: {
          DEFAULT: '#777777',
          foreground: '#D0D0D0',
          border: '#1C1C1C',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Cormorant Garamond', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.025em',
      },
      transitionTimingFunction: {
        strategic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
