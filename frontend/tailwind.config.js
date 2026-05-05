/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#07111f',
        mist: '#dce8f7',
        cyanline: '#62e6ff',
        violetline: '#b489ff',
        coral: '#ff8b7b'
      },
      boxShadow: {
        glow: '0 0 35px rgba(98, 230, 255, 0.18)',
        neumorph: '8px 8px 20px rgba(2, 8, 23, 0.32), -8px -8px 20px rgba(255, 255, 255, 0.04)'
      }
    }
  },
  plugins: []
};

