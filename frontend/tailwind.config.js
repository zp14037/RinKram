const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  blocklist: ["overline"],
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1440px" },
    extend: {
      colors: {
        deep: c("bg-deep"), navy: c("bg-navy"), panel: c("bg-panel"), panel2: c("bg-panel-2"),
        n700: c("navy-700"), n600: c("navy-600"),
        v800: c("violet-800"), v600: c("violet-600"), v500: c("violet-500"), v400: c("violet-400"),
        gold: c("gold"), goldsoft: c("gold-soft"),
        ink: c("text-primary"), ink2: c("text-secondary"), ink3: c("text-muted"),
        ok: c("success"), warn: c("warning"), bad: c("danger"),
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(139,92,255,0.35), 0 20px 50px rgba(13,10,40,0.55)",
        lux: "0 30px 80px -20px rgba(5,4,20,0.7)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        wash: { "0%,100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } },
      },
      animation: { marquee: "marquee 70s linear infinite", wash: "wash 20s ease-in-out infinite" },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
