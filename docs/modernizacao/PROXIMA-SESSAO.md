# Prompt para a próxima sessão

Atualizado em 26/11/2026 com F (inglês padrão e protótipo 0.4), implementado
sobre `b697736` e enviado a `main` a pedido do mantenedor em 27/11; a
publicação no Pages depende da pre-release do protótipo; detalhes em
[F-INGLES-PROTOTIPO.md](F-INGLES-PROTOTIPO.md). O histórico de D segue abaixo.

H2/A entraram em `cb0a6a6`; B foi aprovado e registrado em `dcf9287`; C0 está
em `ef1cba8`; C1 foi implementado e publicado em `50c5641`. O manifesto público
confirmou `50c5641c59dbc306866ab817f630844a55c67fe8` durante D. Depois do gate local, o mantenedor aprovou D/polimento e autorizou a publicação.
Antes do envio pediu mover/reformular o download em Instalar a IDE e aprovou
explicitamente a nova composição. D-DOWNLOAD.md distingue os candidatos e
suas evidências. O commit efetivamente servido deve ser conferido no manifesto
público, sem presumir que ainda seja 50c5641.

```text
Continue em /home/hugh/Projects/KineinSite (o clone anterior era
/home/hugh/WebstormProjects/KineinSite).

Leia AGENTS.md e os registros vigentes:
- docs/modernizacao/README.md
- BASELINE.md, ARQUITETURA.md, H1-NAVEGACAO.md, H2-HUD.md, A-PRODUTO.md
- B-DOCUMENTACAO.md, C0-BUSCA.md, C1-BUSCA.md, D-DOWNLOAD.md e
  F-INGLES-PROTOTIPO.md
- REQUISITOS-E-ACEITE.md, VALIDACAO.md e RELATORIO-ENGENHARIA.md
(todos em docs/modernizacao/).

Confira HEAD, branch e árvore real. Use 50c5641 como referência de entrada de D; identifique o commit atual e
preserve quaisquer alterações locais posteriores. Não use
reset/checkout para limpar a árvore, refaça entregas ou substitua execução
por outra rodada geral de planejamento. Confira o manifesto público antes
de atribuir ao site o estado da prévia local.

Estado preservado:
- H1 foi documental; H2 implementa catálogo único de 16 links, composições,
  aparência/download, foco/teclado/resize e fallback sem JS.
- A tem hero com captura real, origem e Astro Assets; vídeos/galeria/percurso
  preservados. H2/A mantêm avaliação e polimento visual separados do gate.
- B tem índice contextual em 13 artigos, cópia localizada, foco e seção atual
  com texto ampliado. Mantém a aprovação visual concedida pelo mantenedor.
  Clipboard lento usa aria-disabled com guarda de repetição; preservar o teste.
- C0 comprovou Pagefind 1.6.0 com worker de mesma origem, nas duas bases.
  C1 adota a versão no lockfile e no build nativo após HTML, antes dos checks.
  Não reintroduzir Chrome/DOMParser no build nem permitir eval/blob para WASM.
- Busca funcional: carregamento sob demanda, estados/retry, erro sem worker,
  resultados seguros, links/âncoras reais, normalização da base, foco e
  proteção contra respostas antigas e fechamento/reabertura rápida.
- D confere release v0.3.5 e assets reais: Linux x86_64, glibc 2.36+, Wayland/X11.
  src/data/download.ts é snapshot de arquivos/tamanhos/digests. A versão pública
  continua em site.ts; o painel recusa snapshot/guia/nota incompatíveis.
  check:download-release confere a API opt-in, sem rede obrigatória no build.
- O painel foi reformulado para o início de Instalar a IDE, acessível por
  Documentação e pelos CTAs do beta. A home tem acesso ao guia, sem duplicar
  o painel. Conferir o download salta para o heading real da verificação. Há ZIP
  completo, requisitos, instalação/notas e AppImage avulso com seu checksum.
  Não há rota nova, guia duplicado, plataformas fictícias ou JS adicional.
  Os CTAs do beta na HUD, hero, galeria, documentação e rodapé agora apontam
  à âncora do painel no guia, por pedido explícito. Links oficiais dos assets
  e da release ficam no painel; notas históricas mantêm seus próprios downloads.
- Durante D o mantenedor pediu polimento da busca. O CSS agora separa ajuda e
  campo, compacta resultados, limita visualmente trechos a três linhas,
  destaca foco e estados e mantém alvos. Motor/controlador/renderer intactos.
- O gate reproduziu em C1 um favicon implícito de documento de imagem sem JS.
  A fixture HTTP responde 204 somente a esse pedido com referer de imagem
  da própria origem/base. Ícones de páginas e assets ausentes continuam 404.
  A também aguarda a decodificação da imagem nativa; não enfraquecer o teste.
- check:experience conserva todas as suítes e acrescenta check:download.
  C1 mantém sua suíte de índice real, concorrência, falhas e foco.
- F (26–27/11, commit em main): inglês na raiz e português em /pt/, com 23
  redirecionamentos estáticos dos endereços antigos. Home, Install the IDE
  (/learn/ide/install/) e o protótipo (/docs/prototype-0-4/) existem nos dois
  idiomas; o resto é português com fallback declarado. Seletor por ícone de
  globo, nativo, sem JS. Painel de download: protótipo 0.4.1-dev como pacote
  principal (Prototipo0.4.zip, 162,7 MiB, SHA-256 em src/data/prototype.ts),
  aviso de que não é a IDE atual (a beta 0.3.5 e o manual saíram na rodada 2). Estado do
  projeto (README da IDE) em src/data/project-status.ts e na home (#status).
  Coleção learn rastreia origem/SHA-256 (check-translations.mjs em check:i18n).
- F depende da pre-release prototype-0.4.1-dev em ViktorWalde/KineinVectis,
  ainda NÃO criada (altera a IDE; exige pedido explícito). Até lá o botão do
  protótipo leva a 404; check:prototype-release é o gate antes de publicar.
- A HUD cabe em uma linha a partir de 1280 px nos dois idiomas graças ao
  seletor só com ícone e ao CTA curto (“Download”/“Baixar”, nome acessível
  completo). check-ui-browser protege isso; não aceitar a HUD em duas linhas
  sem decisão visual do mantenedor.
- A prova C0 fixa o corpus de 13/11 e não roda na árvore bilíngue; os gates
  vivos da busca cobrem o índice atual. Firefox não rodou (sem geckodriver).
- Rodada 3: home reorganizada (ver → experimentar → acompanhar, um
  fechamento), aviso de idioma leve (.lang-hint). features/inicio em
  1388/1600 linhas.
- Rodada 4: Documentação, Aprender, estudos e Comunidade em inglês
  (/docs/, /learn/, /studies/, /community/). translatedPages em
  src/i18n/routing.ts liga cada tradução à origem; coleções learn e studies
  com SHA-256. Só as notas de atualização seguem em português.
- Congelados a pedido do mantenedor: guias Git e “Quando algo dá errado”
  (0.3.5, também nas traduções) e as caixas “Na Vectis 0.3.5” dos estudos.
  Capturas de guias são feitas no Fedora do mantenedor, sem contêiner.

Próxima unidade: primeiro, a avaliação visual de F e a decisão sobre a
pre-release do protótipo. Depois, conforme o mantenedor, traduzir as notas
de atualização (com glossário e revisão do inglês) ou E — Comunidade e rodapé.
Para E: confronte E-01–E-03 com os fluxos
públicos reais antes de alterar. Preserve paginação, filtros, cache, timestamp,
stale, vazio, erro, rate limit e saída para GitHub. Identifique lacunas de
compreensão da contribuição e navegação complementar. Não criar categorias,
licenças, tarefas no GitHub ou chamadas extras à API sem necessidade demonstrada.
Não reformar integrações funcionais ou enviar mensagens à comunidade.

Trabalhe um pacote por vez e apresente prévia concreta. Reutilize tema,
movimento, roteamento, i18n, browser harness e verificações. Preserve conteúdo,
manual oficial por SHA-256, CSP e versões. Não alterar releases/código da IDE
ou datas/ambientes dos guias sem a reprodução correspondente. F0/F1 e G ficam
pendentes; idioma depende de conteúdo real e revisado. Ao traduzir, use a
coleção learn (source/sourceSha256/translatedAt) e mantenha as rotas
equivalentes em src/i18n/routing.ts; nada de alternates para páginas que não
existem no outro idioma.

Evidências ignoradas de F: test-results/f-2026-11-26/ neste clone (logs dos
builds, pages-evidence/, root-dist/, root-evidence/). As suítes gravam em
caminhos fixos; copie-os para a pasta do pacote antes de outra rodada.
Evidências ignoradas de D: test-results/d-2026-11-13/ no clone anterior, com manifesto de entrada,
fonte oficial, logs, 72 cenários por base, imagens e resultados de busca.
previous-evidence/ e gate-evidence/ separam árvores; não atribuir um resultado
histórico a código posterior. Evidências podem faltar em outro clone. Consulte
D-DOWNLOAD.md para comandos, fingerprints e limites reais. A prévia quando
ativa é http://127.0.0.1:4321/KineinSite/ (inglês) e /KineinSite/pt/ (português);
o painel fica em /KineinSite/learn/ide/install/#download. Busca via HUD ou Ctrl/Cmd+K.
Conferir Chrome/Firefox/geckodriver disponíveis; não instalar outra suíte.

D, o polimento da busca e a reformulação do painel foram aprovados
explicitamente, com autorização de publicação desta entrega. F não tem
aprovação visual nem autorização de commit, push, publicação ou criação de
release. Prossiga nas ações locais autorizadas. "Pode prosseguir" não
renova autorização de commit, push ou publicação; a autorização mais recente é específica de D/polimento/reformulação. Só publique uma nova entrega mediante novo pedido.
Ao encerrar informe implementação, evidências, prévia, limites e próxima unidade,
mantendo índice, requisitos, validação e relatório sincronizados.
```
