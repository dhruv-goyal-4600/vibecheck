/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      "colors": {
              "inverse-on-surface": "#f3f0ea",
              "tertiary-fixed-dim": "#ffb59d",
              "surface-container": "#f0eee8",
              "primary-container": "#2d5016",
              "surface-container-highest": "#e5e2dc",
              "on-background": "#1c1c18",
              "on-primary-container": "#98c27b",
              "tertiary-fixed": "#ffdbd0",
              "on-surface-variant": "#43493d",
              "on-surface": "#1c1c18",
              "surface-container-lowest": "#ffffff",
              "surface": "#fcf9f3",
              "on-secondary-fixed": "#2e1500",
              "primary-fixed-dim": "#a8d38a",
              "surface-container-low": "#f6f3ed",
              "secondary-container": "#fdac67",
              "primary": "#173901",
              "error": "#ba1a1a",
              "on-primary-fixed": "#0a2100",
              "surface-container-high": "#ebe8e2",
              "on-secondary": "#ffffff",
              "on-error": "#ffffff",
              "tertiary-container": "#852600",
              "secondary": "#8c4f11",
              "on-tertiary-container": "#ff9d7d",
              "inverse-surface": "#31312d",
              "secondary-fixed-dim": "#ffb77c",
              "on-secondary-fixed-variant": "#6d3900",
              "on-primary-fixed-variant": "#2c4f15",
              "surface-dim": "#dcdad4",
              "inverse-primary": "#a8d38a",
              "background": "#fcf9f3",
              "surface-tint": "#43682b",
              "on-primary": "#ffffff",
              "tertiary": "#5e1900",
              "on-tertiary": "#ffffff",
              "error-container": "#ffdad6",
              "primary-fixed": "#c4efa3",
              "surface-variant": "#e5e2dc",
              "outline": "#73796c",
              "on-error-container": "#93000a",
              "surface-bright": "#fcf9f3",
              "on-secondary-container": "#763f00",
              "outline-variant": "#c3c9b9",
              "on-tertiary-fixed-variant": "#842600",
              "secondary-fixed": "#ffdcc2"
      },
      "borderRadius": {
              "DEFAULT": "0.125rem",
              "lg": "0.25rem",
              "xl": "0.5rem",
              "full": "0.75rem"
      },
      "fontFamily": {
              "headline": [
                      "Newsreader", "Cormorant Garamond", "serif"
              ],
              "body": [
                      "Manrope", "sans-serif"
              ],
              "label": [
                      "Manrope", "sans-serif"
              ]
      }
    },
  },
  plugins: [],
}
