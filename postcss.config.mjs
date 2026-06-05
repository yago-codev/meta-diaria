const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter-sans)"],
        display: ["var(--font-dosis-sans)"],
      },
      colors: {
        primary: "var(--color-primary)",
      },
    },
  },
};

export default config;
