/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                myFontFamily: ['Nunito', 'sans-serif'],
            },
            colors: {
                frankgreen: {
                    DEFAULT: '#829821',
                    hover: '#72851d',
                },
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(-4px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
            animation: {
                fadeIn: 'fadeIn 0.18s ease-out',
            },
        },
    },
    plugins: [],
};
