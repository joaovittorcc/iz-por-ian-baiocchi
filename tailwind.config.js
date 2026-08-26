/**
 * Tokens extraídos de stitch-export/.../z_gastronomy/DESIGN.md (paleta, tipografia,
 * espaçamento) e conferidos contra o tailwind.config embutido nos code.html do export.
 * "Sophisticated Minimalism": tons neutros (charcoal/stone/off-white), tipografia
 * editorial (serifada em headlines + grotesca em corpo), grid fixo 1200px, cantos
 * quase retos. Paleta própria do Íz — não reaproveita a paleta do Boteco Posto 15.
 */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface": "#faf9f7",
        "surface-dim": "#dadad8",
        "surface-bright": "#faf9f7",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f4f3f1",
        "surface-container": "#efeeec",
        "surface-container-high": "#e9e8e6",
        "surface-container-highest": "#e3e2e0",
        "on-surface": "#1a1c1b",
        "on-surface-variant": "#444748",
        "inverse-surface": "#2f3130",
        "inverse-on-surface": "#f1f1ef",
        "outline": "#747878",
        "outline-variant": "#c4c7c7",
        "surface-tint": "#5f5e5e",
        "primary": "#000000",
        "on-primary": "#ffffff",
        "primary-container": "#1c1b1b",
        "on-primary-container": "#858383",
        "inverse-primary": "#c8c6c5",
        "secondary": "#735a3a",
        "on-secondary": "#ffffff",
        "secondary-container": "#fddab2",
        "on-secondary-container": "#785e3e",
        "tertiary": "#000000",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#1b1c19",
        "on-tertiary-container": "#858480",
        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        "primary-fixed": "#e5e2e1",
        "primary-fixed-dim": "#c8c6c5",
        "on-primary-fixed": "#1c1b1b",
        "on-primary-fixed-variant": "#474746",
        "secondary-fixed": "#ffddb6",
        "secondary-fixed-dim": "#e2c19b",
        "on-secondary-fixed": "#291801",
        "on-secondary-fixed-variant": "#594325",
        "tertiary-fixed": "#e5e2dd",
        "tertiary-fixed-dim": "#c8c6c2",
        "on-tertiary-fixed": "#1b1c19",
        "on-tertiary-fixed-variant": "#474743",
        "background": "#faf9f7",
        "on-background": "#1a1c1b",
        "surface-variant": "#e3e2e0"
      },
      borderRadius: {
        none: "0px",
        DEFAULT: "2px",
        sm: "2px",
        md: "2px",
        lg: "4px",
        xl: "6px",
        full: "9999px"
      },
      spacing: {
        "unit": "8px",
        "gutter": "24px",
        "container-max": "1200px",
        "margin-desktop": "64px",
        "margin-mobile": "20px"
      },
      fontFamily: {
        "display-lg": ["\"Libre Caslon Text\"", "serif"],
        "display-lg-mobile": ["\"Libre Caslon Text\"", "serif"],
        "headline-md": ["\"Libre Caslon Text\"", "serif"],
        "headline-sm": ["\"Libre Caslon Text\"", "serif"],
        "body-lg": ["\"Hanken Grotesk\"", "sans-serif"],
        "body-md": ["\"Hanken Grotesk\"", "sans-serif"],
        "label-caps": ["\"Hanken Grotesk\"", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["64px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "400" }],
        "display-lg-mobile": ["40px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "400" }],
        "headline-md": ["32px", { lineHeight: "1.3", fontWeight: "400" }],
        "headline-sm": ["24px", { lineHeight: "1.4", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "label-caps": ["12px", { lineHeight: "1.0", letterSpacing: "0.1em", fontWeight: "600" }]
      }
    }
  },
  plugins: []
};
