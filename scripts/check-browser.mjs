const { console } = globalThis;
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { openBrowser } from "./lib/browser.mjs";

const browser = await openBrowser();
const { send, evaluate } = browser;
// O site mostra só o protótipo 0.4: uma galeria e uma gravação.
const navigate = (route = "") => browser.navigate(route);
const output = "test-results/browser";
await mkdir(output, { recursive: true });
const report = [];
async function media(reduced = false, color = "dark") {
  await send("Emulation.setEmulatedMedia", {
    features: [
      {
        name: "prefers-reduced-motion",
        value: reduced ? "reduce" : "no-preference",
      },
      { name: "prefers-color-scheme", value: color },
    ],
  });
  await evaluate(
    "new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))",
  );
}
async function viewport(width, height = 900) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false,
  });
}
async function waitFor(expression, message) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await evaluate(expression)) return;
    await delay(50);
  }
  assert.fail(message);
}
try {
  // Mídia/tema não dependem da disponibilidade da API pública. Os estados
  // da integração continuam cobertos em check-collaboration-browser.mjs.
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source:
      "const originalFetch=window.fetch.bind(window);window.fetch=(input,options)=>String(input).startsWith('https://api.github.com/repos/')?Promise.resolve(new Response('[]',{headers:{'Content-Type':'application/json'}})):originalFetch(input,options);",
  });
  await media();
  await viewport(1440);
  await navigate();
  // Duas transições reais sobrepostas: a finalização da primeira não pode
  // limpar a marca da segunda nem trocar a animação por page-in.
  const rapid = await evaluate(`(async () => {
    const start = document.startViewTransition.bind(document);
    const transitions = [];
    document.startViewTransition = (callback) => { const t = start(callback); transitions.push(t); return t; };
    const change = (value) => { const input = document.querySelector('input[name="theme"][value="'+value+'"]'); input.checked = true; input.dispatchEvent(new Event('change')); };
    change('light'); await transitions[0].ready;
    await new Promise(resolve => setTimeout(resolve,80));
    change('warm'); await transitions[1].ready;
    const marker = document.documentElement.dataset.switching;
    const names = document.getAnimations().map(animation=>animation.animationName);
    await transitions[1].finished;
    document.startViewTransition = start;
    return { marker, names, theme: document.documentElement.dataset.theme, cleaned: !document.documentElement.dataset.switching };
  })()`);
  assert.equal(rapid.marker, "theme");
  assert.ok(rapid.names.includes("theme-in"));
  assert.ok(!rapid.names.includes("page-in"));
  assert.equal(rapid.theme, "warm");
  assert.ok(rapid.cleaned);
  report.push("Troca rápida de tema: transições e limpeza corretas.");
  for (const theme of ["dark", "light", "warm", "system"]) {
    for (const accent of ["amber", "blue", "teal"]) {
      await evaluate(
        `(() => { for(const [name,value] of [['theme','${theme}'],['accent','${accent}']]) {const input=document.querySelector('input[name="'+name+'"][value="'+value+'"]'); input.checked=true; input.dispatchEvent(new Event('change'));} })()`,
      );
      await delay(500);
      assert.ok(
        await evaluate(
          `(() => {const page=getComputedStyle(document.documentElement).getPropertyValue('--page').trim(); return [...document.querySelectorAll('meta[name="theme-color"]')].every(meta=>meta.content===page);})()`,
        ),
      );
    }
  }
  await media(false, "light");
  assert.ok(
    await evaluate(
      `(()=>{const page=getComputedStyle(document.documentElement).getPropertyValue('--page').trim();return [...document.querySelectorAll('meta[name="theme-color"]')].every(meta=>meta.content===page);})()`,
    ),
  );
  report.push(
    "12 paletas e mudança do sistema: cor da barra do navegador sincronizada.",
  );
  await navigate();
  const gallery = await evaluate(
    `(() => {const frames=[...document.querySelectorAll('.ide-preview-frame')],preview=document.querySelector('#gallery-preview .ide-preview-frame'); const tabs=preview.querySelectorAll('.ide-tab');tabs[0].focus();tabs[0].dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true})); return {count:frames.length,selected:tabs[1].getAttribute('aria-selected'),focus:document.activeElement.id,panels:[...preview.querySelectorAll('.ide-shot')].map(p=>p.hidden)};})()`,
  );
  assert.equal(gallery.count, 1);
  assert.equal(gallery.selected, "true");
  assert.deepEqual(gallery.panels, [true, false]);
  assert.ok(gallery.focus.endsWith("ambiente"));
  report.push(
    "Galeria do protótipo: navegação por teclado e painéis corretos.",
  );
  // Trocas interrompidas precisam manter somente o último painel acessível,
  // sem deixar a imagem de saída ou sua animação cobrindo os controles.
  const swapping = await evaluate(`(() => {
    const first=document.querySelector('#preview-tab-editor');
    const second=document.querySelector('#preview-tab-ambiente');
    first.click();second.click();
    const previous=document.querySelector('#preview-shot-editor');
    const next=document.querySelector('#preview-shot-ambiente');
    const result={hidden:previous.hidden,inert:previous.inert,leaving:previous.classList.contains('is-leaving'),entering:next.getAnimations().length>0};
    first.click();second.click();first.click();
    return result;
  })()`);
  assert.deepEqual(swapping, {
    hidden: true,
    inert: true,
    leaving: true,
    entering: true,
  });
  await delay(500);
  assert.ok(
    await evaluate(
      `document.querySelectorAll('.is-leaving').length===0 && !document.querySelector('#preview-shot-editor').hidden && document.querySelector('#preview-shot-ambiente').hidden`,
    ),
  );
  report.push(
    "Transição de painéis: saída sem interação, entrada suave e alternância rápida sem camadas pendentes.",
  );
  for (const route of [
    "",
    "pt/",
    "learn/ide/install/",
    "docs/prototype-0-4/",
    "pt/documentacao/",
    "pt/documentacao/site/",
    "pt/colabore/",
    "pt/colabore/regras/",
    "pt/documentacao/prototipo-0-4/",
    "pt/aprender/",
    "pt/aprender/ide/instalar/",
    "pt/aprender/ide/conhecer-a-tela/",
    "pt/aprender/ide/busca-e-atalhos/",
    "pt/aprender/ide/git/",
    "pt/aprender/ide/quando-algo-da-errado/",
    "pt/atualizacoes/",
    "pt/atualizacoes/0-4-1-dev/",
    "404.html",
    "pt/estudos/c/primeiros-passos/",
    "pt/estudos/cpp/primeiros-passos/",
    "pt/estudos/rust/primeiros-passos/",
    "pt/estudos/python/primeiros-passos/",
    "pt/aprender/ide/primeiro-projeto-cpp/",
    "pt/aprender/ide/primeiro-projeto-rust/",
    "pt/aprender/ide/primeiro-projeto-python/",
    "pt/estudos/cpp/telemetria-local/",
    "learn/",
    "learn/ide/screen-tour/",
    "learn/ide/git/",
    "docs/",
    "docs/site/",
    "community/",
    "community/rules/",
    "studies/c/first-steps/",
    "studies/cpp/local-telemetry/",
  ]) {
    await navigate(route);
    for (const width of [320, 768, 1440]) {
      await viewport(width);
      assert.ok(
        await evaluate("document.documentElement.scrollWidth <= innerWidth"),
        `Overflow: ${route} ${width}`,
      );
      const count = await evaluate(
        "document.querySelectorAll('.flow-lines').length",
      );
      const expected =
        route === "" || route === "pt/"
          ? await evaluate("document.querySelectorAll('.home-topic').length")
          : 2;
      assert.equal(count, expected);
    }
  }
  report.push(
    "35 páginas (inglês e português), 3 larguras: sem overflow; fluxos vetoriais presentes.",
  );
  await media(true);
  for (const route of [
    "",
    "pt/",
    "learn/ide/install/",
    "pt/documentacao/",
    "pt/colabore/",
    "pt/colabore/regras/",
    "pt/documentacao/prototipo-0-4/",
    "docs/prototype-0-4/",
    "pt/aprender/",
    "pt/aprender/ide/busca-e-atalhos/",
    "pt/estudos/cpp/primeiros-passos/",
    "pt/atualizacoes/0-4-1-dev/",
    "docs/",
    "community/",
    "community/rules/",
    "learn/ide/first-cpp-project/",
  ]) {
    await navigate(route);
    await evaluate("document.documentElement.style.fontSize='200%'");
    for (const width of [320, 768, 1440]) {
      await viewport(width);
      assert.ok(
        await evaluate("document.documentElement.scrollWidth <= innerWidth"),
        `Texto ampliado: ${route} ${width}`,
      );
      if (route === "" || route === "pt/") {
        assert.ok(
          await evaluate(
            `(() => {const copy=document.querySelector('.hero-copy').getBoundingClientRect();const layout=document.querySelector('.hero-layout').getBoundingClientRect();return copy.left>=layout.left-1 && copy.right<=layout.right+1;})()`,
          ),
          `Texto principal cortado: ${width}`,
        );
      }
    }
  }
  report.push("Texto ampliado a 200%: 16 páginas, 3 larguras sem overflow.");
  await media();
  await navigate();
  assert.ok(
    await evaluate(
      `(()=>{const hero=document.querySelector('.hero');const flow=document.querySelector('.home-flow'); return !hero.querySelector('.flow-field') && Math.abs(hero.getBoundingClientRect().bottom-flow.getBoundingClientRect().top)<1;})()`,
    ),
  );
  // Paint order mede a composição real do navegador, incluindo os pseudos.
  for (const width of [320, 768, 1440]) {
    await viewport(width);
    const snapshot = await send("DOMSnapshot.captureSnapshot", {
      computedStyles: [],
      includePaintOrder: true,
    });
    const { nodes, layout } = snapshot.documents[0];
    const strings = snapshot.strings;
    const topics = new Set();
    nodes.attributes.forEach((attrs, index) => {
      for (let i = 0; i < attrs.length; i += 2)
        if (
          strings[attrs[i]] === "class" &&
          strings[attrs[i + 1]].split(/\s+/).includes("home-topic")
        )
          topics.add(index);
    });
    const backgrounds = [],
      content = [];
    layout.nodeIndex.forEach((node, index) => {
      let ancestor = node;
      let topic = -1;
      let isBackground = false;
      while (ancestor >= 0) {
        const attrs = nodes.attributes[ancestor] ?? [];
        if (
          attrs.some(
            (value, i) =>
              i % 2 === 0 &&
              strings[value] === "class" &&
              strings[attrs[i + 1]].split(/\s+/).includes("flow-field"),
          )
        )
          isBackground = true;
        if (topics.has(ancestor)) {
          topic = ancestor;
          break;
        }
        ancestor = nodes.parentIndex[ancestor];
      }
      if (topic < 0) return;
      if (isBackground) backgrounds.push(layout.paintOrders[index]);
      else if (node !== topic) content.push(layout.paintOrders[index]);
    });
    assert.ok(backgrounds.length > 0 && content.length > 0);
    assert.ok(
      Math.max(...backgrounds) < Math.min(...content),
      `Vetores sobre o conteúdo: ${width}`,
    );
  }
  report.push(
    "Vetores abaixo de todo o conteúdo; limite inferior do hero preservado.",
  );
  await evaluate("document.querySelector('.appearance summary').focus()");
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Enter",
    code: "Enter",
    text: "\r",
  });
  await send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Enter",
    code: "Enter",
  });
  assert.ok(await evaluate("document.querySelector('.appearance').open"));
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
    nativeVirtualKeyCode: 27,
  });
  await send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
    nativeVirtualKeyCode: 27,
  });
  assert.ok(
    await evaluate(
      "!document.querySelector('.appearance').open && document.activeElement.matches('.appearance summary')",
    ),
  );
  report.push(
    "Aparência por teclado: Enter abre, Escape fecha e devolve o foco.",
  );
  await media(true);
  await navigate();
  await evaluate(
    "document.querySelector('.home-topic').scrollIntoView({behavior:'instant'})",
  );
  await evaluate(
    "window.__stillFlow=document.querySelector('.flow-lines').getCurrentTime()",
  );
  await delay(150);
  assert.ok(
    await evaluate(
      "document.querySelector('.flow-lines').getCurrentTime()===window.__stillFlow",
    ),
  );
  await evaluate(
    `(()=>{const input=document.querySelector('input[name="theme"][value="dark"]');input.checked=true;input.dispatchEvent(new Event('change'));})()`,
  );
  assert.ok(
    await evaluate(
      "document.getAnimations().every(animation => animation.effect.getTiming().duration <= 1)",
    ),
  );
  assert.ok(
    await evaluate(
      "!document.documentElement.dataset.switching && document.documentElement.dataset.theme === 'dark'",
    ),
  );
  report.push(
    "Movimento reduzido: vetores estáticos e troca de tema imediata.",
  );
  await navigate("pt/documentacao/prototipo-0-4/");
  const video = await evaluate(
    `(async()=>{const v=document.querySelector('video');v.load();await new Promise((resolve,reject)=>{v.addEventListener('loadeddata',resolve,{once:true});v.addEventListener('error',()=>reject(new Error('Falha no vídeo')),{once:true});});return {duration:v.duration,width:v.videoWidth,height:v.videoHeight,controls:v.controls,autoplay:v.autoplay,paused:v.paused,loop:v.loop,muted:v.muted,inline:v.playsInline,preload:v.preload,track:!!v.querySelector('track')};})()`,
  );
  assert.equal(video.duration, 42);
  assert.equal(video.width, 1600);
  assert.equal(video.height, 1000);
  assert.ok(video.controls && !video.autoplay && !video.track && video.paused);
  assert.ok(video.loop && video.muted && video.inline);
  assert.equal(video.preload, "metadata");
  report.push(
    "Vídeo decodificado: 42 s, 1600×1000, loop e controles; movimento reduzido impede autoplay.",
  );
  await navigate("pt/estudos/c/primeiros-passos/");
  await send("Emulation.setFocusEmulationEnabled", { enabled: true });
  await send("Browser.grantPermissions", {
    origin: new globalThis.URL(browser.base).origin,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });
  const copied = await evaluate(
    `(async()=>{const code=document.querySelector('.prose pre code').textContent;document.querySelector('.code-copy').click();await new Promise(resolve=>setTimeout(resolve,100));return {expected:code,actual:await navigator.clipboard.readText(),message:document.querySelector('.visually-hidden[aria-live="polite"]').textContent};})()`,
  );
  assert.equal(copied.actual, copied.expected);
  assert.equal(copied.message, "Código copiado.");
  report.push(
    "Código copiado integralmente e resultado anunciado ao leitor de tela.",
  );
  await viewport(1440);
  await navigate();
  const mediaFiles = await evaluate(
    `(async()=>{const result=[];for(const video of document.querySelectorAll('video')){video.preload='auto';const loaded=new Promise((resolve,reject)=>{video.addEventListener('loadeddata',resolve,{once:true});video.addEventListener('error',()=>reject(new Error('Vídeo não carregou')),{once:true});});video.load();await loaded;result.push(video.duration);}return result;})()`,
  );
  assert.deepEqual(mediaFiles, [42]);
  report.push("A gravação local decodifica corretamente na página inicial.");
  await media();
  await navigate();
  await viewport(1366, 768);
  await evaluate(
    "document.querySelector('#demos video').scrollIntoView({block:'center',behavior:'instant'})",
  );
  await waitFor(
    "!document.querySelector('#demos video').paused && document.querySelector('#demos video').currentTime > 0",
    "A prévia deve iniciar automaticamente ao aparecer",
  );
  assert.ok(await evaluate("document.querySelector('#demos video').muted"));
  await evaluate("document.querySelector('#demos video').currentTime = 41.8");
  await waitFor(
    "document.querySelector('#demos video').currentTime < 2 && !document.querySelector('#demos video').paused",
    "O vídeo deve repetir ao chegar ao fim",
  );
  await evaluate("document.querySelector('#demos [data-demo-toggle]').click()");
  await waitFor(
    "document.querySelector('#demos video').paused",
    "Pausar deve interromper a reprodução",
  );
  await evaluate("scrollTo({top:0,left:0,behavior:'instant'})");
  await delay(150);
  await evaluate(
    "document.querySelector('#demos video').scrollIntoView({block:'center',behavior:'instant'})",
  );
  await delay(150);
  assert.ok(
    await evaluate("document.querySelector('#demos video').paused"),
    "A pausa escolhida deve persistir ao rolar",
  );
  await evaluate("document.querySelector('#demos [data-demo-toggle]').click()");
  await waitFor(
    "!document.querySelector('#demos video').paused",
    "Reproduzir deve retomar o vídeo",
  );
  await evaluate("scrollTo({top:0,left:0,behavior:'instant'})");
  await waitFor(
    "[...document.querySelectorAll('video')].every(v=>v.paused)",
    "Vídeos fora da tela devem pausar",
  );
  report.push(
    "Vídeo: autoplay visível, loop, pausa persistente e pausa fora da tela.",
  );

  for (const [route, next] of [
    ["pt/aprender/ide/instalar/", "pt/aprender/ide/primeiro-projeto-cpp/"],
    [
      "pt/aprender/ide/primeiro-projeto-cpp/",
      "pt/estudos/cpp/primeiros-passos/",
    ],
    ["pt/estudos/cpp/primeiros-passos/", "pt/estudos/cpp/telemetria-local/"],
    [
      "pt/aprender/ide/primeiro-projeto-rust/",
      "pt/estudos/rust/primeiros-passos/",
    ],
    [
      "pt/aprender/ide/primeiro-projeto-python/",
      "pt/estudos/python/primeiros-passos/",
    ],
    ["learn/ide/install/", "learn/ide/first-cpp-project/"],
    ["learn/ide/first-cpp-project/", "studies/cpp/first-steps/"],
    ["studies/cpp/first-steps/", "studies/cpp/local-telemetry/"],
    ["learn/ide/first-rust-project/", "studies/rust/first-steps/"],
    ["learn/ide/first-python-project/", "studies/python/first-steps/"],
  ]) {
    await navigate(route);
    assert.equal(
      await evaluate("document.querySelector('a[rel=next]').href"),
      new globalThis.URL(next, browser.base).href,
    );
  }
  report.push(
    "C++, Rust e Python, nos dois idiomas: cada etapa leva à continuação do próprio projeto.",
  );
  await navigate();
  for (const [width, height] of [
    [320, 740],
    [390, 844],
    [768, 900],
    [1366, 768],
    [1440, 900],
  ]) {
    await viewport(width, height);
    assert.ok(
      await evaluate(
        `(() => {const v=document.querySelector('#demos video');const image=document.querySelector('#gallery-preview .ide-shot:not([hidden]) img');return [v,image].every(el=>{const r=el.getBoundingClientRect();return r.width <= innerWidth && r.height <= innerHeight * .65 + 1 && Math.abs(r.width/r.height-1.6)<.02;});})()`,
      ),
      `Proporção e tamanho da mídia: ${width}×${height}`,
    );
  }
  await viewport(390, 844);
  await evaluate(
    "document.querySelector('#gallery-preview .ide-shot:not([hidden]) [data-image-open]').click()",
  );
  await evaluate("document.querySelector('dialog[open] img').decode()");
  assert.ok(
    await evaluate(
      "document.querySelector('dialog[open]').classList.contains('is-zoomed') && document.querySelector('dialog[open] .ide-image-stage').scrollWidth > document.querySelector('dialog[open] .ide-image-stage').clientWidth",
    ),
  );
  await evaluate(
    "document.querySelector('dialog[open] [data-image-zoom]').click()",
  );
  assert.ok(
    await evaluate(
      "!document.querySelector('dialog[open]').classList.contains('is-zoomed')",
    ),
  );
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
    nativeVirtualKeyCode: 27,
  });
  await send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
    nativeVirtualKeyCode: 27,
  });
  await waitFor(
    "!document.querySelector('dialog[open]') && document.activeElement.matches('[data-image-open]')",
    "Escape deve fechar a captura e devolver o foco",
  );
  report.push(
    "Mídias em 5 tamanhos: proporção preservada, altura limitada; captura amplia, ajusta e fecha por teclado.",
  );

  await navigate("pt/aprender/ide/primeiro-projeto-cpp/");
  await evaluate("document.querySelector('.guide-image-open').click()");
  await evaluate("document.querySelector('dialog[open] img').decode()");
  assert.ok(
    await evaluate(
      "document.querySelector('dialog[open] img').naturalWidth > 0",
    ),
  );
  await evaluate("document.querySelector('dialog[open] form button').click()");
  await waitFor(
    "!document.querySelector('dialog[open]') && document.activeElement.matches('.guide-image-open')",
    "Fechar a captura do guia deve devolver o foco",
  );
  report.push(
    "As capturas dos tutoriais também podem ser ampliadas sem sair da lição.",
  );

  await media(true);
  await navigate();
  assert.ok(
    await evaluate(
      "[...document.querySelectorAll('button')].every(button => getComputedStyle(button).transitionDuration.split(',').every(value => parseFloat(value) === 0))",
    ),
  );
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('.ide-tabs'),'::before').transitionDuration",
    ),
    "0s",
  );
  await evaluate(`document.querySelector('#preview-tab-ambiente').click()`);
  assert.ok(
    await evaluate(
      `document.querySelectorAll('.is-leaving').length===0 && document.querySelector('#preview-shot-ambiente').getAnimations().length===0`,
    ),
  );
  report.push(
    "Movimento reduzido desliga também as transições dos botões e do seletor.",
  );
  await media();
  await viewport(1366, 768);
  await navigate();
  await evaluate("scrollTo({top:0,behavior:'instant'})");
  await evaluate(
    "Promise.allSettled(document.querySelector('.hero-copy').getAnimations({subtree:true}).map(animation=>animation.finished))",
  );
  await writeFile(`${output}/hero.png`, await browser.screenshot());
  await evaluate(
    "document.querySelector('.gallery-versions').scrollIntoView({behavior:'instant'})",
  );
  await evaluate(
    "new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))",
  );
  const imageReady = await evaluate(
    `(async()=>{const image=document.querySelector('#gallery-preview .ide-shot:not([hidden]) img');await image.decode();return image.complete && image.naturalWidth>0;})()`,
  );
  assert.ok(imageReady, "Captura da prévia deve carregar e decodificar");
  await writeFile(`${output}/gallery.png`, await browser.screenshot());
  await evaluate(
    "document.querySelector('#demos').scrollIntoView({behavior:'instant'})",
  );
  await writeFile(`${output}/desenvolvimento.png`, await browser.screenshot());
  await viewport(320);
  await evaluate(
    "document.querySelector('#demos').scrollIntoView({behavior:'instant'})",
  );
  await writeFile(`${output}/mobile.png`, await browser.screenshot());
  assert.deepEqual(browser.errors, [], "Erros de console/CSP");
  for (const line of report) console.info(line);
  await writeFile(
    `${output}/report.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
} finally {
  await browser.close();
}
