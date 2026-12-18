/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f1f0ff', 100: '#e4e2ff', 200: '#cbc6ff', 300: '#a99fff', 400: '#8a78ff',
          500: '#6d54f5', 600: '#5b3be0', 700: '#4c2fc0', 800: '#3e2899', 900: '#2f1f73',
        },
        ink: { 900: '#0f172a', 700: '#334155', 500: '#64748b', 300: '#cbd5e1' },
        canvas: '#f6f7fb',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,.04), 0 4px 16px -6px rgba(15,23,42,.08)',
      },
    },
  },
  plugins: [],
}
