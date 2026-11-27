# F — Inglês por padrão e protótipo 0.4 para download

Pacote aberto em 26 de novembro de 2026 por pedido explícito do mantenedor,
antes de E. Antecipa parte de F0/F1 e acrescenta um download ao fluxo de D.
Ponto de entrada: `b697736` (D publicado), com as alterações locais
anteriores preservadas.

> “Leva tudo para o inglês, foca inicialmente no foco principal […] anexa
> esse zip do executável no site como protótipo da IDE, mas deve ficar claro
> que é download de um protótipo e não o estado atual da IDE, já que tô
> reescrevendo o core em C++ […] ter a opção de mudar para o português
> também, ter um ícone que faz a troca de idioma, mas por padrão o site ficar
> em inglês.” — e o README da IDE como fonte do estado do projeto.

**Estado:** quatro rodadas implementadas (ver “Rodada 2”, “Rodada 3” e
“Rodada 4” ao fim); validação técnica aprovada nas duas bases. Em 27/11/2026
o mantenedor aprovou a versão e pediu commit e envio (“dá commit e sobe essa
versão”). A publicação no Pages continua presa ao gate do pacote: o download
do protótipo depende de uma pre-release que ainda não existe (ver “Hospedagem
do pacote”).

As seções a seguir descrevem a primeira rodada. Onde a rodada 2 as
substituiu (beta 0.3.5 como alternativa, manual, contagens), vale o registro
da rodada 2.

## Escopo desta rodada

| Área                  | Entrega                                                                                                                                             |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Idioma padrão         | Inglês na raiz (`/`); português sob `/pt/`. Moldura (HUD, rodapé, busca, visualizador, vídeos) nos dois catálogos tipados                           |
| Páginas em inglês     | Home, Install the IDE (`/learn/ide/install/`, com o painel de download) e a página do protótipo (`/docs/prototype-0-4/`)                            |
| Páginas em português  | Todas as anteriores, sob `/pt/`, com o mesmo conteúdo; home e página do protótipo também em português                                               |
| Troca de idioma       | Ícone de globo na HUD (link nativo, sem JS/armazenamento): leva à página equivalente ou, se não houver, à home do outro idioma com rótulo explícito |
| Endereços antigos     | 23 páginas estáticas de redirecionamento (meta refresh 0, `noindex`, canonical) dos caminhos portugueses na raiz para `/pt/…`                       |
| Protótipo             | Pacote principal do painel em Install the IDE, aviso de que não é a IDE atual, passos de conferência e instalação; beta 0.3.5 como alternativa      |
| Estado do projeto     | Seção `#status` na home com os fatos do README (reescrita do core em C++23, condições abertas, gates de efetividade, fontes)                        |
| Rastreamento de cópia | Coleção `learn` com `source`, `sourceSha256` e `translatedAt`; `check-translations.mjs` recusa tradução desatualizada                               |
| Busca                 | Índice por idioma (3 páginas em inglês, 24 em português); a ajuda em inglês diz que guias, estudos e manual ainda estão em português                |

Guias (exceto instalação), estudos, manual, atualizações, comunidade, regras
e documentação continuam somente em português. Em páginas inglesas, links
para eles levam a marca “(in Portuguese)” e `hreflang="pt-BR"`; a HUD os
trata como fallback declarado. Não há alternates, rotas ou seletor fictícios.

## Decisões e justificativas

1. **URLs portuguesas sob `/pt/`.** O plano registrava “manter as URLs
   portuguesas existentes”. O pedido de inglês por padrão na raiz substitui
   essa diretriz. Os endereços antigos continuam funcionando por páginas de
   redirecionamento estáticas (GitHub Pages não tem servidor), testadas uma a
   uma e excluídas do índice de busca.
2. **Hospedagem do pacote.** `Prototipo0.4.zip` tem 170 626 323 bytes
   (162,7 MiB); o GitHub recusa arquivos acima de 100 MB no repositório.
   O site aponta para o asset de uma pre-release `prototype-0.4.1-dev` em
   `ViktorWalde/KineinVectis`. O plano proíbe alterar releases da IDE como
   parte do site, então a release **não foi criada**: depende de autorização
   do mantenedor (tag, repositório e nome do asset podem mudar em
   `src/data/prototype.ts`). Até lá o botão de download leva a um 404.
   `npm run check:prototype-release` (opt-in, rede) é o gate antes de publicar.
3. **Integridade.** O SHA-256 do pacote (`44f68f92…80066c06`) foi calculado
   localmente sobre o arquivo entregue pelo mantenedor; o `.sha256` do
   AppImage é o do próprio pacote, e o `SHA256SUMS` interno foi conferido.
   O hash do pacote só passa a ter fonte equivalente quando o digest do asset
   publicado coincidir, o que `check:prototype-release` compara.
4. **Fatos do projeto.** `src/data/project-status.ts` reúne o README da IDE
   conferido em 26/11/2026 (medições de 23/11/2026): tags `v0.3-rust-final`
   e `core-0.1.0`, C++23, 5 condições abertas, arquivo de 20 000 linhas em
   47 s, três gates com defeitos/formas corretas e licença AGPL-3.0-only.
   O snapshot do plano 0.4 (`src/data/development.ts`) e `CurrentStatus.astro`
   foram removidos por descreverem um lançamento abandonado.
5. **HUD em uma linha.** O seletor com código (“PT”) e os rótulos longos
   (“Get prototype”/“Baixar protótipo”) quebraram a HUD em duas linhas
   (130 px) de 1280 a 1920 px — regressão medida contra `b697736` (80 px).
   Correção mínima: seletor só com o globo (alvo de 44 px; nome acessível
   “Ler em português”/“Read in English” e `title`) e CTA visível
   “Download”/“Baixar”, com o nome acessível completo “Download the 0.4
   prototype”/“Baixar o protótipo 0.4”. O destino abre com “DOWNLOAD ·
   PROTOTYPE” e o aviso. É uma escolha visual a avaliar; a alternativa é
   manter o rótulo longo e aceitar a HUD em duas linhas.
6. **Inglês da busca.** Cada idioma busca no próprio índice. Busca entre
   idiomas não foi habilitada; a ajuda declara o escopo.

## Arquivos

Novos: `src/i18n/home.ts`, `src/components/LanguageSwitch.astro`,
`src/data/prototype.ts`, `src/data/project-status.ts`,
`src/features/projeto/` (estado do projeto, chamada e página do protótipo),
`src/features/inicio/HomePage.astro`, `src/content/learn/ide/install/`,
`src/pages/index.astro` (inglês), `src/pages/learn/[...slug].astro`,
`src/pages/docs/prototype-0-4.astro`, `src/pages/[...legacy].astro`,
`scripts/check-translations.mjs`, `scripts/check-prototype-release.mjs`.

Movidas com `git mv` para `src/pages/pt/`: todas as páginas portuguesas
(`previa-0-4` virou `prototipo-0-4`). Alteradas: configuração e roteamento
i18n, `site.ts`, catálogos de UI/busca, HUD, rodapé, busca, painel de
download, componentes da home/demonstração/imagens, regras de contribuição
(licença conforme o README), nota da 0.3.5 (atualização de 26/11 sobre a
reescrita) e as suítes listadas abaixo.

## Verificação

Builds `build` (raiz) e `build:pages` aprovados: tipos 0 erros (3 hints
anteriores), lint, CSS, arquitetura (8 avisos, os mesmos do `HEAD`), i18n,
HUD, traduções, contraste, manual, formato, 51 HTMLs válidos, links e
segurança sem erros, índice com 27 páginas (3 EN, 24 PT).

`check:browser` e `check:experience` completos no build Pages; download,
busca e navegação também na base `/`. Nenhuma verificação foi removida.
Adaptações intencionais nas suítes, cada uma preservando o que verificava:

| Suíte                   | Mudança                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| navigation              | Varre as 28 páginas reais; confere os 23 redirecionamentos (destino de cada um e chegada real em três deles, sem JS)            |
| hud                     | Pula redirecionamentos; nomes de landmark e “new tab” por idioma; âncoras `#status` nas duas homes                              |
| ui                      | `lang`, alternates recíprocos e seletor na home inglesa; **HUD em uma linha** em 1280/1440/1920 nos dois idiomas (nova)         |
| content, motion, collab | Aba inicial da galeria é o protótipo; sem JS o protótipo aparece primeiro e identificado, o beta continua visível               |
| product, flow           | Legenda “Prototype 0.4 · real screenshot”; ação secundária do hero leva a `#status`; 7 campos vetoriais na home inglesa         |
| docs                    | 14 artigos (13 PT + a tradução), breadcrumb em qualquer idioma                                                                  |
| search                  | Metadados do protótipo (`0.4.1-dev`, “Protótipo”); caso novo de busca em inglês (índice próprio, escopo declarado)              |
| download                | Protótipo como pacote principal com aviso, tamanho e SHA-256; passos por âncora; beta 0.3.5 na alternativa; painel em português |

Conferência visual própria das capturas (não substitui a do mantenedor):
a seta colada ao texto nos links `inline-flex` do painel (“Download↗”, já
presente nos links do beta) ganhou `gap`; o estilo global de código inline
deixou de marcar cada linha do bloco de comandos.

Provas negativas: a verificação de traduções recusa uma origem alterada
(cópia isolada); a asserção de HUD em uma linha falha com o rótulo e o código
anteriores reinjetados no DOM.

**Não executados nesta rodada:** `check:search:firefox` (geckodriver
ausente; não instalado) e a prova C0 (`check:search-proof`). A prova C0 fixa
o corpus de 13/11 (25 HTMLs, só português, rotas na raiz); adaptá-la seria
refazer C0. Ela permanece idêntica ao commit e reproduzível na árvore de
C0/D; os gates vivos (`check:search-index` e `check:search` nas duas bases)
cobrem o índice atual. `check:prototype-release` falha por desenho enquanto a
pre-release não existir.

Acessibilidade conferida pelas suítes: alvos ≥ 44 px (o link “How the check
works” tinha 20 px e foi corrigido), foco e teclado nos passos e na
alternativa, nomes acessíveis da HUD, `lang`/`hreflang` em links de outro
idioma, 200% de texto (o seletor causou overflow em 768 px, corrigido em
`hud-responsive.css`) e funcionamento sem JS. Desempenho não foi medido além
do tamanho do índice (≈ 463 kB em 43 arquivos).

Evidências (ignoradas pelo Git): `test-results/f-2026-11-26/` com logs dos
builds, `pages-evidence/` (cópia dos caminhos fixos das suítes), `root-dist/`
e `root-evidence/`. Neste clone não havia evidências anteriores a 26/11;
as de D estão no clone citado em [PROXIMA-SESSAO.md](PROXIMA-SESSAO.md).

## Limites e pendências

- Criar a pre-release com o pacote (autorização do mantenedor) e rodar
  `check:prototype-release` antes de qualquer publicação.
- O tutorial dentro do pacote está em português e foi escrito para a 0.3.5;
  o passo a passo da página também foi reproduzido na 0.3.5. O instalador do
  protótipo não foi executado no perfil do mantenedor.
- Traduzir as demais páginas por prioridade (índice de Learn, guias de
  primeiro projeto, documentação, colabore/regras, atualizações; manual por
  último), com glossário (F-02) e revisão humana do inglês.
- `features/inicio` tem 1571 de 1600 linhas permitidas; a próxima mudança
  na home deve redistribuir responsabilidades, não elevar o limite.
- Aprovação visual: home nos dois idiomas, painel, página do protótipo, HUD
  compacta (decisão 5) e seletor de idioma.

## Rodada 2 — só o protótipo 0.4 (26/11/2026)

> “Não precisa existir mais nada que referencie a beta 0.3.5, nem o AppImage
> de download, vai substituir e exibir apenas tudo referente ao protótipo 0.4
> e o download para o mesmo.”

Decisões do mantenedor (perguntas respondidas): manual removido do site,
guias refeitos no protótipo, notas de versão trocadas por uma nota do
protótipo.

| Área     | Entrega                                                                                                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Download | Painel só com o protótipo; `src/data/download.ts` (beta) e `check-download-release.mjs` removidos                                                                                                |
| Mídia    | Capturas e vídeo da beta removidos (`assets/ide/*.png`, `vectis-0-3-5-beta.*`, `DemoComparison`); a home mostra uma galeria (editor, ferramentas) e uma gravação, todas do protótipo             |
| Manual   | Página, coleção, componentes, `check-manual.mjs` e `sincronizar-manual.mjs` removidos                                                                                                            |
| Notas    | `0-2-0` e `0-3-5` removidas; `0-4-1-dev` descreve o protótipo                                                                                                                                    |
| Guias    | Reproduzidos no 0.4.1-dev (Fedora Linux 45, X11/Xvfb, 26/11): instalar, conhecer a tela, primeiro projeto C++, Rust e Python, busca e atalhos. Capturas no ambiente do mantenedor, sem contêiner |
| Tradução | `learn/ide/install` retraduzido sobre a nova origem (SHA-256 e versão conferidos por `check-translations.mjs`)                                                                                   |

**Congelado por pedido do mantenedor** (“a parte de tutorial e afins pode
esperar”): os guias Git e “Quando algo dá errado” continuam reproduzidos na
0.3.5 e avisam isso no topo; as caixas “Na Vectis 0.3.5” dos estudos
permanecem; a tradução das demais páginas para o inglês não avançou. O guia
de instalação explica que o próprio build se rotula “beta público 0.4.1-dev”
(texto do antigo core); é um fato do pacote, não uma referência à beta.

## Rodada 3 — limpeza visual e organização de UX (26/11/2026)

> “Foca apenas no Site com as imagens que já existem da IDE […] faz uma
> limpeza visual e organização de UX do projeto.”

Usa só as três imagens existentes (`editor`, `ambiente`, pôster `demo`).
Antes/depois em capturas de página inteira (escuro, movimento reduzido,
1440 px e 390 px), fora do repositório.

| Problema observado (antes)                                                                                        | Mudança                                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home com ~6 chamadas de download repetidas e dois fechamentos seguidos                                            | A ordem segue os atalhos do topo: **ver** (galeria + vídeo), **experimentar** (cartão do protótipo + guias + perguntas), **acompanhar** (estado do projeto), áreas, colaborar |
| Seção de vídeo separada, com um segundo cartão de download                                                        | O vídeo entrou na seção da interface (`#demos` dentro de `#interface`); o cartão do protótipo (`#prototype`) abre a seção “experimentar”                                      |
| Fechamento “How about trying…” repetia o convite de colaboração                                                   | Um só fechamento (convite de colaboração) com o link do Discord; chaves `closing*` removidas                                                                                  |
| Link extra “Help build Vectis” no hero competindo com os dois botões                                              | Removido; o hero fica com experimentar e ver o estado                                                                                                                         |
| “(in Portuguese)” em cada link com o mesmo peso do texto                                                          | Classe `.lang-hint` (0,85 em, peso normal) em HUD, rodapé, áreas, convite e página do protótipo; nos guias da home o aviso aparece uma vez, no título                         |
| Atalhos da home altos demais empilhados no celular                                                                | Altura mínima e respiro menores abaixo de 54 rem                                                                                                                              |
| Documentação (PT): cartões “Instalar” e “Baixar” levavam à mesma página; seta do rótulo quebrava sozinha de linha | O segundo cartão virou “Depois de instalar” → Conhecer a tela; o rótulo com seta saiu                                                                                         |
| Painel de download com duas linhas divisórias seguidas e links maiores que o texto                                | Uma divisória; links do painel em `--text-sm`                                                                                                                                 |
| Textos diziam que “os guias” foram reproduzidos no protótipo                                                      | Agora dizem “a instalação e os primeiros projetos”, coerente com os capítulos congelados                                                                                      |

Removidos por falta de uso: `DevelopmentStatus.astro`, `desenvolvimento.css`
e os estilos `.hero-help` e `.try-actions`. `features/inicio`: 12 arquivos,
1388 linhas (antes 14/1514).

**Preferência visual, não defeito:** o hero e a primeira aba da galeria
mostram a mesma captura (editor). Com três imagens, evitá-lo exigiria tirar a
galeria, o único lugar da captura das ferramentas; ficou como está.

### Suítes adaptadas na rodada 2/3

Nenhuma verificação foi removida sem substituto equivalente:

| Suíte        | Mudança                                                                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| search-index | O manual (origem/revisão) saiu; agora confere que nenhuma página fora dos guias declara 0.3.5 e que o manual não é publicado                                   |
| browser      | Abas internas da galeria no lugar das abas de versão (teclado, troca interrompida); um vídeo; rotas atuais (26 páginas); bloco do manual removido com a página |
| navigation   | Clique no menu leva a Install the IDE (antes ao manual); redirecionamento de `documentacao/` no lugar de `manual/`                                             |
| hud          | Âncora fora do catálogo testada no guia de instalação (`docs-install`); páginas/índices com `learn/ide/install` e `docs/prototype-0-4`                         |
| content      | Ordem ver → experimentar → acompanhar; abas internas; sem JS as duas capturas aparecem identificadas                                                           |
| motion, flow | Abas internas da galeria; 5 blocos na home inglesa; fluxo entre atalhos e `#interface`                                                                         |
| ui, docs     | Documentação e guia de instalação no lugar do manual                                                                                                           |
| search       | 22 páginas em português; seção local testada no guia de instalação                                                                                             |
| download     | Painel só do protótipo (sem beta), cartão da home no mesmo destino dos outros CTAs, 36 cenários (sem a alternativa recolhível)                                 |

### Pendências desta rodada

- Aprovação visual da home reorganizada, da Documentação e do painel.
- Endereços antigos do manual e das notas 0.3.5/0.2.0 agora dão 404.
  Proposta, não implementada: redirecioná-los para a Documentação e para
  Atualizações.
- Guias Git e “Quando algo dá errado”, caixas dos estudos e tradução das
  demais páginas: congelados até novo pedido.

## Rodada 4 — Documentação e Comunidade em inglês (26/11/2026)

> “Para encerrar precisa levar para inglês as partes que estão em português
> ainda, na parte de documentation e Community, leva tudo para inglês agora.
> E também precisamos de uma frase melhor do que ‘Bring your next idea to
> life.’”

### Escopo

| Área           | Inglês (novo)                                                | Português (origem)                       |
| -------------- | ------------------------------------------------------------ | ---------------------------------------- |
| Documentação   | `/docs/`, `/docs/site/`                                      | `/pt/documentacao/`, `…/site/`           |
| Aprender       | `/learn/` e os 7 capítulos restantes em `/learn/ide/<slug>/` | `/pt/aprender/…`                         |
| Estudos        | 5 estudos em `/studies/<linguagem>/<slug>/`                  | `/pt/estudos/…`                          |
| Comunidade     | `/community/` (quadro, formas de ajudar, colaboradores)      | `/pt/colabore/`                          |
| Regras         | `/community/rules/` (11 seções e o modelo de PR em inglês)   | `/pt/colabore/regras/`                   |
| Título da home | “Where your _next idea_ takes shape.”                        | “Dê vida à sua _próxima ideia_.” (igual) |
| Continua em PT | Atualizações (`/pt/atualizacoes/`), declarada como fallback  | —                                        |

### Decisões

- **Uma tabela de equivalências** (`translatedPages` em `src/i18n/routing.ts`)
  liga cada capítulo e estudo ao original. O seletor de idioma, os alternates
  e `pageHref()` usam a mesma tabela; a página inglesa recusa o build se a
  própria rota não estiver nela, e `check-i18n` confere ida e volta.
- **Componentes com idioma, conteúdo por idioma.** Guias e estudos usam um
  modelo só (`GuidePage`, `StudyPage`) para as duas línguas; percursos,
  linguagens, referências e o quadro recebem o idioma da rota. Os
  percursos guardam o caminho da origem e geram o link do idioma da página.
  Prosa longa (hub da documentação, página do site e regras) tem uma versão
  por idioma, com as mesmas âncoras para HUD e links continuarem valendo.
- **Textos da comunidade fora de `features/colabore`** (1555/1600 linhas):
  `src/i18n/collaborate.ts` e `collaborate-sections.ts`. Os scripts do
  quadro leem o idioma de `<html lang>`; datas e números seguem o idioma.
  Os marcadores das issues (`colabore`, `trilha-principal`…) são dados e não
  mudam.
- **Interface da IDE em português.** Os rótulos aparecem como na tela, com
  tradução entre parênteses; cada capítulo avisa isso no início. O texto do
  programa de exemplo (`Olá, Kinein!`) também ficou igual às capturas.
- **Estudos traduzidos por inteiro, código incluído** (`average`, `room`,
  `yard`). `check:examples` agora compila e executa as duas edições.
- **Guias congelados continuam honestos.** Git e “When something goes wrong”
  declaram 0.3.5 e mostram o aviso de versão, como a origem;
  `check-search-index` aceita 0.3.5 só nos guias dos dois idiomas.
- **Título.** “Bring your next idea to life” é correto, mas genérico. A troca
  mantém a estrutura de três linhas com destaque no meio. Alternativas para o
  mantenedor escolher: “Your _next idea_ starts here.” ou “Turn your _next
  idea_ into code.” (preferência visual, não defeito).

### Verificação

- `npm run check`, `build:pages` e `build`: 64 HTMLs (eram 47), índice com
  42 páginas públicas (20 em inglês, 22 em português), links e segurança sem
  erros; arquitetura com 10 avisos e 0 erros (`features/colabore` em
  1549/1600).
- `check-translations`: 13 traduções (8 capítulos, 5 estudos) alinhadas por
  SHA-256 e fatos da origem.
- `check:examples`: C, C++, Rust, Python e telemetria nas duas edições.
- 12 suítes de navegador nas duas bases (Pages e `/`).

Suítes ampliadas, sem remover verificação:

| Suíte         | Mudança                                                                                              |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| i18n, hud     | Ida e volta das 12 equivalências; itens de docs e comunidade deixam de ser fallback; notas continuam |
| browser       | 35 páginas (+9 inglesas) sem overflow, 16 a 200%; percursos C++/Rust/Python também em inglês         |
| docs          | 26 artigos (13 por idioma); índice compartilhado em `docs/`; cópia de código em `studies/`           |
| collaboration | `/community/`: colunas, contagem, rótulos, falha da API e propostas em inglês                        |
| search        | Ajuda diz que só as notas estão em português; `ola-kinein` acha guias e estudos ingleses             |
| product       | Novo: o título do hero é uma frase com espaços nos dois idiomas                                      |
| hud, flow     | Comunidade inglesa no grupo certo; o convite da home leva a `/community/`                            |
| download      | Os cartões de primeiro projeto da home inglesa levam aos guias ingleses                              |
| search-index  | 0.3.5 aceito só nos guias congelados dos dois idiomas                                                |

**Defeito encontrado e corrigido:** na versão local anterior, o título
inglês da home saía sem espaço depois do destaque (“next ideatakes shape”).
Na tela não aparecia, porque o destaque é um bloco, mas leitor de tela e
cópia liam as palavras coladas. O teste novo de `product` falhou no build
antigo e passa no corrigido.

### Pendências

- Aprovação visual das páginas novas e revisão humana do inglês (glossário
  F-02 ainda não existe).
- Atualizações continuam só em português; traduzir as notas é a próxima
  etapa natural, com o mesmo rastreio de origem.
- Os documentos do repositório (README, CONTRIBUTING, ROADMAP) seguem em
  português; as páginas inglesas dizem isso.
- Inconsistência herdada da origem: o guia Python cita a função `greet`, o
  estudo Python cita `saudacao`. A tradução manteve as duas, fiel à origem.
- Ainda valem a pre-release do protótipo e o congelamento de Git e “Quando
  algo dá errado”.
