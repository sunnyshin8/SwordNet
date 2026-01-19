/** @type {import('tailwindcss').Config} */
const config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // ProtonVPN Brand Colors (Hardcoded for safety)
                proton: {
                    bg: '#100f1c',      // Dark text/bg
                    bg_light: '#1c1b2e', // Lighter container
                    purple: '#6d4aff',   // Primary Action
                    purple_hover: '#5835e0',
                    teal: '#b4e0cf',     // Secondary/Safe
                    text: '#f5f5f7',     // Main text
                    muted: '#8f9099'     // Muted text
                },
                // Re-map Shadcn/UI variables if we use them
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
            },
        },
    },
    plugins: [],
};
module.exports = config;
