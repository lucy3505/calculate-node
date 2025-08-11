// eslint-disable-next-line no-undef
const flowbite = require("flowbite-react/tailwind");

// Add the missing import statement for 'require'
// const require = require;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", flowbite.content()],
  theme: {
    extend: {},
  },
  // eslint-disable-next-line no-undef
  plugins: [flowbite.plugin(), require("tailwind-scrollbar")],
};
