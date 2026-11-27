import type { Locale } from "../i18n/config";

// Fontes externas da documentação; o rótulo e a nota seguem o idioma.
const entries = [
  {
    title: "C",
    href: "https://www.open-std.org/jtc1/sc22/wg14/",
    "pt-BR": [
      "Comitê de padronização WG14",
      "Padrão e documentos do comitê; não é um tutorial de início.",
    ],
    "en-US": [
      "WG14 standards committee",
      "The standard and committee documents; not a beginner tutorial.",
    ],
  },
  {
    title: "C++",
    href: "https://isocpp.org/std/the-standard",
    "pt-BR": [
      "Portal ISO C++",
      "Informações sobre o padrão e seus documentos.",
    ],
    "en-US": [
      "ISO C++ portal",
      "Information about the standard and its documents.",
    ],
  },
  {
    title: "Rust",
    href: "https://doc.rust-lang.org/book/",
    "pt-BR": ["Livro oficial", "Fundamentos da linguagem e do ecossistema."],
    "en-US": [
      "The official book",
      "Fundamentals of the language and its ecosystem.",
    ],
  },
  {
    title: "Python",
    href: "https://docs.python.org/3/tutorial/",
    "pt-BR": [
      "Tutorial oficial",
      "Introdução à linguagem e à biblioteca padrão.",
    ],
    "en-US": [
      "Official tutorial",
      "An introduction to the language and the standard library.",
    ],
  },
  {
    title: "CMake",
    href: "https://cmake.org/cmake/help/latest/",
    "pt-BR": [
      "Documentação oficial",
      "Build e configuração de projetos C/C++.",
    ],
    "en-US": [
      "Official documentation",
      "Building and configuring C/C++ projects.",
    ],
  },
  {
    title: "cppreference",
    href: "https://en.cppreference.com/w/cpp",
    "pt-BR": [
      "Referência comunitária",
      "Consulta prática de C++; não é documentação do comitê.",
    ],
    "en-US": [
      "Community reference",
      "A practical C++ reference; not committee documentation.",
    ],
  },
] as const;

export function referencesFor(locale: Locale) {
  return entries.map((entry) => ({
    title: entry.title,
    href: entry.href,
    label: entry[locale][0],
    detail: entry[locale][1],
  }));
}
