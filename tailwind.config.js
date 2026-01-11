/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'void-black': '#050505',
        'deep-charcoal': '#121212',
        'terminal-green': '#00FF41',
        'cyber-cyan': '#00E5FF',
        'safety-orange': '#FF5F1F',
        'digital-lavender': '#E6E6FA',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        display: ['Arial Black', 'ui-sans-serif', 'sans-serif'], // Fallback display font
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, #1f1f1f 1px, transparent 1px), linear-gradient(to bottom, #1f1f1f 1px, transparent 1px)",
      },
    },
  },
  plugins: [require('@tailwindcss/typography')], // Optional: good for blog posts
};