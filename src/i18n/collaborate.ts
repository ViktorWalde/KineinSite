import { defaultLocale, isLocale, type Locale } from "./config.ts";

// Textos da página da comunidade, no servidor e nos scripts do quadro. Os
// marcadores das issues (colabore, trilha-principal…) são dados, não texto.
const pt = {
  title: "Colabore com a Kinein Vectis",
  description:
    "Encontre seu jeito de contribuir com a Kinein Vectis: testes, documentação, exemplos e melhorias no site. Conheça as oportunidades, as regras e quem já participa.",
  intro: {
    kicker: "CONSTRUA A VECTIS COM A GENTE",
    h1: ["Um pouco do seu tempo. ", "Um projeto mais forte."],
    lead: "Teste um guia, melhore uma explicação ou ajude a encontrar um problema. De qualquer lugar, sua contribuição ajuda a tornar a IDE mais clara, acessível e bem testada.",
    find: "Encontrar uma tarefa",
    how: "Descobrir como posso ajudar",
    note: "C, C++, Rust e Python · Código, documentação e testes · Participação voluntária",
    principle: "CABE NO SEU TEMPO. SOMA AO PROJETO.",
    principleTitle: ["Pequena no escopo.", "Importante no resultado."],
    principleText:
      "Cada tarefa tem um objetivo claro e um resultado que você consegue conferir. Você cuida de uma contribuição independente, enquanto o mantenedor conduz a trilha principal da IDE.",
    steps: [
      ["Encontre", " uma tarefa que combine com você."],
      ["Combine", " a proposta com o mantenedor."],
      ["Envie", " o resultado com as evidências."],
    ],
    ideRules: "Regras da IDE no GitHub",
    sections: "Nesta página",
    links: [
      "01 / Tarefas",
      "02 / Como ajudar",
      "03 / Regras de envio",
      "04 / Colaboradores",
    ],
    roadmap: "Acompanhar o desenvolvimento da IDE",
    roadmapText:
      "Conheça o estado atual e os próximos passos da trilha principal.",
  },
  board: {
    kicker: "01 / ENCONTRE ONDE SOMAR",
    title: "Encontre uma tarefa para chamar de sua.",
    lead: "Escolha pelo assunto, pelo projeto ou por uma boa primeira contribuição. Cada tarefa leva à conversa original no GitHub.",
    rules: "Antes de começar: veja as regras",
    search: "Buscar tarefa",
    placeholder: "Ex.: Python, documentação ou #42",
    project: "Projeto",
    allProjects: "IDE e site",
    entry: "Por onde começar",
    allEntries: "Todas as oportunidades",
    first: "Boa primeira contribuição",
    clear: "Limpar filtros",
    noScript:
      "Ative o JavaScript para consultar as tarefas aqui ou abra as issues no GitHub pelos links abaixo.",
    refresh: "Atualizar tarefas",
    other: "Encontrar outro jeito de ajudar",
    fromIssues: "As tarefas deste grupo vêm das issues do GitHub.",
    allIssues: "Todas as issues:",
    sourceTitle: "De onde vêm os estados e as atualizações?",
    columns: {
      open: {
        title: "Abertas",
        description: "Prontas para receber ajuda.",
        empty: "As próximas oportunidades para ajudar vão aparecer aqui.",
      },
      progress: {
        title: "Em andamento",
        description: "Alguém já está cuidando disso.",
        empty:
          "Quando uma tarefa for assumida, você acompanha o andamento aqui.",
      },
      done: {
        title: "Realizadas",
        description: "Concluídas e aceitas no GitHub.",
        empty: "Cada contribuição aceita passa a fazer parte desta história.",
      },
    },
  },
  repositories: { ide: "Kinein Vectis", site: "Site e conteúdo" },
  client: {
    more: "Mostrar mais tarefas",
    filtered:
      "Nenhuma tarefa por aqui com esses filtros. Tente outro termo ou limpe a busca.",
    found: (count: number) =>
      `${String(count)} ${count === 1 ? "tarefa encontrada" : "tarefas encontradas"}`,
    ofTotal: (total: number) => ` de ${String(total)} no quadro`,
    none: "As oportunidades aparecem após a revisão do mantenedor. Enquanto isso, conheça as formas de ajudar ou proponha uma contribuição pequena.",
    loading: "Consultando oportunidades no GitHub…",
    failed:
      "Não foi possível consultar as tarefas agora. O GitHub pode estar indisponível ou ter limitado as consultas. Use os links diretos abaixo e tente novamente mais tarde.",
    stale: "GitHub indisponível. Última consulta válida",
    fresh: "Consultado no GitHub",
    truncated:
      " Limite de consulta atingido; os números representam somente o recorte carregado.",
    noDescription: "Consulte o escopo e os critérios de aceite na issue.",
    labels: "Marcadores da tarefa",
    firstLabel: "Boa primeira contribuição",
    assignees: "Responsáveis no GitHub: ",
    readMore: "Ler descrição da issue",
    updated: "Atualizada em ",
    view: "Ver tarefa no GitHub ↗",
    maintainer: "Mantenedor · ",
    commits: (count: number, formatted: string) =>
      `${formatted} ${count === 1 ? "commit registrado" : "commits registrados"} no GitHub`,
    creditsLater:
      " Os créditos aparecerão quando o GitHub registrar contribuições elegíveis.",
    creditsFailed:
      "Os créditos não puderam ser consultados agora. Veja as pessoas que contribuíram nos links dos projetos abaixo.",
  },
};

const en: typeof pt = {
  title: "Contribute to Kinein Vectis",
  description:
    "Find your way to contribute to Kinein Vectis: testing, documentation, examples and site improvements. See the opportunities, the rules and who already takes part.",
  intro: {
    kicker: "BUILD VECTIS WITH US",
    h1: ["A little of your time. ", "A stronger project."],
    lead: "Test a guide, improve an explanation or help track down a problem. Wherever you are, your contribution helps make the IDE clearer, more accessible and better tested.",
    find: "Find a task",
    how: "See how I can help",
    note: "C, C++, Rust and Python · Code, documentation and tests · Voluntary participation",
    principle: "FITS YOUR TIME. ADDS TO THE PROJECT.",
    principleTitle: ["Small in scope.", "Meaningful in result."],
    principleText:
      "Each task has a clear goal and a result you can check. You take care of an independent contribution, while the maintainer leads the IDE's main track.",
    steps: [
      ["Find", " a task that suits you."],
      ["Agree", " on the proposal with the maintainer."],
      ["Send", " the result with the evidence."],
    ],
    ideRules: "IDE rules on GitHub",
    sections: "On this page",
    links: [
      "01 / Tasks",
      "02 / How to help",
      "03 / Submission rules",
      "04 / Contributors",
    ],
    roadmap: "Follow the IDE's development",
    roadmapText: "See the current state and the next steps of the main track.",
  },
  board: {
    kicker: "01 / FIND WHERE YOU FIT",
    title: "Find a task to call your own.",
    lead: "Choose by topic, by project or by a good first contribution. Each task leads to the original conversation on GitHub.",
    rules: "Before you start: read the rules",
    search: "Search tasks",
    placeholder: "E.g. Python, documentation or #42",
    project: "Project",
    allProjects: "IDE and site",
    entry: "Where to start",
    allEntries: "All opportunities",
    first: "Good first contribution",
    clear: "Clear filters",
    noScript:
      "Turn on JavaScript to see the tasks here, or open the issues on GitHub with the links below.",
    refresh: "Refresh tasks",
    other: "Find another way to help",
    fromIssues: "The tasks in this group come from GitHub issues.",
    allIssues: "All issues:",
    sourceTitle: "Where do the states and updates come from?",
    columns: {
      open: {
        title: "Open",
        description: "Ready for help.",
        empty: "The next opportunities to help will appear here.",
      },
      progress: {
        title: "In progress",
        description: "Someone is already on it.",
        empty: "When a task is taken, you can follow its progress here.",
      },
      done: {
        title: "Done",
        description: "Completed and accepted on GitHub.",
        empty: "Every accepted contribution becomes part of this story.",
      },
    },
  },
  repositories: { ide: "Kinein Vectis", site: "Site and content" },
  client: {
    more: "Show more tasks",
    filtered:
      "No tasks here with these filters. Try another term or clear the search.",
    found: (count) =>
      `${String(count)} ${count === 1 ? "task" : "tasks"} found`,
    ofTotal: (total) => ` out of ${String(total)} on the board`,
    none: "Opportunities appear after the maintainer reviews them. Meanwhile, see the ways to help or propose a small contribution.",
    loading: "Looking up opportunities on GitHub…",
    failed:
      "The tasks couldn't be loaded right now. GitHub may be unavailable or may have limited requests. Use the direct links below and try again later.",
    stale: "GitHub unavailable. Last successful check",
    fresh: "Checked on GitHub",
    truncated:
      " Request limit reached; the numbers only reflect the part that was loaded.",
    noDescription: "See the scope and acceptance criteria in the issue.",
    labels: "Task labels",
    firstLabel: "Good first contribution",
    assignees: "Assigned on GitHub: ",
    readMore: "Read the issue description",
    updated: "Updated on ",
    view: "View task on GitHub ↗",
    maintainer: "Maintainer · ",
    commits: (count, formatted) =>
      `${formatted} ${count === 1 ? "commit" : "commits"} recorded on GitHub`,
    creditsLater:
      " Credits will appear when GitHub records eligible contributions.",
    creditsFailed:
      "The credits couldn't be loaded right now. See who contributed with the project links below.",
  },
};

const catalogs: Record<Locale, typeof pt> = { "pt-BR": pt, "en-US": en };

export function collaborateFor(locale: Locale): typeof pt {
  return catalogs[locale];
}

// Nos scripts do navegador, o idioma vem do atributo lang da página.
export function documentLocale(): Locale {
  const lang = globalThis.document.documentElement.lang;
  return isLocale(lang) ? lang : defaultLocale;
}
