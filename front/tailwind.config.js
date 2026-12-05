/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                myFontFamily: ['Nunito', 'sans-serif'],
            },
            colors: {
                // Alias heredado temporalmente hasta completar la migración global
                frankgreen: {
                    DEFAULT: '#829821',
                    hover: '#72851d',
                },
                // Tokens semánticos Dual-Theme (definidos en src/index.css)
                canvas: 'var(--bg-canvas)',
                surface: 'var(--bg-surface)',
                elevated: 'var(--bg-elevated)',
                'border-subtle': 'var(--border-subtle)',
                'border-strong': 'var(--border-strong)',
                'ink-primary': 'var(--text-primary)',
                'ink-secondary': 'var(--text-secondary)',
                'ink-muted': 'var(--text-muted)',
                brand: {
                    mark: 'var(--brand-mark)',
                    solid: 'var(--brand-solid)',
                    hover: 'var(--brand-solid-hover)',
                    on: 'var(--brand-on-solid)',
                    text: 'var(--brand-text)',
                    tint: 'var(--brand-tint)',
                    'tint-border': 'var(--brand-tint-border)',
                },
                focus: 'var(--focus-ring)',
                disabled: {
                    bg: 'var(--disabled-bg)',
                    text: 'var(--disabled-text)',
                },
                status: {
                    success: 'var(--status-success)',
                    warning: 'var(--status-warning)',
                    danger: 'var(--status-danger)',
                    info: 'var(--status-info)',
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
