import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import {
  prototypeArchiveUrl,
  prototypeDownload as prototype,
} from "../src/data/prototype.ts";
import { repositoryUrl } from "../src/site.ts";
const { fetch, AbortSignal, URL, console } = globalThis;

// Opt-in, como check:download-release: confere na fonte oficial que a
// pre-release do protótipo existe com o pacote anunciado no site, antes de
// publicar. O build não depende da rede.
const api = `https://api.github.com/repos${new URL(repositoryUrl).pathname}/releases/tags/${prototype.releaseTag}`;
const response = await fetch(api, {
  headers: {
    Accept: "application/vnd.github+json",
    "User-Agent": "KineinSite-release-check",
  },
  signal: AbortSignal.timeout(20000),
});
assert.equal(
  response.status,
  200,
  `A pre-release ${prototype.releaseTag} precisa existir antes da publicação.`,
);
const release = await response.json();
assert.equal(release.tag_name, prototype.releaseTag);
assert.equal(release.draft, false);
assert.equal(release.prerelease, true, "O protótipo não é versão estável.");
const actual = release.assets.find(
  (asset) => asset.name === prototype.archive.name,
);
assert.ok(actual, `Asset ausente: ${prototype.archive.name}`);
assert.equal(actual.state, "uploaded");
assert.equal(actual.size, prototype.archive.bytes);
assert.equal(actual.digest, `sha256:${prototype.archive.sha256}`);
assert.equal(actual.browser_download_url, prototypeArchiveUrl);
await mkdir("test-results/prototype-release", { recursive: true });
await writeFile(
  "test-results/prototype-release/report.json",
  JSON.stringify(
    {
      checkedAt: new Date().toISOString(),
      source: api,
      tag: release.tag_name,
      prerelease: release.prerelease,
      asset: {
        name: actual.name,
        size: actual.size,
        digest: actual.digest,
        url: actual.browser_download_url,
      },
    },
    null,
    2,
  ) + "\n",
);
console.log(
  `Protótipo: pre-release ${release.tag_name} com ${actual.name} (${actual.size} bytes, SHA-256 conferido).`,
);
