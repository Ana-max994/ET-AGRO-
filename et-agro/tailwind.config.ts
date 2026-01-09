import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        ethiopic: ["'Noto Sans Ethiopic'", 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#0F766E',
          fg: '#ECFDF5',
        },
        accent: '#C2410C',
      },
    },
  },
  plugins: [],
}
export default config
