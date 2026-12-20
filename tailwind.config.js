/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#07090e',
        abyss: '#0b0f19',
        surface: '#111827',
        electric: '#0e7490',
        cyanNeon: '#06b6d4',
        crimson: '#e11d48',
        crimsonDark: '#be123c',
        borderSubtle: '#1f2937',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -4px rgba(14, 116, 144, 0.5)',
        'glow-cyan': '0 0 25px -4px rgba(6, 182, 212, 0.4)',
        'glow-crimson': '0 0 25px -4px rgba(225, 29, 72, 0.42)',
        'glow-lg': '0 0 45px -10px rgba(6, 182, 212, 0.32)',
      },
    },
  },
  plugins: [],
};
