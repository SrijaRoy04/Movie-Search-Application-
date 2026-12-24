/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: '#0B0D12',
        sidebar: '#12151D',
        surface: '#181C27',
        'surface-hover': '#1F2535',
        border: '#242A3A',
        accent: {
          DEFAULT: '#7C5CFF',
          hover: '#6A47FF',
          blue: '#3B82F6',
          soft: 'rgba(124, 92, 255, 0.14)',
        },
        gold: {
          DEFAULT: '#F5C518',
          soft: 'rgba(245, 197, 24, 0.14)',
        },
        muted: '#94A3B8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(0, 0, 0, 0.35)',
        glow: '0 0 24px rgba(124, 92, 255, 0.25)',
        'glow-gold': '0 0 20px rgba(245, 197, 24, 0.18)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s linear infinite',
        fadeIn: 'fadeIn 0.35s ease-out forwards',
      },
    },
  },
  plugins: [],
};
