import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import process from "node:process";
import { setTimeout as delay } from "node:timers/promises";
import {
  prototypeArchiveUrl,
  prototypeDownload as prototype,
  prototypeReleaseUrl,
} from "../src/data/prototype.ts";
import { openBrowser } from "./lib/browser.mjs";

const output = `test-results/d-install-2026-11-13/${process.env.KINEIN_TEST_BASE === "/" ? "root" : "pages"}`;
await mkdir(output, { recursive: true });
const browser = await openBrowser();
const { send, evaluate, navigate } = browser;
const report = { matrix: [], checks: [] };
async function waitFor(expression) {
  for (let i = 0; i < 150; i++) {
    if (await evaluate(expression)) return;
    await delay(40);
  }
  assert.fail(expression);
}
async function key(value) {
  const code = value === " " ? "Space" : value;
  for (const type of ["keyDown", "keyUp"])
    await send("Input.dispatchKeyEvent", {
      type,
      key: value,
      code,
      windowsVirtualKeyCode: value === " " ? 32 : 13,
      ...(type === "keyDown" ? { text: value === " " ? " " : "\r" } : {}),
    });
}
async function viewport(width, height = 900) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false,
  });
}
async function panelState() {
  return evaluate(
    "(()=>{const panel=document.querySelector('.download-panel');return {overflow:document.documentElement.scrollWidth>innerWidth,panelOverflow:panel.scrollWidth>panel.clientWidth,controls:[...panel.querySelectorAll('a,summary')].filter(el=>el.checkVisibility()).map(el=>({text:el.textContent.trim(),height:el.getBoundingClientRect().height}))}})()",
  );
}
try {
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source:
      "const originalFetch=window.fetch.bind(window);window.fetch=(input,options)=>String(input).startsWith('https://api.github.com/repos/')?Promise.resolve(new Response('[]',{headers:{'Content-Type':'application/json'}})):originalFetch(input,options);",
  });
  await viewport(1366);
  await navigate();
  // Todos os CTAs de download levam ao mesmo painel, em Instalar a IDE.
  const home = await evaluate(
    "({install:document.querySelector('[data-hud-item=docs-install]').href,header:document.querySelector('.header-download').href,headerTarget:document.querySelector('.header-download').target,hero:document.querySelector('.hero-actions a').href,callout:document.querySelector('#prototype .button-primary').href,starts:[...document.querySelectorAll('.product-starts > a')].map(a=>a.href),panels:document.querySelectorAll('.download-panel').length,footer:[...document.querySelectorAll('.site-footer a')].filter(a=>a.hash==='#download').map(a=>a.href)})",
  );
  assert.equal(home.panels, 0, "Download concentrado em Instalar a IDE.");
  assert.equal(home.header, `${home.install}#download`);
  assert.equal(home.hero, home.header);
  assert.equal(home.callout, home.header);
  assert.equal(home.headerTarget, "");
  assert.deepEqual(home.footer, [home.header]);
  await evaluate("document.querySelector('#desktop-docs-trigger').focus()");
  await key("Enter");
  await evaluate("document.querySelector('#desktop-docs-install').focus()");
  await key("Enter");
  await waitFor(
    `location.href===${JSON.stringify(home.install)} && document.readyState==='complete' && document.documentElement.dataset.enhanced==='true' && document.querySelector('.download-panel')`,
  );
  const initial = await evaluate(
    "(()=>{const panel=document.querySelector('.download-panel');const steps=document.querySelector('.prose');return {text:panel.textContent,links:[...panel.querySelectorAll('a')].map(a=>({href:a.href,target:a.target,rel:a.rel,text:a.textContent.trim()})),verification:document.querySelector('.download-verify').href,warning:document.querySelector('.download-warning').textContent,status:document.querySelector('.download-warning a').href,panels:document.querySelectorAll('.download-panel').length,order:panel.compareDocumentPosition(steps)}})()",
  );
  assert.equal(initial.panels, 1);
  assert.ok(initial.order & 4, "Download aparece antes do passo a passo.");
  // Inglês por padrão: o único pacote é o protótipo, avisado como tal.
  assert.ok(initial.text.includes(`DOWNLOAD · PROTOTYPE ${prototype.version}`));
  assert.ok(
    initial.text.includes(prototype.platform) &&
      initial.text.includes(`glibc ${prototype.minimumGlibc}+`) &&
      initial.text.includes("X11 or Wayland"),
  );
  assert.ok(
    initial.warning.includes("not the current IDE") &&
      initial.warning.includes("Kotlin"),
    "Aviso de protótipo antes do download",
  );
  assert.equal(
    initial.status,
    `${new globalThis.URL(home.install).origin}${new globalThis.URL(browser.base).pathname}#status`,
  );
  assert.ok(
    initial.text.includes(prototype.archive.name) &&
      initial.text.includes("162.7 MiB") &&
      initial.text.includes(prototype.archive.sha256),
  );
  assert.ok(
    !/0\.3\.5|beta/i.test(initial.text),
    "O painel não oferece mais a beta 0.3.5.",
  );
  const archive = initial.links.find(
    (link) => link.href === prototypeArchiveUrl,
  );
  assert.ok(
    archive &&
      archive.target === "_blank" &&
      archive.rel.includes("noopener") &&
      archive.rel.includes("noreferrer") &&
      archive.text.includes(prototype.archive.name),
  );
  const releaseLink = initial.links.find(
    (link) => link.href === prototypeReleaseUrl,
  );
  assert.ok(
    releaseLink &&
      releaseLink.target === "_blank" &&
      releaseLink.rel.includes("noopener"),
  );
  assert.ok(
    initial.links.some((link) =>
      link.href.endsWith(
        new globalThis.URL("docs/prototype-0-4/", browser.base).pathname,
      ),
    ),
    "Link para a página do protótipo",
  );
  assert.equal(
    initial.verification,
    `${home.install}#check-that-the-file-arrived-intact`,
  );
  // Na página inicial em inglês, os primeiros projetos levam aos guias em
  // inglês.
  assert.deepEqual(
    home.starts.map((href) => new globalThis.URL(href).pathname),
    ["first-cpp-project", "first-rust-project", "first-python-project"].map(
      (slug) => new globalThis.URL(`learn/ide/${slug}/`, browser.base).pathname,
    ),
  );
  report.links = { home, install: initial };
  for (const width of [320, 375, 768, 1024, 1366, 1920])
    for (const theme of ["dark", "light", "warm"])
      for (const text of ["", "200%"]) {
        await viewport(width);
        await evaluate(
          `document.documentElement.dataset.theme=${JSON.stringify(theme)};document.documentElement.style.fontSize=${JSON.stringify(text)}`,
        );
        await evaluate(
          "new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))",
        );
        const state = await panelState();
        assert.ok(
          !state.overflow &&
            !state.panelOverflow &&
            state.controls.every((control) => control.height >= 44),
          JSON.stringify({ width, theme, text, state }),
        );
        report.matrix.push({ width, theme, text: text || "100%", ...state });
      }
  report.captures = [];
  for (const width of [320, 375, 1366])
    for (const theme of width === 375 ? ["dark", "light", "warm"] : ["dark"]) {
      await viewport(width, 1700);
      await evaluate(
        `document.documentElement.style.fontSize='';document.documentElement.dataset.theme=${JSON.stringify(theme)};document.querySelector('.download-panel').scrollIntoView({block:'start',behavior:'instant'})`,
      );
      await evaluate(
        "new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))",
      );
      await writeFile(
        `${output}/download-${width}-${theme}.png`,
        await browser.screenshot(),
      );
      report.captures.push({ width, height: 1700, theme, text: "100%" });
    }
  await viewport(375);
  await evaluate(
    "document.documentElement.style.fontSize='';document.querySelector('.download-verify').focus()",
  );
  await key("Enter");
  await waitFor(`location.href===${JSON.stringify(initial.verification)}`);
  assert.ok(
    await evaluate(
      "(()=>{const h=document.getElementById(decodeURIComponent(location.hash.slice(1)));const r=h.getBoundingClientRect();return h.textContent.includes('intact') && r.top>=0 && r.top<innerHeight})()",
    ),
  );
  assert.ok(
    await evaluate(
      "document.querySelector('.prose').textContent.includes('sha256sum -c')",
    ),
  );
  await navigate("pt/aprender/ide/instalar/");
  assert.ok(
    await evaluate(
      `(()=>{const t=document.querySelector('.download-panel').textContent;return t.includes(${JSON.stringify(`DOWNLOAD · PROTÓTIPO ${prototype.version}`)}) && t.includes('não a IDE atual') && t.includes('X11 ou Wayland') && t.includes('162,7 MiB')})()`,
    ),
    "Painel em português",
  );
  await evaluate("document.querySelector('.download-links a').focus()");
  await key("Enter");
  await waitFor(
    "location.pathname.endsWith('/pt/documentacao/prototipo-0-4/') && document.readyState==='complete'",
  );
  assert.ok(
    await evaluate(
      `document.querySelector('h1').textContent.length>0 && document.body.textContent.includes(${JSON.stringify(prototype.version)})`,
    ),
  );
  await navigate();
  await evaluate("document.querySelector('.product-starts > a').focus()");
  await key("Enter");
  await waitFor(
    `location.href===${JSON.stringify(home.starts[0])} && document.readyState==='complete'`,
  );
  assert.ok(
    await evaluate("document.querySelector('h1').textContent.includes('C++')"),
  );
  report.checks.push(
    "Protótipo como único pacote, avisado como não sendo a IDE atual; sem beta 0.3.5.",
    "Hero, cartão do protótipo, cabeçalho e rodapé levam ao mesmo painel; painel equivalente em português.",
    "Menu Documentation → Install the IDE, verificação por âncora, página do protótipo e primeiro projeto por teclado.",
  );
  for (const width of [375, 1366]) {
    await viewport(width);
    await send("Emulation.setScriptExecutionDisabled", { value: true });
    await send("Page.navigate", { url: browser.base });
    await waitFor(
      "document.readyState==='complete' && !document.documentElement.dataset.enhanced && document.querySelector('.hero-actions')",
    );
    if (width === 375) {
      await evaluate(
        "document.querySelector('.mobile-navigation > summary').focus()",
      );
      await key("Enter");
    }
    const prefix = width === 375 ? "mobile" : "desktop";
    await evaluate(`document.querySelector('#${prefix}-docs-trigger').focus()`);
    await key("Enter");
    await evaluate(`document.querySelector('#${prefix}-docs-install').focus()`);
    await key("Enter");
    await waitFor(
      `location.href===${JSON.stringify(home.install)} && document.readyState==='complete' && !document.documentElement.dataset.enhanced && document.querySelector('.download-panel')`,
    );
    assert.ok(
      await evaluate(
        "document.querySelector('.download-actions a').href.includes('/releases/download/')",
      ),
    );
    const state = await panelState();
    assert.ok(!state.overflow && !state.panelOverflow);
    await send("Emulation.setScriptExecutionDisabled", { value: false });
  }
  report.checks.push(
    "Links do painel funcionam sem JavaScript em mobile/desktop.",
  );
  assert.deepEqual(browser.errors, []);
  await writeFile(
    `${output}/report.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
  globalThis.console.log(
    `Download: ${report.matrix.length} cenários, pacote/requisitos, CTAs, teclado/foco, protótipo/projetos e ausência de JS aprovados.`,
  );
} finally {
  await browser.close();
}
