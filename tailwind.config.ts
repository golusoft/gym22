import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        background: "#06070A",
        foreground: "#F5F5F7",
        ink: {
          950: "#06070A",
          900: "#0B0D12",
          800: "#11141B",
          700: "#1A1F2A",
          600: "#252B38",
        },
        blood: {
          50: "#FFE8EC",
          100: "#FFC8D0",
          200: "#FF8B9A",
          300: "#FF4F66",
          400: "#F71E3F",
          500: "#E60023",
          600: "#B8001C",
          700: "#8A0014",
          800: "#5C000D",
          900: "#2E0007",
        },
        neon: {
          red: "#FF1F3F",
          glow: "#FF3955",
          ember: "#FF6B35",
          gold: "#F5C518",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at 50% 50%, rgba(255, 31, 63, 0.25), transparent 60%)",
        "hero-grid":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "blood-gradient":
          "linear-gradient(135deg, #E60023 0%, #FF1F3F 50%, #FF6B35 100%)",
        "ink-gradient":
          "linear-gradient(180deg, #06070A 0%, #0B0D12 50%, #06070A 100%)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "glow-pulse": {
          "0%, 100%": {
            boxShadow:
              "0 0 24px rgba(255, 31, 63, 0.45), 0 0 48px rgba(255, 31, 63, 0.25)",
          },
          "50%": {
            boxShadow:
              "0 0 36px rgba(255, 31, 63, 0.7), 0 0 72px rgba(255, 31, 63, 0.45)",
          },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "scroll-down": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "30%": { opacity: "1" },
          "100%": { transform: "translateY(20px)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "glow-pulse": "glow-pulse 2.4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        "scroll-down": "scroll-down 1.6s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
