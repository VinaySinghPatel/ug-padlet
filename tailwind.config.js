/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#6366f1', // Example primary color, adjust based on images if I could extract exact hex
                secondary: '#4f46e5',
                background: '#f9fafb',
                surface: '#ffffff',
                text: '#111827',
                muted: '#6b7280',
            }
        },
    },
    plugins: [],
}
