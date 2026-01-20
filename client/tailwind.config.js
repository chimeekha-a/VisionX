/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: '#020617',
                'slate-custom': '#0f172a',
                'slate-800': '#1e293b'
            }
        },
    },
    plugins: [],
}
