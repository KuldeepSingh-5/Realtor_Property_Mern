/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f6f7f8',
          100: '#eceef0',
          200: '#d5d9dd',
          300: '#b0b8bf',
          400: '#828d97',
          500: '#636e78',
          600: '#4e575f',
          700: '#40474d',
          800: '#373d42',
          900: '#1f2326',
          950: '#131619',
        },
        brand: {
          50: '#f3f8f7',
          100: '#e0efec',
          200: '#c2dedb',
          300: '#97c4bf',
          400: '#69a6a0',
          500: '#4a8a83',
          600: '#3a6f6a',
          700: '#315a56',
          800: '#2a4946',
          900: '#253d3b',
          950: '#15201f',
        },
        gold: {
          50: '#fbf8f0',
          100: '#f6edda',
          200: '#ecd9b3',
          300: '#e0bf82',
          400: '#d4a457',
          500: '#c98e3a',
          600: '#b0712e',
          700: '#8e5527',
          800: '#734525',
          900: '#603a22',
        },
      },
      borderRadius: {
        'xl2': '1.25rem',
      },
      boxShadow: {
        'soft': '0 2px 8px -2px rgba(31, 35, 38, 0.08), 0 8px 24px -8px rgba(31, 35, 38, 0.10)',
        'card': '0 1px 2px rgba(31,35,38,0.04), 0 12px 32px -12px rgba(31,35,38,0.18)',
        'lift': '0 24px 60px -24px rgba(31,35,38,0.30)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'float-slow': 'float-slow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
