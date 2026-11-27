import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../../i18n/config";
import { sitePath } from "../../site";

// Capítulo em português (aprender) ou a tradução em inglês (learn).
export type Guide = CollectionEntry<"aprender"> | CollectionEntry<"learn">;
export type GuideSection = "ide" | "projetos";

// A pasta do capítulo diz a seção: ide/... ou projetos/...
export function sectionOf(guide: Guide): GuideSection {
  return guide.id.startsWith("projetos/") ? "projetos" : "ide";
}

// O capítulo de origem: o mesmo nos dois idiomas, usado nos percursos.
export function guideKey(guide: Guide): string {
  return guide.collection === "learn" ? guide.data.source : guide.id;
}
export function guideSource(guide: Guide): `/${string}` {
  return `/pt/aprender/${guideKey(guide)}/`;
}
export function guidePath(guide: Guide): `/${string}` {
  return guide.collection === "learn"
    ? `/learn/${guide.id}/`
    : `/pt/aprender/${guide.id}/`;
}
export function guideHref(guide: Guide): string {
  return sitePath(guidePath(guide));
}

function byOrder<T extends Guide>(entries: T[]): T[] {
  return entries.sort((a, b) => {
    const sa = sectionOf(a);
    const sb = sectionOf(b);
    if (sa !== sb) return sa === "ide" ? -1 : 1;
    return a.data.order - b.data.order;
  });
}

// Só capítulos "verified" viram página. Ordem: o Guia da IDE antes dos
// projetos, e dentro de cada seção o campo order.
export async function getPublishedGuides(): Promise<
  CollectionEntry<"aprender">[]
> {
  return byOrder(
    await getCollection("aprender", ({ data }) => data.status === "verified"),
  );
}

export async function getGuides(locale: Locale): Promise<Guide[]> {
  if (locale === "pt-BR") return getPublishedGuides();
  return byOrder(
    await getCollection("learn", ({ data }) => data.status === "verified"),
  );
}
