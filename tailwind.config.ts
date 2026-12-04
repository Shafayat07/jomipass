import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // JomiPass palette — soil, crop, water
        jomi: {
          50: "#f3f8f0",
          100: "#e3efdc",
          200: "#c6dfba",
          300: "#9fc98c",
          400: "#73ad5c",
          500: "#52913d",
          600: "#3e742e",
          700: "#325b27",
          800: "#2a4922",
          900: "#243d1e",
        },
        soil: "#8a5a2b",
        water: "#2f78c4",
        gateway: "#e8a317",
        danger: "#c2410c",
      },
      fontFamily: {
        bangla: ['"Noto Sans Bengali"', '"Nirmala UI"', '"Shonar Bangla"', '"Vrinda"', '"Kohinoor Bangla"', '"Bangla MN"', '"Hind Siliguri"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
