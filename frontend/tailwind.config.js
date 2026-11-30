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
        brand: "#0066FF",
        mint: "#C8ECD2",
      },
      fontFamily: {
        display: ["Inter", "system-ui", "sans-serif"],
        poppins: ["Poppins", "system-ui", "sans-serif"],
        serif: ['"Roboto Serif"', "Fraunces", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 16px 40px rgba(60,40,120,0.12)",
        lux: "0 12px 40px rgba(15,23,42,0.12)",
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
