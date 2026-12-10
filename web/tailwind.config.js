/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#331638",
          hover: "#4A2052",
          light: "#6B3278",
          accent: "#A855F7",
          lilac: "#D8B4FE",
          soft: "#F7F1F8",
          border: "#E5D4E8",
          dark: "#160819",
          surfaceDark: "#240F29",
          gradient: "linear-gradient(110deg, #331638 0%, #5B2866 55%, #8B3FA0 100%)",
        },
        primary: {
          DEFAULT: "#331638",
          hover: "#4A2052",
          dark: "#160819",
          light: "#F7F1F8",
        },
        background: {
          DEFAULT: "#FAF8FB",
          dark: "#160819",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          dark: "#240F29",
        },
        text: {
          primary: "#1B0B1E",
          secondary: "#5C4D61",
          dark: "#FFFFFF",
          secondaryDark: "#D7C8DB",
        },
        border: {
          light: "#E5DCE8",
        },
        orange: {
          50: "#FAF5FB",
          100: "#F2E6F5",
          200: "#E4CCE9",
          300: "#C99FD3",
          400: "#A56BB5",
          500: "#4A2052",
          600: "#331638",
          700: "#28102C",
          800: "#1D0B20",
          900: "#160819",
          950: "#0D040F",
        },
      },
      fontFamily: {
        jakarta: ["var(--font-body)", "sans-serif"],
        inter: ["var(--font-body)", "sans-serif"],
        syne: ["var(--font-display)", "sans-serif"],
        sora: ["var(--font-display)", "sans-serif"],
        dm: ["var(--font-body)", "sans-serif"],
        heading: ["var(--font-display)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        button: "10px",
        card: "16px",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(110deg, #331638 0%, #5B2866 55%, #8B3FA0 100%)",
        "brand-radial":
          "radial-gradient(circle at 50% 50%, #5B2866 0%, #331638 60%, #160819 100%)",
      },
    },
  },
  plugins: [],
};
