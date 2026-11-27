import type { Locale } from "../../i18n/config";
import { cppPathFor, type PathStep } from "./cpp-path";

export interface ProjectPath {
  language: string;
  steps: readonly PathStep[];
}

const steps = {
  "pt-BR": {
    rust: [
      {
        path: "/pt/aprender/ide/primeiro-projeto-rust/",
        title: "Crie seu projeto com Cargo",
        description:
          "Prepare o Rust, crie ola-rust e execute sua primeira mensagem.",
      },
      {
        path: "/pt/estudos/rust/primeiros-passos/",
        title: "Calcule a média em Rust",
        description:
          "Continue no mesmo src/main.rs e veja o resultado mudar com as temperaturas.",
      },
    ],
    python: [
      {
        path: "/pt/aprender/ide/primeiro-projeto-python/",
        title: "Prepare seu projeto Python",
        description:
          "Crie ola-python, prepare o ambiente virtual e rode o programa e os testes.",
      },
      {
        path: "/pt/estudos/python/primeiros-passos/",
        title: "Calcule a média em Python",
        description:
          "Continue no mesmo main.py e confira o cálculo de duas temperaturas.",
      },
    ],
  },
  "en-US": {
    rust: [
      {
        path: "/pt/aprender/ide/primeiro-projeto-rust/",
        title: "Create your project with Cargo",
        description: "Set up Rust, create ola-rust and run your first message.",
      },
      {
        path: "/pt/estudos/rust/primeiros-passos/",
        title: "Calculate the average in Rust",
        description:
          "Stay in the same src/main.rs and watch the result change with the temperatures.",
      },
    ],
    python: [
      {
        path: "/pt/aprender/ide/primeiro-projeto-python/",
        title: "Set up your Python project",
        description:
          "Create ola-python, set up the virtual environment and run the program and the tests.",
      },
      {
        path: "/pt/estudos/python/primeiros-passos/",
        title: "Calculate the average in Python",
        description:
          "Stay in the same main.py and check the calculation of two temperatures.",
      },
    ],
  },
} satisfies Record<Locale, Record<"rust" | "python", PathStep[]>>;

export function projectPathsFor(locale: Locale): ProjectPath[] {
  const cpp = cppPathFor(locale);
  return [
    { language: "C++", steps: cpp },
    { language: "Rust", steps: [cpp[0], ...steps[locale].rust] },
    { language: "Python", steps: [cpp[0], ...steps[locale].python] },
  ];
}

// O percurso de uma página, pelo caminho da origem em português.
export function projectPathFor(
  path: string,
  locale: Locale,
): ProjectPath | undefined {
  return projectPathsFor(locale).find((project) =>
    project.steps.some((step) => step.path === path),
  );
}
