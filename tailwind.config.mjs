import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#0F1115',
        surface: '#161920',
        border: '#262A34',
        ink: '#E2E8F0',
        muted: '#94A3B8',
        amber: '#D97706',
      },
      fontFamily: {
        serif: ['Merriweather', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [typography],
};
