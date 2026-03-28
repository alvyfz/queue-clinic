import Colors from 'tailwindcss/colors'
import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/routes/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        transparent: 'transparent',
        gray: {
          '25': '#FDFDFD',
          '50': '#FAFAFA',
          '100': '#F5F5F5',
          '200': '#E9EAEB',
          '300': '#D5D7DA',
          '400': '#A4A7AE',
          '500': '#717680',
          '600': '#535862',
          '700': '#414651',
          '800': '#252B37',
          '900': '#181D27',
          '950': '#0A0D12',
          DEFAULT: '#A4A7AE',
        },
        white: Colors.white,
        black: Colors.black,
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        shine: {
          '0%': { 'background-position': '100%' },
          '100%': { 'background-position': '-100%' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        shine: 'shine 5s linear infinite',
        shimmer: 'shimmer 2s ease-in-out infinite',
      },
      typography: {
        display: {
          fontSize: '3rem',
          fontWeight: '700',
          lineHeight: '1.1',
          letterSpacing: '-0.02em',
        },
        headline: {
          fontSize: '2.25rem',
          fontWeight: '700',
          lineHeight: '1.15',
          letterSpacing: '-0.01em',
        },
        title: {
          fontSize: '1.5rem',
          fontWeight: '600',
          lineHeight: '1.2',
        },
        subtitle: {
          fontSize: '1.25rem',
          fontWeight: '500',
          lineHeight: '1.3',
          color: '#A4A7AE',
        },
        body: {
          fontSize: '1rem',
          fontWeight: '400',
          lineHeight: '1.5',
        },
        small: {
          fontSize: '0.875rem',
          fontWeight: '400',
          lineHeight: '1.43',
        },
        caption: {
          fontSize: '0.75rem',
          fontWeight: '400',
          lineHeight: '1.33',
        },
      },

      borderWidth: {
        DEFAULT: '1px',
      },
    },
  },
  darkMode: 'class',
} satisfies Config
