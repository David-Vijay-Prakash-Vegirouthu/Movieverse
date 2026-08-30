/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#E50914",
          "red-dark": "#B20710",
          "red-hover": "#F6121D",
          gold: "#D4AF37",
          "gold-dark": "#B8860B",
          "gold-bright": "#F5D76E",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#F8F8FA",
          input: "#F4F4F6",
          hover: "#FDF6E9",
          border: "#E5E5EA",
        },
        cinema: {
          text: "#1A1A1E",
          subtext: "#6B6B75",
          muted: "#9A9AA2",
          border: "#E5E5EA",
        },
        seat: {
          available: "#22C55E",
          selected: "#E50914",
          booked: "#D4D4D8",
          recliner: "#D4AF37",
        },
        darkfooter: {
          bg: "#0B0B0F",
          secondary: "#141419",
          border: "#27272A",
          text: "#A1A1AA",
        },
        primary: {
          50: "#fff0f0",
          100: "#ffdddd",
          200: "#ffc0c0",
          300: "#ff9494",
          400: "#ff5757",
          500: "#ff2222",
          600: "#e50914",
          700: "#b20710",
          800: "#861416",
          900: "#600d0e",
        },
        gold: {
          50: "#fdfbee",
          100: "#faf4d0",
          200: "#f5e89d",
          300: "#edd563",
          400: "#f5d76e",
          500: "#d4af37",
          600: "#b8860b",
          700: "#946808",
          800: "#78530e",
          900: "#644410",
        },
        neutral: {
          50: "#f8f8fa",
          100: "#f4f4f6",
          200: "#e5e5ea",
          300: "#d4d4d8",
          400: "#9a9aa2",
          500: "#73737a",
          600: "#6b6b75",
          700: "#4b4b52",
          800: "#2a2a30",
          900: "#1a1a1e",
          950: "#0b0b0f",
        },
      },
      boxShadow: {
        "2xs": "0 1px 2px 0 rgba(0, 0, 0, 0.03)",
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 1.8s ease-in-out infinite",
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        "scale-up": "scaleUp 0.2s ease-out",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleUp: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      backgroundImage: {
        "shimmer-gradient":
          "linear-gradient(90deg, rgba(244,244,246,0.8) 0%, rgba(229,229,234,1) 50%, rgba(244,244,246,0.8) 100%)",
        "btn-primary-gradient": "linear-gradient(135deg, #E50914 0%, #B20710 100%)",
        "btn-gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)",
      },
    },
  },
  plugins: [],
};
