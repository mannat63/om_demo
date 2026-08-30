/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(${name}) / <alpha-value>)`

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Inter for body/data; Sora for display headings (premium pairing).
        sans: ['Inter', 'Noto Sans Devanagari', 'Noto Sans Gujarati', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Sora', 'Inter', 'Noto Sans Devanagari', 'Noto Sans Gujarati', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // ── Semantic, theme-switchable tokens (defined in index.css) ──
        canvas: v('--canvas'),
        surface: v('--surface'),
        'surface-2': v('--surface-2'),
        content: v('--content'),
        muted: v('--muted'),
        line: v('--line'),
        accent: v('--accent'),
        'accent-2': v('--accent-2'),
        'accent-fg': v('--accent-fg'),
        'accent-soft': v('--accent-soft'),
        gold: {
          DEFAULT: v('--gold'),
          soft: v('--gold-soft'),
        },
        status: {
          paid: v('--paid'),
          'paid-bg': v('--paid-bg'),
          upcoming: v('--upcoming'),
          'upcoming-bg': v('--upcoming-bg'),
          overdue: v('--overdue'),
          'overdue-bg': v('--overdue-bg'),
        },
        // ── Legacy aliases → mapped onto the accent/neutral tokens so older
        //    class usages (brand-*/gold-*/ink-*) stay on-theme without edits ──
        brand: {
          50: v('--accent-soft'), 100: v('--accent-soft'), 200: v('--accent-soft'),
          300: v('--accent'), 400: v('--accent'), 500: v('--accent'),
          600: v('--accent'), 700: v('--accent'), 800: v('--accent'),
          900: v('--accent'), 950: v('--accent'),
        },
        ink: {
          600: v('--surface-2'), 700: v('--surface-2'),
          800: v('--surface'), 900: v('--canvas'), 950: v('--canvas'),
        },
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        // Premium: soft, indigo-tinted depth
        card: '0 1px 2px 0 rgb(20 16 40 / 0.05), 0 6px 20px -12px rgb(30 20 70 / 0.15)',
        'card-hover': '0 2px 4px 0 rgb(20 16 40 / 0.06), 0 16px 40px -14px rgb(30 20 70 / 0.28)',
        glow: '0 0 0 1px rgb(var(--accent) / 0.25), 0 8px 24px -8px rgb(var(--accent) / 0.35)',
      },
      backgroundImage: {
        // Premium indigo/gold gradients
        'brand-gradient': `linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))`,
        'rail-gradient': `linear-gradient(180deg, rgb(var(--surface)), rgb(var(--surface-2)))`,
        'gold-gradient': `linear-gradient(135deg, rgb(var(--gold)), rgb(var(--gold-soft)))`,
      },
      keyframes: {
        'fade-in': { from: { opacity: 0, transform: 'translateY(4px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        'toast-in': { from: { opacity: 0, transform: 'translateX(16px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        'fade-up': { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'fade-up': 'fade-up 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'toast-in': 'toast-in 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
