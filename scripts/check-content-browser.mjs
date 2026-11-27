import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { openBrowser } from "./lib/browser.mjs";

const browser = await openBrowser();
const { send, navigate, evaluate } = browser;
const output = "test-results/phase-c/after";
await mkdir(output, { recursive: true });
async function viewport(width) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
}
async function key(value) {
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: value,
    code: value,
    ...(value === "Enter" ? { text: "\r" } : {}),
  });
  await send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: value,
    code: value,
  });
}
async function waitFor(expression) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await evaluate(expression)) return;
    await delay(50);
  }
  assert.fail(expression);
}
try {
  await send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-reduced-motion", value: "reduce" },
      { name: "prefers-color-scheme", value: "dark" },
    ],
  });
  const galleryPositions = [];
  for (const width of [390, 768, 1440]) {
    await viewport(width);
    await navigate();
    const position = await evaluate(`(() => {
      scrollTo({top:0,behavior:'instant'});
      const top=(selector)=>document.querySelector(selector).getBoundingClientRect().top;
      return {width:innerWidth,gallery:top('#interface'),demo:top('#demos'),start:top('#start'),status:top('#status')};
    })()`);
    // A ordem segue os atalhos do topo: ver, experimentar, acompanhar.
    assert.ok(
      position.gallery < position.demo &&
        position.demo < position.start &&
        position.start < position.status,
      "Capturas e vídeo, depois experimentar, depois o estado do projeto",
    );
    galleryPositions.push(position);
    assert.ok(
      await evaluate(
        "document.querySelector('#gallery-preview [data-tab]').id==='preview-tab-editor' && document.querySelector('#preview-tab-editor').getAttribute('aria-selected')==='true' && !document.querySelector('#gallery-beta')",
      ),
    );
    await evaluate("document.querySelector('#preview-tab-editor').focus()");
    await key("End");
    assert.ok(
      await evaluate(
        "document.activeElement.id==='preview-tab-ambiente' && !document.querySelector('#preview-shot-ambiente').hidden",
      ),
    );
    await key("Home");
    assert.ok(
      await evaluate(
        "document.activeElement.id==='preview-tab-editor' && !document.querySelector('#preview-shot-editor').hidden",
      ),
    );
    await evaluate(
      "document.activeElement.blur();document.querySelector('#interface').scrollIntoView({block:'start',behavior:'instant'})",
    );
    await evaluate("document.querySelector('#gallery-preview img').decode()");
    await writeFile(
      `${output}/gallery-${width}.png`,
      await browser.screenshot(),
    );
  }
  for (const route of ["pt/documentacao/", "pt/documentacao/site/"]) {
    await navigate(route);
    for (const textSize of ["", "200%"]) {
      await evaluate(
        `document.documentElement.style.fontSize=${JSON.stringify(textSize)}`,
      );
      for (const width of [320, 390, 768, 1024, 1440]) {
        await viewport(width);
        await evaluate(
          "document.querySelector('[data-docs-outline]').open=true",
        );
        assert.ok(
          await evaluate(`(() => {
          const nav=document.querySelector('[data-docs-outline] nav');
          return document.documentElement.scrollWidth<=innerWidth && nav.scrollWidth<=nav.clientWidth && [...nav.querySelectorAll('a')].every(a=>{const r=a.getBoundingClientRect();return r.height>=44 && r.left>=0 && r.right<=innerWidth;});
        })()`),
          `${route}/${width}/${textSize || "100%"}: opções inteiras, sem rolagem lateral`,
        );
      }
    }
    await evaluate("document.documentElement.style.fontSize=''");
    await viewport(390);
    await navigate(route);
    assert.equal(
      await evaluate("document.querySelector('[data-docs-outline]').open"),
      false,
    );
    await evaluate(
      "document.querySelector('[data-docs-outline] > summary').focus()",
    );
    await key("Enter");
    assert.ok(
      await evaluate("document.querySelector('[data-docs-outline]').open"),
    );
    await evaluate("document.querySelector('[data-docs-outline] a').focus()");
    await key("Escape");
    assert.ok(
      await evaluate(
        "!document.querySelector('[data-docs-outline]').open && document.activeElement.matches('[data-docs-outline] > summary')",
      ),
    );
    await key("Enter");
    await evaluate("document.querySelector('[data-docs-outline] a').click()");
    await waitFor(
      "!document.querySelector('[data-docs-outline]').open && document.activeElement.matches('.docs-section[aria-labelledby]') && document.activeElement.id===location.hash.slice(1) && document.querySelector('[data-docs-outline] [aria-current=true]')?.hash===location.hash",
    );
    await viewport(1440);
    await waitFor("document.querySelector('[data-docs-outline]').open");
    await viewport(390);
    await waitFor("!document.querySelector('[data-docs-outline]').open");
  }
  await navigate("pt/documentacao/");
  for (const width of [390, 1440]) {
    await viewport(width);
    await evaluate("scrollTo({top:0,behavior:'instant'})");
    await writeFile(
      `${output}/documentation-${width}.png`,
      await browser.screenshot(),
    );
  }
  await viewport(390);
  await evaluate(
    "document.querySelector('[data-docs-outline]').open=true;scrollTo({top:0,behavior:'instant'})",
  );
  await writeFile(
    `${output}/documentation-outline-open.png`,
    await browser.screenshot(),
  );
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "no-preference" }],
  });
  await navigate("pt/documentacao/");
  await evaluate("document.querySelector('[data-docs-outline]').open=true");
  await evaluate(
    "new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))",
  );
  await evaluate(
    "Promise.allSettled(document.querySelector('[data-docs-outline]').getAnimations({subtree:true}).map(animation=>animation.finished))",
  );
  await evaluate("document.querySelector('[data-docs-outline] a').focus()");
  await key("Enter");
  await waitFor(
    "!document.querySelector('[data-docs-outline]').open && document.activeElement.id==='comece'",
  );
  await evaluate(
    "new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))",
  );
  await evaluate(
    "Promise.allSettled(document.querySelector('[data-docs-outline]').getAnimations({subtree:true}).map(animation=>animation.finished))",
  );
  assert.ok(
    await evaluate(
      "document.activeElement.getBoundingClientRect().top>=0 && document.activeElement.getBoundingClientRect().top<innerHeight/2",
    ),
    "A seção de destino permanece visível após recolher o índice com movimento ativo",
  );
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  await send("Emulation.setScriptExecutionDisabled", { value: true });
  await send("Page.navigate", { url: browser.base });
  await waitFor(
    "document.readyState==='complete' && Boolean(document.querySelector('#gallery-preview'))",
  );
  assert.ok(
    await evaluate(`(() => {
    const shots=[...document.querySelectorAll('#gallery-preview .ide-shot')];
    const title=document.querySelector('#gallery-preview .gallery-version-title');
    return shots.length===2 && shots.every(p=>p.getBoundingClientRect().height>0) && document.querySelector('#gallery-preview .ide-tabs').hidden && getComputedStyle(title).display!=='none' && title.textContent.includes('not the current IDE') && !document.querySelector('#gallery-beta');
  })()`),
    "Sem JS, as duas capturas do protótipo aparecem, identificadas",
  );
  await send("Page.navigate", {
    url: new globalThis.URL("pt/documentacao/", browser.base).href,
  });
  await waitFor(
    "document.readyState==='complete' && Boolean(document.querySelector('[data-docs-outline]'))",
  );
  assert.ok(
    await evaluate(
      "document.querySelector('[data-docs-outline]').open && [...document.querySelectorAll('[data-docs-outline] a')].every(a=>a.getBoundingClientRect().height>=44)",
    ),
    "Índice disponível sem JavaScript",
  );
  await evaluate(
    "document.querySelector('[data-docs-outline] > summary').focus()",
  );
  await key("Enter");
  assert.equal(
    await evaluate("document.querySelector('[data-docs-outline]').open"),
    false,
  );
  await key("Enter");
  assert.equal(
    await evaluate("document.querySelector('[data-docs-outline]').open"),
    true,
  );
  await send("Emulation.setScriptExecutionDisabled", { value: false });
  assert.equal(browser.errors.length, 0, JSON.stringify(browser.errors));
  await writeFile(
    "test-results/phase-c/content-report.json",
    JSON.stringify(
      {
        galleryPositions,
        documentationWidths: [320, 390, 768, 1024, 1440],
        textSizes: ["100%", "200%"],
        checks: [
          "Protótipo identificado, inclusive sem JavaScript",
          "Abas por teclado",
          "Índice inteiro sem rolagem horizontal",
          "Enter, Escape, foco e seção ativa",
          "Resize",
          "Navegação nativa sem JavaScript",
        ],
        errors: browser.errors,
      },
      null,
      2,
    ),
  );
  globalThis.console.log(
    "Conteúdo: ordem ver-experimentar-acompanhar, protótipo identificado, índice responsivo, teclado, foco e alternativas sem JavaScript aprovados.",
  );
} finally {
  await browser.close();
}
