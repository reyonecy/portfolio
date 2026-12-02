/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#FAF6EF',
          warm: '#F4ECE0',
          subtle: '#F0E8DC',
        },
        ink: {
          DEFAULT: '#2B2826',
          soft: '#5C5650',
          faint: '#8A8278',
        },
        accent: {
          DEFAULT: '#9C6B3F',
          hover: '#845A32',
          soft: '#E8D8C4',
        },
        line: '#E5DDD0',
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '36rem',
        wide: '68rem',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
