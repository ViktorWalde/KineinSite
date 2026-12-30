import editor from "../../assets/ide/desenvolvimento/editor.png";
import ambiente from "../../assets/ide/desenvolvimento/ambiente.png";
import type { ScreenSource } from "./ide-screens.ts";

// Capturas reais de um executável de desenvolvimento da antiga interface 0.4,
// a mesma do protótipo para download (data/prototype.ts). Não mostram a linha
// atual em Kotlin, JDK 25 e Compose Desktop (v0.1).
export const developmentScreens = {
  version: { "en-US": "0.4 prototype", "pt-BR": "protótipo 0.4" },
  capturedAt: "2026-10-08",
  environment: {
    "en-US": "Linux x86_64 with X11",
    "pt-BR": "Linux x86_64 com X11",
  },
  shots: [
    {
      id: "editor",
      title: { "en-US": "Editor and build", "pt-BR": "Editor e compilação" },
      image: editor,
      alt: {
        "en-US":
          "Development build of Kinein Vectis: the project tree, a C++ editor and a panel with a successful build, in the 0.4 interface.",
        "pt-BR":
          "Executável de desenvolvimento da Kinein Vectis: árvore do projeto, editor C++ e painel com build concluído com sucesso, na interface 0.4.",
      },
      caption: {
        "en-US":
          "The 0.4 interface, with a CMake project open and a finished build.",
        "pt-BR":
          "A interface 0.4, com projeto CMake aberto e compilação concluída.",
      },
    },
    {
      id: "ambiente",
      title: {
        "en-US": "System tools",
        "pt-BR": "Ferramentas do sistema",
      },
      image: ambiente,
      alt: {
        "en-US":
          "The development interface with the Tools panel showing the versions of CMake, Ninja, Make and Git and the state of the tools found.",
        "pt-BR":
          "Interface de desenvolvimento com o painel Ferramentas mostrando versões de CMake, Ninja, Make e Git e o estado das ferramentas encontradas.",
      },
      caption: {
        "en-US":
          "Tools still come from your system; the panel shows what was detected in this environment.",
        "pt-BR":
          "As ferramentas continuam vindo do seu sistema; o painel mostra o que foi detectado neste ambiente.",
      },
    },
  ],
} as const satisfies ScreenSource;
