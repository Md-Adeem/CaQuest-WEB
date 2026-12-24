const violet = {
  50: "#eeecff",
  100: "#e4dcff",
  200: "#d5c7ff",
  300: "#c3afff",
  400: "#a58bff",
  500: "#795cf4",
  600: "#6544e8",
  700: "#4b2dbc",
  800: "#39238d",
  900: "#281b66",
  950: "#1b123e",
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: violet,
        indigo: violet,
        gray: {
          50: "#f7f7fb",
          100: "#eeeeF6",
          200: "#e1e2ed",
          300: "#ced0df",
          400: "#a4a8bc",
          500: "#64687e",
          600: "#51556c",
          700: "#39374e",
          800: "#201e35",
          900: "#17182c",
          950: "#151427",
        },
        accent: {
          50: "#f2fbd9",
          100: "#eaf8c2",
          500: "#d4fa76",
          600: "#9bb842",
          700: "#536c22",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        heading: ["Space Grotesk", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
