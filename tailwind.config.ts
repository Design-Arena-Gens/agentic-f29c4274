import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2F4CFF',
          dark: '#1C2FB8',
          light: '#7388FF'
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif']
      },
      backgroundImage: {
        'grid-overlay': 'radial-gradient(circle at center, rgba(47,76,255,0.35) 0, rgba(9,12,32,0) 60%)'
      }
    }
  },
  plugins: []
};

export default config;
