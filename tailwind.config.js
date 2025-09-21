/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cred-purple': '#7c3aed',
        'cred-blue': '#1e40af',
        'cred-cyan': '#0891b2',
        'cred-gold': '#d97706',
        'cred-green': '#059669',
        'cred-gray': '#64748b',
        'cred-light-gray': '#f8fafc',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'particle-float': 'particleFloat 6s ease-in-out infinite',
        'morphing-shape': 'morphingShape 10s ease-in-out infinite',
        'crazy-gradient': 'crazyGradient 8s ease infinite',
        'insane-pulse': 'insanePulse 2s ease-in-out infinite',
        'crazy-rotate': 'crazyRotate 4s linear infinite',
        'morphing-glow': 'morphingGlow 3s ease-in-out infinite',
      },
      keyframes: {
        particleFloat: {
          '0%, 100%': { 
            transform: 'translateY(0px) rotate(0deg) scale(1)',
            opacity: '0.7',
          },
          '25%': { 
            transform: 'translateY(-20px) rotate(90deg) scale(1.1)',
            opacity: '1',
          },
          '50%': { 
            transform: 'translateY(-40px) rotate(180deg) scale(0.9)',
            opacity: '0.8',
          },
          '75%': { 
            transform: 'translateY(-20px) rotate(270deg) scale(1.05)',
            opacity: '0.9',
          },
        },
        morphingShape: {
          '0%': { 
            'border-radius': '50% 20% 30% 40%',
            transform: 'rotate(0deg) scale(1)',
          },
          '25%': { 
            'border-radius': '20% 50% 40% 30%',
            transform: 'rotate(90deg) scale(1.1)',
          },
          '50%': { 
            'border-radius': '40% 30% 50% 20%',
            transform: 'rotate(180deg) scale(0.9)',
          },
          '75%': { 
            'border-radius': '30% 40% 20% 50%',
            transform: 'rotate(270deg) scale(1.05)',
          },
          '100%': { 
            'border-radius': '50% 20% 30% 40%',
            transform: 'rotate(360deg) scale(1)',
          },
        },
        crazyGradient: {
          '0%': { 
            'background-position': '0% 50%',
            filter: 'hue-rotate(0deg)',
          },
          '25%': { 
            'background-position': '100% 50%',
            filter: 'hue-rotate(90deg)',
          },
          '50%': { 
            'background-position': '50% 100%',
            filter: 'hue-rotate(180deg)',
          },
          '75%': { 
            'background-position': '50% 0%',
            filter: 'hue-rotate(270deg)',
          },
          '100%': { 
            'background-position': '0% 50%',
            filter: 'hue-rotate(360deg)',
          },
        },
        insanePulse: {
          '0%, 100%': { 
            transform: 'scale(1)',
            'box-shadow': '0 0 20px rgba(124, 58, 237, 0.3)',
          },
          '25%': { 
            transform: 'scale(1.05)',
            'box-shadow': '0 0 40px rgba(124, 58, 237, 0.6)',
          },
          '50%': { 
            transform: 'scale(1.1)',
            'box-shadow': '0 0 60px rgba(124, 58, 237, 0.8)',
          },
          '75%': { 
            transform: 'scale(1.05)',
            'box-shadow': '0 0 40px rgba(124, 58, 237, 0.6)',
          },
        },
        crazyRotate: {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '25%': { transform: 'rotate(90deg) scale(1.1)' },
          '50%': { transform: 'rotate(180deg) scale(0.9)' },
          '75%': { transform: 'rotate(270deg) scale(1.05)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        },
        morphingGlow: {
          '0%': { 
            'box-shadow': '0 0 20px rgba(124, 58, 237, 0.3)',
            'border-radius': '20px',
          },
          '33%': { 
            'box-shadow': '0 0 40px rgba(30, 64, 175, 0.5)',
            'border-radius': '30px',
          },
          '66%': { 
            'box-shadow': '0 0 60px rgba(8, 145, 178, 0.7)',
            'border-radius': '25px',
          },
          '100%': { 
            'box-shadow': '0 0 20px rgba(124, 58, 237, 0.3)',
            'border-radius': '20px',
          },
        },
      },
    },
  },
  plugins: [],
}
