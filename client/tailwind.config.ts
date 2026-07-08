import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(99, 179, 237, 0.25), 0 20px 60px rgba(2, 6, 23, 0.45)",
      },
    },
  },
  plugins: [],
} satisfies Config;

