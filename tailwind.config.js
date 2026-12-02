/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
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
        canvas: "var(--canvas)",
        ink: "var(--ink)",
        body: "var(--body)",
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
      {
        "fundpulse-dark": {
          primary: "#14B8A6",
          "primary-content": "#0B1220",
          secondary: "#F59E0B",
          "secondary-content": "#0B1220",
          accent: "#14B8A6",
          neutral: "#1E293B",
          "base-100": "#0F172A",
          "base-200": "#111C2E",
          "base-300": "#1E293B",
          "base-content": "#F1F5F9",
          info: "#14B8A6",
          success: "#10B981",
          warning: "#F59E0B",
          error: "#F43F5E",
        },
      },
    ],
    darkTheme: "fundpulse-dark",
    logs: false,
  },
};