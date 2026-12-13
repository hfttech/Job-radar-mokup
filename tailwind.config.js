/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        hud: {
          bg: '#060B14',
          panel: '#0B1220',
          card: '#0F182A',
          border: '#1B2942',
          cyan: '#19C2FF',
          emerald: '#10B981',
        },
      },
    },
  },
  plugins: [],
};
