import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds - refined dark palette
        bg: "#050506",
        "bg-2": "#0A0B0D",
        "bg-3": "#111215",

        // Text hierarchy
        ink: "#F4F6FB",
        "ink-2": "#9CA3AF",
        muted: "#6B7280",
        "muted-2": "#4B5563",

        // Single accent - used sparingly
        accent: "#6FA8FF",

        // Functional colors only
        whatsapp: "#25D366",
        success: "#22C55E",

        // Legacy - keeping for gradual migration but prefer not to use
        "accent-2": "#B69BFF",
        warm: "#F4C58C",
        green: "#42E47A",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        DEFAULT: "16px",
        sm: "12px",
        lg: "24px",
        xl: "32px",
        pill: "999px",
      },
      spacing: {
        pad: "clamp(20px, 4vw, 56px)",
        "section": "clamp(80px, 10vw, 140px)",
        "section-lg": "clamp(100px, 12vw, 180px)",
      },
      boxShadow: {
        // Simplified shadow system
        subtle: "0 1px 2px rgba(0,0,0,0.4)",
        card: "0 4px 24px -8px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)",
        "card-hover": "0 8px 40px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.1)",
        glow: "0 0 60px -20px rgba(111,168,255,0.3)",

        // Legacy - keeping for components that still use these
        glass: "0 1px 0 rgba(255,255,255,.08) inset, 0 0 0 1px rgba(255,255,255,.04) inset, 0 16px 40px -16px rgba(0,0,0,.5)",
        "glass-hover": "0 1px 0 rgba(255,255,255,.12) inset, 0 0 0 1px rgba(255,255,255,.08) inset, 0 24px 60px -20px rgba(0,0,0,.6)",
        "btn-primary": "0 8px 24px -8px rgba(111,168,255,.4)",
        "btn-primary-hover": "0 12px 32px -8px rgba(111,168,255,.5)",
        "btn-whatsapp": "0 8px 24px -8px rgba(37,211,102,.4)",
        "brand-mark": "0 0 0 1px rgba(255,255,255,.15) inset",
        nav: "0 1px 0 rgba(255,255,255,.06) inset, 0 8px 32px -12px rgba(0,0,0,.5)",
      },
      backdropBlur: {
        glass: "20px",
      },
      backdropSaturate: {
        glass: "150%",
      },
      maxWidth: {
        container: "1200px",
        "container-narrow": "800px",
      },
    },
  },
  plugins: [],
};

export default config;
