/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta Lifebox light
        ink: "#fcf7f0",         // fundo principal (creme claro)
        carbon: "#FFFFFF",      // cards (branco)
        graphite: "#F5EFE6",    // elevado (bege suave)
        flame: "#EA580C",       // laranja marca
        ember: "#C2410C",       // laranja escuro (hover)
        gold: "#B8860B",        // dourado (mais contraste em fundo claro)
        cream: "#1A1A1A",       // texto principal (escuro)
        bone: "#2D2D2D",       // texto secundário
        ash: "#5C5C5C",         // cinza texto
        line: "#E5DDD3",        // linhas/divisores (bege)
      },
      fontFamily: {
        display: ['"Linear Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        lofi: ['"Lofi Cottage Free"', 'cursive'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
