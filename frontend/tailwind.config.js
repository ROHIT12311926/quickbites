/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff1f0",
          100: "#ffe1de",
          200: "#ffc4bf",
          300: "#ff9b91",
          400: "#ff6452",
          500: "#ef4f37", // primary
          600: "#d6391f",
          700: "#b22e18",
          800: "#8f2716",
          900: "#762316",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 2px 10px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
