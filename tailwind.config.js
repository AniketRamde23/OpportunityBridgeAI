/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      colors: {
        brand: {
          primary: '#4F46E5',
          accent: '#10B981',
          warning: '#F59E0B',
          danger: '#F43F5E',
          bg: '#F8FAFC',
          text: '#1E293B',
          muted: '#64748B'
        }
      },
      keyframes: {
        pulseBorder: {
          '0%, 100%': { borderColor: '#4F46E5' },
          '50%': { borderColor: '#818cf8' }
        }
      }
    }
  },
  plugins: []
}
