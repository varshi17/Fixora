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
        // Primary Design System
        primary: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB', // Primary
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
          950: '#172554',
        },
        accent: {
          400: '#38BDF8', // Sky accent
          500: '#0EA5E9',
        },
        secondaryAccent: {
          light: '#4F46E5',
          dark: '#818CF8',
        },
        // Semantic colors
        success: '#16A34A',
        warning: '#F59E0B',
        error:   '#DC2626',
        // Brand backgrounds
        surface: '#F8FAFC',
        // Heading / body
        heading: '#0F172A',
        body:    '#475569',
        muted:   '#64748B',
        // Legacy teal (for other pages)
        brand: {
          50:  '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },
        civic: {
          pending:    '#F59E0B',
          inProgress: '#2563EB',
          resolved:   '#16A34A',
          critical:   '#DC2626',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'Inter', '-apple-system', 'sans-serif'],
        body:    ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        sans:    ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        // Design system typography scale
        'hero':    ['56px', { lineHeight: '1.1', fontWeight: '800', letterSpacing: '-0.03em' }],
        'hero-sm': ['34px', { lineHeight: '1.15', fontWeight: '800', letterSpacing: '-0.025em' }],
        'main-heading': ['36px', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.025em' }],
        'section': ['32px', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.02em' }],
        'section-heading': ['26px', { lineHeight: '1.25', fontWeight: '600', letterSpacing: '-0.018em' }],
        'section-sm': ['26px', { lineHeight: '1.25', fontWeight: '700', letterSpacing: '-0.018em' }],
        'card-title': ['20px', { lineHeight: '1.3', fontWeight: '600' }],
        'body':    ['16px', { lineHeight: '1.6' }],
        'nav':     ['15px', { lineHeight: '1.4' }],
        'small-label': ['13.5px', { lineHeight: '1.5', fontWeight: '500' }],
        'caption': ['13px', { lineHeight: '1.5' }],
      },
      spacing: {
        // 8px grid
        '4.5': '1.125rem',
        '13':  '3.25rem',
        '18':  '4.5rem',
        '22':  '5.5rem',
        '26':  '6.5rem',
        '30':  '7.5rem',
      },
      borderRadius: {
        'xl':  '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'card':      '0 1px 3px 0 rgba(15,23,42,0.07), 0 4px 16px -2px rgba(15,23,42,0.06)',
        'card-hover':'0 4px 20px -4px rgba(37,99,235,0.14), 0 8px 32px -8px rgba(15,23,42,0.10)',
        'primary':   '0 4px 14px -2px rgba(37,99,235,0.35)',
        'soft':      '0 2px 8px -2px rgba(15,23,42,0.08)',
        'glow':      '0 0 25px -5px rgba(37,99,235,0.4)',
        'xs':        '0 1px 2px 0 rgba(15,23,42,0.05)',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232563EB' fill-opacity='0.03'%3E%3Cpath d='M0 0h40v40H0V0zm1 1h38v38H1V1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
