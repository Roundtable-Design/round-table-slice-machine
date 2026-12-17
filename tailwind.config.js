/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    fontFamily: {
      sans: ["founders-grotesk", "Helvetica Neue", "Arial", "sans-serif"],
    },
    extend: {
      colors: {
        paper: "#F6F4EE", // warm off-white
        ink: "#111110", // near-black
        mute: "#77736A", // secondary text
        rule: "#DAD6CB", // hairlines
        accent: "#C4421A", // the one accent, used sparingly
      },
      maxWidth: { page: "1600px" },
    },
  },
  plugins: [],
};
