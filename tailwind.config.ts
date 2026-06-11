import type { Config } from "tailwindcss";

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary-color': "var(--primary-color)",
        'secondary-color': "var(--secondary-color)",
        'font-color': "var(--font-color)",
      },
    },
  },
  darkMode: 'class', // make sure this is here for dark mode support
  plugins: [],
} satisfies Config;
