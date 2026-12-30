import type { Locale } from "./config.ts";

// Seções "Como ajudar", "Antes de enviar" e "Colaboradores" da comunidade.
const pt = {
  ways: {
    kicker: "02 / HÁ MAIS DE UMA FORMA DE CONTRIBUIR",
    title: "Encontre uma forma de participar.",
    lead: "Um olhar de quem está começando, um teste em outro computador ou uma explicação bem escrita também ajudam o projeto a crescer.",
    label: "CONTRIBUIÇÃO INDEPENDENTE",
    items: [
      {
        title: "Documentação que aproxima",
        detail:
          "Encontre um passo confuso, reproduza um guia ou corrija uma explicação. Mostre a versão testada e o resultado.",
        tags: "Guias · Clareza · Reprodução",
        action: "Quero ajudar com um guia",
      },
      {
        title: "Testes em outros ambientes",
        detail:
          "Teste o protótipo no seu ambiente ou um fluxo combinado. Registre sistema, ferramentas, passos e comportamento observado.",
        tags: "Linux e Windows · Relatos · Compatibilidade",
        action: "Posso testar no meu ambiente",
      },
      {
        title: "Exemplos para quem aprende",
        detail:
          "Proponha um exemplo pequeno e independente em C, C++, Rust ou Python, com instruções, saída esperada e fontes.",
        tags: "Ensino · Exemplos · Exercícios",
        action: "Quero compartilhar um exemplo",
      },
      {
        title: "Um site mais acessível",
        detail:
          "Ajude com teclado, leitura no celular, contraste, navegação e correções pontuais. Traga evidências de antes e depois.",
        tags: "Acessibilidade · Interface · Conteúdo",
        action: "Quero melhorar uma página",
      },
    ],
    contactTitle: "Tem uma ideia ou ainda está descobrindo como ajudar?",
    contact:
      " Converse com a comunidade no Discord ou abra uma proposta no GitHub. Alinhe uma melhoria pequena com o mantenedor antes de começar.",
    contactNote:
      "Os convites acima abrem um rascunho de proposta no GitHub. Você revisa e envia quando quiser; a tarefa começa depois do alinhamento.",
    proposeIde: "Propor ajuda na IDE",
    proposeSite: "Propor ajuda no site",
    discord: "Conversar no Discord",
  },
  rules: {
    kicker: "03 / ANTES DE ENVIAR",
    title: "Sua contribuição, pronta para uma boa revisão.",
    lead: "Para ajudar a ideia a virar uma entrega, reunimos o caminho completo: como combinar a tarefa, preparar o resultado e enviar para revisão. Você encontra um checklist e um modelo para preencher, sem precisar montar tudo do zero.",
    items: [
      [
        "Independente:",
        " não muda a trilha principal nem cria dependência para o projeto continuar.",
      ],
      [
        "Delimitada:",
        " uma tarefa por pull request, sem refatorações paralelas ou novas dependências fora do escopo.",
      ],
      [
        "Comprovada:",
        " passos reproduzíveis, ambiente, comandos e evidências do que funcionou.",
      ],
      [
        "Completa para revisão:",
        " documentação correspondente e limitações explícitas; nenhuma publicação por conta própria.",
      ],
    ],
    action: "Preparar minha contribuição",
  },
  people: {
    kicker: "04 / QUEM FAZ PARTE",
    title: "Quem ajuda deixa sua marca.",
    lead: "Por trás de cada melhoria há alguém que dedicou tempo para ajudar. Obrigado a quem faz parte da Vectis e deste site.",
    seal: "feito em conjunto / ∭",
    status:
      "Os perfis com commits incorporados são consultados no GitHub. Com JavaScript desativado, consulte os links dos projetos abaixo.",
    list: "Pessoas com contribuições registradas",
    thanks: "Testes, revisões e outras ajudas que fizeram diferença.",
    thanksList: "Agradecimentos revisados pelo mantenedor",
    view: "Ver contribuição",
    inviteTitle: "Tem espaço para a sua assinatura.",
    invite:
      "Comece por algo que você sabe fazer. Uma explicação, um teste ou uma correção pequena já são um jeito de construir junto.",
    find: "Encontrar uma tarefa",
    note: "Esta lista reúne perfis com commits na branch principal da IDE ou do site; não é uma classificação. Perfis automatizados conhecidos ficam de fora. O GitHub pode levar algum tempo para atualizar os créditos. Testes, relatos e revisões sem commit podem receber um agradecimento no site após a revisão do mantenedor, com link para a contribuição pública.",
    credits: "Créditos no GitHub:",
  },
};

const en: typeof pt = {
  ways: {
    kicker: "02 / THERE IS MORE THAN ONE WAY TO CONTRIBUTE",
    title: "Find a way to take part.",
    lead: "A beginner's eye, a test on another computer or a well-written explanation also help the project grow.",
    label: "INDEPENDENT CONTRIBUTION",
    items: [
      {
        title: "Documentation that brings people in",
        detail:
          "Find a confusing step, reproduce a guide or fix an explanation. Show the version you tested and the result.",
        tags: "Guides · Clarity · Reproduction",
        action: "I want to help with a guide",
      },
      {
        title: "Tests in other environments",
        detail:
          "Test the prototype in your environment or an agreed workflow. Record the system, tools, steps and observed behavior.",
        tags: "Linux & Windows · Reports · Compatibility",
        action: "I can test in my environment",
      },
      {
        title: "Examples for learners",
        detail:
          "Propose a small, standalone example in C, C++, Rust or Python, with instructions, expected output and sources.",
        tags: "Teaching · Examples · Exercises",
        action: "I want to share an example",
      },
      {
        title: "A more accessible site",
        detail:
          "Help with the keyboard, mobile reading, contrast, navigation and specific fixes. Bring before and after evidence.",
        tags: "Accessibility · Interface · Content",
        action: "I want to improve a page",
      },
    ],
    contactTitle: "Have an idea or still figuring out how to help?",
    contact:
      " Talk to the community on Discord or open a proposal on GitHub. Agree on a small improvement with the maintainer before you start.",
    contactNote:
      "The invitations above open a draft proposal on GitHub. You review it and send it when you want; the task starts after the scope is agreed.",
    proposeIde: "Offer help with the IDE",
    proposeSite: "Offer help with the site",
    discord: "Chat on Discord",
  },
  rules: {
    kicker: "03 / BEFORE YOU SEND IT",
    title: "Your contribution, ready for a good review.",
    lead: "To help your idea become a delivery, we put the whole path in one place: how to agree on the task, prepare the result and send it for review. You get a checklist and a template to fill in, without building everything from scratch.",
    items: [
      [
        "Independent:",
        " it doesn't change the main track or create a dependency for the project to continue.",
      ],
      [
        "Bounded:",
        " one task per pull request, with no parallel refactors or new dependencies outside the scope.",
      ],
      [
        "Proven:",
        " reproducible steps, environment, commands and evidence of what worked.",
      ],
      [
        "Ready for review:",
        " matching documentation and explicit limitations; nothing published on your own.",
      ],
    ],
    action: "Prepare my contribution",
  },
  people: {
    kicker: "04 / WHO TAKES PART",
    title: "Everyone who helps leaves their mark.",
    lead: "Behind every improvement there is someone who took the time to help. Thank you to everyone who is part of Vectis and this site.",
    seal: "made together / ∭",
    status:
      "Profiles with merged commits are looked up on GitHub. With JavaScript turned off, see the project links below.",
    list: "People with recorded contributions",
    thanks: "Tests, reviews and other help that made a difference.",
    thanksList: "Acknowledgements reviewed by the maintainer",
    view: "View contribution",
    inviteTitle: "There is room for your signature.",
    invite:
      "Start with something you know how to do. An explanation, a test or a small fix is already a way to build together.",
    find: "Find a task",
    note: "This list brings together profiles with commits on the main branch of the IDE or the site; it is not a ranking. Known automated profiles are left out. GitHub may take a while to update the credits. Tests, reports and reviews without a commit may receive an acknowledgement on the site after the maintainer's review, with a link to the public contribution.",
    credits: "Credits on GitHub:",
  },
};

const catalogs: Record<Locale, typeof pt> = { "pt-BR": pt, "en-US": en };

export function collaborateSectionsFor(locale: Locale): typeof pt {
  return catalogs[locale];
}
