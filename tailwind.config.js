/** Design tokens taken from the Figma styles (Primary/1, Secondary/3, Accent/1...) */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#015182", 2: "#016798", 3: "#0179AD" },
        secondary: "#E7F6FF",
        surface: "#F7F9FB",
        ink: { DEFAULT: "#1E1F20", 2: "#605E5C", 3: "#A19F9D" },
        accent: { 1: "#6ABF64", 2: "#F79A3B", 3: "#C81FFF", 4: "#D69A75" },
      },
      fontFamily: {
        // Neulis Alt is a licensed font: drop the files in /public/fonts (see index.css).
        sans: ['"Neulis Alt"', "Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        nav: "0 5px 10px rgba(0,0,0,0.05)",
        card: "0 8px 16px rgba(0,0,0,0.05)",
        soft: "0 10px 30px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
};
