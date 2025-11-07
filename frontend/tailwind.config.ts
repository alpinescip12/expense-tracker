import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4338CA",
          foreground: "#FFFFFF"
        },
        income: {
          DEFAULT: "#16A34A",
          foreground: "#FFFFFF"
        },
        expense: {
          DEFAULT: "#DC2626",
          foreground: "#FFFFFF"
        }
      },
      boxShadow: {
        card: "0 10px 25px -15px rgba(30, 64, 175, 0.4)"
      }
    }
  },
  plugins: []
};

export default config;

