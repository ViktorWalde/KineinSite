import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

// Cada tradução em inglês (src/content/learn e studies) declara o capítulo de origem e o
// SHA-256 do arquivo de origem no momento da tradução. Quando o capítulo em
// português muda, a tradução precisa ser revista e o hash atualizado; até lá
// o build recusa a cópia desatualizada.
const root = "src/content";
const field = (text, name) =>
  new RegExp(`^${name}:\\s*"?([^"\\n]*)"?\\s*$`, "m").exec(text)?.[1];
const frontmatter = (text) => /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? "";
// Guias (learn → aprender/<origem>/index.md) e estudos (studies →
// estudos/<origem>.md). Fatos verificados da origem não podem divergir.
const kinds = [
  {
    folder: "learn",
    origin: (source) => join(root, "aprender", source, "index.md"),
    facts: ["ideVersion", "lastTested", "status", "order"],
  },
  {
    folder: "studies",
    origin: (source) => join(root, "estudos", `${source}.md`),
    facts: ["language", "standard", "lastTested", "status"],
  },
];
const stale = [];
let total = 0;
for (const kind of kinds) {
  const files = (
    await readdir(`${root}/${kind.folder}`, { recursive: true })
  ).filter((file) => file.endsWith(".md"));
  assert.ok(files.length > 0, `Nenhuma tradução em ${kind.folder}.`);
  total += files.length;
  for (const file of files) {
    const translation = frontmatter(
      await readFile(join(root, kind.folder, file), "utf8"),
    );
    const source = field(translation, "source");
    assert.ok(source, `${file}: campo source ausente.`);
    const original = await readFile(kind.origin(source), "utf8");
    const digest = createHash("sha256").update(original).digest("hex");
    if (field(translation, "sourceSha256") !== digest)
      stale.push(
        `${kind.folder}/${file} (origem ${source}, SHA-256 atual ${digest})`,
      );
    for (const name of kind.facts)
      assert.equal(
        field(translation, name),
        field(frontmatter(original), name),
        `${kind.folder}/${file}: ${name} diverge da origem.`,
      );
  }
}
assert.deepEqual(
  stale,
  [],
  `Tradução desatualizada; revise e atualize sourceSha256:\n${stale.join("\n")}`,
);
globalThis.console.log(
  `Traduções: ${total} capítulo(s) e estudo(s) em inglês alinhados à origem em português.`,
);
