import assert from "node:assert/strict";
import { navigationGroups, resolveNavigation } from "../src/data/navigation.ts";
import { prototypeDownload as prototype } from "../src/data/prototype.ts";
import { uiFor } from "../src/i18n/ui.ts";

const guides = [{ id: "ide/instalar", data: { status: "verified" } }];
const updates = [
  { id: "future", data: { tag: "v99.0.0", version: "99.0.0" } },
  {
    id: "public-note",
    data: { tag: prototype.releaseTag, version: prototype.version },
  },
];
assert.deepEqual(
  navigationGroups.map((group) => group.id),
  ["product", "docs", "community", "updates"],
);
assert.equal(
  new Set(
    navigationGroups.flatMap((group) => group.items.map((item) => item.id)),
  ).size,
  15,
);
// Inglês na raiz (padrão) e português sob /pt/. Itens sem tradução em
// inglês levam ao português, marcados como fallback: hoje, só as notas.
const translated = new Set([
  "product-overview",
  "product-interface",
  "product-status",
  "product-demos",
  "docs-overview",
  "docs-start",
  "docs-install",
  "docs-references",
  "community-overview",
  "community-rules",
]);
for (const base of ["/", "/KineinSite", "/KineinSite/"]) {
  const root = base.replace(/\/$/, "");
  const en = resolveNavigation({ guides, updates, base });
  const pt = resolveNavigation({ guides, updates, base, locale: "pt-BR" });
  assert.equal(en.flatMap((group) => group.items).length, 15);
  assert.equal(pt.flatMap((group) => group.items).length, 15);
  for (const item of pt.flatMap((group) => group.items)) {
    assert.equal(item.isFallback, false);
    assert.ok(item.label.length > 0);
    if (!item.external) {
      assert.equal(item.locale, "pt-BR");
      assert.ok(item.href.startsWith(`${root}/pt/`), item.href);
    }
  }
  for (const item of en.flatMap((group) => group.items)) {
    assert.ok(item.label.length > 0);
    if (item.external) {
      assert.equal(item.isFallback, false);
      continue;
    }
    const isTranslated = translated.has(item.id);
    assert.equal(item.isFallback, !isTranslated, item.id);
    assert.equal(item.locale, isTranslated ? "en-US" : "pt-BR", item.id);
    assert.equal(item.href.startsWith(`${root}/pt/`), !isTranslated, item.id);
  }
  const href = (groups, id) =>
    groups.flatMap((group) => group.items).find((item) => item.id === id)?.href;
  assert.equal(href(en, "product-overview"), `${root}/`);
  assert.equal(href(pt, "product-overview"), `${root}/pt/`);
  assert.equal(href(en, "product-status"), `${root}/#status`);
  assert.equal(href(en, "docs-install"), `${root}/learn/ide/install/`);
  assert.equal(href(pt, "docs-install"), `${root}/pt/aprender/ide/instalar/`);
  assert.equal(href(en, "product-demos"), `${root}/docs/prototype-0-4/`);
  assert.equal(href(en, "docs-references"), `${root}/docs/#referencias`);
  assert.equal(href(en, "community-rules"), `${root}/community/rules/`);
  assert.equal(href(en, "updates-overview"), `${root}/pt/atualizacoes/`);
  assert.equal(
    href(pt, "product-demos"),
    `${root}/pt/documentacao/prototipo-0-4/`,
  );
  for (const groups of [en, pt]) {
    const note = groups.at(-1).items.at(-1);
    assert.equal(note.id, "updates-public-note");
    assert.ok(
      note.href.endsWith("/pt/atualizacoes/public-note/"),
      "Nota por tag, não por ordem",
    );
    assert.ok(note.label.includes(prototype.version));
  }
  const without = resolveNavigation({ guides, updates: [updates[0]], base });
  assert.deepEqual(
    without.at(-1).items.map((item) => item.id),
    ["updates-overview"],
  );
}
assert.throws(() => resolveNavigation({ guides: [], updates }), /obrigatória/);
assert.throws(
  () =>
    resolveNavigation({
      guides: [{ ...guides[0], data: { status: "draft" } }],
      updates,
    }),
  /obrigatória/,
);
assert.equal(uiFor("unsupported").hud.fallback, "in Portuguese");
assert.equal(uiFor("pt-BR").hud.fallback, "em português");
globalThis.console.log(
  "H1-T07/T08/T09: catálogo, fontes obrigatórias, nota por tag, bases, inglês padrão e fallback aprovados.",
);
