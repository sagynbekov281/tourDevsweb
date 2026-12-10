/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    fontFamily: { sans: ['Onest', 'system-ui', 'sans-serif'], logo: ['Orbitron', 'Onest', 'sans-serif'] },
    colors: { bg: '#020409', bg2: '#0a0f1c', card: '#0b1020', card2: '#101a38', line: '#1a2342', ac: '#0d63ff', ac2: '#4d93ff', mut: '#a3b0d0', tx: '#f2f5ff' },
    boxShadow: { glow: '0 8px 30px rgba(31,107,255,.35)', glowlg: '0 0 50px rgba(31,107,255,.35)' }
  } },
  plugins: []
};
