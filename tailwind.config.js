/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'handmade-beige': '#f5f5dc',
        'handmade-brown': '#8b4513',
      }
    },
  },
  plugins: [],
}
