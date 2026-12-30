import { repositoryUrl, releaseUrlFor } from "../site.ts";

// Protótipo 0.4 legado para download em AppImage: build de desenvolvimento
// da antiga interface Qt 0.4 sobre o antigo core em Rust. Não é o estado atual
// da IDE: a KineinVectis atual é construída em Kotlin, JDK 25 e Compose Desktop
// (protótipo v0.1, em desenvolvimento a partir do código-fonte). Bytes e
// SHA-256 conferidos em 2026-11-26 no Prototipo0.4.zip entregue pelo mantenedor
// (sha256sum -c do SHA256SUMS interno aprovado). O GitHub limita arquivos de
// repositório a 100 MB, então o pacote fica como asset de uma pre-release da
// IDE; a tag abaixo precisa existir com esse asset antes da publicação do site
// (npm run check:prototype-release confere).
export const prototypeDownload = {
  version: "0.4.1-dev",
  build: "h4b2b4m",
  builtAt: "2026-11-20",
  reviewedAt: "2026-11-26",
  platform: "Linux x86_64",
  // Requisito documentado no Tutorial.md do próprio pacote. Os binários do
  // AppImage não pedem símbolo acima de GLIBC_2.34 (objdump -T, 26/11), então
  // 2.36 é o limite conservador. O pacote traz os plugins Qt xcb e Wayland.
  minimumGlibc: "2.36",
  releaseTag: "prototype-0.4.1-dev",
  folder: "dist",
  archive: {
    name: "Prototipo0.4.zip",
    bytes: 170626323,
    sha256: "44f68f92d590edd599d876bf849bdaffab14fdbafe0016e65897e6c780066c06",
  },
  appImage: {
    name: "Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage",
    bytes: 171309560,
    sha256: "a4ca5694cfc67ed935fb6bc0c0b4ace9a8b9e88b365a6d2bd307b42d3a0e3ac6",
  },
  checksum: { name: "Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage.sha256" },
  installer: "instalar-kinein-vectis.sh",
} as const;

export const prototypeReleaseUrl = releaseUrlFor(prototypeDownload.releaseTag);
export const prototypeArchiveUrl = `${repositoryUrl}/releases/download/${prototypeDownload.releaseTag}/${prototypeDownload.archive.name}`;
