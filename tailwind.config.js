/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"], // Keep this for shadcn
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Your original custom colors (keep these!)
        primary: "#7134BE",
        lightprimary: "#b799de",
        primaryDark: "#321458",
        secondary: "#00D198",
        accent: "#F5A623",
        success: "#7ED321",
        warning: "#F8E71C",
        error: "#D0021B",
        hover: "#EFEBF4",
        surface: "#FFFFFF",
        tableColor: "#f7f9fd",
        card: "#edf4fd", // Your original card color
        detailCard: "#f4faff",
        status: "#f0f1fa",
        primaryText: "#333333",
        secondaryText: "#5F5F5F",

        // Shadcn required colors (add these)
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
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
      fontSize: {
        "2xs": "0.5rem",
        xs: "0.625rem",
        sm: "0.75rem",
        base: "0.875rem",
        lg: "1rem",
        xl: "1rem",
        "2xl": "1.125rem",
        "3xl": "1.875rem",
        "4xl": "2.25rem",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")], // Add shadcn animation plugin
};
