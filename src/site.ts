import type { Locale } from "./i18n/config.ts";
import {
  localizedPath,
  pageFor,
  pathWithBase,
  resolveRoute,
  type RouteId,
} from "./i18n/routing.ts";
export { formatDate } from "./i18n/utils.ts";

export const repositoryUrl = "https://github.com/ViktorWalde/KineinVectis";

export type SiteSection = "home" | "guide" | "docs" | "updates" | "collaborate";

// O site oferece o protótipo 0.4 legado (src/data/prototype.ts) como AppImage
// pronto; a linha atual da IDE está em desenvolvimento em Kotlin, JDK 25 e
// Compose Desktop (protótipo v0.1, executável a partir do código-fonte).
export const downloadAnchor = "download";

export function releaseUrlFor(tag: string): string {
  return `${repositoryUrl}/releases/tag/${tag}`;
}

export const siteRepositoryUrl = "https://github.com/ViktorWalde/KineinSite";
export const discordUrl = "https://discord.gg/cWRkUGUmQU";
export const ideContributionUrl = `${repositoryUrl}/blob/main/CONTRIBUTING.md`;
export const ideReadmeUrl = `${repositoryUrl}#readme`;
export const ideRoadmapUrl = `${repositoryUrl}/blob/main/docs/roadmap/v0.1-scope.md`;

export function sitePath(path: `/${string}`): string {
  return pathWithBase(path, import.meta.env.BASE_URL);
}

// Rota publicada no idioma pedido, ou no idioma disponível (isFallback).
export function routeFor(id: RouteId, locale: Locale) {
  return resolveRoute(id, locale, import.meta.env.BASE_URL);
}

// Página que ainda só existe em um idioma, como os capítulos em português.
export function pathIn(locale: Locale, path: `/${string}`): string {
  return sitePath(localizedPath(path, locale));
}

// Capítulo ou estudo no idioma pedido (a origem portuguesa sem tradução).
export function pageHref(path: `/${string}`, locale: Locale): string {
  return sitePath(pageFor(path, locale));
}

export function downloadHref(locale: Locale): string {
  return `${routeFor("install", locale).href}#${downloadAnchor}`;
}
