import type { prototypeDownload } from "../data/prototype.ts";

// Textos da página inicial (features/inicio/HomePage.astro) nos dois idiomas.
// Os fatos vêm dos dados; a revisão de uma tradução compara as duas chaves.
export const homeCopy = (prototype: typeof prototypeDownload) =>
  ({
    "en-US": {
      title: "Open source IDE for embedded, systems and IoT",
      description:
        "Kinein Vectis is a Linux-first, open source IDE for embedded, systems and IoT development. Its core is being rewritten in C++23; try the 0.4 prototype and follow the project.",
      h1: ["Where your", "next idea", "takes shape."],
      lead: "A Linux-first, open source IDE for embedded, systems and IoT development. Its core is being rewritten in C++23, with engineering before code. Meanwhile, you can explore the interface in the 0.4 prototype.",
      try: "Try the 0.4 prototype",
      status: "See where the project stands",
      meta: `Prototype ${prototype.version} for ${prototype.platform} · not the current state of the IDE`,
      quick: "Quick paths",
      journeys: [
        ["#interface", "SEE IT", "Discover the Vectis interface", "↓"],
        ["#prototype", "TRY IT", "Download the 0.4 prototype", "↓"],
        ["#status", "FOLLOW IT", "Follow the C++23 rewrite", "↓"],
      ],
    },
    "pt-BR": {
      title: "IDE open source para embarcados, sistemas e IoT",
      description:
        "Conheça a Kinein Vectis: uma IDE open source e Linux-first para desenvolvimento embarcado, de sistemas e IoT. O core está sendo reescrito em C++23; experimente o protótipo 0.4 e acompanhe o projeto.",
      h1: ["Dê vida à sua", "próxima ideia.", ""],
      lead: "Uma IDE open source e Linux-first para desenvolvimento embarcado, de sistemas e IoT. O core está sendo reescrito em C++23, com engenharia antes do código. Enquanto isso, você pode conhecer a interface no protótipo 0.4.",
      try: "Experimentar o protótipo 0.4",
      status: "Ver onde o projeto está",
      meta: `Protótipo ${prototype.version} para ${prototype.platform} · não é o estado atual da IDE`,
      quick: "Caminhos rápidos",
      journeys: [
        ["#interface", "QUERO CONHECER", "Descubra a interface da Vectis", "↓"],
        ["#prototype", "QUERO EXPERIMENTAR", "Baixe o protótipo 0.4", "↓"],
        ["#status", "QUERO ACOMPANHAR", "Acompanhe a reescrita em C++23", "↓"],
      ],
    },
  }) as const;
