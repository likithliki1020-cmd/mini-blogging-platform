import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import animate from "tailwindcss-animate";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode    : ["class", "dark"],
  content     : [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center  : true,
      padding : "2rem",
      screens : { "2xl": "1400px" },
    },
    extend: {
      colors: {
        ink: {
          50  : "var(--ink-50)",
          100 : "var(--ink-100)",
          200 : "var(--ink-200)",
          300 : "var(--ink-300)",
          400 : "var(--ink-400)",
          500 : "var(--ink-500)",
          600 : "var(--ink-600)",
          700 : "var(--ink-700)",
          800 : "var(--ink-800)",
          900 : "var(--ink-900)",
          950 : "var(--ink-950)",
        },
        gold: {
          300 : "var(--gold-300)",
          400 : "var(--gold-400)",
          500 : "var(--gold-500)",
          600 : "var(--gold-600)",
        },
        border      : "hsl(var(--border))",
        input       : "hsl(var(--input))",
        ring        : "hsl(var(--ring))",
        background  : "hsl(var(--background))",
        foreground  : "hsl(var(--foreground))",
        primary: {
          DEFAULT    : "hsl(var(--primary))",
          foreground : "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT    : "hsl(var(--secondary))",
          foreground : "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT    : "hsl(var(--destructive))",
          foreground : "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT    : "hsl(var(--muted))",
          foreground : "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT    : "hsl(var(--accent))",
          foreground : "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT    : "hsl(var(--popover))",
          foreground : "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT    : "hsl(var(--card))",
          foreground : "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        display : ["var(--font-display)", ...defaultTheme.fontFamily.serif],
         body    : ["var(--font-body)",    ...defaultTheme.fontFamily.serif],
         mono    : ["var(--font-mono)",    ...defaultTheme.fontFamily.mono],
         sans    : [...defaultTheme.fontFamily.sans],
      },
      borderRadius: {
        lg : "var(--radius)",
        md : "calc(var(--radius) - 2px)",
        sm : "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from : { height: "0" },
          to   : { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from : { height: "var(--radix-accordion-content-height)" },
          to   : { height: "0" },
        },
        fadeUp: {
          from : { opacity: "0", transform: "translateY(16px)" },
          to   : { opacity: "1", transform: "translateY(0)"    },
        },
        fadeIn: {
          from : { opacity: "0" },
          to   : { opacity: "1" },
        },
        pulse: {
          "0%, 100%" : { opacity: "1"   },
          "50%"      : { opacity: "0.4" },
        },
        shimmer: {
          from : { backgroundPosition: "-200% 0" },
          to   : { backgroundPosition: "200% 0"  },
        },
      },
      animation: {
        "accordion-down" : "accordion-down 0.2s ease-out",
        "accordion-up"   : "accordion-up 0.2s ease-out",
        "fade-up"        : "fadeUp 0.5s ease forwards",
        "fade-in"        : "fadeIn 0.4s ease forwards",
        "pulse"          : "pulse 1.5s ease-in-out infinite",
        "shimmer"        : "shimmer 2s linear infinite",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body"        : "hsl(var(--foreground))",
            "--tw-prose-headings"    : "hsl(var(--foreground))",
            "--tw-prose-links"       : "hsl(var(--primary))",
            "--tw-prose-bold"        : "hsl(var(--foreground))",
            "--tw-prose-quotes"      : "hsl(var(--muted-foreground))",
            "--tw-prose-code"        : "hsl(var(--foreground))",
            "--tw-prose-hr"          : "hsl(var(--border))",
            "--tw-prose-th-borders"  : "hsl(var(--border))",
            "--tw-prose-td-borders"  : "hsl(var(--border))",
            fontFamily               : "var(--font-body)",
            fontSize                 : "1.125rem",
            lineHeight               : "1.85",
            maxWidth                 : "none",
          },
        },
      },
    },
  },
  plugins: [
    animate,
    typography,
  ],
} satisfies Config;

export default config;