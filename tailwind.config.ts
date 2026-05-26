import type { Config } from "tailwindcss";
import lineClamp from "@tailwindcss/line-clamp";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial"]
      },
      colors: {
        ink: {
          50: "#f7f7f8",
          100: "#ececf0",
          200: "#d7d7dd",
          300: "#b7b7c2",
          400: "#8c8ca0",
          500: "#6a6a83",
          600: "#515166",
          700: "#3e3e4f",
          800: "#2a2a36",
          900: "#16161d"
        }
      }
    }
  },
  plugins: [lineClamp]
} satisfies Config;
