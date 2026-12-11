/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          bg: '#FAF8F4',
          card: '#FFFFFF',
          pill: '#F7F2E9',
        },
        champagne: {
          DEFAULT: '#C6A368',
          hover: '#B59155',
          border: '#E5D7BE',
          soft: '#EFE5D3',
        },
        espresso: {
          DEFAULT: '#2B241D',
          muted: '#6E655B',
          subtle: '#8F867B',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
