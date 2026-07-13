/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        luxury: {
          emerald: '#022c22',      // Deep dark green
          emeraldLight: '#052e16', // Slightly lighter dark green
          gold: '#d4af37',         // Standard Gold
          goldLight: '#f3e5ab',    // Soft cream gold
          goldDark: '#b8860b',     // Deep gold / bronze
          matteBlack: '#0a0f0d',   // Secondary dark background
          slateDark: '#121815',    // Smooth dark slate
          white: '#f4f6f5',        // Luxury off-white
          textDark: '#e2e8f0',     // Dark mode text
          textLight: '#1e293b',    // Light mode text
        }
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 25s linear infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'float-fast': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        }
      }
    },
  },
  plugins: [],
}
