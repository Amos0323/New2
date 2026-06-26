/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        cream: "#f6f0e3",
        sage: "#8fa68e",
        moss: "#526b51",
        pine: "#203a30",
        blush: "#f0d8d2",
        gold: "#b99552",
      },
      boxShadow: {
        soft: "0 20px 50px rgba(32, 58, 48, 0.15)",
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
