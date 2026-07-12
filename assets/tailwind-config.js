/* Tailwind Play CDN configuration for Elevate NextGen. */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        /* Rose — primary brand pink (token kept as periwinkle for class compatibility) */
        periwinkle: {
          50: "#fff5f8",
          100: "#ffe8ef",
          200: "#ffd0de",
          300: "#f9a8c0",
          400: "#f0789c",
          500: "#e85a82",
          600: "#d13d6a",
          700: "#b02d56",
          800: "#94284a",
          900: "#7a243f",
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
          50: "#fffdfb",
          100: "#faf6f1",
          200: "#f3ebe3",
          300: "#e8ddd2",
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
        soft: "0 10px 28px -14px rgba(209, 61, 106, 0.28)",
        lift: "0 22px 44px -18px rgba(209, 61, 106, 0.35)",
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
