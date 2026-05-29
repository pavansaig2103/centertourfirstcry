/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Nunito", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        cream: "#fff8ed",
        peach: "#ffb59d",
        coral: "#f47f6b",
        mint: "#bdebd8",
        sky: "#b9ddff",
        butter: "#ffe7a8",
        ink: "#263238"
      },
      boxShadow: {
        soft: "0 18px 55px rgba(75, 55, 36, 0.12)",
        card: "0 12px 35px rgba(64, 51, 38, 0.09)"
      }
    }
  },
  plugins: []
};
