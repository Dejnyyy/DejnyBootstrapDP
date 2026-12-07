// Build: npx tailwindcss@3 -c _tailwind/tailwind.config.js -i _tailwind/input.css -o assets/styles.css --minify
module.exports = {
  content: ["./*.html", "./assets/*.js"],
  theme: {
    extend: {
      colors: { brand: "#0069bf" },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui"] },
      boxShadow: { soft: "0 10px 30px -10px rgba(2, 6, 23, 0.2)" },
    },
  },
};
