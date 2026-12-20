export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
      },
      colors: {
        obsidian: '#0a0406',
        espresso: '#13090a',
        ember: '#ff5722',
        flame: '#ff6a2b',
        crimson: '#b5172a',
        magenta: '#8c1d6b',
      },
      boxShadow: {
        ember: '0 10px 35px -10px rgba(255, 87, 34, 0.55)',
        glass: '0 24px 60px -24px rgba(0,0,0,0.85)',
      },
    },
  },
}
