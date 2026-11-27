/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Clinical teal. `primary` keeps its name so existing classes inherit the new accent.
        primary: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488', // Primary accent (teal-600)
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
        // Legacy aliases now resolve to slate neutrals.
        navy: {
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        ice: {
          50: '#f8fafc',
          100: '#f8fafc',
          200: '#f1f5f9',
          300: '#e2e8f0',
        },
        healthcare: {
          blue: '#0d9488',
          navy: '#0f172a',
          ice: '#f8fafc',
          emerald: '#10b981',
          teal: '#0d9488',
          softBg: '#f8fafc'
        }
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', '"Liberation Mono"', 'monospace'],
      },
      // Tailwind v3 has no `shadow-xs`; defined here so the design system's depth scale exists.
      boxShadow: {
        '2xs': '0 1px 1px 0 rgb(15 23 42 / 0.04)',
        'xs': '0 1px 2px 0 rgb(15 23 42 / 0.05)',
        'card': '0 1px 2px 0 rgb(15 23 42 / 0.05)',
        'card-hover': '0 2px 6px -1px rgb(15 23 42 / 0.08)',
        'blue-glow': '0 1px 2px 0 rgb(15 23 42 / 0.05)',
      }
    },
  },
  plugins: [],
}
