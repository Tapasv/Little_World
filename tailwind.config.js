export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { hand: ['Caveat', 'cursive'], body: ['Quicksand', 'sans-serif'] },
      colors: { blush: '#ffd9e6', rose: '#ff7fa5', lav: '#e7dcff', sky: '#d8ecff', cream: '#fff8ef', berry: '#6d3f5e' },
      boxShadow: { puff: '0 10px 30px -8px rgba(255,127,165,.35), inset 0 -4px 0 rgba(255,255,255,.7)' },
    },
  },
  plugins: [],
};
