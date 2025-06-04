/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {      
      width: {
        'line-width': `${(2 * 3 + 4 * 2) * 1.4142135623731}px`,
      },
      boxShadow: {
        bottom: '0 4px 4px -4px rgba(0, 0, 0, 0.1)',
      },     
      colors: {
        "linkedIn-blue": "#0A66C2",
        "primaryBg": " #E8EBF4",
        "secondaryBg": "#FEFEFE",
        "primaryText": "#313E4E",
        "secondaryText": "#84898C",
        "primaryAccent": "#5799D5",
        "secondaryAccent": "#3F85C2",
      },
    },
  },
  plugins: [],
};
  
