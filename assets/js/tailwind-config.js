/**
 * The Strategic Desk — Tailwind CSS Design Tokens
 * Warm ivory canvas (#F7F6F0), obsidian (#0B0B0B), editorial gold (#C9A227),
 * Playfair Display & Inter typography, light & dark theme support.
 */
tailwind.config = {
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        md: '1.5rem',
        xl: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1240px',
      },
    },
    extend: {
      colors: {
        obsidian: '#0B0B0B',
        gold: {
          DEFAULT: '#C9A227',
          bright: '#D4AD37',
          dark: '#8E6F12',
        },
        cream: '#F7F6F0',
        paper: '#FFFFFF',
        offwhite: '#F7F6F0',
        charcoal: '#282828',
        slate: '#62605A',
        hairline: '#E4E2DA',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'Times', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        site: '1240px',
        article: '680px',
      },
    },
  },
};
