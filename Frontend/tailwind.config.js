/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx}",
        "./src/components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
                display: ['var(--font-space-grotesk)', 'var(--font-inter)', 'sans-serif'],
            },
            colors: {
                'gmu-teal': {
                    50: '#F0FDFA',
                    100: '#CCFBF1',
                    200: '#99F6E4',
                    300: '#5EEAD4',
                    400: '#2DD4BF',
                    DEFAULT: '#0D9488',
                    500: '#14B8A6',
                    600: '#0D9488',
                    700: '#0F766E',
                    800: '#115E59',
                    900: '#042F2E',
                    950: '#022120',
                },
                'gmu-navy': {
                    800: '#1E293B',
                    850: '#172033',
                    900: '#0F172A',
                    950: '#0B1120',
                    999: '#030712',
                },
                'gmit-teal': {
                    DEFAULT: '#0D9488',
                    light: '#14B8A6',
                    dark: '#0F766E',
                },
                'kmit-teal': {
                    DEFAULT: '#0D9488',
                    80: '#14B8A6',
                    90: '#0F766E',
                },
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(13, 148, 136, 0.15)',
                'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
                'glow-teal': '0 0 25px -5px rgba(20, 184, 166, 0.4)',
                'glow-amber': '0 0 20px -5px rgba(245, 158, 11, 0.4)',
                'card-hover': '0 20px 40px -15px rgba(13, 148, 136, 0.2)',
            },
            animation: {
                'blob-1': 'blob 18s ease-in-out infinite',
                'blob-2': 'blob 22s ease-in-out 3s infinite reverse',
                'blob-3': 'blob 26s ease-in-out 6s infinite',
                'fade-up': 'fadeUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'fade-in': 'fadeIn 0.3s ease-out forwards',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
                'dot-bounce': 'dotBounce 1.4s infinite ease-in-out both',
            },
            keyframes: {
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.15)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                },
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(16px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: '1', boxShadow: '0 0 15px rgba(239, 68, 68, 0.4)' },
                    '50%': { opacity: '0.8', boxShadow: '0 0 5px rgba(239, 68, 68, 0.1)' },
                },
                shimmer: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(100%)' },
                },
                dotBounce: {
                    '0%, 80%, 100%': { transform: 'scale(0)' },
                    '40%': { transform: 'scale(1)' },
                },
            },
        },
    },
    plugins: [],
};