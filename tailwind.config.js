/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // your source files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
    "bg-red-100",
    "bg-blue-100",
    "bg-green-100",
    "bg-sky-100",
    "bg-yellow-100",
    "bg-orange-100",
    "bg-red-200",
    "bg-gray-300",
    "bg-cyan-100",
    "bg-rose-100",
  ],
};
