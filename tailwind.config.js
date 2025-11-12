/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'primary': ['PP Neue Montreal', 'sans-serif'],
      },
      // Add semantic spacing tokens to centralize micro-sizes used across the app
      spacing: {
        'dot-sm': '0.25rem',     // 4px
        'shift-sm': '0.5rem',    // 8px
        'shift-md': '1.125rem',  // 18px
        'offset-lg': '2.125rem', // 34px
        'anim-lg': '1.25rem',    // 20px
      },
      // Add a fluid font size token example
      fontSize: {
        'fluid-lg': 'clamp(1.25rem, 2.5vw, 2rem)'
      },
      colors: {
        'text-primary': 'rgba(245, 245, 245, 0.9)',
      },
    },
  },
  plugins: [],
}

