const { console } = globalThis;
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const work = mkdtempSync(path.join(tmpdir(), "kinein-examples-"));
const cases = [
  {
    language: "c",
    fence: "c",
    file: "main.c",
    tool: "gcc",
    args: ["-std=c11", "-Wall", "-Wextra", "-Wpedantic", "-Werror"],
  },
  {
    language: "cpp",
    fence: "cpp",
    file: "main.cpp",
    tool: "g++",
    args: ["-std=c++20", "-Wall", "-Wextra", "-Wpedantic", "-Werror"],
  },
  {
    language: "rust",
    fence: "rust",
    file: "main.rs",
    tool: "rustc",
    args: ["--edition=2024", "-D", "warnings"],
  },
  {
    language: "python",
    fence: "python",
    file: "main.py",
    tool: "python3",
    args: [],
  },
];
// A origem em português e a tradução em inglês: o mesmo cálculo, com os
// nomes e a saída de cada idioma.
const editions = [
  {
    name: "pt-BR",
    study: (language) => `src/content/estudos/${language}/primeiros-passos.md`,
    telemetry: "src/content/estudos/cpp/telemetria-local.md",
    average: "media",
    words: ["Leitura", "sala", "patio", "externo", "sem leituras"],
  },
  {
    name: "en-US",
    study: (language) => `src/content/studies/${language}/first-steps.md`,
    telemetry: "src/content/studies/cpp/local-telemetry.md",
    average: "average",
    words: ["Reading", "room", "yard", "outdoor", "no readings"],
  },
];
try {
  for (const edition of editions) {
    for (const item of cases) {
      const source = readFileSync(edition.study(item.language), "utf8");
      const program = source.match(
        new RegExp("```" + item.fence + "\\n([\\s\\S]*?)\\n```"),
      )?.[1];
      assert.ok(program, `Exemplo ausente: ${item.language}`);
      for (const [value, expected] of [
        ["23.0", "22.00"],
        ["24.0", "22.50"],
        ["20.0", "20.50"],
        ["25.0", "23.00"],
      ]) {
        const file = path.join(work, item.file);
        writeFileSync(file, program.replace("23.0", value));
        const binary = path.join(work, "media");
        if (item.language !== "python")
          execFileSync(item.tool, [...item.args, file, "-o", binary]);
        const result =
          item.language === "python"
            ? execFileSync("python3", [file], { encoding: "utf8" })
            : execFileSync(binary, [], { encoding: "utf8" });
        assert.equal(
          result,
          `${edition.average}: ${expected} C\n`,
          `${edition.name} ${item.language}: entrada ${value}`,
        );
      }
      console.info(
        `${edition.name} ${item.language}: exemplo e três exercícios conferidos.`,
      );
    }
    const source = readFileSync(edition.telemetry, "utf8");
    const program = source.match(/```cpp\n([\s\S]*?)\n```/)?.[1];
    assert.ok(program);
    const [type, room, yard, outdoor, none] = edition.words;
    const variants = [
      [program, `${room}: 21.75 C\n${yard}: ${none}\n`],
      [
        program.replace(`"${yard}"`, `"${outdoor}"`),
        `${room}: 21.75 C\n${outdoor}: 19.10 C\n`,
      ],
      [
        program
          .replace(`${type}, 4`, `${type}, 5`)
          .replace(
            `{"${room}", 21750},`,
            `{"${room}", 21750},\n      {"${room}", 22500},`,
          ),
        `${room}: 21.94 C\n${yard}: ${none}\n`,
      ],
      [
        program.replace(
          new RegExp(`\\{"${room}", (\\d+)\\}`, "g"),
          '{"other", $1}',
        ),
        `${room}: ${none}\n${yard}: ${none}\n`,
      ],
    ];
    for (const [code, expected] of variants) {
      const file = path.join(work, "telemetria.cpp");
      const binary = path.join(work, "telemetria");
      writeFileSync(file, code);
      execFileSync("g++", [
        "-std=c++20",
        "-Wall",
        "-Wextra",
        "-Wpedantic",
        "-Werror",
        file,
        "-o",
        binary,
      ]);
      assert.equal(execFileSync(binary, [], { encoding: "utf8" }), expected);
    }
    console.info(
      `${edition.name} telemetria: exemplo, ausência de dados e três exercícios conferidos.`,
    );
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
