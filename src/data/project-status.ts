import { repositoryUrl } from "../site.ts";

// Estado do projeto conforme o repositório KineinVectis no GitHub, conferido
// em 2026-12-30 (commit 976e2d0f, marco M2.4). Ao mudar o estado da v0.1,
// atualize estes fatos e os textos de features/projeto/.
const blob = `${repositoryUrl}/blob/main`;
const docs = `${blob}/docs`;
export const projectStatus = {
  reviewedAt: "2026-12-30",
  measuredAt: "2026-12-30",
  revision: "976e2d0f",
  milestone: "M2.4",
  targetVersion: "v0.1",
  readmeUrl: `${repositoryUrl}#readme`,
  visionUrl: `${blob}/ARCHITECTURE_VISION.md`,
  roadmapUrl: `${docs}/roadmap/v0.1-scope.md`,
  deliveryUrl: `${docs}/engineering/v0.1-delivery.md`,
  validationUrl: `${docs}/engineering/v0.1-validation.md`,
  diagnosisUrl: `${docs}/architecture/diagnosis.md`,
  modulesUrl: `${docs}/architecture/modules-and-boundaries.md`,
  ciUrl: `${docs}/engineering/continuous-integration.md`,
  contributingUrl: `${blob}/CONTRIBUTING.md`,
  licenseUrl: `${blob}/LICENSE`,
  dcoUrl: `${blob}/DCO.txt`,
  license: "AGPL-3.0-only",
  docsLicense: "CC BY-SA 4.0",
  stack: "Kotlin, JDK 25 & Compose Desktop",
  stackPt: "Kotlin, JDK 25 e Compose Desktop",
  gradleVersion: "9.9.4",
  memoryTargetMb: "300–500 MB",
  artifactThresholdMib: 10,
  buildLimitSeconds: 60,
  buildLimitMib: 8,
  testsPassed: 197,
  modules: [
    {
      name: "core-domain",
      ui: false,
      en: "Shared contracts, sealed state machines and inline value classes",
      pt: "Contratos compartilhados, máquinas de estado seladas e value classes",
    },
    {
      name: "core-semantic",
      ui: false,
      en: "Project fingerprinting, CMake File API, cargo metadata and projections",
      pt: "Detecção de projetos, CMake File API, cargo metadata e projeções",
    },
    {
      name: "core-editor",
      ui: false,
      en: "Piece table, UTF-8 source I/O and read-only FFM mappings",
      pt: "Piece table, leitura/gravação UTF-8 e mapeamentos FFM somente leitura",
    },
    {
      name: "core-embedded",
      ui: false,
      en: "OS adapters, process containment and build sessions (future serial/PTY/flash)",
      pt: "Adaptadores de SO, contenção de processos e sessões de build (futuro serial/PTY/flash)",
    },
    {
      name: "core-protocols",
      ui: false,
      en: "LSP4J for clangd (future DAP, ACP over ProcessBuilder and MCP)",
      pt: "LSP4J para clangd (futuro DAP, ACP sobre ProcessBuilder e MCP)",
    },
    {
      name: "app-desktop",
      ui: true,
      en: "Compose Desktop (Foundation & UI), editor, packaging and AOT",
      pt: "Compose Desktop (Foundation e UI), editor, empacotamento e AOT",
    },
  ],
} as const;
