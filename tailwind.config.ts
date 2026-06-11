import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111827',
        forge: '#0f766e',
        signal: '#be123c'
      }
    }
  },
  plugins: []
};

export default config;
