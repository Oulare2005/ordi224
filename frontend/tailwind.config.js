/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#fafafa',
          100: '#f0f0f0',
          200: '#d4d4d4',
          300: '#a3a3a3',
          400: '#737373',
          500: '#525252',
          600: '#404040',
          700: '#2d2d2d',
          800: '#1c1c1c',
          900: '#111111',
        },
        surface: '#f7f7f7',
        dark:    '#111111',
        muted:   '#737373',
        accent:  '#1d4ed8',
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-50%)' } },
        fadeIn:  { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        fadeIn:  'fadeIn 0.25s ease forwards',
      },
      boxShadow: {
        'sm':   '0 1px 3px rgba(0,0,0,0.08)',
        'md':   '0 4px 16px rgba(0,0,0,0.08)',
        'lg':   '0 8px 32px rgba(0,0,0,0.10)',
        'card': '0 2px 12px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
}
