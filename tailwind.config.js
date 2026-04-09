/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        paper: {
          50: '#fefdf8',
          100: '#fdf8ed',
          200: '#f8f0d8',
          300: '#f0e4bb',
          400: '#e4cc8a',
          500: '#d4ae5c',
        },
        ink: {
          50: '#f4f2ef',
          100: '#e8e4de',
          200: '#d0c9bd',
          300: '#b5a994',
          400: '#8f7f6a',
          500: '#6b5d4a',
          600: '#4d4236',
          700: '#342c22',
          800: '#1e1913',
          900: '#100e09',
        },
        accent: {
          DEFAULT: '#c0392b',
          light: '#e74c3c',
          dark: '#96281b',
        },
        ring_blue: '#2980b9',
      },
      boxShadow: {
        'calendar': '0 8px 32px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.1)',
        'pin': '0 2px 6px rgba(0,0,0,0.3)',
        'note': '2px 4px 12px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}
