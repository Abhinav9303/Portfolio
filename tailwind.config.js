/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        md: '2rem',
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        stoneHero: '#d8d8d5',
        obsidian: '#0b0b0d',
        autumn: {
          300: '#f5b971',
          400: '#e88b47',
          500: '#d95d39',
          600: '#b83b2b',
        },
      },
    },
  },
  plugins: [],
};
