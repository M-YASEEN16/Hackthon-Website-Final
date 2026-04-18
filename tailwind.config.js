/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          base: "#F0EDE8",
          cream: "#F9F6F1",
          card: "#FFFFFF",
          dark: "#1C2B2B",
          teal: {
            DEFAULT: "#0D9488",
            hover: "#0F766E",
            light: "#CCFBF1",
            soft: "#E6F5F2",
          }
        },
        surface: {
          beige: "#F2EEE8",
          cream: "#F9F6F1",
        },
        text: {
          primary: "#111827",
          secondary: "#6B7280",
          muted: "#9CA3AF",
        }
      },
      letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.025em',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2.5rem',
      },
      boxShadow: {
        'premium': '0 25px 50px -12px rgba(0, 0, 0, 0.04)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      }
    },
  },
  plugins: [],
}
