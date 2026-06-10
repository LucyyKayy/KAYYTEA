/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // KAYY TEA Brand Palette
        obsidian: '#080A07',
        'obsidian-light': '#0F1410',
        'emerald-deep': '#1A3A2A',
        'emerald-rich': '#2D6A4F',
        'emerald-glow': '#3A8A60',
        'gold-deep': '#8B6914',
        'gold-rich': '#C9A84C',
        'gold-light': '#E8C97A',
        'gold-shimmer': '#F5E0A3',
        cream: '#F0E8D5',
        'cream-soft': '#FAF5EC',
        'cream-dim': '#D4C9B0',
        charcoal: '#1C1C1C',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Palatino Linotype', 'serif'],
        body: ['var(--font-body)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['clamp(4rem, 12vw, 10rem)', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        'display-xl': ['clamp(3rem, 8vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(1.75rem, 4vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'editorial': ['clamp(1.1rem, 2vw, 1.4rem)', { lineHeight: '1.8', letterSpacing: '0.01em' }],
        'caption': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.15em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '38': '9.5rem',
        '72': '18rem',
        '88': '22rem',
        '96': '24rem',
        '128': '32rem',
      },
      animation: {
        'fade-up': 'fadeUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1.5s ease forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'line-grow': 'lineGrow 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'text-reveal': 'textReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        lineGrow: {
          '0%': { scaleX: '0' },
          '100%': { scaleX: '1' },
        },
        textReveal: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0% 0 0)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #8B6914 0%, #C9A84C 40%, #F5E0A3 60%, #C9A84C 100%)',
        'emerald-gradient': 'linear-gradient(135deg, #1A3A2A 0%, #2D6A4F 100%)',
        'obsidian-gradient': 'linear-gradient(180deg, #080A07 0%, #0F1410 100%)',
        'radial-gold': 'radial-gradient(ellipse at center, rgba(201, 168, 76, 0.15) 0%, transparent 70%)',
        'radial-emerald': 'radial-gradient(ellipse at center, rgba(45, 106, 79, 0.15) 0%, transparent 70%)',
      },
      boxShadow: {
        'gold': '0 0 40px rgba(201, 168, 76, 0.2)',
        'gold-lg': '0 0 80px rgba(201, 168, 76, 0.25)',
        'emerald': '0 0 40px rgba(45, 106, 79, 0.25)',
        'luxury': '0 25px 80px rgba(0, 0, 0, 0.6)',
        'card': '0 8px 40px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(201, 168, 76, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'silk': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1200': '1200ms',
      },
    },
  },
  plugins: [],
}
