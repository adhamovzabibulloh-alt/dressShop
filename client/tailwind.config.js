/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
            },
            colors: {
                // Space theme colors
                'space-dark': '#0a0a1a',
                'space-deep': '#0d0d23',
                'cosmic-purple': '#1a0a2e',
                'nebula-pink': '#ff6b9d',
                'nebula-purple': '#a855f7',
                'star-white': '#e8f4f8',
                'cyan-glow': '#00d4ff',
                'cosmic-blue': '#3b82f6',
                glass: 'rgba(255, 255, 255, 0.05)',
                'glass-border': 'rgba(0, 212, 255, 0.2)',
            },
            animation: {
                'twinkle': 'twinkle 3s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
                'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
                'shooting-star': 'shooting-star 3s linear infinite',
            },
            keyframes: {
                twinkle: {
                    '0%, 100%': { opacity: '0.3' },
                    '50%': { opacity: '1' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'glow-pulse': {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)' },
                    '50%': { boxShadow: '0 0 40px rgba(0, 212, 255, 0.6)' },
                },
                'shooting-star': {
                    '0%': { transform: 'translateX(-100%) translateY(-100%)', opacity: '1' },
                    '70%': { opacity: '1' },
                    '100%': { transform: 'translateX(100vw) translateY(100vh)', opacity: '0' },
                },
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
