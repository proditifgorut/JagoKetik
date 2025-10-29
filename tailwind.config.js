/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#1a202c',
          card: '#2d3748',
          text: '#e2e8f0',
          subtext: '#a0aec0',
        },
      },
    },
  },
  plugins: [],
};
