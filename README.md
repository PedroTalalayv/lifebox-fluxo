# Lifebox · Fluxo de Revisão e Aprovação no ClickUp

Site institucional interno em React + Vite + Tailwind CSS apresentando o novo fluxo operacional de revisão e aprovação da equipe de marketing da Lifebox Burger.

## Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Lucide React (ícones)
- Tipografia: Fraunces (display) + Inter (texto) + JetBrains Mono (técnico)

## Paleta Lifebox

| Token | Hex | Uso |
|---|---|---|
| ink | #0B0B0C | Fundo principal |
| carbon | #141416 | Cards |
| graphite | #1E1E22 | Elementos elevados |
| flame | #D62828 | Vermelho marca / acentos |
| ember | #A11D1D | Hover do vermelho |
| gold | #D4A24C | Destaque premium |
| cream | #F5EFE6 | Texto principal |
| bone | #E8DFD1 | Texto secundário |
| ash | #6B6B70 | Texto de apoio |
| line | #2A2A2F | Linhas e divisores |

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview
```

A pasta `dist/` é gerada com tudo pronto para hospedagem (Vercel, Netlify, GitHub Pages, etc).

## Estrutura

```
src/
├── App.jsx
├── main.jsx
├── index.css
└── components/
    ├── Header.jsx          → Navegação fixa com âncoras
    ├── Hero.jsx            → Apresentação principal + 4 pilares
    ├── Fluxos.jsx          → Mídia ON / OFF com tabs e fluxograma
    ├── StatusPipeline.jsx  → 10 status do pipeline
    ├── CustomFields.jsx    → 4 campos personalizados
    ├── Automacoes.jsx      → 3 automações nativas
    ├── AntesDepois.jsx     → Comparativo WhatsApp x ClickUp
    └── Footer.jsx          → Resumo final + branding
```

## Seções

1. **Hero** — Apresentação direta da mudança e pilares
2. **Fluxos** — Tabs interativas Mídia ON / Mídia OFF com fluxograma de 4 etapas
3. **Status** — 10 status do pipeline em grid com indicadores visuais
4. **Custom Fields** — 4 campos personalizados com previews dos dropdowns
5. **Automações** — 3 automações no formato Quando → Então
6. **Antes & Depois** — Tabela comparativa em 6 tópicos
7. **Footer** — Resumo final com métricas do fluxo
