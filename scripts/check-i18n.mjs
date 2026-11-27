import assert from "node:assert/strict";
import { defaultLocale, isLocale, otherLocale } from "../src/i18n/config.ts";
import {
  equivalentRoutes,
  localeFromPath,
  pageFor,
  localizedPath,
  pathWithBase,
  publishedRoutes,
  resolveRoute,
  translatedPages,
} from "../src/i18n/routing.ts";
import { uiFor } from "../src/i18n/ui.ts";
import { formatDate } from "../src/i18n/utils.ts";

assert.equal(defaultLocale, "en-US");
for (const base of ["/", "/KineinSite", "/KineinSite/"]) {
  assert.equal(localeFromPath(pathWithBase("/", base), base), "en-US");
  assert.equal(localeFromPath(pathWithBase("/pt/", base), base), "pt-BR");
  assert.equal(
    localeFromPath(pathWithBase("/pt/manual/", base), base),
    "pt-BR",
  );
  assert.equal(
    localeFromPath(pathWithBase("/portugues/", base), base),
    "en-US",
  );
  assert.equal(
    localeFromPath(pathWithBase("/learn/ide/install/", base), base),
    "en-US",
  );
  for (const id of Object.keys(publishedRoutes)) {
    const portuguese = resolveRoute(id, "pt-BR", base);
    assert.equal(portuguese.isFallback, false);
    assert.equal(portuguese.locale, "pt-BR");
    assert.equal(localeFromPath(portuguese.href, base), "pt-BR");
    const english = resolveRoute(id, "en-US", base);
    const translated = Boolean(publishedRoutes[id]["en-US"]);
    if (translated) {
      assert.equal(english.isFallback, false);
      assert.equal(localeFromPath(english.href, base), "en-US");
      assert.deepEqual(equivalentRoutes(english.href, base), [
        { locale: "en-US", href: english.href },
        { locale: "pt-BR", href: portuguese.href },
      ]);
    } else {
      assert.deepEqual(english, { ...portuguese, isFallback: true });
      assert.deepEqual(equivalentRoutes(portuguese.href, base), [
        { locale: "pt-BR", href: portuguese.href },
      ]);
    }
  }
  assert.deepEqual(
    equivalentRoutes(pathWithBase("/pt/missing/", base), base),
    [],
  );
}
// Capítulos e estudos traduzidos: ida e volta, sem repetir endereço.
const pages = translatedPages.flat();
assert.equal(new Set(pages).size, pages.length);
for (const [english, portuguese] of translatedPages) {
  assert.equal(localeFromPath(english), "en-US");
  assert.equal(localeFromPath(portuguese), "pt-BR");
  assert.equal(pageFor(english, "pt-BR"), portuguese);
  assert.equal(pageFor(portuguese, "en-US"), english);
  assert.deepEqual(
    equivalentRoutes(pathWithBase(english, "/KineinSite/"), "/KineinSite/"),
    [
      { locale: "en-US", href: pathWithBase(english, "/KineinSite/") },
      { locale: "pt-BR", href: pathWithBase(portuguese, "/KineinSite/") },
    ],
  );
}
assert.equal(pageFor("/pt/atualizacoes/", "en-US"), "/pt/atualizacoes/");
assert.equal(pageFor("/pt/documentacao/", "en-US"), "/docs/");
assert.equal(localizedPath("/aprender/", "pt-BR"), "/pt/aprender/");
assert.equal(localizedPath("/", "pt-BR"), "/pt/");
assert.equal(localizedPath("/learn/", "en-US"), "/learn/");
assert.equal(localeFromPath("/KineinSiteExtra/pt/", "/KineinSite"), "en-US");
assert.equal(
  pathWithBase("/pt/manual/#editor", "/KineinSite/"),
  "/KineinSite/pt/manual/#editor",
);
assert.equal(otherLocale("en-US"), "pt-BR");
assert.equal(otherLocale("pt-BR"), "en-US");
assert.equal(isLocale("en-US"), true);
assert.equal(isLocale("en"), false);
assert.equal(uiFor("fr-FR"), uiFor(defaultLocale));
assert.equal(uiFor("pt-BR").skip, "Pular para o conteúdo");
assert.equal(uiFor("en-US").skip, "Skip to content");
assert.equal(uiFor("en-US").appearance.themes.dark, "Dark");
const date = new Date("2026-10-02T00:00:00Z");
assert.equal(formatDate(date), "October 2, 2026");
assert.equal(formatDate(date, "pt-BR"), "2 de outubro de 2026");
globalThis.console.log(
  "i18n: inglês padrão, português sob /pt/, interface, datas UTC, base, equivalências e fallback aprovados.",
);
