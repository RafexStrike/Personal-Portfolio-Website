import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f0b13',
        surface: '#1a1430',
        primary: '#5b3e8a',
        'primary-muted': '#3f2a55',
        accent: '#9b7fd3',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        dark: {
          "primary": "#5b3e8a",
          "secondary": "#9b7fd3",
          "accent": "#3f2a55",
          "neutral": "#1a1430",
          "base-100": "#0f0b13",
        },
      },
    ],
    darkTheme: "dark",
  },
}
