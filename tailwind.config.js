/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#14141A',
        paper: '#FAF7F2',
        mint: '#D9F7EA',
        cobalt: '#DDE9FF',
        amberband: '#FFF1CC',
        roseband: '#FFE8E6',
        accent: '#0E8F6B',
      },
      fontFamily: {
        sans: [
          'var(--font-inter)',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'system-ui',
          'sans-serif',
        ],
        mono: ['var(--font-roboto-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        arcade: '4px 4px 0 0 var(--shadow-ink)',
        'arcade-lg': '6px 6px 0 0 var(--shadow-ink)',
        'arcade-sm': '2px 2px 0 0 var(--shadow-ink)',
      },
      animation: {
        'fade-in': 'fadeIn 0.45s ease-out',
        'slide-up': 'slideUp 0.45s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
