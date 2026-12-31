# Código Completo para Atualização Manual no GitHub (`guironas-site`)

## Como aplicar manualmente no site do GitHub (passo a passo)
1. Abra seu repositório `guironasrn2k14-pixel/guironas-site` no GitHub.
2. Para cada um dos **12 arquivos** abaixo, clique no arquivo no GitHub, clique no ícone de lápis (**Edit this file**), selecione tudo (`Ctrl + A`), cole o código completo correspondente e clique em **Commit changes**.
3. Quando terminar o último commit, aguarde cerca de 1 minuto na aba **Actions** do GitHub para o deploy no GitHub Pages atualizar automaticamente.

> **Atenção:** não altere nem apague `vite.config.ts`, `.github/workflows/deploy.yml` ou a pasta `public/`.

### Ordem dos 12 arquivos neste documento
1. `index.html`
2. `src/index.css`
3. `src/contexts/LanguageContext.tsx`
4. `src/components/Projects.tsx`
5. `src/components/Hero.tsx`
6. `src/components/Contact.tsx`
7. `src/components/FloatingWhatsApp.tsx`
8. `src/components/Header.tsx`
9. `src/components/Workflow.tsx`
10. `src/components/About.tsx`
11. `src/components/Clients.tsx`
12. `src/components/Footer.tsx`

---

## 1/12 — `index.html`

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="google" content="notranslate" />
    <link
      rel="icon"
      href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎥</text></svg>"
    />
    <title>GUIRONAS | Edição de Vídeo — Videoclipes, Vlogs, Receitas e Reels</title>
    <meta
      name="description"
      content="Portfólio de Guilherme Rodrigues (Guironas). Edição de vídeo com ritmo, história e identidade para videoclipes, vlogs de viagem, receitas, YouTube e Reels."
    />
    <meta
      name="keywords"
      content="Guironas, Guilherme Rodrigues, Editor de Vídeo, Videoclipe, Vlog de Viagem, Receitas, Reels, Shorts, YouTube, Edição Audiovisual"
    />

    <!-- Open Graph / WhatsApp / Social Preview -->
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="GUIRONAS | Edição de Vídeo" />
    <meta property="og:url" content="https://guironasrn2k14-pixel.github.io/guironas-site/" />
    <meta property="og:title" content="GUIRONAS | Edição de Vídeo — Videoclipes, Vlogs, Receitas e Reels" />
    <meta
      property="og:description"
      content="Edição de vídeo com ritmo, história e variedade. Assista aos projetos por pasta: Videoclipe, Vlogs de Viagem, Receitas e Anúncios & Curtos."
    />
    <meta
      property="og:image"
      content="https://guironasrn2k14-pixel.github.io/guironas-site/videclipe.png.png"
    />
    <meta property="og:image:width" content="1280" />
    <meta property="og:image:height" content="720" />
    <meta property="og:image:alt" content="GUIRONAS — Portfólio de Edição de Vídeo" />

    <!-- Twitter / X Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GUIRONAS | Edição de Vídeo — Videoclipes, Vlogs, Receitas e Reels" />
    <meta
      name="twitter:description"
      content="Edição de vídeo com ritmo, história e variedade. Videoclipes, vlogs de viagem, receitas, YouTube e vídeos curtos."
    />
    <meta
      name="twitter:image"
      content="https://guironasrn2k14-pixel.github.io/guironas-site/videclipe.png.png"
    />

    <!-- Schema.org Structured Data -->
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Guilherme Rodrigues (Guironas)",
        "jobTitle": "Editor de Vídeo",
        "url": "https://guironasrn2k14-pixel.github.io/guironas-site/",
        "email": "mailto:guironas@hotmail.com",
        "description": "Editor audiovisual especializado em videoclipes, vlogs de viagem, receitas, vídeos para YouTube e conteúdos curtos."
      }
    </script>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preconnect" href="https://player.vimeo.com" crossorigin />
    <link rel="preconnect" href="https://i.vimeocdn.com" crossorigin />
    <link rel="preconnect" href="https://f.vimeocdn.com" crossorigin />
    <link rel="dns-prefetch" href="https://player.vimeo.com" />
    <link rel="dns-prefetch" href="https://i.vimeocdn.com" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
    <script src="https://player.vimeo.com/api/player.js" defer></script>
  </body>
</html>
```

---

## 2/12 — `src/index.css`

```css
@import url("https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600&family=Syne:wght@600;700&display=swap");
@import "tailwindcss";

:root {
  --color-main-bg: #121316;
  --color-card-bg: #1A1C23;
  --color-text: #F8FAFC;
  --color-text-muted: #8A919E;
  --color-accent: #E11D48;
}

.light {
  --color-main-bg: #FAFAFA;
  --color-card-bg: #FFFFFF;
  --color-text: #0F172A;
  --color-text-muted: #4B5563;
  --color-accent: #E11D48;
}

@theme {
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Syne", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  --color-main-bg: var(--color-main-bg);
  --color-accent: var(--color-accent);
  --color-card-bg: var(--color-card-bg);
  --color-text: var(--color-text);
  --color-text-muted: var(--color-text-muted);
}

/* Editorial studio display rhythm */
h1, h2, .font-display-editorial {
  font-family: var(--font-display);
  letter-spacing: -0.03em;
  line-height: 1.05;
  text-wrap: balance;
}

html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

body {
  background-color: var(--color-main-bg);
  color: var(--color-text);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

/* Custom scrollbar */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--color-main-bg);
}

::-webkit-scrollbar-thumb {
  background: #333;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

.light ::-webkit-scrollbar-thumb {
  background: #cbd5e1;
}

.light ::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* =========================================================================
   LIGHT MODE STYLING OVERRIDES (Minimalist, Professional & Audiovisual)
   ========================================================================= */

/* Transição suave de tema para containers e textos principais (evita jank em iframes e animações móveis) */
body, header, nav, footer, section, [class*="bg-card-bg"], [class*="bg-\[\#"], button, a, h1, h2, h3, h4, h5, h6 {
  transition-property: background-color, border-color, color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

/* Fundo Principal: Off-white bem suave e limpo #FAFAFA */
.light,
.light body,
.light #root {
  background-color: #FAFAFA !important;
  color: #0F172A !important;
}

/* Fundo principal em containers */
.light [class*="bg-\[\#121316\]"] {
  background-color: #FAFAFA !important;
}

/* Cards e containers em modo claro: Branco puro com sombra difusa elegante e borda neutra fina */
.light [class*="bg-\[\#1A1C23\]"],
.light .bg-card-bg {
  background-color: #FFFFFF !important;
  border: 1px solid #E5E7EB !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05) !important;
}

/* Títulos e Marca (GUIRONAS): Preto fechado #0F172A para máximo contraste */
.light [class*="text-\[\#F8FAFC\]"],
.light .text-white,
.light h1,
.light h2,
.light h3,
.light h4,
.light h5,
.light h6 {
  color: #0F172A !important;
  opacity: 1 !important;
}

.light a.font-display:not(.bg-accent):not([class*="bg-accent"]),
.light span.font-display:not(.bg-accent):not([class*="bg-accent"]) {
  color: #0F172A !important;
}

/* Textos de Apoio e Descrições: Cinza escuro legível #4B5563 / #374151 */
.light [class*="text-\[\#94A3B8\]"],
.light .text-slate-400,
.light p {
  color: #4B5563 !important;
  opacity: 1 !important;
  font-weight: 400 !important;
}

.light p[class*="font-light"],
.light [class*="font-light"] {
  font-weight: 400 !important;
}

/* Textos secundários, subtítulos e labels em modo claro: #4B5563 / #374151 */
.light [class*="text-\[\#8A919E\]"],
.light .text-gray-400,
.light .text-gray-300,
.light .text-neutral-400,
.light .text-neutral-300 {
  color: #4B5563 !important;
  opacity: 1 !important;
  font-weight: 500 !important;
}

/* Separadores discretos */
.light [class*="text-neutral-600"] {
  color: #9CA3AF !important;
}

/* Cor de Destaque (Accent): Carmesim sóbrio e profissional */
.light .text-accent {
  color: #E11D48 !important;
}

.light .bg-accent,
.light a.bg-accent,
.light button.bg-accent {
  background-color: #E11D48 !important;
  color: #FFFFFF !important;
}

.light .bg-accent text,
.light .bg-accent span,
.light .bg-accent [class*="text-"],
.light .bg-accent * {
  color: #FFFFFF !important;
}

/* Bordas: Remoção de bordas coloridas/azuis/rosas por bordas finas e sutis em cinza neutro */
.light [class*="border-white\/5"],
.light [class*="border-white\/10"],
.light [class*="border-white\/15"],
.light [class*="border-white\/20"] {
  border-color: #E5E7EB !important;
}

.light [class*="hover\:border-white\/15"]:hover,
.light [class*="hover\:border-white\/20"]:hover {
  border-color: #D1D5DB !important;
}

/* Tags e Botões Secundários (Ex: '4 VÍDEOS', 'PRODUTO', etc.): Fundo cinza claro, texto cinza escuro, borda neutra */
.light [class*="bg-white\/\[0.04\]"],
.light [class*="bg-white\/\[0.05\]"],
.light [class*="bg-white\/5"],
.light [class*="bg-white\/\[0.02\]"] {
  background-color: #F3F4F6 !important;
  border: 1px solid #E5E7EB !important;
  color: #1F2937 !important;
  opacity: 1 !important;
}

.light [class*="bg-white\/\[0.04\]"] span,
.light [class*="bg-white\/\[0.05\]"] span,
.light [class*="bg-white\/5"] span,
.light [class*="bg-white\/\[0.02\]"] span {
  color: #1F2937 !important;
  font-weight: 600 !important;
  opacity: 1 !important;
}

/* Container das Pastas de Portfólio */
.light [data-folder-bar],
.light .grid[class*="bg-\[\#1A1C23\]"] {
  background-color: #F3F4F6 !important;
  border: 1px solid #E5E7EB !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05) !important;
}

/* Pasta Selecionada (Fundo Escuro #0F172A com texto branco para contraste forte) */
.light button[data-folder-tab="active"],
.light button[class*="border-accent\/40"],
.light button[class*="bg-\[\#121316\]"] {
  background-color: #0F172A !important;
  color: #FFFFFF !important;
  border: 1px solid #0F172A !important;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.15) !important;
}

.light button[data-folder-tab="active"] span,
.light button[class*="border-accent\/40"] span,
.light button[class*="bg-\[\#121316\]"] span {
  color: #FFFFFF !important;
}

.light button[data-folder-tab="active"] [class*="text-accent"],
.light button[class*="border-accent\/40"] [class*="text-accent"],
.light button[class*="bg-\[\#121316\]"] [class*="text-accent"] {
  color: #CBD5E1 !important;
}

.light button[data-folder-tab="active"] .bg-accent,
.light button[class*="border-accent\/40"] .bg-accent,
.light button[class*="bg-\[\#121316\]"] .bg-accent {
  background-color: #E11D48 !important;
  color: #FFFFFF !important;
  box-shadow: none !important;
}

/* Pasta Inativa */
.light button[data-folder-tab="inactive"],
.light button[class*="border-transparent"] {
  background-color: transparent !important;
  border: 1px solid transparent !important;
  color: #374151 !important;
}

.light button[data-folder-tab="inactive"] span,
.light button[class*="border-transparent"] span {
  color: #1F2937 !important;
}

.light button[data-folder-tab="inactive"] [class*="text-accent"] {
  color: #E11D48 !important;
}

.light button[data-folder-tab="inactive"]:hover,
.light button[class*="border-transparent"]:hover {
  background-color: #FFFFFF !important;
  border-color: #E5E7EB !important;
  color: #0F172A !important;
}

.light button[data-folder-tab="inactive"] [class*="bg-white\/\[0.05\]"],
.light button[class*="border-transparent"] .bg-white\/\[0.04\] {
  background-color: #E5E7EB !important;
  color: #4B5563 !important;
}

/* Botões do Carrossel (< e >) em modo claro */
.light button[class*="bg-\[\#1A1C23\]"] {
  background-color: #FFFFFF !important;
  border: 1px solid #E5E7EB !important;
  color: #0F172A !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05) !important;
}

.light button[class*="bg-\[\#1A1C23\]"]:hover:not(:disabled) {
  border-color: #0F172A !important;
  color: #FFFFFF !important;
  background-color: #0F172A !important;
}

/* Botão Assistir no card */
.light button[class*="text-\[\#F8FAFC\]"] {
  color: #0F172A !important;
  font-weight: 600 !important;
}

.light button[class*="text-\[\#F8FAFC\]"]:hover {
  color: #E11D48 !important;
}

/* Botão Flutuante Minimalista (Solicitar análise de 1 corte) em modo claro */
.light a[data-floating-cta] {
  background-color: #0F172A !important;
  color: #FFFFFF !important;
  border: 1px solid #0F172A !important;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.16) !important;
}

.light a[data-floating-cta]:hover {
  background-color: #1E293B !important;
}

.light a[data-floating-cta] span,
.light a[data-floating-cta] svg {
  color: #FFFFFF !important;
}

/* Mini-seletor de qualificação no CTA final em modo claro */
.light button[data-qualify-option="active"] {
  background-color: #0F172A !important;
  border-color: #0F172A !important;
  color: #FFFFFF !important;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.14) !important;
}

.light button[data-qualify-option="active"] span,
.light button[data-qualify-option="active"] svg {
  color: #FFFFFF !important;
}

.light button[data-qualify-option="inactive"] {
  background-color: #F8FAFC !important;
  border-color: #E5E7EB !important;
  color: #1F2937 !important;
}

.light button[data-qualify-option="inactive"]:hover {
  background-color: #FFFFFF !important;
  border-color: #94A3B8 !important;
  color: #0F172A !important;
}

.light button[data-qualify-option="inactive"] span {
  color: #1F2937 !important;
}

/* Preserva texto branco em overlays sobre vídeo/modal escuro no modo claro */
.light [data-dark-surface] {
  color: #F8FAFC !important;
}

.light [data-dark-surface] h3,
.light [data-dark-surface] span:not(.text-emerald-400) {
  color: #F8FAFC !important;
}

.light [data-dark-surface] p {
  color: #CBD5E1 !important;
}

/* Header fixo em modo claro ao rolar */
.light header[class*="bg-main-bg\/95"] {
  background-color: rgba(250, 250, 250, 0.95) !important;
  border-bottom: 1px solid #E5E7EB !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03) !important;
}

/* Botão Hero Primário em modo claro */
.light a[class*="bg-\[\#F8FAFC\]"] {
  background-color: #0F172A !important;
  color: #FFFFFF !important;
}
.light a[class*="bg-\[\#F8FAFC\]"]:hover {
  background-color: #1E293B !important;
}
.light a[class*="bg-\[\#F8FAFC\]"] svg {
  color: #FFFFFF !important;
}

/* Drawer / Menu lateral em modo claro */
.light aside[class*="bg-\[\#1A1C23\]"] {
  background-color: #FFFFFF !important;
  border-left: 1px solid #E5E7EB !important;
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.05) !important;
}

.light aside[class*="bg-\[\#1A1C23\]"] [class*="bg-\[\#121316\]"] {
  background-color: #F9FAFB !important;
  border-color: #E5E7EB !important;
}

/* Portfolio video player styles */
.portfolio-video-vertical {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

---

## 3/12 — `src/contexts/LanguageContext.tsx`

```tsx
import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'pt' | 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  pt: {
    'nav.home': 'Início',
    'nav.portfolio': 'Trabalhos',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.cta': 'Chamar no WhatsApp',

    'hero.badge': 'Agenda aberta · Novos projetos',
    'hero.title.main': 'Edição de vídeo com ritmo, história e identidade.',
    'hero.desc.main': 'Sou o Guironas. Edito videoclipes, vlogs de viagem, receitas, reels e vídeos comerciais — respeitando o clima de cada gravação e entregando no combinado.',
    'hero.cta.whatsapp': 'Conversar sobre um vídeo',
    'hero.cta.portfolio': 'Explorar pastas',

    'projects.section_tag': 'Portfólio em pastas',
    'projects.section_title': 'Escolha o que você quer assistir',
    'projects.watch': 'Assistir com áudio',
    'projects.featured_label': 'Destaque 16:9 · Videoclipe Oficial',

    'projects.folder.videoclipe': 'Videoclipes',
    'projects.folder.videoclipe.badge': '16:9 · Destaque',
    'projects.folder.videoclipe.desc': 'Sincronia na batida, speed ramps e acabamento visual para a música ganhar força na tela.',

    'projects.folder.vlogs': 'Vlogs de Viagem',
    'projects.folder.vlogs.badge': '9:16 · Viagem',
    'projects.folder.vlogs.desc': 'Viagens, ruas e bastidores editados com leveza, som ambiente e ritmo gostoso de acompanhar.',

    'projects.folder.receitas': 'Receitas',
    'projects.folder.receitas.badge': '9:16 · Cozinha',
    'projects.folder.receitas.desc': 'Preparos leves, som real de cozinha, cortes diretos e legendas fáceis de ler no celular.',

    'projects.folder.curtos': 'Anúncios & Curtos',
    'projects.folder.curtos.badge': 'Reels & Comercial',
    'projects.folder.curtos.desc': 'Reels, Shorts e vídeos comerciais rápidos pensados para prender o olhar logo nos primeiros segundos.',

    'projects.clip.category': 'Videoclipe Oficial · 16:9',
    'projects.clip.title': 'MC Tom da VG — Cadê Você',
    'projects.clip.client': 'MC Tom da VG & DJ IAM',
    'projects.clip.desc': 'Clipe editado em 60 FPS com cortes cravados na batida, speed ramps suaves e tratamento de cor pensado para segurar o clima da música do início ao fim.',
    'projects.clip.note': 'Clima noturno, sincro milimétrica no beat e ritmo de cinema em tela cheia.',

    'projects.tailandia.category': 'Vlog de Viagem · 9:16',
    'projects.tailandia.title': 'Night Market na Tailândia',
    'projects.tailandia.client': 'Viagem & Cultura de Rua',
    'projects.tailandia.desc': 'Passeio pelo Ao Nang Night Market mostrando comidas típicas, movimento das ruas e bastidores da viagem com ritmo leve e envolvente.',
    'projects.tailandia.note': 'Cortes ágeis, som ambiente e sensação de caminhar junto pela feira noturna.',

    'projects.gordinho.category': 'Videoclipe · 16:9',
    'projects.gordinho.title': 'Lembra Daquele Gordinho',
    'projects.gordinho.client': 'Videoclipe Oficial',
    'projects.gordinho.desc': 'Videoclipe editado em 16:9 com cortes no ritmo da faixa, transições marcantes e tratamento de cor para destacar a história e a energia da música.',
    'projects.gordinho.note': 'Narrativa musical com cortes precisos na batida e acabamento de cinema em 16:9.',

    'projects.receita.category': 'Receita & Rotina · 9:16',
    'projects.receita.title': 'Café da Manhã & Bebida de Morango',
    'projects.receita.client': 'Cozinha · Pré-Campeonato',
    'projects.receita.desc': 'Preparo matinal na cozinha com bebida de morango, pão e ovos — cortes dinâmicos no ritmo da fala, som natural e legendas claras.',
    'projects.receita.note': 'Leveza de rotina real na cozinha, sem exageros e gostoso de assistir.',

    'projects.produtos.category': 'Comercial · 9:16',
    'projects.produtos.title': 'Produtos — Unboxing & Apresentação',
    'projects.produtos.client': 'Marca & E-commerce',
    'projects.produtos.desc': 'Vídeo curto apresentando o produto de forma natural e direta, valorizando detalhes reais e ritmo fluido para redes sociais.',
    'projects.produtos.note': 'Foco no produto, cortes limpos e clareza para quem está rolando o feed.',

    'projects.treino.category': 'Reels · 9:16',
    'projects.treino.title': 'Treino de Pernas Motivacional',
    'projects.treino.client': 'Esporte & Energia',
    'projects.treino.desc': 'Edição rápida na academia com cortes na batida e sound design marcante para passar a intensidade do treino em poucos segundos.',
    'projects.treino.note': 'Energia alta, cortes sincronizados e impacto visual do começo ao fim.',

    'about.title.1': 'Não é só cortar vídeo.',
    'about.subtitle.1': 'É sentir o ritmo e respeitar a história de quem está na tela.',
    'about.tags.1': 'Ritmo',
    'about.tags.2': 'História',
    'about.tags.3': 'Videoclipes',
    'about.tags.4': 'Vlogs',
    'about.tags.5': 'Sound Design',
    'about.title.2': 'Do bruto ao vídeo pronto',
    'about.raw': 'Material Bruto',
    'about.final': 'Edição Final',
    'about.steps': 'Decupagem · Ritmo · Motion · Sound Design · Legendas · Cor',
    'about.title.3': 'Prazer, sou o Gui.',
    'about.desc': 'Sou editor de vídeo e gosto de transitar entre estilos diferentes — de um videoclipe cheio de energia até um vlog de viagem leve ou uma receita gravada em casa.',
    'about.pipeline.title': 'Ferramentas que uso no dia a dia',
    'about.pipeline.desc': 'Adobe Premiere Pro · After Effects · DaVinci Resolve · CapCut Pro · Color Grading · Sound Design',

    'clients.title': 'Quem já trabalhou comigo',
    'clients.role.1': 'Criadora de Conteúdo',
    'clients.quote.1': 'O Guironas não apenas edita, ele entende exatamente o ritmo que o meu público gosta. Meus vídeos nunca tiveram tanta interação e resposta como agora. Trabalho impecável e entrega sempre no prazo.',
    'clients.role.2': 'Cosplayer & Influenciadora',
    'clients.quote.2': 'Incrível como ele consegue captar a essência do personagem e transformar em uma edição cinematográfica para o Reels. A agilidade no Same-Day Edit fez toda a diferença no evento.',
    'clients.role.3': 'Diretor de Marketing',
    'clients.quote.3': 'A comunicação é excelente. O processo flui de forma muito profissional desde a ideia até a entrega final. A sensibilidade para alinhar estética e objetivo da nossa marca foi fundamental.',

    'workflow.tag': 'Como trabalho',
    'workflow.title': 'Um processo simples e transparente',
    'workflow.subtitle': 'Sem burocracia: alinhamos o estilo do vídeo, edito com cuidado e ajustamos juntos até ficar com a sua cara.',
    'workflow.step1.title': 'Conversa e Referências',
    'workflow.step1.desc': 'Você me manda o material e conta o clima que imagina para o vídeo — trilha, ritmo e referências.',
    'workflow.step2.title': 'Edição, Som e Cor',
    'workflow.step2.desc': 'Faço a decupagem, cortes no tempo certo, tratamento de cor, legendas e efeitos sonoros na medida.',
    'workflow.step3.title': 'Revisão Tranquila',
    'workflow.step3.desc': 'Você assiste, aponta o que quiser ajustar e refinamos juntos até ficar exatamente como esperava.',
    'workflow.step4.title': 'Arquivo Pronto pra Postar',
    'workflow.step4.desc': 'Entrega em alta definição (até 4K/60FPS) no formato certo para YouTube, Reels, TikTok ou onde publicar.',
    'workflow.step1.badge': 'Alinhamento',
    'workflow.step2.badge': 'Edição & Som',
    'workflow.step3.badge': 'Ajustes Juntos',
    'workflow.step4.badge': '4K · 60 FPS',
    'workflow.step.label': 'Etapa',
    'workflow.step.of': 'de',
    'workflow.cta.question': 'Tem um prazo apertado ou uma ideia diferente?',
    'workflow.cta.button': 'Me chama direto no WhatsApp',

    'contact.title': 'Vamos tirar seu próximo vídeo do papel?',
    'contact.desc': 'Escolha abaixo o tipo de vídeo que você tem em mente para já abrir o WhatsApp com a mensagem pronta — respondo pessoalmente.',
    'contact.qualify.label': 'O que você quer editar?',
    'contact.qualify.clip': 'Videoclipe ou YouTube',
    'contact.qualify.clip.hint': 'Clipes musicais, vlogs longos e histórias em 16:9',
    'contact.qualify.short': 'Reels, Viagem, Receita ou Curto',
    'contact.qualify.short.hint': 'Vídeos verticais 9:16 com ritmo e legenda limpa',
    'contact.qualify.clip_msg': 'Olá Gui! Vi seu portfólio e quero conversar sobre a edição de um videoclipe ou vídeo para YouTube.',
    'contact.qualify.short_msg': 'Olá Gui! Vi seu portfólio e quero conversar sobre a edição de vídeos curtos (Reels, vlog ou receita).',
    'contact.cta.primary': 'Conversar no WhatsApp',
    'contact.cta.secondary': 'Ver as pastas de novo',

    'floating.cta': 'Conversar sobre um vídeo',
    'floating.whatsapp_msg': 'Olá Gui! Vi seu portfólio e gostaria de conversar sobre um vídeo.',

    'footer.tagline': 'Edição de vídeo com ritmo, história e variedade',
    'footer.payments': 'Pagamentos no Brasil (Pix) e exterior (Wise)',
    'footer.terms': 'Termos',
    'footer.privacy': 'Privacidade',
    'footer.terms.title': 'Termos de Uso',
    'footer.terms.p1': 'Estes termos regulam o acesso e o uso deste site de portfólio profissional.',
    'footer.terms.p2': 'Todo o conteúdo audiovisual, imagens, textos e design apresentados aqui pertencem a Guilherme Rodrigues (Guironas) ou aos seus respectivos clientes, sendo protegidos por direitos autorais.',
    'footer.terms.p3': 'Não é permitida a reprodução, distribuição ou uso comercial de qualquer material deste site sem autorização prévia.',
    'footer.terms.p4': 'Ao entrar em contato pelos canais disponíveis, você concorda em usar as informações de forma respeitosa e profissional.',
    'footer.privacy.title': 'Política de Privacidade',
    'footer.privacy.p1': 'Sua privacidade é respeitada aqui. Esta página explica de forma simples como lidamos com seus dados.',
    'footer.privacy.p2': 'As informações compartilhadas por e-mail ou WhatsApp são usadas apenas para responder mensagens e conversar sobre projetos.',
    'footer.privacy.p3': 'Não compartilhamos, vendemos ou repassamos seus dados para terceiros.',
    'footer.privacy.p4': 'O site armazena apenas preferências simples no navegador, como tema claro/escuro e idioma.',
  },
  en: {
    'nav.home': 'Home',
    'nav.portfolio': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cta': 'Chat on WhatsApp',

    'hero.badge': 'Booking open · New projects',
    'hero.title.main': 'Video editing with rhythm, story, and personality.',
    'hero.desc.main': "I'm Guironas. I edit music videos, travel vlogs, recipes, reels, and short commercials — matching the mood of each shoot and delivering on time.",
    'hero.cta.whatsapp': 'Chat about a video',
    'hero.cta.portfolio': 'Browse folders',

    'projects.section_tag': 'Work by folder',
    'projects.section_title': 'Pick what you want to watch',
    'projects.watch': 'Watch with sound',
    'projects.featured_label': '16:9 Spotlight · Official Music Video',

    'projects.folder.videoclipe': 'Music Videos',
    'projects.folder.videoclipe.badge': '16:9 · Featured',
    'projects.folder.videoclipe.desc': 'Beat-synced cuts, smooth speed ramps, and cinematic finishing that bring the track to life.',

    'projects.folder.vlogs': 'Travel Vlogs',
    'projects.folder.vlogs.badge': '9:16 · Travel',
    'projects.folder.vlogs.desc': 'Trips, street culture, and behind-the-scenes edited with a natural, engaging flow.',

    'projects.folder.receitas': 'Recipes',
    'projects.folder.receitas.badge': '9:16 · Kitchen',
    'projects.folder.receitas.desc': 'Warm kitchen edits with natural cooking sounds, clean pacing, and easy-to-read mobile captions.',

    'projects.folder.curtos': 'Ads & Shorts',
    'projects.folder.curtos.badge': 'Reels & Commercial',
    'projects.folder.curtos.desc': 'Reels, Shorts, and crisp short-form promos crafted to catch the eye right from the start.',

    'projects.clip.category': 'Official Music Video · 16:9',
    'projects.clip.title': 'MC Tom da VG — Cadê Você',
    'projects.clip.client': 'MC Tom da VG & DJ IAM',
    'projects.clip.desc': 'Edited at 60 FPS with tight beat-synced cuts, fluid speed ramps, and rich color grading designed to carry the energy of the song from start to finish.',
    'projects.clip.note': 'Late-night atmosphere, millimeter beat sync, and widescreen cinematic flow.',

    'projects.tailandia.category': 'Travel Vlog · 9:16',
    'projects.tailandia.title': 'Thailand Night Market',
    'projects.tailandia.client': 'Travel & Street Culture',
    'projects.tailandia.desc': 'A walk through Ao Nang Night Market showcasing street food, colorful stalls, and travel moments with a light, upbeat pace.',
    'projects.tailandia.note': 'Snappy cuts, ambient street audio, and an immersive walk-through feel.',

    'projects.gordinho.category': 'Music Video · 16:9',
    'projects.gordinho.title': 'Lembra Daquele Gordinho',
    'projects.gordinho.client': 'Official Music Video',
    'projects.gordinho.desc': '16:9 music video edited with beat-synced cuts, punchy transitions, and rich color grading to bring out the story and energy of the track.',
    'projects.gordinho.note': 'Musical storytelling with tight beat sync and widescreen cinematic polish.',

    'projects.receita.category': 'Recipe & Routine · 9:16',
    'projects.receita.title': 'Morning Recipe & Strawberry Drink',
    'projects.receita.client': 'Kitchen · Prep Routine',
    'projects.receita.desc': 'Morning kitchen routine making a strawberry drink, bread, and eggs — crisp cuts following the voice, natural audio, and clean subtitles.',
    'projects.receita.note': 'Real-life kitchen vibe with breezy cuts and clear on-screen captions.',

    'projects.produtos.category': 'Commercial · 9:16',
    'projects.produtos.title': 'Products — Unboxing & Showcase',
    'projects.produtos.client': 'Brand & E-commerce',
    'projects.produtos.desc': 'Short-form product showcase with a natural, upbeat rhythm highlighting real product details cleanly for social feeds.',
    'projects.produtos.note': 'Product-first framing, clean transitions, and clear pacing.',

    'projects.treino.category': 'Reels · 9:16',
    'projects.treino.title': 'Motivational Leg Workout',
    'projects.treino.client': 'Fitness & Energy',
    'projects.treino.desc': 'Fast-paced gym edit with beat-synced cuts and punchy sound design capturing the intensity of the session in seconds.',
    'projects.treino.note': 'High energy, rhythmic cuts, and punchy audio from the first frame.',

    'about.title.1': "It's not just cutting clips.",
    'about.subtitle.1': "It's feeling the rhythm and honoring the story on screen.",
    'about.tags.1': 'Rhythm',
    'about.tags.2': 'Story',
    'about.tags.3': 'Music Videos',
    'about.tags.4': 'Vlogs',
    'about.tags.5': 'Sound Design',
    'about.title.2': 'From raw footage to final cut',
    'about.raw': 'Raw Footage',
    'about.final': 'Final Edit',
    'about.steps': 'Selection · Pacing · Motion · Sound Design · Captions · Color',
    'about.title.3': "Nice to meet you, I'm Gui.",
    'about.desc': "I'm a video editor who loves working across different styles — from a high-energy music video to a breezy travel vlog or a homemade kitchen recipe.",
    'about.pipeline.title': 'Tools I use every day',
    'about.pipeline.desc': 'Adobe Premiere Pro · After Effects · DaVinci Resolve · CapCut Pro · Color Grading · Sound Design',

    'clients.title': "People I've worked with",
    'clients.role.1': 'Content Creator',
    'clients.quote.1': "Guironas doesn't just edit — he gets the exact rhythm my audience loves. My videos have never had this much engagement. Great work and always delivered on time.",
    'clients.role.2': 'Cosplayer & Influencer',
    'clients.quote.2': 'Amazing how he captures the essence of a character and turns it into a cinematic Reels edit. His quick turnaround on our Same-Day Edit made a huge difference at the event.',
    'clients.role.3': 'Marketing Director',
    'clients.quote.3': 'Great communication from day one. The workflow is super smooth from initial idea to final export, always balancing aesthetics with what our brand needed.',

    'workflow.tag': 'How I work',
    'workflow.title': 'A simple, clear process',
    'workflow.subtitle': 'No red tape: we align on the vibe, I craft the edit with care, and we polish it together until it feels right.',
    'workflow.step1.title': 'Chat & References',
    'workflow.step1.desc': 'Send over your footage and tell me the mood, music, and style you have in mind.',
    'workflow.step2.title': 'Edit, Sound & Color',
    'workflow.step2.desc': 'I handle selection, rhythmic cuts, color grading, captions, and tailored sound design.',
    'workflow.step3.title': 'Easy Revisions',
    'workflow.step3.desc': 'You watch the cut, share any tweaks, and we refine it together until you love the result.',
    'workflow.step4.title': 'Ready to Post',
    'workflow.step4.desc': 'Exported in crisp quality (up to 4K/60FPS) formatted for YouTube, Reels, TikTok, or wherever you publish.',
    'workflow.step1.badge': 'Alignment',
    'workflow.step2.badge': 'Edit & Sound',
    'workflow.step3.badge': 'Fine-Tuning',
    'workflow.step4.badge': '4K · 60 FPS',
    'workflow.step.label': 'Step',
    'workflow.step.of': 'of',
    'workflow.cta.question': 'Got a tight deadline or a custom idea?',
    'workflow.cta.button': 'Message me directly on WhatsApp',

    'contact.title': 'Ready to bring your next video to life?',
    'contact.desc': 'Pick the type of video you have in mind below to open WhatsApp with a ready-to-send note — I reply personally.',
    'contact.qualify.label': 'What would you like to edit?',
    'contact.qualify.clip': 'Music Video or YouTube',
    'contact.qualify.clip.hint': 'Music videos, longer vlogs, and 16:9 stories',
    'contact.qualify.short': 'Reels, Travel, Recipe or Short',
    'contact.qualify.short.hint': '9:16 vertical videos with great rhythm and clean captions',
    'contact.qualify.clip_msg': 'Hi Gui! I checked out your portfolio and would love to chat about editing a music video or YouTube video.',
    'contact.qualify.short_msg': 'Hi Gui! I checked out your portfolio and would love to chat about editing short videos (Reels, travel vlog, or recipe).',
    'contact.cta.primary': 'Chat on WhatsApp',
    'contact.cta.secondary': 'Browse folders again',

    'floating.cta': 'Chat about a video',
    'floating.whatsapp_msg': 'Hi Gui! I checked out your portfolio and would like to chat about a video.',

    'footer.tagline': 'Video editing with rhythm, story, and variety',
    'footer.payments': 'Worldwide payments accepted via Wise / Wire',
    'footer.terms': 'Terms',
    'footer.privacy': 'Privacy',
    'footer.terms.title': 'Terms of Use',
    'footer.terms.p1': 'These terms govern access to and use of this portfolio website.',
    'footer.terms.p2': 'All audiovisual content, images, copy, and design featured here belong to Guilherme Rodrigues (Guironas) or his respective clients and are protected by copyright.',
    'footer.terms.p3': 'Reproduction, distribution, or commercial use of any material on this site without prior permission is prohibited.',
    'footer.terms.p4': 'By reaching out through the contact links provided, you agree to communicate respectfully and professionally.',
    'footer.privacy.title': 'Privacy Policy',
    'footer.privacy.p1': 'Your privacy matters. This page explains simply how your information is handled.',
    'footer.privacy.p2': 'Details shared via email or WhatsApp are used solely to reply to your message and discuss video projects.',
    'footer.privacy.p3': 'We never share, sell, or pass your personal information to third parties.',
    'footer.privacy.p4': 'This site only stores basic browser preferences such as light/dark theme and language.',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.portfolio': 'Trabajos',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'nav.cta': 'Hablar por WhatsApp',

    'hero.badge': 'Agenda abierta · Nuevos proyectos',
    'hero.title.main': 'Edición de video con ritmo, historia e identidad.',
    'hero.desc.main': 'Soy Guironas. Edito videoclips, vlogs de viaje, recetas, reels y videos comerciales — respetando el clima de cada grabación y cumpliendo siempre el plazo.',
    'hero.cta.whatsapp': 'Hablemos de tu video',
    'hero.cta.portfolio': 'Ver carpetas',

    'projects.section_tag': 'Portafolio en carpetas',
    'projects.section_title': 'Elige lo que quieres ver',
    'projects.watch': 'Ver con audio',
    'projects.featured_label': 'Destacado 16:9 · Videoclip Oficial',

    'projects.folder.videoclipe': 'Videoclips',
    'projects.folder.videoclipe.badge': '16:9 · Destacado',
    'projects.folder.videoclipe.desc': 'Sincronía en el beat, speed ramps y acabado visual para que la música brille en pantalla.',

    'projects.folder.vlogs': 'Vlogs de Viaje',
    'projects.folder.vlogs.badge': '9:16 · Viajes',
    'projects.folder.vlogs.desc': 'Viajes, calles y detrás de cámaras editados con frescura, sonido ambiente y buen ritmo.',

    'projects.folder.receitas': 'Recetas',
    'projects.folder.receitas.badge': '9:16 · Cocina',
    'projects.folder.receitas.desc': 'Videos de cocina cercanos y sabrosos, con cortes ágiles, sonido real y subtítulos claros.',

    'projects.folder.curtos': 'Anuncios & Cortos',
    'projects.folder.curtos.badge': 'Reels & Comercial',
    'projects.folder.curtos.desc': 'Reels, Shorts y piezas cortas pensadas para atrapar la mirada desde los primeros segundos.',

    'projects.clip.category': 'Videoclip Oficial · 16:9',
    'projects.clip.title': 'MC Tom da VG — Cadê Você',
    'projects.clip.client': 'MC Tom da VG & DJ IAM',
    'projects.clip.desc': 'Videoclip editado en 60 FPS con cortes precisos al ritmo de la base, speed ramps fluidos y corrección de color para sostener la energía del tema.',
    'projects.clip.note': 'Ambiente nocturno, sincronía exacta en el beat y ritmo cinematográfico en 16:9.',

    'projects.tailandia.category': 'Vlog de Viaje · 9:16',
    'projects.tailandia.title': 'Night Market en Tailandia',
    'projects.tailandia.client': 'Viajes & Cultura Callejera',
    'projects.tailandia.desc': 'Recorrido por el Ao Nang Night Market mostrando comida callejera, ambiente local y momentos de viaje con un ritmo ágil y cercano.',
    'projects.tailandia.note': 'Cortes dinámicos, sonido ambiente y sensación de caminar por el mercado.',

    'projects.gordinho.category': 'Videoclip · 16:9',
    'projects.gordinho.title': 'Lembra Daquele Gordinho',
    'projects.gordinho.client': 'Videoclip Oficial',
    'projects.gordinho.desc': 'Videoclip editado en 16:9 con cortes al ritmo del tema, transiciones marcadas y corrección de color para resaltar la historia y energía de la canción.',
    'projects.gordinho.note': 'Narrativa musical con cortes exactos en el beat y acabado cinematográfico en 16:9.',

    'projects.receita.category': 'Receta & Rutina · 9:16',
    'projects.receita.title': 'Desayuno & Bebida de Fresa',
    'projects.receita.client': 'Cocina · Pre-Campeonato',
    'projects.receita.desc': 'Rutina matutina en la cocina preparando bebida de fresa, pan y huevos — cortes ágiles al ritmo de la voz, sonido natural y subtítulos limpios.',
    'projects.receita.note': 'Cocina real con edición ligera, clara y agradable de ver en el celular.',

    'projects.produtos.category': 'Comercial · 9:16',
    'projects.produtos.title': 'Productos — Unboxing & Presentación',
    'projects.produtos.client': 'Marca & E-commerce',
    'projects.produtos.desc': 'Video corto mostrando el producto de manera natural y directa, resaltando detalles reales con fluidez para redes sociales.',
    'projects.produtos.note': 'Foco en el producto, cortes limpios y lectura fácil en redes.',

    'projects.treino.category': 'Reels · 9:16',
    'projects.treino.title': 'Entrenamiento de Piernas Motivacional',
    'projects.treino.client': 'Deporte & Energía',
    'projects.treino.desc': 'Edición rápida en el gimnasio con cortes al beat y sound design potente para transmitir toda la intensidad en pocos segundos.',
    'projects.treino.note': 'Alta energía, cortes sincronizados e impacto visual de inicio a fin.',

    'about.title.1': 'No es solo cortar videos.',
    'about.subtitle.1': 'Es sentir el ritmo y respetar la historia de quien está en pantalla.',
    'about.tags.1': 'Ritmo',
    'about.tags.2': 'Historia',
    'about.tags.3': 'Videoclips',
    'about.tags.4': 'Vlogs',
    'about.tags.5': 'Sound Design',
    'about.title.2': 'Del material bruto al video final',
    'about.raw': 'Material Bruto',
    'about.final': 'Edición Final',
    'about.steps': 'Selección · Ritmo · Motion · Sound Design · Subtítulos · Color',
    'about.title.3': 'Mucho gusto, soy Gui.',
    'about.desc': 'Soy editor de video y disfruto moverme entre distintos estilos — desde un videoclip lleno de energía hasta un vlog de viaje ligero o una receta grabada en casa.',
    'about.pipeline.title': 'Herramientas de trabajo diario',
    'about.pipeline.desc': 'Adobe Premiere Pro · After Effects · DaVinci Resolve · CapCut Pro · Color Grading · Sound Design',

    'clients.title': 'Quienes ya trabajaron conmigo',
    'clients.role.1': 'Creadora de Contenido',
    'clients.quote.1': 'Guironas no solo edita, entiende con precisión el ritmo que le gusta a mi audiencia. Mis videos nunca tuvieron tanta respuesta como ahora. Trabajo impecable y siempre a tiempo.',
    'clients.role.2': 'Cosplayer & Influencer',
    'clients.quote.2': 'Increíble cómo capta la esencia del personaje y la transforma en una edición cinematográfica para Reels. Su agilidad en el Same-Day Edit marcó la diferencia en el evento.',
    'clients.role.3': 'Director de Marketing',
    'clients.quote.3': 'La comunicación es excelente. El proceso fluye de forma muy profesional desde la idea hasta la entrega final, cuidando la estética y lo que necesitaba nuestra marca.',

    'workflow.tag': 'Cómo trabajo',
    'workflow.title': 'Un proceso simple y transparente',
    'workflow.subtitle': 'Sin complicaciones: alineamos el estilo del video, edito con cuidado y afinamos juntos hasta que quede tal como imaginabas.',
    'workflow.step1.title': 'Charla y Referencias',
    'workflow.step1.desc': 'Me envías el material y me cuentas el estilo, la música y el ritmo que buscas.',
    'workflow.step2.title': 'Edición, Sonido y Color',
    'workflow.step2.desc': 'Hago la selección, cortes en el tiempo justo, corrección de color, subtítulos y sonido.',
    'workflow.step3.title': 'Revisión Tranquila',
    'workflow.step3.desc': 'Ves el avance, me dices qué ajustar y pulimos juntos hasta que quedes feliz con el resultado.',
    'workflow.step4.title': 'Listo para Publicar',
    'workflow.step4.desc': 'Entrega en alta calidad (hasta 4K/60FPS) en el formato ideal para YouTube, Reels o TikTok.',
    'workflow.step1.badge': 'Alineación',
    'workflow.step2.badge': 'Edición & Sonido',
    'workflow.step3.badge': 'Ajustes Juntos',
    'workflow.step4.badge': '4K · 60 FPS',
    'workflow.step.label': 'Paso',
    'workflow.step.of': 'de',
    'workflow.cta.question': '¿Tienes un plazo corto o una idea especial?',
    'workflow.cta.button': 'Escríbeme directo en WhatsApp',

    'contact.title': '¿Hacemos realidad tu próximo video?',
    'contact.desc': 'Elige abajo el tipo de video que tienes en mente para abrir WhatsApp con el mensaje listo — respondo personalmente.',
    'contact.qualify.label': '¿Qué te gustaría editar?',
    'contact.qualify.clip': 'Videoclip o YouTube',
    'contact.qualify.clip.hint': 'Videoclips musicales, vlogs largos e historias en 16:9',
    'contact.qualify.short': 'Reels, Viaje, Receta o Corto',
    'contact.qualify.short.hint': 'Videos verticales 9:16 con buen ritmo y subtítulos limpios',
    'contact.qualify.clip_msg': '¡Hola Gui! Vi tu portafolio y quiero conversar sobre la edición de un videoclip o video para YouTube.',
    'contact.qualify.short_msg': '¡Hola Gui! Vi tu portafolio y quiero conversar sobre la edición de videos cortos (Reels, vlog o receta).',
    'contact.cta.primary': 'Hablar por WhatsApp',
    'contact.cta.secondary': 'Ver las carpetas otra vez',

    'floating.cta': 'Hablemos de tu video',
    'floating.whatsapp_msg': '¡Hola Gui! Vi tu portafolio y me gustaría conversar sobre un video.',

    'footer.tagline': 'Edición de video con ritmo, historia y variedad',
    'footer.payments': 'Pagos internacionales aceptados vía Wise / Transferencia',
    'footer.terms': 'Términos',
    'footer.privacy': 'Privacidad',
    'footer.terms.title': 'Términos de Uso',
    'footer.terms.p1': 'Estos términos regulan el acceso y uso de este sitio de portafolio profesional.',
    'footer.terms.p2': 'Todo el contenido audiovisual, imágenes, textos y diseño aquí presentados pertenecen a Guilherme Rodrigues (Guironas) o a sus respectivos clientes y están protegidos por derechos de autor.',
    'footer.terms.p3': 'Está prohibida la reproducción, distribución o uso comercial de cualquier material sin autorización previa.',
    'footer.terms.p4': 'Al contactarnos por los canales disponibles, aceptas comunicarte de manera respetuosa y profesional.',
    'footer.privacy.title': 'Política de Privacidad',
    'footer.privacy.p1': 'Tu privacidad es importante. Aquí explicamos de forma simple cómo manejamos tus datos.',
    'footer.privacy.p2': 'La información compartida por correo o WhatsApp se usa únicamente para responder mensajes y conversar sobre proyectos.',
    'footer.privacy.p3': 'No compartimos, vendemos ni cedemos tus datos personales a terceros.',
    'footer.privacy.p4': 'El sitio guarda solo preferencias simples del navegador como tema claro/oscuro e idioma.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['pt']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
```

---

## 4/12 — `src/components/Projects.tsx`

```tsx
import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Play,
  Music,
  Compass,
  UtensilsCrossed,
  Clapperboard,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export type FolderKey = "videoclipe" | "vlogs" | "receitas" | "curtos";

export interface ProjectItem {
  id: string;
  folder: FolderKey;
  category: string;
  title: string;
  description: string;
  note: string;
  tags: string[];
  client: string;
  image: string;
  videoUrl: string;
  aspect: "video" | "vertical";
}

interface FolderTab {
  id: FolderKey;
  label: string;
  subtitle: string;
  badge: string;
  icon: React.ElementType;
}

function getYouTubeId(url: string): string {
  if (!url) return "";
  const match = url.match(/(?:embed\/|v=|vi\/|youtu\.be\/|\/shorts\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

function isVimeo(url: string): boolean {
  return /vimeo\.com/i.test(url);
}

/**
 * URL de preview silencioso em loop (funciona nativamente em iOS, Android e Desktop).
 */
function getMotionPreviewUrl(url: string): string {
  if (!url) return "";
  if (isVimeo(url)) {
    const match = url.match(/video\/(\d+)|vimeo\.com\/(\d+)/);
    const videoId = match ? match[1] || match[2] : "1234976971";
    return `https://player.vimeo.com/video/${videoId}?background=1&autoplay=1&loop=1&muted=1&autopause=0&playsinline=1&dnt=1`;
  }
  const ytid = getYouTubeId(url);
  return `https://www.youtube-nocookie.com/embed/${ytid}?autoplay=1&mute=1&controls=0&loop=1&playlist=${ytid}&playsinline=1&modestbranding=1&rel=0`;
}

/**
 * URL de reprodução completa com som e controles no modal.
 */
function getEmbedModalUrl(url: string): string {
  if (!url) return "";
  if (isVimeo(url)) {
    const match = url.match(/video\/(\d+)|vimeo\.com\/(\d+)/);
    const videoId = match ? match[1] || match[2] : "1234976971";
    return `https://player.vimeo.com/video/${videoId}?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=0&loop=1&dnt=1&playsinline=1`;
  }
  const ytid = getYouTubeId(url);
  const base = url.split("?")[0];
  return `${base}?autoplay=1&playsinline=1&enablejsapi=1&rel=0&modestbranding=1&iv_load_policy=3&vq=hd1080&playlist=${ytid}&loop=1`;
}

export default function Projects() {
  const { t, language } = useLanguage();
  const [activeFolder, setActiveFolder] = useState<FolderKey>("videoclipe");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const isModalOpen = selectedProject !== null;

  const folderTabs: FolderTab[] = useMemo(
    () => [
      {
        id: "videoclipe",
        label: t("projects.folder.videoclipe"),
        subtitle: t("projects.folder.videoclipe.desc"),
        badge: t("projects.folder.videoclipe.badge"),
        icon: Music,
      },
      {
        id: "vlogs",
        label: t("projects.folder.vlogs"),
        subtitle: t("projects.folder.vlogs.desc"),
        badge: t("projects.folder.vlogs.badge"),
        icon: Compass,
      },
      {
        id: "receitas",
        label: t("projects.folder.receitas"),
        subtitle: t("projects.folder.receitas.desc"),
        badge: t("projects.folder.receitas.badge"),
        icon: UtensilsCrossed,
      },
      {
        id: "curtos",
        label: t("projects.folder.curtos"),
        subtitle: t("projects.folder.curtos.desc"),
        badge: t("projects.folder.curtos.badge"),
        icon: Clapperboard,
      },
    ],
    [t]
  );

  // Todos os 6 vídeos reais do Vimeo mapeados com o título, pasta e thumbnail corretos
  const allProjects: ProjectItem[] = useMemo(
    () => [
      // 1. VIDEOCLIPES (Pasta exclusiva em destaque 16:9)
      {
        id: "mc-tom-videoclipe",
        folder: "videoclipe",
        category: t("projects.clip.category"),
        title: t("projects.clip.title"),
        description: t("projects.clip.desc"),
        note: t("projects.clip.note"),
        tags: ["SPEED RAMPS", "SINCRONIA NO BEAT", "COLOR GRADING", "60 FPS"],
        client: t("projects.clip.client"),
        image: `${import.meta.env.BASE_URL}videclipe.png.png`,
        videoUrl: "https://player.vimeo.com/video/1234976971",
        aspect: "video",
      },
      {
        id: "lembra-daquele-gordinho",
        folder: "videoclipe",
        category: t("projects.gordinho.category"),
        title: t("projects.gordinho.title"),
        description: t("projects.gordinho.desc"),
        note: t("projects.gordinho.note"),
        tags: ["VIDEOCLIPE", "SINCRONIA NO BEAT", "COLOR GRADING", "16:9"],
        client: t("projects.gordinho.client"),
        image: `${import.meta.env.BASE_URL}lembra-daquele-gordinho.jpg`,
        videoUrl: "https://player.vimeo.com/video/1236741441",
        aspect: "video",
      },

      // 2. VLOGS DE VIAGEM
      {
        id: "tailandia-night-market",
        folder: "vlogs",
        category: t("projects.tailandia.category"),
        title: t("projects.tailandia.title"),
        description: t("projects.tailandia.desc"),
        note: t("projects.tailandia.note"),
        tags: ["VIAGEM", "RITMO", "SOM AMBIENTE"],
        client: t("projects.tailandia.client"),
        image: `${import.meta.env.BASE_URL}thai%20reels.png`,
        videoUrl: "https://player.vimeo.com/video/1234976192",
        aspect: "vertical",
      },

      // 3. RECEITAS (Vídeo vertical 9:16 na cozinha: bebida de morango / pão)
      {
        id: "receita-cafe-morango",
        folder: "receitas",
        category: t("projects.receita.category"),
        title: t("projects.receita.title"),
        description: t("projects.receita.desc"),
        note: t("projects.receita.note"),
        tags: ["COZINHA", "LEGENDAS LIMPAS", "RITMO NATURAL"],
        client: t("projects.receita.client"),
        image:
          "https://i.vimeocdn.com/video/2211108141-4538a20a397410e4c9cd4754ddcc30bd70d2ad53172a50ef07b2b4497d481623-d_640.jpg",
        videoUrl: "https://player.vimeo.com/video/1234975992",
        aspect: "vertical",
      },

      // 4. ANÚNCIOS & CURTOS
      {
        id: "produtos-ecommerce",
        folder: "curtos",
        category: t("projects.produtos.category"),
        title: t("projects.produtos.title"),
        description: t("projects.produtos.desc"),
        note: t("projects.produtos.note"),
        tags: ["UNBOXING", "COMERCIAL", "MOTION"],
        client: t("projects.produtos.client"),
        image: `${import.meta.env.BASE_URL}produtos-vimeo.jpg`,
        videoUrl: "https://player.vimeo.com/video/1234959083",
        aspect: "vertical",
      },
      {
        id: "reels-treino-pernas",
        folder: "curtos",
        category: t("projects.treino.category"),
        title: t("projects.treino.title"),
        description: t("projects.treino.desc"),
        note: t("projects.treino.note"),
        tags: ["CORTE NO BEAT", "SOUND DESIGN", "REELS"],
        client: t("projects.treino.client"),
        image:
          "https://i.vimeocdn.com/video/2211108366-84d0802f5686fa4ad5144cdf5e8dfadbec9311807fad72e85bcd2d0d4dac8b6d-d_640.jpg",
        videoUrl: "https://player.vimeo.com/video/1234976193",
        aspect: "vertical",
      },
    ],
    [t]
  );

  const folderProjects = useMemo(
    () => allProjects.filter((p) => p.folder === activeFolder),
    [allProjects, activeFolder]
  );

  const activeFolderMeta = useMemo(
    () => folderTabs.find((tab) => tab.id === activeFolder) || folderTabs[0],
    [folderTabs, activeFolder]
  );

  // Trava scroll da página quando modal está aberto
  useEffect(() => {
    if (isModalOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isModalOpen]);

  // Fecha modal com Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const renderVideoPreview = (project: ProjectItem, isSpotlight = false) => {
    const isVertical = project.aspect === "vertical";

    return (
      <div
        onClick={() => setSelectedProject(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSelectedProject(project);
          }
        }}
        aria-label={`${t("projects.watch")}: ${project.title}`}
        className={`relative rounded-2xl overflow-hidden bg-[#121316] border border-white/10 group cursor-pointer shadow-xl ${
          isSpotlight
            ? "w-full aspect-video"
            : isVertical
            ? "w-full max-w-[275px] sm:max-w-[295px] mx-auto aspect-[9/16]"
            : "w-full aspect-video"
        }`}
        style={{ aspectRatio: isVertical ? "9/16" : "16/9" }}
      >
        {/* Timecode / Formato discreto */}
        <div
          data-dark-surface
          className="absolute top-3 left-3 z-20 flex items-center pointer-events-none"
        >
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-mono font-medium uppercase tracking-wider shadow-md leading-none">
            <span className="text-[#F8FAFC]">{isVertical ? "9:16" : "16:9"}</span>
            <span className="text-white/35">·</span>
            <span className="text-emerald-400">60 FPS</span>
          </div>
        </div>

        {/* Motion Preview em Loop Silencioso */}
        <iframe
          src={getMotionPreviewUrl(project.videoUrl)}
          className="absolute inset-0 w-full h-full object-cover border-0 pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity duration-300"
          allow="autoplay; fullscreen; picture-in-picture"
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          title={`Preview ${project.title}`}
        />

        {/* Capa Fallback */}
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />

        {/* Botão Play central */}
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors pointer-events-none" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className={`${
              isSpotlight ? "w-16 h-16 sm:w-20 sm:h-20" : "w-13 h-13 sm:w-14 sm:h-14"
            } bg-accent/90 group-hover:bg-accent rounded-full flex items-center justify-center text-white backdrop-blur-sm shadow-2xl group-hover:scale-105 transition-transform`}
          >
            <Play size={isSpotlight ? 24 : 18} className="ml-0.5 fill-current" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 bg-transparent relative selection:bg-accent selection:text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Cabeçalho da Seção */}
        <div className="mb-8 sm:mb-10 text-left">
          <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.16em] text-accent mb-3">
            {t("projects.section_tag")}
          </p>

          <h2 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-display font-bold tracking-[-0.03em] text-[#F8FAFC] leading-[1.06] text-balance">
            {t("projects.section_title")}
          </h2>

          <p className="text-sm sm:text-base text-[#94A3B8] font-sans font-normal mt-3.5 max-w-2xl leading-relaxed">
            {activeFolderMeta.subtitle}
          </p>
        </div>

        {/* =========================================================================
            NAVEGAÇÃO POR 4 PASTAS REAIS (2x2 limpo no mobile, 4 colunas no desktop)
            Sem corte de texto e sem overflow horizontal
           ========================================================================= */}
        <div className="mb-10 sm:mb-12">
          <div
            role="tablist"
            aria-label={t("projects.section_tag")}
            data-folder-bar
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 p-2 rounded-2xl bg-[#1A1C23]/85 border border-white/10 backdrop-blur-md"
          >
            {folderTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFolder === tab.id;
              const count = allProjects.filter((p) => p.folder === tab.id).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-folder-tab={isActive ? "active" : "inactive"}
                  onClick={() => setActiveFolder(tab.id)}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3.5 p-3.5 sm:p-4 rounded-xl text-left transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#121316] text-[#F8FAFC] border-accent/60 shadow-lg shadow-accent/10"
                      : "bg-transparent text-[#8A919E] hover:text-[#F8FAFC] hover:bg-white/[0.04] border-transparent"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-accent text-white shadow-sm"
                        : "bg-white/[0.05] text-[#8A919E]"
                    }`}
                  >
                    <Icon size={17} />
                  </div>

                  <div className="flex flex-col min-w-0">
                    <span className="font-display font-bold text-sm sm:text-[15px] tracking-[-0.02em] leading-snug break-words">
                      {tab.label}
                    </span>
                    <span className="text-[11px] font-mono font-medium uppercase tracking-[0.06em] text-accent/90 mt-0.5 leading-snug">
                      {tab.badge} · {String(count).padStart(2, "0")}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            ÁREA DE CONTEÚDO — CSS GRID RESPONSIVO (SEM CARROSSEL CORTANDO CARDS)
           ========================================================================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFolder}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {/* CASO 1: PASTA [Videoclipes] — DESTAQUE AMPLO 16:9 (1 COLUNA POR CLIPE) */}
            {activeFolder === "videoclipe" && folderProjects.length > 0 && (
              <div className="flex flex-col gap-8">
                {folderProjects.map((project, index) => (
                  <article
                    key={project.id}
                    className="w-full rounded-3xl bg-[#1A1C23] border border-white/10 p-5 sm:p-7 md:p-9 shadow-2xl"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <span className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.12em] text-accent">
                        {index === 0 ? t("projects.featured_label") : project.category}
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#8A919E]">
                        {project.client}
                      </span>
                    </div>

                    {/* Player 16:9 ocupando toda a largura da área de conteúdo */}
                    {renderVideoPreview(project, true)}

                    {/* Informações completas abaixo sem qualquer corte de texto */}
                    <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                      <div className="lg:col-span-8">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-[-0.03em] leading-[1.08] text-[#F8FAFC] mb-3">
                          {project.title}
                        </h3>

                        <p className="text-sm sm:text-base text-[#94A3B8] font-sans font-normal leading-relaxed mb-4">
                          {project.description}
                        </p>

                        <div className="border-l-2 border-accent pl-3.5 py-0.5 mb-4">
                          <p className="text-xs sm:text-sm font-sans font-medium text-[#F8FAFC] leading-relaxed">
                            {project.note}
                          </p>
                        </div>

                        <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#8A919E] leading-relaxed">
                          {project.tags.join(" · ")}
                        </p>
                      </div>

                      <div className="lg:col-span-4 flex lg:justify-end">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="w-full sm:w-auto px-6 py-3.5 bg-accent hover:bg-rose-600 text-white font-sans font-semibold rounded-full transition-all duration-200 inline-flex items-center justify-center gap-2.5 text-sm shadow-lg shadow-accent/25 cursor-pointer"
                        >
                          <Play size={15} className="fill-current" />
                          <span>{t("projects.watch")}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* CASO 2: PASTA COM 1 ITEM VERTICAL ([Receitas]) — LAYOUT EDITORIAL EQUILIBRADO */}
            {activeFolder !== "videoclipe" && folderProjects.length === 1 && (
              <article className="max-w-4xl mx-auto rounded-3xl bg-[#1A1C23] border border-white/10 p-5 sm:p-7 md:p-8 shadow-2xl grid grid-cols-1 md:grid-cols-[290px_1fr] gap-6 md:gap-8 items-center">
                <div className="w-full flex justify-center">
                  {renderVideoPreview(folderProjects[0])}
                </div>

                <div className="flex flex-col justify-between h-full py-1">
                  <div>
                    <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.1em] text-accent mb-2">
                      {folderProjects[0].category} ·{" "}
                      <span className="text-[#8A919E]">{folderProjects[0].client}</span>
                    </p>

                    <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-[-0.03em] leading-[1.1] text-[#F8FAFC] mb-3">
                      {folderProjects[0].title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#94A3B8] font-sans font-normal leading-relaxed mb-4">
                      {folderProjects[0].description}
                    </p>

                    <div className="border-l-2 border-accent pl-3.5 py-0.5 mb-4">
                      <p className="text-xs sm:text-sm font-sans font-medium text-[#F8FAFC] leading-relaxed">
                        {folderProjects[0].note}
                      </p>
                    </div>

                    <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#8A919E] leading-relaxed mb-6">
                      {folderProjects[0].tags.join(" · ")}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(folderProjects[0])}
                      className="inline-flex items-center gap-2.5 text-sm font-sans font-semibold text-[#F8FAFC] hover:text-accent transition-colors cursor-pointer group py-1"
                    >
                      <Play
                        size={14}
                        className="fill-current text-accent group-hover:scale-110 transition-transform"
                      />
                      <span>{t("projects.watch")}</span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* CASO 3: PASTAS COM 2+ VÍDEOS ([Vlogs de Viagem], [Anúncios & Curtos]) — CSS GRID RESPONSIVO */}
            {activeFolder !== "videoclipe" && folderProjects.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
                {folderProjects.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-3xl bg-[#1A1C23] border border-white/10 hover:border-white/20 transition-colors p-5 sm:p-6 md:p-7 shadow-2xl flex flex-col justify-between gap-6"
                  >
                    {/* Palco de mídia que preserva a proporção nativa (9:16 ou 16:9) sem distorcer */}
                    <div className="w-full rounded-2xl bg-[#121316]/80 border border-white/5 p-3 sm:p-4 flex items-center justify-center">
                      {renderVideoPreview(project)}
                    </div>

                    {/* Texto completo com quebra de linha natural (sem reticências) */}
                    <div className="flex flex-col flex-1 justify-between">
                      <div>
                        <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.08em] text-accent mb-2 leading-relaxed">
                          {project.category}{" "}
                          <span className="text-neutral-600 mx-1">·</span>
                          <span className="text-[#8A919E]">{project.client}</span>
                        </p>

                        <h3 className="text-xl sm:text-2xl font-display font-bold tracking-[-0.03em] leading-[1.12] text-[#F8FAFC] mb-2.5">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#94A3B8] font-sans font-normal leading-relaxed mb-4">
                          {project.description}
                        </p>

                        <div className="border-l-2 border-accent pl-3 py-0.5 mb-4">
                          <p className="text-xs sm:text-[13px] font-sans font-medium text-[#F8FAFC] leading-relaxed">
                            {project.note}
                          </p>
                        </div>

                        <p className="text-[11px] font-mono font-medium uppercase tracking-[0.08em] text-[#8A919E] leading-relaxed mb-5">
                          {project.tags.join(" · ")}
                        </p>
                      </div>

                      <div className="pt-4 mt-auto border-t border-white/10 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 text-sm font-sans font-semibold text-[#F8FAFC] hover:text-accent transition-colors cursor-pointer group py-1"
                        >
                          <Play
                            size={14}
                            className="fill-current text-accent group-hover:scale-110 transition-transform"
                          />
                          <span>{t("projects.watch")}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* =========================================================================
          MODAL / LIGHTBOX DE VÍDEO (COM ÁUDIO EM ALTA QUALIDADE)
         ========================================================================= */}
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={() => setSelectedProject(null)}
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="fixed top-4 right-4 md:top-8 md:right-8 w-11 h-11 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors z-[110] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={
                language === "pt"
                  ? "Fechar vídeo"
                  : language === "es"
                  ? "Cerrar video"
                  : "Close video"
              }
            >
              <X size={22} />
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full ${
                selectedProject.aspect === "vertical"
                  ? "max-w-xs sm:max-w-sm md:max-w-md"
                  : "max-w-5xl"
              } max-h-[92vh] flex flex-col items-center justify-center z-10`}
            >
              <div
                className={`relative overflow-hidden shadow-2xl flex justify-center bg-black ${
                  selectedProject.aspect === "vertical"
                    ? "w-auto max-w-full h-[62vh] sm:h-[72vh] max-h-[640px] aspect-[9/16] rounded-2xl mx-auto"
                    : "w-full aspect-video max-h-[72vh] rounded-xl md:rounded-2xl mx-auto"
                }`}
                style={{ aspectRatio: selectedProject.aspect === "vertical" ? "9/16" : "16/9" }}
              >
                <iframe
                  src={getEmbedModalUrl(selectedProject.videoUrl)}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  title={selectedProject.title}
                />
              </div>

              {/* Barra inferior do Modal */}
              <div
                data-dark-surface
                className="mt-4 w-full flex flex-col sm:flex-row items-center justify-between gap-3 px-2 text-white"
              >
                <div className="text-center sm:text-left">
                  <h3 className="text-base font-bold font-display tracking-[-0.02em]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs font-sans text-slate-300 mt-0.5 leading-relaxed">
                    {selectedProject.note}
                  </p>
                </div>

                <a
                  href={`https://wa.me/5511954629657?text=${encodeURIComponent(
                    language === "pt"
                      ? `Olá Gui! Gostei muito do vídeo "${selectedProject.title}" e queria conversar sobre uma edição nesse estilo.`
                      : language === "es"
                      ? `¡Hola Gui! Me gustó mucho el video "${selectedProject.title}" y quería conversar sobre una edición en ese estilo.`
                      : `Hi Gui! I really liked "${selectedProject.title}" and would love to chat about an edit in a similar style.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-rose-600 rounded-full text-xs font-sans font-semibold transition-all shadow-lg shadow-accent/30"
                >
                  <MessageCircle size={15} />
                  <span>{t("floating.cta")}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
```

---

## 5/12 — `src/components/Hero.tsx`

```tsx
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
  const whatsappUrl = `https://wa.me/5511954629657?text=${encodeURIComponent(
    t("floating.whatsapp_msg")
  )}`;

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-transparent"
    >
      <div className="max-w-5xl mx-auto px-6 w-full flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Disponibilidade discreta e editorial (sem animação agressiva ou caixa) */}
          <div className="inline-flex items-center gap-2.5 mb-7">
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-400/90 shrink-0"
              aria-hidden="true"
            />
            <span className="text-[11px] sm:text-xs font-mono text-[#8A919E] tracking-[0.14em] uppercase font-medium">
              {t("hero.badge")}
            </span>
          </div>

          {/* Headline Principal — Syne Display com tracking -0.03em e line-height 1.05 */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-display font-bold tracking-[-0.03em] leading-[1.05] text-[#F8FAFC] max-w-4xl text-balance">
            {t("hero.title.main")}
          </h1>

          {/* Subheadline — Plus Jakarta Sans limpa e orientada a resultado */}
          <p className="text-base sm:text-lg md:text-xl text-[#94A3B8] max-w-2xl leading-relaxed font-sans font-normal mt-6">
            {t("hero.desc.main")}
          </p>

          {/* CTAs de Ação */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mt-10 w-full sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 bg-accent hover:bg-rose-600 text-white font-sans font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 group text-sm sm:text-[15px] tracking-tight shadow-[0_0_28px_rgba(225,29,72,0.38)] hover:shadow-[0_0_40px_rgba(225,29,72,0.6)] hover:scale-[1.01] active:scale-[0.99]"
            >
              <span>{t("hero.cta.whatsapp")}</span>
              <ArrowUpRight
                size={17}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>

            <a
              href="#portfolio"
              className="w-full sm:w-auto px-7 py-4 bg-[#1A1C23] hover:bg-[#232630] border border-white/10 hover:border-white/20 text-[#F8FAFC] font-sans font-medium rounded-full transition-all duration-300 flex items-center justify-center gap-2 group text-sm sm:text-[15px] tracking-tight"
            >
              <span>{t("hero.cta.portfolio")}</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform text-[#8A919E] group-hover:text-accent"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

---

## 6/12 — `src/components/Contact.tsx`

```tsx
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  MessageCircle,
  Mail,
  Music,
  Clapperboard,
  Check,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

type ProjectFocus = "clip" | "short";

export default function Contact() {
  const { t } = useLanguage();
  const [focus, setFocus] = useState<ProjectFocus>("clip");

  const selectedMessage =
    focus === "clip" ? t("contact.qualify.clip_msg") : t("contact.qualify.short_msg");

  const whatsappUrl = `https://wa.me/5511954629657?text=${encodeURIComponent(selectedMessage)}`;

  const options: Array<{
    id: ProjectFocus;
    label: string;
    hint: string;
    icon: typeof Music;
  }> = [
    {
      id: "clip",
      label: t("contact.qualify.clip"),
      hint: t("contact.qualify.clip.hint"),
      icon: Music,
    },
    {
      id: "short",
      label: t("contact.qualify.short"),
      hint: t("contact.qualify.short.hint"),
      icon: Clapperboard,
    },
  ];

  return (
    <section id="contact" className="py-24 sm:py-28 relative overflow-hidden bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-6 sm:p-10 md:p-14 bg-[#1A1C23] border border-white/10 shadow-2xl overflow-hidden flex flex-col items-center text-center"
        >
          {/* Glow discreto no topo */}
          <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/15 rounded-full blur-[110px] pointer-events-none" />

          {/* Chamada Final — Syne Display */}
          <h2 className="text-3xl sm:text-5xl md:text-[3.4rem] font-display font-bold tracking-[-0.03em] text-[#F8FAFC] max-w-3xl leading-[1.06] text-balance mb-5">
            {t("contact.title")}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-[#94A3B8] max-w-2xl font-normal leading-relaxed mb-9 font-sans">
            {t("contact.desc")}
          </p>

          {/* Seletor rápido em 1 clique com opções humanas */}
          <div className="w-full max-w-2xl mb-8 text-left">
            <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.14em] text-[#8A919E] text-center mb-3.5">
              {t("contact.qualify.label")}
            </p>

            <div
              role="radiogroup"
              aria-label={t("contact.qualify.label")}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {options.map((option) => {
                const Icon = option.icon;
                const isSelected = focus === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    data-qualify-option={isSelected ? "active" : "inactive"}
                    onClick={() => setFocus(option.id)}
                    className={`relative flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#121316] border-accent text-[#F8FAFC] shadow-[0_8px_24px_rgba(225,29,72,0.16)]"
                        : "bg-white/[0.02] border-white/10 text-[#94A3B8] hover:border-white/25 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? "bg-accent text-white"
                          : "bg-white/[0.05] text-[#8A919E]"
                      }`}
                    >
                      <Icon size={17} />
                    </div>

                    <div className="flex-1 min-w-0 pr-6">
                      <span className="block font-sans font-semibold text-sm sm:text-[15px] leading-snug text-[#F8FAFC]">
                        {option.label}
                      </span>
                      <span className="block font-sans text-xs text-[#8A919E] mt-1 leading-relaxed">
                        {option.hint}
                      </span>
                    </div>

                    <span
                      className={`absolute top-4 right-4 w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                        isSelected
                          ? "bg-accent border-accent text-white"
                          : "border-white/15 bg-transparent"
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected && <Check size={12} strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-12">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-rose-600 text-white font-sans font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 group text-sm sm:text-[15px] tracking-tight shadow-[0_0_30px_rgba(225,29,72,0.4)] hover:shadow-[0_0_45px_rgba(225,29,72,0.65)] hover:scale-[1.01] active:scale-[0.99]"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>{t("contact.cta.primary")}</span>
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>

            <a
              href="#portfolio"
              className="w-full sm:w-auto px-7 py-4 bg-[#121316] hover:bg-[#20222a] border border-white/10 text-[#F8FAFC] font-sans font-medium rounded-full transition-all duration-300 flex items-center justify-center text-sm sm:text-[15px] tracking-tight"
            >
              <span>{t("contact.cta.secondary")}</span>
            </a>
          </div>

          {/* Links Rápidos: E-mail e WhatsApp Direto */}
          <div className="pt-7 border-t border-white/5 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8A919E]">
            <a
              href="mailto:guironas@hotmail.com"
              className="flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
            >
              <Mail size={15} className="text-accent" />
              <span>guironas@hotmail.com</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
            >
              <MessageCircle size={15} className="text-emerald-400" />
              <span>(11) 95462-9657</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

---

## 7/12 — `src/components/FloatingWhatsApp.tsx`

```tsx
import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function FloatingWhatsApp() {
  const { t } = useLanguage();
  const whatsappUrl = `https://wa.me/5511954629657?text=${encodeURIComponent(
    t("floating.whatsapp_msg")
  )}`;

  return (
    <motion.a
      data-floating-cta
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.3, ease: "easeOut" }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-11 px-4 rounded-full bg-[#1A1C23]/95 hover:bg-[#232630] border border-white/15 hover:border-accent/50 backdrop-blur-md text-[#F8FAFC] shadow-[0_10px_28px_rgba(0,0,0,0.45)] flex items-center gap-2 group transition-all duration-200 cursor-pointer"
      aria-label={t("floating.cta")}
    >
      <MessageCircle size={15} className="text-accent shrink-0" />
      <span className="text-xs sm:text-[13px] font-sans font-medium tracking-tight whitespace-nowrap">
        {t("floating.cta")}
      </span>
      <ArrowUpRight
        size={14}
        className="text-[#8A919E] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
      />
    </motion.a>
  );
}
```

---

## 8/12 — `src/components/Header.tsx`

```tsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const navLinks = [
  { key: "nav.home", href: "#home" },
  { key: "nav.portfolio", href: "#portfolio" },
  { key: "nav.about", href: "#about" },
  { key: "nav.contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setIsDarkMode(false);
      document.documentElement.classList.add("light");
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.remove("light");
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (!next) {
        document.documentElement.classList.add("light");
        localStorage.setItem("theme", "light");
      } else {
        document.documentElement.classList.remove("light");
        localStorage.setItem("theme", "dark");
      }
      return next;
    });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-main-bg/95 backdrop-blur-lg py-3 shadow-lg border-b border-white/5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-4">
        <a
          href="#home"
          className="text-xl sm:text-2xl font-display font-bold tracking-[-0.03em] hover:text-accent transition-colors whitespace-nowrap"
        >
          GUI<span className="text-accent">RONAS</span>
        </a>

        {/* Desktop Nav (Breaks at lg / 1024px to prevent merging/squeezing) */}
        <nav className="hidden lg:flex items-center ml-auto">
          <div className="flex items-center gap-6 xl:gap-8 mr-6">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="text-[13px] font-sans font-medium text-gray-400 hover:text-white transition-colors tracking-[0.04em] whitespace-nowrap"
              >
                {t(link.key)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            {/* Elegant Segmented Language Toggle */}
            <div className="flex items-center p-1 bg-card-bg border border-white/10 rounded-full">
              <button
                onClick={() => setLanguage('pt')}
                className={`px-2.5 py-1 text-[11px] font-mono font-semibold tracking-wider uppercase rounded-full transition-all duration-300 cursor-pointer ${
                  language === 'pt' ? 'bg-white text-black shadow-md' : 'text-gray-500 hover:text-white'
                }`}
              >
                PT
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 text-[11px] font-mono font-semibold tracking-wider uppercase rounded-full transition-all duration-300 cursor-pointer ${
                  language === 'en' ? 'bg-white text-black shadow-md' : 'text-gray-500 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('es')}
                className={`px-2.5 py-1 text-[11px] font-mono font-semibold tracking-wider uppercase rounded-full transition-all duration-300 cursor-pointer ${
                  language === 'es' ? 'bg-white text-black shadow-md' : 'text-gray-500 hover:text-white'
                }`}
              >
                ES
              </button>
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400 hover:text-white cursor-pointer"
              aria-label="Alternar tema"
            >
              {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <a
              href="#contact"
              className="px-5 py-2.5 bg-accent hover:bg-rose-600 text-white text-[13px] font-sans font-semibold rounded-full transition-all tracking-tight whitespace-nowrap"
            >
              {t('nav.cta')}
            </a>
          </div>
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 lg:hidden">
          {/* Mobile Language Toggle */}
          <div className="flex items-center p-0.5 bg-card-bg border border-white/10 rounded-full">
            <button
              onClick={() => setLanguage('pt')}
              className={`px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase rounded-full transition-all ${
                language === 'pt' ? 'bg-white text-black shadow-md' : 'text-gray-500'
              }`}
            >
              PT
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase rounded-full transition-all ${
                language === 'en' ? 'bg-white text-black shadow-md' : 'text-gray-500'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('es')}
              className={`px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase rounded-full transition-all ${
                language === 'es' ? 'bg-white text-black shadow-md' : 'text-gray-500'
              }`}
            >
              ES
            </button>
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            className="p-2 text-gray-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card-bg border-b border-gray-800 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className="text-lg font-medium text-gray-400 hover:text-accent transition-colors uppercase tracking-widest"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t(link.key)}
                </a>
              ))}
              <a
                href="#contact"
                className="w-fit px-8 py-3 bg-accent text-white font-bold rounded-full mt-4 uppercase tracking-wider text-sm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('nav.cta')}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
```

---

## 9/12 — `src/components/Workflow.tsx`

```tsx
import { motion } from "motion/react";
import { FileText, Scissors, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Workflow() {
  const { t, language } = useLanguage();
  const whatsappUrl = `https://wa.me/5511954629657?text=${encodeURIComponent(
    language === "pt"
      ? "Olá Guironas! Gostaria de iniciar um projeto."
      : language === "es"
      ? "¡Hola Guironas! Me gustaría iniciar un proyecto."
      : "Hello Guironas! I would like to start a project."
  )}`;

  const steps = [
    {
      num: "01",
      title: t("workflow.step1.title"),
      desc: t("workflow.step1.desc"),
      icon: FileText,
      badge: t("workflow.step1.badge"),
    },
    {
      num: "02",
      title: t("workflow.step2.title"),
      desc: t("workflow.step2.desc"),
      icon: Scissors,
      badge: t("workflow.step2.badge"),
    },
    {
      num: "03",
      title: t("workflow.step3.title"),
      desc: t("workflow.step3.desc"),
      icon: CheckCircle2,
      badge: t("workflow.step3.badge"),
    },
    {
      num: "04",
      title: t("workflow.step4.title"),
      desc: t("workflow.step4.desc"),
      icon: Sparkles,
      badge: t("workflow.step4.badge"),
    },
  ];

  return (
    <section id="workflow" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header do Processo */}
        <div className="flex flex-col items-center text-center mb-16">
          <p className="text-xs font-mono tracking-[0.18em] text-accent uppercase font-semibold mb-3">
            {t("workflow.tag")}
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-[#F8FAFC] tracking-[-0.03em] leading-[1.05] text-balance mb-4">
            {t("workflow.title")}
          </h2>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl font-sans font-normal leading-relaxed">
            {t("workflow.subtitle")}
          </p>
        </div>

        {/* Grade de 4 Passos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col justify-between p-6 rounded-2xl bg-[#1A1C23] border border-white/5 hover:border-accent/40 transition-all duration-300 group shadow-xl"
              >
                {/* Topo do Card com Número e Metadado limpo */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-105 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                      <Icon size={20} />
                    </div>
                    <span className="text-2xl font-mono font-semibold text-white/20 group-hover:text-accent/70 transition-colors">
                      {step.num}
                    </span>
                  </div>

                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-accent/90 font-medium mb-2">
                    {step.badge}
                  </p>

                  <h3 className="text-lg font-bold font-display text-[#F8FAFC] mb-2.5 tracking-[-0.02em] leading-[1.15]">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed font-sans font-normal">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#8A919E]">
                  <span>{t("workflow.step.label")} {step.num} {t("workflow.step.of")} 04</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Rápido do Processo */}
        <div className="mt-14 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <span className="text-xs sm:text-sm text-[#94A3B8] font-mono">
            {t("workflow.cta.question")}
          </span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent hover:text-rose-400 transition-colors underline underline-offset-4"
          >
            <span>{t("workflow.cta.button")}</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
```

---

## 10/12 — `src/components/About.tsx`

```tsx
import { motion } from "motion/react";
import { MoveRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  const getTags = () => [
    t('about.tags.1'),
    t('about.tags.2'),
    t('about.tags.3'),
    t('about.tags.4'),
    t('about.tags.5'),
  ];

  return (
    <section id="about" className="py-24 bg-transparent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#1A1C23]/20 skew-x-12 -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-[-0.03em] mb-5 leading-[1.05] text-[#F8FAFC] text-balance">
              {t('about.title.1')}
            </h2>
            <p className="text-xl md:text-2xl text-[#94A3B8] font-normal mb-8 font-sans leading-snug">
              {t('about.subtitle.1')}
            </p>

            <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#8A919E] mb-10 leading-relaxed">
              {getTags().join(" · ")}
            </p>

            <div className="p-8 border border-white/5 rounded-2xl bg-[#1A1C23] backdrop-blur-sm relative overflow-hidden group shadow-xl">
              <div className="absolute inset-0 bg-accent/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <h3 className="text-xl font-bold mb-4 text-[#F8FAFC] font-display tracking-[-0.02em]">
                {t('about.title.2')}
              </h3>
              <div className="flex items-center gap-5 text-[#8A919E] font-mono text-sm">
                <span>{t('about.raw')}</span>
                <MoveRight className="text-accent shrink-0" size={18} />
                <span className="text-[#F8FAFC] font-semibold">{t('about.final')}</span>
              </div>
              <p className="mt-5 text-sm text-[#94A3B8] leading-relaxed font-sans">
                {t('about.steps')}
              </p>

              {/* Softwares & Pipeline Profissional */}
              <div className="mt-7 pt-6 border-t border-white/5 flex flex-col gap-2.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-accent font-semibold">
                  {t('about.pipeline.title')}
                </span>
                <p className="text-xs sm:text-[13px] font-mono text-[#F8FAFC] leading-relaxed">
                  {t('about.pipeline.desc')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden relative border border-white/5">
              <img
                src={`${import.meta.env.BASE_URL}museu.pgn.jpg`}
                alt="Guilherme - Editor Audiovisual"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-transparent" />
            </div>

            <div className="relative mt-6 md:mt-0 md:absolute md:bottom-12 md:-left-12 p-6 sm:p-8 bg-[#1A1C23] border border-white/5 rounded-2xl shadow-2xl max-w-sm">
              <h3 className="text-2xl font-bold mb-3 text-[#F8FAFC] font-display tracking-[-0.02em] leading-[1.1]">
                {t('about.title.3')}
              </h3>
              <p className="text-[#94A3B8] leading-relaxed text-sm font-sans font-normal">
                {t('about.desc')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
```

---

## 11/12 — `src/components/Clients.tsx`

```tsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const getTestimonials = (t: (key: string) => string) => [
  {
    id: "iza",
    client: "Iza",
    role: t('clients.role.1'),
    image: `${import.meta.env.BASE_URL}feed1.png.png`,
    quote: t('clients.quote.1'),
  },
  {
    id: "lioness",
    client: "lionessheart_cosplay",
    role: t('clients.role.2'),
    image: `${import.meta.env.BASE_URL}feed2.png.png`,
    quote: t('clients.quote.2'),
  },
  {
    id: "fernando",
    client: "Fernando",
    role: t('clients.role.3'),
    image: `${import.meta.env.BASE_URL}feed3.png.png`,
    quote: t('clients.quote.3'),
  },
];

export default function Clients() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { t } = useLanguage();
  const testimonials = getTestimonials(t);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section id="clients" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-[-0.03em] leading-[1.05] text-[#F8FAFC] text-balance">
            {t('clients.title')}
          </h2>
        </div>

        <div className="relative w-full max-w-5xl mx-auto min-h-0 md:min-h-[400px]">
          <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col lg:flex-row gap-12 items-center justify-center p-6 sm:p-8 md:p-12 rounded-2xl bg-[#1A1C23] border border-white/5 shadow-2xl"
              >
                <div className="w-full lg:w-1/3 flex justify-center order-2 lg:order-1">
                  <div className="relative w-full max-w-[260px] aspect-[1023/1537] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                    <img 
                      src={testimonials[activeIndex].image} 
                      alt={`Feedback de ${testimonials[activeIndex].client}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${testimonials[activeIndex].client}&background=202c33&color=fff&size=512`;
                      }}
                    />
                    <div className="absolute inset-0 bg-black/20 mix-blend-overlay" />
                  </div>
                </div>

                <div className="w-full lg:w-2/3 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 order-1 lg:order-2">
                  <Quote className="text-accent/40 w-10 h-10 mb-1" />
                  <p className="text-lg sm:text-xl md:text-2xl text-[#F8FAFC] font-normal leading-relaxed font-sans">
                    "{testimonials[activeIndex].quote}"
                  </p>
                  <div className="mt-2">
                    <h4 className="text-[#F8FAFC] font-bold text-lg font-display tracking-[-0.02em]">
                      {testimonials[activeIndex].client}
                    </h4>
                    <p className="text-[#8A919E] text-xs font-mono tracking-[0.08em] uppercase">{testimonials[activeIndex].role}</p>
                  </div>
                </div>
              </motion.div>
          </AnimatePresence>

          <div className="flex justify-center items-center gap-4 mt-8">
            {testimonials.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-1 transition-all duration-500 rounded-full ${activeIndex === idx ? "w-12 bg-accent" : "w-6 bg-white/20 hover:bg-white/40"}`}
                aria-label={`Ver depoimento ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

## 12/12 — `src/components/Footer.tsx`

```tsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsTermsOpen(false);
        setIsPrivacyOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isTermsOpen || isPrivacyOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isTermsOpen, isPrivacyOpen]);

  return (
    <>
      <footer className="bg-transparent pt-14 pb-24 sm:pb-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <a
              href="#home"
              className="text-xl font-bold tracking-[-0.03em] hover:text-accent transition-colors font-display"
            >
              GUI<span className="text-accent">RONAS</span>
            </a>
            <span className="text-neutral-700 hidden sm:inline">|</span>
            <span className="text-xs text-[#8A919E] font-sans font-medium">
              {t("footer.tagline")}
            </span>
          </div>

          {/* Contato Rápido */}
          <div className="flex items-center gap-6 text-xs font-mono text-[#8A919E]">
            <a
              href={`https://wa.me/5511954629657?text=${encodeURIComponent(
                t("floating.whatsapp_msg")
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors text-emerald-400"
            >
              WhatsApp
            </a>
            <a
              href="mailto:guironas@hotmail.com"
              className="hover:text-white transition-colors"
            >
              guironas@hotmail.com
            </a>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#8A919E]">
            <p>&copy; {currentYear} Guironas.</p>
            <button
              onClick={() => setIsTermsOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t('footer.terms')}
            </button>
            <button
              onClick={() => setIsPrivacyOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t('footer.privacy')}
            </button>
          </div>
        </div>

        {/* Linha de Softwares & Pagamentos Globais */}
        <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[11px] font-mono text-[#8A919E]">
            <span className="text-[#F8FAFC] font-medium uppercase tracking-wider mr-2">Pipeline:</span>
            {t('about.pipeline.desc')}
          </p>

          <p className="text-[11px] font-mono text-[#8A919E]">
            {t('footer.payments')}
          </p>
        </div>
      </footer>

      {/* Terms Modal */}
      <AnimatePresence>
        {isTermsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setIsTermsOpen(false)}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-card-bg border border-white/10 rounded-3xl shadow-2xl z-10 p-6 sm:p-8 md:p-12"
            >
              <button
                onClick={() => setIsTermsOpen(false)}
                className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-gray-200 hover:text-white transition-colors cursor-pointer"
                aria-label="Close Terms"
              >
                <X size={20} />
              </button>
              <h3 className="text-2xl font-bold mb-6">{t('footer.terms.title')}</h3>
              <div className="text-gray-400 space-y-4 leading-relaxed text-sm sm:text-base">
                <p>{t('footer.terms.p1')}</p>
                <p>{t('footer.terms.p2')}</p>
                <p>{t('footer.terms.p3')}</p>
                <p>{t('footer.terms.p4')}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy Modal */}
      <AnimatePresence>
        {isPrivacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setIsPrivacyOpen(false)}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-card-bg border border-white/10 rounded-3xl shadow-2xl z-10 p-6 sm:p-8 md:p-12"
            >
              <button
                onClick={() => setIsPrivacyOpen(false)}
                className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-gray-200 hover:text-white transition-colors cursor-pointer"
                aria-label="Close Privacy"
              >
                <X size={20} />
              </button>
              <h3 className="text-2xl font-bold mb-6">
                {t('footer.privacy.title')}
              </h3>
              <div className="text-gray-400 space-y-4 leading-relaxed">
                <p>{t('footer.privacy.p1')}</p>
                <p>{t('footer.privacy.p2')}</p>
                <p>{t('footer.privacy.p3')}</p>
                <p>{t('footer.privacy.p4')}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

---

