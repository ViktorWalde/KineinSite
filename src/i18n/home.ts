import type { prototypeDownload } from "../data/prototype.ts";

// Textos da página inicial (features/inicio/HomePage.astro) nos dois idiomas.
// Os fatos vêm dos dados; a revisão de uma tradução compara as duas chaves.
export const homeCopy = (prototype: typeof prototypeDownload) =>
  ({
    "en-US": {
      title: "Open source IDE and ADE for embedded systems",
      description:
        "Kinein Vectis is an open source IDE and agentic development environment (ADE) for embedded systems, built with Kotlin, JDK 25 and Compose Desktop. Follow the v0.1 prototype or explore the legacy 0.4 prototype.",
      h1: ["Where your", "next idea", "takes shape."],
      lead: "An open source IDE and agentic development environment (ADE) for embedded systems, built with Kotlin, JDK 25 and Compose Desktop. Follow the v0.1 prototype on GitHub, or explore the legacy 0.4 AppImage prototype.",
      try: "Try the 0.4 prototype",
      status: "See where the project stands",
      meta: `Legacy prototype ${prototype.version} for ${prototype.platform} · not the current Kotlin v0.1 IDE`,
      quick: "Quick paths",
      journeys: [
        ["#interface", "SEE IT", "Discover the 0.4 prototype", "↓"],
        ["#prototype", "TRY IT", "Download the 0.4 prototype", "↓"],
        ["#status", "FOLLOW IT", "Follow the Kotlin v0.1 prototype", "↓"],
      ],
    },
    "pt-BR": {
      title: "IDE e ADE open source para sistemas embarcados",
      description:
        "Conheça a Kinein Vectis: uma IDE e ambiente de desenvolvimento agêntico (ADE) open source para sistemas embarcados, construída com Kotlin, JDK 25 e Compose Desktop. Acompanhe o protótipo v0.1 ou explore o protótipo legado 0.4.",
      h1: ["Dê vida à sua", "próxima ideia.", ""],
      lead: "Uma IDE e ambiente de desenvolvimento agêntico (ADE) open source para sistemas embarcados, construída com Kotlin, JDK 25 e Compose Desktop. Acompanhe o protótipo v0.1 no GitHub ou explore o protótipo legado 0.4 em AppImage.",
      try: "Experimentar o protótipo 0.4",
      status: "Ver onde o projeto está",
      meta: `Protótipo legado ${prototype.version} para ${prototype.platform} · não é a IDE v0.1 atual em Kotlin`,
      quick: "Caminhos rápidos",
      journeys: [
        ["#interface", "QUERO CONHECER", "Descubra o protótipo 0.4", "↓"],
        ["#prototype", "QUERO EXPERIMENTAR", "Baixe o protótipo 0.4", "↓"],
        [
          "#status",
          "QUERO ACOMPANHAR",
          "Acompanhe o protótipo v0.1 em Kotlin",
          "↓",
        ],
      ],
    },
  }) as const;
