/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7134BE",
        lightprimary: "#b799de",
        primaryDark: "#321458",
        secondary: "#00D198", //present
        primaryText: "#333333",
        secondaryText: "#5F5F5F",
        accent: "#F5A623", //paidLeave
        success: "#7ED321",
        warning: "#F8E71C",
        error: "#D0021B", //absent
        hover: "#EFEBF4",
        surface: "#FFFFFF",
        tableColor: "#f7f9fd",
        card: "#edf4fd",
        detailCard:"#f4faff",
        status:'#f0f1fa',
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-10deg)" },
          "50%": { transform: "rotate(10deg)" },
        },
      },
      animation: {
        "wiggle-once": "wiggle 0.2s linear backwards",
      },
    },
  },
  plugins: [],
};
