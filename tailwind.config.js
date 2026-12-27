/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-32px)' } },
        scan: { '0%': { top: '0%' }, '100%': { top: '100%' } },
        shimmer: { '0%': { backgroundPosition: '0% 50%' }, '100%': { backgroundPosition: '200% 50%' } },
      },
      animation: { float: 'float 8s ease-in-out infinite', scan: 'scan 3.5s linear infinite', shimmer: 'shimmer 6s linear infinite', 'spin-slow': 'spin 6s linear infinite' },
      colors: { accent: '#4da3ff', accentDark: '#1d4ed8' },
      fontFamily: {
        // Inter has no Khmer glyphs, so the browser falls back to Noto Sans Khmer
        sans: ['Inter', '"Noto Sans Khmer"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Noto Sans Khmer"', 'monospace'],
      },
    },
  },
}
