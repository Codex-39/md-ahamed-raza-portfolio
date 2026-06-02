/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primaryBg: '#050816',
        secondaryBg: '#0B1020',
        cardBg: 'rgba(255, 255, 255, 0.04)',
        primaryAccent: '#8B5CF6', // Purple
        secondaryAccent: '#6366F1', // Indigo
        accentGlow: '#A855F7', // Glow purple
        textPrimary: '#FFFFFF',
        textSecondary: '#94A3B8',
        borderColor: 'rgba(255, 255, 255, 0.08)',
        
        // Light Mode colors
        lightPrimaryBg: '#F8FAFC',
        lightSecondaryBg: '#FFFFFF',
        lightCardBg: '#FFFFFF',
        lightTextPrimary: '#0F172A',
        lightTextSecondary: '#64748B',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(139, 92, 246, 0.1), 0 0 10px rgba(139, 92, 246, 0.05)' },
          '100%': { boxShadow: '0 0 15px rgba(139, 92, 246, 0.3), 0 0 25px rgba(139, 92, 246, 0.15)' },
        }
      },
      backdropBlur: {
        xs: '2px',
        xl: '20px',
        '2xl': '40px',
      }
    },
  },
  plugins: [],
}
