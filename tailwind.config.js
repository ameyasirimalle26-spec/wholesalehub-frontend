/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#EFF1EC',
        paperDim: '#E4E7DE',
        ink: '#1B2A3D',
        inkSoft: '#3D4C5E',
        brass: '#B8862E',
        brassDark: '#8F6821',
        teal: '#2F6E5C',
        brick: '#A23B2E',
        hairline: '#C7C4B8',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
