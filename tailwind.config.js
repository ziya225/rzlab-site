import defaultTheme from 'tailwindcss/defaultTheme'
import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0F172A',
          accent: '#00BFA6',
          secondary: '#FFB86B',
          light: '#F7F9FB',
          gray: {
            50: '#F8FAFC',
            100: '#EEF2F6',
            200: '#E2E8F0',
            300: '#CBD5F5',
            400: '#94A3B8',
            500: '#64748B',
            600: '#475569',
            700: '#334155',
            800: '#1E293B',
            900: '#0F172A',
          },
        },
      },
      fontFamily: {
        sans: ['"Inter"', ...defaultTheme.fontFamily.sans],
        display: ['"Playfair Display"', ...defaultTheme.fontFamily.serif],
      },
      boxShadow: {
        card: '0 20px 45px rgba(15, 23, 42, 0.1)',
        subtle: '0 12px 30px rgba(15, 23, 42, 0.08)',
      },
      animation: {
        'fade-up': 'fadeUp 0.35s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [forms, typography],
}
