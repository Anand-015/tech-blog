/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          50: '#f7f7f5',
          100: '#eceae4',
          200: '#d8d4c8',
          400: '#8b8778',
          600: '#524f45',
          800: '#2c2a24',
          900: '#1b1a16',
        },
        moss: {
          500: '#5c7a5e',
          600: '#4a6449',
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
          },
        },
      },
    },
  },
  plugins: [],
}
