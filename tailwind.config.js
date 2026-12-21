/** Rebuild the site's stylesheet with: npm run build */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: { primary: '#1a2a41', accent: '#dc9f45', cream: '#f8f5f0' },
      fontFamily: { serif: ['Georgia', 'serif'] },
      animation: { 'fade-in': 'fadeIn 1s ease-out forwards' },
      keyframes: { fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } } },
    },
  },
};
