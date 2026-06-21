/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A1614',
        secondary: '#4A4440',
        accent: '#D97638',
        background: '#FAF7F2',
        surface: '#FFFFFF',
        text: '#1A1614',
        'text-muted': '#6B6460',
        border: '#E8E3DD',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
        tight: '-0.01em',
      },
      lineHeight: {
        tight: '0.95',
      },
    },
  },
  plugins: [],
}
