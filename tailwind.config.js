/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0F766E",
          hover: "#115E59",
        },
        accent: "#D97706",
        canvas: "#F8FAFC",
        ink: "#0F172A",
        body: "#475569",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        fundpulse: {
          primary: "#0F766E",
          "primary-content": "#ffffff",
          secondary: "#D97706",
          "secondary-content": "#ffffff",
          accent: "#0F766E",
          neutral: "#0F172A",
          "base-100": "#FFFFFF",
          "base-200": "#F8FAFC",
          "base-300": "#E2E8F0",
          "base-content": "#0F172A",
          info: "#0F766E",
          success: "#059669",
          warning: "#D97706",
          error: "#E11D48",
        },
      },
    ],
    darkTheme: "fundpulse",
    logs: false,
  },
};