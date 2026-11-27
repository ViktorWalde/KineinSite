import { defaultLocale, isLocale, type Locale } from "./config.ts";
import { searchUi } from "./search.ts";

const ptBR = {
  skip: "Pular para o conteúdo",
  home: "Kinein Vectis, página inicial",
  navigation: "Navegação principal",
  mobileNavigation: "Navegação móvel",
  explore: "Explorar o site",
  // Rótulo curto para a HUD caber em uma linha; o complemento entra no nome
  // acessível ("Baixar o protótipo 0.4"), que começa pelo texto visível.
  download: "Baixar",
  downloadDetail: "o protótipo 0.4",
  search: searchUi["pt-BR"],
  article: { outline: "Neste artigo" },
  viewer: {
    title: "Captura da Kinein Vectis",
    original: "Tamanho original",
    fit: "Ver imagem inteira",
    close: "Fechar",
    stage: "Captura ampliada. Role para ver os detalhes.",
    open: "Ampliar captura",
    openTutorial: "Ampliar captura do tutorial",
  },
  demo: {
    play: "Reproduzir",
    pause: "Pausar",
    fullscreen: "Tela cheia",
    subject: "demonstração",
    watch: "Assistir à demonstração em MP4",
  },
  language: {
    switchTo: "Read in English",
    switchHome:
      "Go to the English home page; this page is in Portuguese only for now",
  },
  code: {
    copy: "Copiar",
    copied: "Copiado",
    failed: "Não copiou",
    success: "Código copiado.",
    failure: "Não foi possível copiar; selecione o texto do bloco.",
    output: "Saída",
    block: "Bloco de código",
  },
  hud: {
    groups: {
      product: "Produto",
      docs: "Documentação",
      community: "Comunidade",
      updates: "Atualizações",
    },
    overview: "Visão geral",
    interface: "Interface",
    projectStatus: "Estado do projeto",
    demos: "Protótipo 0.4",
    install: "Instalar a IDE",
    references: "Referências",
    rules: "Regras de contribuição",
    discord: "Discord",
    versionHistory: "Histórico de versões",
    versionNotes: "Notas do protótipo {version}",
    currentSection: "seção atual",
    newTab: "abre em nova aba",
    fallback: "em português",
  },
  nav: {
    collaborate: "Colabore",
    guide: "Começar",
    docs: "Documentação",
    updates: "Atualizações",
  },
  appearance: {
    title: "Aparência",
    theme: "Tema",
    accent: "Cor de destaque",
    saved: "A preferência fica somente neste navegador.",
    themes: {
      system: "Sistema",
      light: "Claro",
      dark: "Escuro",
      warm: "Amber",
    },
    accents: { amber: "Âmbar", blue: "Azul", teal: "Verde-azulado" },
  },
  footer: {
    label: "Rodapé",
    intro:
      "Uma IDE open source e Linux-first para desenvolvimento embarcado, de sistemas e IoT. O core está sendo reescrito em C++23.",
    product: "Produto",
    learn: "Aprender",
    community: "Comunidade",
    updates: "Atualizações",
    download: "Protótipo 0.4",
    ideCode: "Código da IDE",
    guide: "Guia da IDE",
    docs: "Documentação",
    collaborate: "Colabore",
    contributors: "Quem contribui",
    about: "Sobre este site",
    siteCode: "Código do site",
    prototype: "Para baixar: protótipo",
    platform:
      "para Linux x86_64, que não é o estado atual da IDE. A IDE não tem telemetria.",
  },
};

// Catálogo de UI em inglês, o idioma padrão. Páginas ainda não traduzidas
// continuam em português e são marcadas como tal na navegação.
const enUS: typeof ptBR = {
  skip: "Skip to content",
  home: "Kinein Vectis, home page",
  navigation: "Main navigation",
  mobileNavigation: "Mobile navigation",
  explore: "Explore the site",
  download: "Download",
  downloadDetail: "the 0.4 prototype",
  search: searchUi["en-US"],
  article: { outline: "On this page" },
  viewer: {
    title: "Kinein Vectis screenshot",
    original: "Original size",
    fit: "Fit to screen",
    close: "Close",
    stage: "Enlarged screenshot. Scroll to see the details.",
    open: "Enlarge screenshot",
    openTutorial: "Enlarge tutorial screenshot",
  },
  demo: {
    play: "Play",
    pause: "Pause",
    fullscreen: "Full screen",
    subject: "demo",
    watch: "Watch the demo as MP4",
  },
  language: {
    switchTo: "Ler em português",
    switchHome: "Ir para a página inicial em português",
  },
  code: {
    copy: "Copy",
    copied: "Copied",
    failed: "Copy failed",
    success: "Code copied.",
    failure: "Could not copy; select the text in the code block.",
    output: "Output",
    block: "Code block",
  },
  hud: {
    groups: {
      product: "Product",
      docs: "Documentation",
      community: "Community",
      updates: "Updates",
    },
    overview: "Overview",
    interface: "Interface",
    projectStatus: "Project status",
    demos: "0.4 prototype",
    install: "Install the IDE",
    references: "References",
    rules: "Contribution rules",
    discord: "Discord",
    versionHistory: "Version history",
    versionNotes: "Prototype {version} notes",
    currentSection: "current section",
    newTab: "opens in a new tab",
    fallback: "in Portuguese",
  },
  nav: {
    collaborate: "Contribute",
    guide: "Get started",
    docs: "Documentation",
    updates: "Updates",
  },
  appearance: {
    title: "Appearance",
    theme: "Theme",
    accent: "Accent color",
    saved: "Your preference is saved only in this browser.",
    themes: { system: "System", light: "Light", dark: "Dark", warm: "Amber" },
    accents: { amber: "Amber", blue: "Blue", teal: "Teal" },
  },
  footer: {
    label: "Footer",
    intro:
      "An open source, Linux-first IDE for embedded, systems and IoT development. Its core is being rewritten in C++23.",
    product: "Product",
    learn: "Learn",
    community: "Community",
    updates: "Updates",
    download: "0.4 prototype",
    ideCode: "IDE source code",
    guide: "IDE guide",
    docs: "Documentation",
    collaborate: "Contribute",
    contributors: "Contributors",
    about: "About this site",
    siteCode: "Site source code",
    prototype: "Available to download: prototype",
    platform:
      "for Linux x86_64, which is not the current state of the IDE. The IDE has no telemetry.",
  },
};

export const ui = { "pt-BR": ptBR, "en-US": enUS } satisfies Record<
  Locale,
  typeof ptBR
>;

export function uiFor(locale: string = defaultLocale) {
  return ui[isLocale(locale) ? locale : defaultLocale];
}
