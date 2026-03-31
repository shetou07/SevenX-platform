import type { Config } from 'tailwindcss';

const colors = {
  brand: {
    50: '#eef2ff',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
  },
  surface: {
    DEFAULT: '#0A0F1E',
    card: '#0F172A',
    elevated: '#1E293B',
    border: '#1E293B',
  },
  accent: {
    green: '#10B981',
    amber: '#F59E0B',
    red: '#EF4444',
  },
};

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors,
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular'],
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

export default config;

