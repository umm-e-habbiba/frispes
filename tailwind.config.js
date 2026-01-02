/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        PF: ["PlayFairDisplay", "serif"],
      },
      colors: {
        primary: "#10375C", // Custom primary color
        secondary: "#FF5722", // Custom secondary color
        // Add more custom colors here
      },
    },
  },
  plugins: [],
};
