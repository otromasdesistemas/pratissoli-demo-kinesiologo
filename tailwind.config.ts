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
        bg: "var(--bg)",
        "bg-2": "var(--bg-2)",
        "bg-dark": "var(--bg-dark)",
        green: "var(--green)",
        "green-dark": "var(--green-dark)",
        "green-light": "var(--green-light)",
        orange: "var(--orange)",
        text: "var(--text)",
        "text-muted": "var(--text-muted)",
        border: "var(--border)",
      },
      fontFamily: {
        space: ["var(--font-space)", "'Space Grotesk'", "sans-serif"],
        dm: ["var(--font-dm)", "'DM Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
