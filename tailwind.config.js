/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#e6eaf0',
                    100: '#ccd5e1',
                    200: '#99abc3',
                    300: '#6681a5',
                    400: '#335787',
                    500: '#0A2540',
                    600: '#081e33',
                    700: '#061626',
                    800: '#040f1a',
                    900: '#02070d',
                },
                secondary: {
                    50: '#e6fff5',
                    100: '#ccffeb',
                    200: '#99ffd7',
                    300: '#66ffc3',
                    400: '#33ffaf',
                    500: '#00FF88',
                    600: '#00cc6d',
                    700: '#009952',
                    800: '#006637',
                    900: '#00331b',
                },
                accent: {
                    50: '#e6fff5',
                    100: '#ccffeb',
                    200: '#99ffd7',
                    300: '#66ffc3',
                    400: '#33ffaf',
                    500: '#00FF88',
                    600: '#00cc6d',
                    700: '#009952',
                    800: '#006637',
                    900: '#00331b',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                heading: ['Poppins', 'Inter', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-down': 'slideDown 0.5s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(0.9)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
            },
            backgroundImage: {
                'gradient-primary': 'linear-gradient(135deg, #0A2540 0%, #0A2540 100%)',
                'gradient-secondary': 'linear-gradient(135deg, #00FF88 0%, #00cc6d 100%)',
                'gradient-hero': 'linear-gradient(135deg, #0A2540 0%, #0A2540 60%, #00FF88 100%)',
                'gradient-dark': 'linear-gradient(180deg, #0A2540 0%, #081e33 100%)',
            }
        },
    },
    plugins: [],
}
