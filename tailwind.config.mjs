import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'var(--color-obsidian)',
        charcoal: 'var(--color-obsidian)',
        slate: 'var(--color-slate)',
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        ivory: 'var(--color-ivory)',
        ink: 'var(--color-ivory)',
        steel: 'var(--color-steel)',
        muted: 'var(--color-steel)',
        gold: 'var(--color-muted-gold)',
        amber: 'var(--color-muted-gold)',
      },
      fontFamily: {
        serif: ['Merriweather', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [typography],
};
