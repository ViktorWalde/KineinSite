import type { Locale } from "../../i18n/config";

export interface PathStep {
  // Caminho da origem em português; pageHref leva ao idioma da página.
  path: `/${string}`;
  title: string;
  description: string;
  result?: string;
}

// Um percurso contínuo: o mesmo projeto ola-kinein cresce a cada etapa.
type CppSteps = readonly [PathStep, PathStep, PathStep, PathStep];
const steps: Record<Locale, CppSteps> = {
  "pt-BR": [
    {
      path: "/pt/aprender/ide/instalar/",
      title: "Prepare a IDE",
      description:
        "Baixe o protótipo para Linux e abra a Vectis pela primeira vez.",
      result: "IDE pronta para começar",
    },
    {
      path: "/pt/aprender/ide/primeiro-projeto-cpp/",
      title: "Crie seu primeiro C++",
      description:
        "Crie ola-kinein, compile e faça sua primeira mensagem aparecer no terminal.",
      result: "Olá, Kinein!",
    },
    {
      path: "/pt/estudos/cpp/primeiros-passos/",
      title: "Faça o programa calcular",
      description:
        "Continue no mesmo main.cpp: use dois valores de temperatura e calcule a média.",
      result: "media: 22.00 C",
    },
    {
      path: "/pt/estudos/cpp/telemetria-local/",
      title: "Trabalhe com mais leituras",
      description:
        "Evolua o cálculo para uma lista de amostras e trate um sensor que ainda não tem dados.",
      result: "sala: 21.75 C",
    },
  ],
  "en-US": [
    {
      path: "/pt/aprender/ide/instalar/",
      title: "Set up the IDE",
      description:
        "Download the prototype for Linux and open Vectis for the first time.",
      result: "IDE ready to start",
    },
    {
      path: "/pt/aprender/ide/primeiro-projeto-cpp/",
      title: "Create your first C++",
      description:
        "Create ola-kinein, build it and make your first message appear in the terminal.",
      result: "Olá, Kinein!",
    },
    {
      path: "/pt/estudos/cpp/primeiros-passos/",
      title: "Make the program calculate",
      description:
        "Stay in the same main.cpp: use two temperature values and calculate the average.",
      result: "average: 22.00 C",
    },
    {
      path: "/pt/estudos/cpp/telemetria-local/",
      title: "Work with more readings",
      description:
        "Grow the calculation into a list of samples and handle a sensor that has no data yet.",
      result: "room: 21.75 C",
    },
  ],
};

export function cppPathFor(locale: Locale): CppSteps {
  return steps[locale];
}
