import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const directory = path.resolve(process.env.KINEIN_TEST_DIST ?? "dist");
const files = (await readdir(directory, { recursive: true })).filter((file) =>
  file.endsWith(".html"),
);
const pages = [];
const perLanguage = { "en-us": 0, "pt-br": 0 };
for (const file of files) {
  const html = await readFile(path.join(directory, file), "utf8");
  const main = /<main\b[^>]*>/.exec(html)?.[0] ?? "";
  const noindex = html.includes('name="robots" content="noindex"');
  assert.equal(main.includes("data-pagefind-body"), !noindex, file);
  assert.ok(
    !html.includes("data-c0-"),
    "Atributos da fixture não devem substituir metadados do produto.",
  );
  // O site mostra só o protótipo 0.4. Os guias congelados (Git e Quando algo
  // dá errado, nos dois idiomas) ainda declaram a versão em que foram
  // testados, com aviso na página; o resto, nunca.
  const frozen = [path.join("pt", "aprender"), "learn"];
  if (!frozen.some((folder) => file.startsWith(folder)))
    assert.ok(!html.includes('data-search-version="0.3.5"'), file);
  if (noindex) continue;
  // Inglês na raiz, português sob pt/; a página declara o idioma da rota.
  const language = file.startsWith(`pt${path.sep}`) ? "pt-BR" : "en-US";
  assert.ok(
    main.includes(`data-search-language="${language}"`) &&
      main.includes('data-search-type="') &&
      html.includes(`<html lang="${language}"`),
    file,
  );
  perLanguage[language.toLowerCase()]++;
  pages.push(file);
}
const entry = JSON.parse(
  await readFile(path.join(directory, "pagefind/pagefind-entry.json"), "utf8"),
);
assert.equal(entry.version, "1.6.0");
assert.deepEqual(Object.keys(entry.languages).sort(), ["en-us", "pt-br"]);
for (const [language, count] of Object.entries(perLanguage))
  assert.equal(entry.languages[language].page_count, count, language);
assert.ok(!pages.includes("404.html"));
for (const file of await readdir(path.join(directory, "pagefind")))
  assert.ok(
    !/^pagefind-(?:ui|component-ui|modular-ui|highlight)\./.test(file),
    file,
  );
// O manual da 0.3.5 saiu do site junto com a beta.
assert.ok(
  !files.some((file) => file.startsWith(path.join("pt", "manual"))),
  "O manual da 0.3.5 não deve ser publicado.",
);
for (const [file, status] of [
  ["docs/prototype-0-4/index.html", "Prototype"],
  ["pt/documentacao/prototipo-0-4/index.html", "Protótipo"],
]) {
  const prototype = await readFile(path.join(directory, file), "utf8");
  assert.ok(
    prototype.includes('data-search-version="0.4.1-dev"') &&
      prototype.includes(`data-search-status="${status}"`),
    file,
  );
}
globalThis.console.log(
  `Índice de busca: ${pages.length} páginas públicas (${perLanguage["en-us"]} em inglês, ${perLanguage["pt-br"]} em português), versão, idioma, protótipo, ausência da beta e exclusões conferidos.`,
);
