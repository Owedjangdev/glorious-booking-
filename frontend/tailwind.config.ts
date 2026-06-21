import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        or: {
          DEFAULT: '#B8860B',
          light: '#D4A017',
          pale: '#F3E9C9',
        },
        ivoire: '#FAF7F0',
        noir: '#1A1A1A',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
        // Calligraphie réservée au wordmark « Glorious ».
        script: ['"Great Vibes"', 'cursive'],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'accordion-down': {
          '0%': { maxHeight: '0', opacity: '0' },
          '100%': { maxHeight: '500px', opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out both',
        'accordion-down': 'accordion-down 0.3s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
