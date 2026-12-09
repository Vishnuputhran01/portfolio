/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#050811',
        navy: '#0a0f1e',
        surface: '#0f172a',
        cyanAccent: '#22d3ee',
        violetAccent: '#8b5cf6',
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
        'cyber-gradient-hover': 'linear-gradient(135deg, #22d3ee 0%, #a855f7 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
