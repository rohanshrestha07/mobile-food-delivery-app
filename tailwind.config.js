/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#FE8C00",
        white: {
          Default: "#FFFFFF",
          100: "#fafafa",
          200: "#FE8C00",
        },
        gray: {
          100: "#F5F5F5",
          200: "#878787",
        },
        dark: {
          100: "#181C2E",
        },
        error: '#F14141',
        success: '#2F9B65',
      },
      fontFamily: {
        quicksand: ["Quicksand", "sans-serif"],
        "quicksand-bold": ["Quicksand-Bold", "sans-serif"],
        "quicksand-semibold": ["Quicksand-Semibold", "sans-serif"],
        "quicksand-light": ["Quicksand-Light", "sans-serif"],
        "quicksand-medium": ["Quicksand-Medium", "sans-serif"],
      }
    },
  },
  plugins: [],
}