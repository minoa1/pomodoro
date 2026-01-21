/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        work: '#BA4949',
        shortBreak: '#38858A',
        longBreak: '#397097',
      }
    },
  },
  plugins: [],
}
