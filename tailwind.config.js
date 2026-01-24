const colors = require("tailwindcss/colors");
module.exports = {
  purge: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  // darkMode: false, // or 'media' or 'class'
  mode: "jit",
  theme: {
    extend: {},
    colors: {
      ...colors,
      primary: "#f1641e",
      green: "#0f743b",
      text: "#222222",
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
  important: true,
};
