import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx,js,jsx}",
    "./src/components/**/*.{ts,tsx,js,jsx}",
    "./src/features/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f7f2fb",
          100: "#efe4f8",
          200: "#dcc8f0",
          300: "#c3a3e3",
          400: "#aa7bd3",
          500: "#8f57c2",
          600: "#7d48ae",
          700: "#68398f",
          800: "#522f6f",
          900: "#3b204f",
        },
        accent: {
          50: "#effbfb",
          100: "#d8f4f5",
          200: "#b3e7ea",
          300: "#7fd2d8",
          400: "#4ebac3",
          500: "#2da3ae",
          600: "#248894",
          700: "#1f6e78",
          800: "#1d5961",
          900: "#1b4a50",
        },
        surface: {
          DEFAULT: "#fffdfb",
          soft: "#fbf7f4",
          dark: "#140f1a",
          card: "#ffffff",
        },
        ink: {
          DEFAULT: "#2f2638",
          soft: "#5f5768",
          inverse: "#f9f5ff",
        },
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(44, 31, 58, 0.08)",
        glow: "0 18px 45px rgba(143, 87, 194, 0.16)",
      },
      backgroundImage: {
        "nova-hero":
          "radial-gradient(circle at top left, rgba(143,87,194,0.22), transparent 35%), radial-gradient(circle at bottom right, rgba(45,163,174,0.18), transparent 30%)",
        "nova-soft":
          "radial-gradient(circle at top right, rgba(143,87,194,0.10), transparent 30%), radial-gradient(circle at bottom left, rgba(45,163,174,0.08), transparent 28%)",
      },
    },
  },
  plugins: [],
};

export default config;