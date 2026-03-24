/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#028090',
          dark: '#016575',
          light: '#03a0b5',
        },
        secondary: '#00A896',
        accent: '#02C39A',
        navy: '#1E2761',
        offwhite: '#F8FAFB',
      },
      fontFamily: {
        heading: ['Georgia', 'serif'],
        body: ['Calibri', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
