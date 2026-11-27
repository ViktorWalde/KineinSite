import { repositoryUrl } from "../site.ts";

// Estado do projeto conforme o README da IDE no GitHub, conferido em
// 2026-11-26 (idêntico ao README local do mantenedor). Ao mudar o estado da
// reescrita, atualize estes fatos e os textos de features/projeto/.
const docs = `${repositoryUrl}/blob/main/docs`;
export const projectStatus = {
  reviewedAt: "2026-11-26",
  measuredAt: "2026-11-23",
  readmeUrl: `${repositoryUrl}#readme`,
  adrUrl: `${docs}/adr/ADR-0012-cpp23-backend.md`,
  lessonsUrl: `${docs}/lessons-from-0.3.md`,
  pendingUrl: `${docs}/pending-decisions.md`,
  requirementsUrl: `${docs}/requirements/functional-requirements.md`,
  gatesUrl: `${docs}/engineering/gates-and-effectiveness.md`,
  contributingUrl: `${repositoryUrl}/blob/main/CONTRIBUTING.md`,
  licenseUrl: `${repositoryUrl}/blob/main/LICENSE`,
  license: "AGPL-3.0-only",
  rustFinalTag: "v0.3-rust-final",
  coreTag: "core-0.1.0",
  cxx: "C++23",
  openConditions: 5,
  slowFile: { lines: 20000, seconds: 47 },
  gates: [
    { id: "gate.launcher", defects: 40, correct: 16 },
    { id: "gate.detach", defects: 10, correct: 10 },
    { id: "gate.duplication", defects: 15, correct: 14 },
  ],
} as const;
