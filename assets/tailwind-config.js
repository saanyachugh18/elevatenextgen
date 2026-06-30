/* Tailwind Play CDN configuration for Amplify Youth.
   Loaded right after the Tailwind CDN script so the custom design tokens
   (the same palette used in the original React build) are available to every
   utility class on the page. */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        periwinkle: {
          50: "#f2f3fc",
          100: "#e6e8f9",
          200: "#ccd0f1",
          300: "#aab1e8",
          400: "#8b92e0",
          500: "#7c83db",
          600: "#5f64c4",
          700: "#4c50a3",
          800: "#3d4082",
          900: "#2f3163",
        },
        coral: {
          50: "#fdf3f0",
          100: "#fbe6df",
          200: "#f6cabd",
          300: "#f0a994",
          400: "#ea8d74",
          500: "#e07a5f",
          600: "#c95f43",
          700: "#a64a33",
        },
        sage: {
          50: "#f3f6ef",
          100: "#e6ecdd",
          200: "#ccd9bd",
          300: "#adc197",
          400: "#93aa79",
          500: "#7c9462",
          600: "#61764b",
        },
        gold: {
          50: "#fcf6e9",
          100: "#f8eccd",
          200: "#f0d899",
          300: "#e7c266",
          400: "#e0b25c",
          500: "#cf9a3f",
          600: "#a87a2f",
        },
        cream: {
          50: "#fdfbf7",
          100: "#faf6ef",
          200: "#f3ecdf",
          300: "#e9dfca",
        },
        ink: {
          700: "#3a3a4a",
          800: "#2b2b38",
          900: "#1e1e29",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "ui-serif", "Georgia", "serif"],
        sans: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 40px -22px rgba(60, 64, 130, 0.45)",
        lift: "0 28px 60px -30px rgba(60, 64, 130, 0.55)",
      },
      spacing: {
        18: "4.5rem",
      },
      height: {
        18: "4.5rem",
      },
    },
  },
};
