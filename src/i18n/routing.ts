import { defaultLocale, locales, type Locale } from "./config.ts";

export type RoutePath = `/${string}`;
type RouteTranslations = Partial<Record<Locale, RoutePath>>;

// Só registrar traduções completas e revisadas. Uma rota sem a versão em
// inglês continua publicada em português (sob /pt/) e a navegação em inglês
// a marca como tal, sem fingir uma tradução.
export const publishedRoutes = {
  home: { "en-US": "/", "pt-BR": "/pt/" },
  install: {
    "en-US": "/learn/ide/install/",
    "pt-BR": "/pt/aprender/ide/instalar/",
  },
  prototype: {
    "en-US": "/docs/prototype-0-4/",
    "pt-BR": "/pt/documentacao/prototipo-0-4/",
  },
  guide: { "en-US": "/learn/", "pt-BR": "/pt/aprender/" },
  docs: { "en-US": "/docs/", "pt-BR": "/pt/documentacao/" },
  updates: { "pt-BR": "/pt/atualizacoes/" },
  collaborate: { "en-US": "/community/", "pt-BR": "/pt/colabore/" },
  rules: { "en-US": "/community/rules/", "pt-BR": "/pt/colabore/regras/" },
  site: { "en-US": "/docs/site/", "pt-BR": "/pt/documentacao/site/" },
} satisfies Record<string, RouteTranslations>;

// Capítulos e estudos traduzidos: o inglês e a origem em português. As
// páginas inglesas recusam o build se a própria rota não estiver aqui.
export const translatedPages = [
  ["/learn/ide/screen-tour/", "/pt/aprender/ide/conhecer-a-tela/"],
  ["/learn/ide/first-cpp-project/", "/pt/aprender/ide/primeiro-projeto-cpp/"],
  ["/learn/ide/first-rust-project/", "/pt/aprender/ide/primeiro-projeto-rust/"],
  [
    "/learn/ide/first-python-project/",
    "/pt/aprender/ide/primeiro-projeto-python/",
  ],
  ["/learn/ide/search-and-shortcuts/", "/pt/aprender/ide/busca-e-atalhos/"],
  ["/learn/ide/git/", "/pt/aprender/ide/git/"],
  [
    "/learn/ide/when-something-goes-wrong/",
    "/pt/aprender/ide/quando-algo-da-errado/",
  ],
  ["/studies/c/first-steps/", "/pt/estudos/c/primeiros-passos/"],
  ["/studies/cpp/first-steps/", "/pt/estudos/cpp/primeiros-passos/"],
  ["/studies/cpp/local-telemetry/", "/pt/estudos/cpp/telemetria-local/"],
  ["/studies/rust/first-steps/", "/pt/estudos/rust/primeiros-passos/"],
  ["/studies/python/first-steps/", "/pt/estudos/python/primeiros-passos/"],
] as const satisfies readonly (readonly [RoutePath, RoutePath])[];

const pagePairs: RouteTranslations[] = [
  ...Object.values(publishedRoutes),
  ...translatedPages.map(([en, pt]) => ({ "en-US": en, "pt-BR": pt })),
];

// A mesma página no idioma pedido; sem tradução, devolve o próprio caminho.
export function pageFor(path: RoutePath, locale: Locale): RoutePath {
  const pair = pagePairs.find((entry) => Object.values(entry).includes(path));
  return pair?.[locale] ?? path;
}

export type RouteId = keyof typeof publishedRoutes;

export function pathWithBase(path: RoutePath, base = "/"): string {
  return `${base.replace(/\/$/, "")}${path}`;
}

// Caminho de uma página que só existe no idioma indicado, como os capítulos
// ainda não traduzidos: /aprender/x/ em pt-BR vira /pt/aprender/x/.
export function localizedPath(path: RoutePath, locale: Locale): RoutePath {
  const prefix = locales[locale].prefix;
  return prefix ? `/${prefix}${path === "/" ? "/" : path}` : path;
}

export function localeFromPath(pathname: string, base = "/"): Locale {
  const root = base.replace(/\/$/, "");
  if (root && pathname !== root && !pathname.startsWith(`${root}/`))
    return defaultLocale;
  const segment = pathname.slice(root.length).split("/")[1];
  return segment === locales["pt-BR"].prefix ? "pt-BR" : defaultLocale;
}

export function resolveRoute(id: RouteId, locale: Locale, base = "/") {
  const translations: RouteTranslations = publishedRoutes[id];
  const fallback = (Object.keys(translations) as Locale[]).sort((a) =>
    a === defaultLocale ? -1 : 1,
  )[0];
  const availableLocale = translations[locale] ? locale : fallback;
  if (!availableLocale) throw new Error(`Rota sem idioma publicado: ${id}`);
  const path = translations[availableLocale] as RoutePath;
  return {
    href: pathWithBase(path, base),
    locale: availableLocale,
    isFallback: availableLocale !== locale,
  };
}

export function equivalentRoutes(pathname: string, base = "/") {
  const entry = pagePairs.find((translations) =>
    Object.values(translations).some(
      (path) => pathWithBase(path, base) === pathname,
    ),
  );
  if (!entry) return [];
  return Object.entries(entry).map(([locale, path]) => ({
    locale: locale as Locale,
    href: pathWithBase(path, base),
  }));
}
