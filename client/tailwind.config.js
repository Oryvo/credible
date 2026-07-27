/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f1f6ff',
          100: '#e2edff',
          500: '#1f6fff',
          600: '#1457d3',
          700: '#1247aa'
        },
        slate: {
          950: '#07111f'
        }
      },
      boxShadow: {
        soft: '0 20px 45px -20px rgba(31,111,255,0.35)'
      }
    }
  },
  plugins: []
};
