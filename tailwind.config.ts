import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        caveat: ["Caveat", "cursive"],
      },
      colors: {
        green: {
          primary: "#2D8A4E",
          dark: "#1a5c35",
          light: "#f0faf4",
        },
        sketch: "#1a1a1a",
      },
      boxShadow: {
        sketch: "3px 3px 0 #1a1a1a",
        "sketch-sm": "2px 2px 0 #1a1a1a",
        "sketch-lg": "4px 4px 0 #1a1a1a",
        "sketch-green": "3px 3px 0 #1a5c35",
      },
    },
  },
  plugins: [],
};

export default config;
