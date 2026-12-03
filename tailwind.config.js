/** @type {import('tailwindcss').Config} */

const token = (name) => `hsl(var(--${name}) / <alpha-value>)`;
const pair = (name) => ({ DEFAULT: token(name), foreground: token(`${name}-foreground`) });

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Schibsted Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Literata", "Georgia", "serif"],
      },
      colors: {
        // Legacy scale used by pages not yet rebuilt; remapped onto ink-teal.
        brand: {
          50: "#EEF3F7",
          100: "#DCE7EF",
          200: "#B9CFDE",
          300: "#8FB0C6",
          400: "#5F8BA8",
          500: "#3B6C8C",
          600: "#235574",
          700: "#16405A",
          800: "#123549",
          900: "#0F2A3D",
        },
        primary: pair("primary"),
        secondary: pair("secondary"),
        cta: pair("success"),
        success: pair("success"),
        warning: pair("warning"),
        destructive: pair("destructive"),
        muted: pair("muted"),
        accent: pair("accent"),
        popover: pair("popover"),
        card: pair("card"),
        ink: { DEFAULT: token("ink"), 2: token("ink-2"), foreground: token("ink-foreground"), muted: token("ink-muted") },
        foil: token("foil"),
        // Fixed white for controls sitting on the ink shell; never theme-mapped.
        paper: { DEFAULT: "#FFFFFF", ink: "#0F2A3D" },
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        background: token("background"),
        foreground: token("foreground"),
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      borderRadius: {
        panel: "var(--radius)",
        lg: "calc(var(--radius) - 4px)",
        md: "calc(var(--radius) - 6px)",
        sm: "calc(var(--radius) - 8px)",
      },
      boxShadow: {
        panel: "var(--shadow-panel)",
        lift: "var(--shadow-lift)",
        button: "var(--shadow-button)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "popover-in": {
          from: { opacity: "0", transform: "translateY(-4px) scale(0.97)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        "popover-in": "popover-in 180ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
