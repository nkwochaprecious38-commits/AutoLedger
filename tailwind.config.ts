import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0b0b', night: '#121718', slate: '#212427',
        violet: { DEFAULT: '#8a4ef4', deep: '#311164', soft: '#ceb4fa', mist: '#f3edfe' },
        mint: '#51faaa', paper: '#f5f5f1', stone: '#dfe1d8', muted: '#707070',
      },
      fontFamily: { sans: ['"Inter Variable"', 'Arial', 'sans-serif'], mono: ['"JetBrains Mono"', 'monospace'] },
      borderRadius: { '4xl': '2rem' },
      boxShadow: { card: '0 1px 2px rgba(10,11,11,.04), 0 12px 32px -12px rgba(49,17,100,.18)' },
    },
  },
  plugins: [],
};
export default config;
