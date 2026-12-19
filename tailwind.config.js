/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        obsidian: "#120908",
        espresso: "#1B0F0E",
        burgundy: { DEFAULT: "#640E21", deep: "#3D0814", soft: "#88263A" },
        peach: { DEFAULT: "#E9BBA6", muted: "#CFA08B", blush: "#F6E5DC" },
        ivory: "#F7EFE6",
        parchment: "#F3E8DA",
        ink: { DEFAULT: "#251517", muted: "#5F4446" },
        gold: "#C5A068",
        danger: "#9B1C1C",
        success: "#1D6140",
      },
      fontFamily: {
        arab: ["Amiri", "Georgia", "serif"],
        script: ['"Alex Brush"', '"Great Vibes"', "cursive"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: [
          '"Plus Jakarta Sans"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
      },
      maxWidth: { app: "430px" },
      transitionTimingFunction: { luxury: "cubic-bezier(0.22, 1, 0.36, 1)" },
      /* Path gambar relatif terhadap styles.css (output di root proyek) */
      backgroundImage: {
        "cover-garden": "url('assets/bg-cover-garden.jpg')",
        "hero-floral": "url('assets/bg-hero-floral.jpg')",
        damask: "url('assets/bg-damask-dark.jpg')",
        "cover-scrim":
          "radial-gradient(circle at 50% 45%, rgba(20,10,10,0.14) 0%, rgba(14,7,7,0.56) 100%), linear-gradient(180deg, rgba(16,8,8,0.52) 0%, rgba(16,8,8,0.18) 52%, rgba(14,7,7,0.56) 100%)",
        "hero-scrim":
          "radial-gradient(circle at 50% 48%, rgba(25,13,12,0.08) 0%, rgba(14,7,7,0.48) 100%), linear-gradient(180deg, rgba(16,8,8,0.42) 0%, transparent 24%, transparent 78%, rgba(27,15,14,0.92) 100%)",
        vignette:
          "radial-gradient(circle at 50% 35%, rgba(100,14,33,0.14) 0%, rgba(14,8,7,0.48) 100%)",
        "scallop-badge":
          "linear-gradient(168deg, #741428 0%, #640E21 50%, #3D0814 100%)",
      },
      keyframes: {
        gentleFloat: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        cueBounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(5px)" },
        },
        flapLeft: {
          "0%": { transform: "scaleX(1) rotate(0deg)" },
          "100%": { transform: "scaleX(0.3) rotate(6deg)" },
        },
        flapRight: {
          "0%": { transform: "scaleX(1) rotate(0deg)" },
          "100%": { transform: "scaleX(0.3) rotate(-6deg)" },
        },
        flyPath1: {
          "0%": { transform: "translate(0,0) rotate(14deg)", opacity: "0" },
          "10%": { opacity: "0.84" },
          "32%": { transform: "translate(145px,-36px) rotate(-10deg)" },
          "62%": { transform: "translate(290px,26px) rotate(14deg)" },
          "88%": { opacity: "0.8" },
          "100%": { transform: "translate(485px,6px) rotate(8deg)", opacity: "0" },
        },
        flyPath2: {
          "0%": { transform: "translate(0,0) rotate(-18deg)", opacity: "0" },
          "12%": { opacity: "0.8" },
          "38%": { transform: "translate(-155px,-42px) rotate(10deg)" },
          "68%": { transform: "translate(-305px,16px) rotate(-12deg)" },
          "90%": { opacity: "0.76" },
          "100%": { transform: "translate(-480px,-24px) rotate(6deg)", opacity: "0" },
        },
        flyPath3: {
          "0%": { transform: "translate(0,0) rotate(12deg)", opacity: "0" },
          "10%": { opacity: "0.72" },
          "30%": { transform: "translate(125px,32px) rotate(-8deg)" },
          "60%": { transform: "translate(290px,-28px) rotate(14deg)" },
          "88%": { opacity: "0.72" },
          "100%": { transform: "translate(485px,-10px) rotate(-6deg)", opacity: "0" },
        },
        flyPath4: {
          "0%": { transform: "translate(0,0) rotate(-14deg)", opacity: "0" },
          "12%": { opacity: "0.78" },
          "46%": { transform: "translate(-215px,-50px) rotate(12deg)" },
          "80%": { opacity: "0.72" },
          "100%": { transform: "translate(-480px,-34px) rotate(8deg)", opacity: "0" },
        },
      },
      animation: {
        float: "gentleFloat 5.6s ease-in-out infinite",
        "float-slow": "gentleFloat 6.2s ease-in-out infinite",
        "cue-bounce": "cueBounce 2.1s ease-in-out infinite",
        "spin-slow": "spin 7s linear infinite",
        "flap-left": "flapLeft 0.52s ease-in-out infinite alternate",
        "flap-right": "flapRight 0.52s ease-in-out infinite alternate",
        fly1: "flyPath1 20s linear infinite 1s",
        fly2: "flyPath2 23s linear infinite 5s",
        fly3: "flyPath3 26s linear infinite 10s",
        fly4: "flyPath4 18s linear infinite 14s",
      },
    },
  },
  plugins: [],
};
