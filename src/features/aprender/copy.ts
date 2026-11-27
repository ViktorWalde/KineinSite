import type { Locale } from "../../i18n/config";

// Textos da interface dos guias e estudos. O conteúdo de cada capítulo vem
// das coleções (aprender/learn e estudos/studies).
const pt = {
  sections: { ide: "Guia da IDE", projetos: "Projetos guiados" },
  learn: "Aprender",
  docs: "Documentação",
  breadcrumb: "Caminho",
  projectKicker: (language: string, step: number, total: number) =>
    `Projeto em ${language} · etapa ${String(step)} de ${String(total)}`,
  referenceKicker: (section: string) => `${section} · consulta de uso`,
  version: "Versão testada",
  environment: "Ambiente",
  tested: "Último teste",
  time: "Tempo",
  minutes: (minutes: number) => `cerca de ${String(minutes)} min`,
  outdated: (tested: string, current: string) =>
    `Este capítulo foi reproduzido na ${tested}; o protótipo para download agora é o ${current}. Telas e nomes podem estar diferentes até ele ser refeito.`,
  before: "Antes de começar",
  sources: "Fontes",
  pager: "Capítulo anterior e próximo",
  previous: "← Anterior",
  next: "Próximo →",
  translated: ["", "", ""] as readonly [string, string, string],
  navAside: "Capítulos do guia",
  navProject: (language: string) => `Projeto em ${language}`,
  navSteps: (language: string) => `Etapas do projeto em ${language}`,
  navUsage: "Uso da IDE",
  navUsageLabel: "Guias de consulta da IDE",
  navAll: "Ver todos os percursos →",
  projectLabel: (language: string, step: number, total: number) =>
    `SEU PROJETO EM ${language.toUpperCase()} · ETAPA ${String(step)} DE ${String(total)}`,
  projectAria: (language: string) => `Continuação do projeto em ${language}`,
  projectPrevious: "← Etapa anterior",
  projectNext: "Continue o mesmo projeto →",
  projectDone:
    "Percurso concluído. Refaça os exercícios com outros valores e confira os resultados no seu projeto.",
  journeyAria: "Etapas do mesmo projeto em C++",
  result: "Resultado: ",
  starts: {
    kicker: "OUTROS PONTOS DE PARTIDA",
    title: "Comece na sua linguagem.",
    lead: "Cada linguagem tem seu projeto e uma continuação. Comece pela criação na IDE e avance para o cálculo de temperaturas sem trocar de linguagem.",
    action: (language: string) => `Começar em ${language}`,
    rust: {
      title: "Seu primeiro projeto com Cargo",
      detail: "Crie o projeto, execute o programa e rode os testes na IDE.",
    },
    python: {
      title: "Um script e seus primeiros testes",
      detail: "Prepare o ambiente virtual, execute o código e use pytest.",
    },
  },
  study: {
    of: (language: string) => `Estudos de ${language}`,
    kicker: (language: string) => `ESTUDO PRÁTICO · ${language}`,
    standard: "Padrão",
    environment: "Ambiente testado",
    back: "Voltar à documentação",
    others: "← Ver as outras trilhas de estudo",
  },
};

const en: typeof pt = {
  sections: { ide: "IDE guide", projetos: "Guided projects" },
  learn: "Learn",
  docs: "Documentation",
  breadcrumb: "Breadcrumb",
  projectKicker: (language, step, total) =>
    `${language} project · step ${String(step)} of ${String(total)}`,
  referenceKicker: (section) => `${section} · how to use it`,
  version: "Tested version",
  environment: "Environment",
  tested: "Last tested",
  time: "Time",
  minutes: (minutes) => `about ${String(minutes)} min`,
  outdated: (tested, current) =>
    `This chapter was reproduced with ${tested}; the prototype available to download is now ${current}. Screens and names may differ until it is redone.`,
  before: "Before you start",
  sources: "Sources",
  pager: "Previous and next chapter",
  previous: "← Previous",
  next: "Next →",
  translated: ["Translated from the ", "Portuguese original", " on "],
  navAside: "Guide chapters",
  navProject: (language) => `${language} project`,
  navSteps: (language) => `${language} project steps`,
  navUsage: "Using the IDE",
  navUsageLabel: "IDE reference guides",
  navAll: "See all paths →",
  projectLabel: (language, step, total) =>
    `YOUR ${language.toUpperCase()} PROJECT · STEP ${String(step)} OF ${String(total)}`,
  projectAria: (language) => `Continue the ${language} project`,
  projectPrevious: "← Previous step",
  projectNext: "Keep working on the same project →",
  projectDone:
    "Path complete. Redo the exercises with other values and check the results in your project.",
  journeyAria: "Steps of the same C++ project",
  result: "Result: ",
  starts: {
    kicker: "OTHER STARTING POINTS",
    title: "Start in your language.",
    lead: "Each language has its own project and a follow-up. Start by creating it in the IDE and move on to the temperature calculation without switching languages.",
    action: (language) => `Start in ${language}`,
    rust: {
      title: "Your first project with Cargo",
      detail:
        "Create the project, run the program and run the tests in the IDE.",
    },
    python: {
      title: "A script and your first tests",
      detail: "Set up the virtual environment, run the code and use pytest.",
    },
  },
  study: {
    of: (language) => `${language} studies`,
    kicker: (language) => `HANDS-ON STUDY · ${language}`,
    standard: "Standard",
    environment: "Tested environment",
    back: "Back to the documentation",
    others: "← See the other study tracks",
  },
};

export const learnCopy: Record<Locale, typeof pt> = {
  "pt-BR": pt,
  "en-US": en,
};
