export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        logoPop: {
          "0%": { opacity: 0, transform: "scale(0.7)" },
          "60%": { opacity: 1, transform: "scale(1.05)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "logo-pop": "logoPop 1.2s ease-out forwards",
      },
    },
  },
  plugins: [],
};
