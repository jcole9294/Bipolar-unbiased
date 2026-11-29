import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6F0",
        sage: { DEFAULT: "#7A9E7E", light: "#E8F0E9", dark: "#5C7E60" },
        gold: { DEFAULT: "#C5A55A", light: "#F5EED8" },
        brown: "#6B5B4E",
        charcoal: "#3A3530",
        crisis: "#C0392B",
      },
      fontFamily: {
        display: ["Libre Baskerville", "Georgia", "serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "12px",
        "2xl": "20px",
      },
    },
  },
  plugins: [],
};
export default config;
