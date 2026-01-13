/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        prime: {
          bg: '#0F171E',       // The main dark background
          card: '#1B2530',     // Slightly lighter for hover states
          blue: '#00A8E1',     // The "Join Prime" blue
          text: '#FFFFFF',     // Main text
          textMeta: '#8197A4', // Secondary text (descriptions)
        }
      },
      fontFamily: {
        sans: ['"Amazon Ember"', 'Arial', 'sans-serif'], // Use system fonts to mimic their custom font
      }
    },
  },
  plugins: [require('tailwind-scrollbar-hide')], // You'll need this plugin for clean sliders
}