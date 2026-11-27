# Plano de engenharia da modernização

Este é o índice do planejamento do KineinSite. Consolida as especificações
de HUD 2.0 e Product Experience Modernization desta conversa, confrontadas
com a implementação real em 12 de novembro de 2026.

**Etapa atual: implementação incremental.** H1 foi concluído como engenharia
documental. H2, A e B têm implementação funcional local, conforme seus
registros. As alterações anteriores permanecem preservadas. Validação técnica
e avaliação visual são estados separados. B foi aprovado pelo mantenedor em
13 de novembro de 2026, com autorização de commit local; H2/A permanecem
pendentes de avaliação e polimento próprios.
C0 agora tem prova executável nas duas bases: Pagefind 1.6.0 viável com worker
de mesma origem, sem alteração da CSP. C1 adota essa versão no build e implementa a UI funcional, com registro próprio. D centraliza o painel de download em Instalar a IDE, a pedido do mantenedor;
o polimento visual da busca solicitado durante D tem evidência separada.
Em 26 de novembro de 2026 o mantenedor pediu inglês por padrão, troca de
idioma por ícone e o protótipo 0.4 para download, antes de E; o pacote F está
aprovado pelo mantenedor em 27 de novembro, que pediu commit e envio; a
publicação no Pages depende da pre-release do protótipo. Na
mesma data, duas rodadas seguintes removeram a beta 0.3.5 e o manual,
refizeram os guias principais no protótipo e reorganizaram a home. Na rodada 4,
a pedido dele, Documentação, Aprender, estudos e Comunidade passaram a existir
em inglês; só as notas de atualização continuam em português.

## Como ler

| Documento                                          | Pergunta respondida                                                                             |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [BASELINE.md](BASELINE.md)                         | O que existe, como foi verificado e quais são os limites conhecidos?                            |
| [ARQUITETURA.md](ARQUITETURA.md)                   | Quais decisões e contratos orientam a implementação?                                            |
| [REQUISITOS-E-ACEITE.md](REQUISITOS-E-ACEITE.md)   | Como cada requisito se relaciona ao código e à sua evidência de conclusão?                      |
| [VALIDACAO.md](VALIDACAO.md)                       | Como executar verificações, comparar resultados e revisar cada entrega?                         |
| [RELATORIO-ENGENHARIA.md](RELATORIO-ENGENHARIA.md) | O que foi concluído nesta etapa e o que permanece pendente?                                     |
| [H1-NAVEGACAO.md](H1-NAVEGACAO.md)                 | Qual foi o contrato documental de entrada da HUD?                                               |
| [H2-HUD.md](H2-HUD.md)                             | Como a HUD foi implementada e validada localmente?                                              |
| [A-PRODUTO.md](A-PRODUTO.md)                       | Qual foi a entrega do hero com captura real e sua evidência?                                    |
| [B-DOCUMENTACAO.md](B-DOCUMENTACAO.md)             | Quais lacunas de documentação foram implementadas e como foram verificadas?                     |
| [C0-BUSCA.md](C0-BUSCA.md)                         | Qual candidato passou na prova real de busca, com quais bytes e limites?                        |
| [C1-BUSCA.md](C1-BUSCA.md)                         | Como o índice e a busca funcional foram integrados e verificados?                               |
| [D-DOWNLOAD.md](D-DOWNLOAD.md)                     | Como release, arquivos e instalação foram conectados e a busca recebeu o polimento solicitado?  |
| [F-INGLES-PROTOTIPO.md](F-INGLES-PROTOTIPO.md)     | Como o inglês virou padrão, o protótipo entrou no download e o estado do projeto foi refletido? |

Os registros [da fundação](../LOCAL-PREVIEW-2026-11-12.md) e
[da fase C local](../LOCAL-PHASE-C-2026-11-12.md) são históricos da execução.
Este plano organiza a continuidade; não os substitui nem considera todas
as suas alterações visualmente aprovadas.

## Situação real

| Área                      | Estado                                                                                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design system e movimento | Implementados; reutilizar tokens, temas e redução de movimento                                                                                                 |
| HUD 2.0                   | H2 implementada localmente; gate técnico aprovado, aprovação visual pendente                                                                                   |
| Página inicial            | Em inglês e português; ordem ver → experimentar → acompanhar, um CTA de download por seção; validação técnica aprovada e aprovação visual pendente             |
| Documentação              | B aprovado pelo mantenedor; em F o manual da 0.3.5 foi removido por decisão dele e os guias principais foram refeitos no protótipo 0.4.1-dev                   |
| Busca global              | C1 integra Pagefind 1.6.0 no build e a UI real na HUD; CSP preservada, duas bases e estados de falha verificados                                               |
| Download                  | Só o protótipo 0.4, com aviso; a beta 0.3.5 saiu do site. A pre-release do pacote ainda não existe (autorização pendente)                                      |
| Comunidade e rodapé       | Integração pública do GitHub funcional e rodapé localizado; refinamento a avaliar                                                                              |
| Internacionalização       | Inglês na raiz, português em `/pt/`, seletor por ícone; tudo em inglês menos as notas de atualização (fallback declarado); 13 traduções rastreadas por SHA-256 |
| Qualidade visual          | Capturas e testes funcionais existem; comparação com snapshots aprovados ainda não existe                                                                      |

## Ordem de execução

Cada linha é uma entrega independente. O critério técnico deve passar antes
da próxima alteração dependente. Não se muda todo o site de uma vez.

| Ordem | Pacote                                          | Entrada                                    | Saída verificável                                                                       |
| ----- | ----------------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------- |
| 0     | Engenharia                                      | Código atual e especificações              | Baseline, requisitos, contratos, riscos e plano de testes documentados                  |
| H1    | Modelo da HUD — definido                        | Contratos H-01–H-04                        | [Catálogo, composição, contratos e casos de teste](H1-NAVEGACAO.md); entrega documental |
| H2    | HUD funcional — entregue localmente             | H1 e seu gate de entrada                   | Composição compartilhada desktop/mobile, grupos e aparência; testes e prévia local      |
| A     | Apresentação do produto — entregue localmente   | HUD utilizável e conteúdo verificado       | Hero com captura real validado; galeria e percursos preservados                         |
| B     | Documentação — entregue localmente              | Inventário e alterações locais preservadas | Índice dos headings reais, cópia localizada, marcação corrigida e manual íntegro        |
| C0    | Prova técnica de busca — entregue localmente    | H2, B e CSP atual                          | Pagefind com worker comprovado, corpus/consultas/bytes medidos e limites registrados    |
| C1    | Busca global — implementada                     | C0 aprovado tecnicamente                   | Índice real, interface funcional, teclado, estados e testes estáticos                   |
| D     | Download e instalação — implementado e aprovado | Release oficial conferida                  | Versão/plataforma/requisitos corretos e caminho de primeira execução                    |
| E     | Comunidade e rodapé                             | Fluxos públicos existentes                 | Navegação complementar e contribuição claras; cache e limites preservados               |
| F0    | Contrato de conteúdo localizado — parcial       | Infraestrutura i18n existente              | Equivalências e detecção de tradução desatualizada feitas; glossário pendente           |
| F1    | Conteúdo essencial bilíngue — iniciado          | Pedido do mantenedor (26/11), antes de E   | Home, instalação e protótipo em inglês; demais rotas por prioridade, com revisão        |
| G     | Fechamento de qualidade                         | Evidências de cada pacote                  | Revisão integrada, limitações, diff final e prévia para avaliação                       |

D e E não dependem tecnicamente da busca. A ordem acima é a sequência
preferida para revisão; eles podem avançar separadamente se C0 revelar um
impedimento, sem expor um campo de pesquisa inoperante.

Qualidade e acessibilidade são verificadas em **cada** pacote; G não é a
primeira ocasião para testá-las. Conteúdo inglês não é liberado em lote sem
revisão, e o manual completo não é traduzido automaticamente.

## Controle de escopo

Antes de uma alteração, registrar: problema demonstrado, componente atual,
solução mínima, efeito nos consumidores, teste e limite da entrega. Uma
preferência estética deve ser apresentada como tal, sem inventar um defeito.

Mudança fora do pacote vai para a seção de pendências, com justificativa;
não entra silenciosamente no mesmo diff. Não se aumenta limite de arquitetura,
tolerância visual ou permissões da CSP para esconder uma falha.

As imagens fornecidas pelo mantenedor são referências conceituais, não
capturas reais da IDE nem requisitos funcionais aprovados. Cópias locais
estão em `test-results/engineering-2026-11-12/references/`, fora do build e
ignoradas pelo Git. Textos, plataformas, controles e exemplos ilustrativos
precisam de confirmação no código antes de uso no produto.

## Governança e publicação

O desenvolvimento e a avaliação permanecem locais. “Pode prosseguir”
autoriza continuar o trabalho, não fazer push ou publicar. Validação técnica,
aprovação visual e autorização de publicação são estados distintos.
As regras de [AGENTS.md](../../AGENTS.md) continuam valendo.

Não modificar releases ou código da IDE, criar tarefas no GitHub, enviar
mensagens à comunidade, instalar serviços ou adicionar telemetria como parte
deste plano. Links e textos de orientação podem ser preparados localmente.

## Próxima unidade de engenharia

H1 está documentado em [H1-NAVEGACAO.md](H1-NAVEGACAO.md): 16 links em quatro
grupos, CTA de download separado, composição compartilhada em duas instâncias
nativas, estados ativos distintos e casos T01–T18 para a implementação.
O fechamento documental não declara esses comportamentos implementados.

H2 e A tiveram fechamento técnico local, conforme [H2-HUD.md](H2-HUD.md) e
[A-PRODUTO.md](A-PRODUTO.md). A rodada foi encerrada a pedido do mantenedor,
sem iniciar B. Aprovação visual permanece pendente para ambos.

B foi implementado nesta continuação, conforme [B-DOCUMENTACAO.md](B-DOCUMENTACAO.md),
preservando H2/A e os percursos anteriores. O registro do pacote distingue
as verificações efetivas da aprovação visual concedida pelo mantenedor em
13 de novembro de 2026.

C0 foi executado em [C0-BUSCA.md](C0-BUSCA.md), com prova isolada preservada.
C1 integra índice, metadados e interface funcional em [C1-BUSCA.md](C1-BUSCA.md),
incluindo indisponibilidade explícita sem worker utilizável. D foi implementado localmente em [D-DOWNLOAD.md](D-DOWNLOAD.md), sem nova rota,
com fonte oficial conferida e o polimento da busca solicitado pelo mantenedor.
Por pedido do mantenedor, F foi antecipado em
[F-INGLES-PROTOTIPO.md](F-INGLES-PROTOTIPO.md): inglês na raiz, português em
`/pt/`, seletor por ícone, protótipo 0.4 no painel de download e estado do
projeto conforme o README da IDE. A próxima unidade depende da avaliação
visual de F e da decisão sobre a pre-release do protótipo; depois, continuar
F1 (demais páginas em inglês) ou E, conforme o mantenedor. G segue pendente.

## Retomada após o checkpoint

O [prompt da próxima sessão](PROXIMA-SESSAO.md) consolida B, C0, C1 e D e orienta
E. O mantenedor autorizou explicitamente publicar a versão atual ao finalizar
C1 em 13 de novembro de 2026. Essa autorização inclui os passos necessários
do fluxo existente de GitHub Pages para esta entrega. O gate técnico, o envio
e a avaliação visual permanecem estados separados; não estender a autorização
a publicações posteriores.

O mantenedor aprovou o candidato D e o polimento da busca e autorizou
colocá-los no ar. Antes do envio pediu centralizar/reformular o download em
Documentação → Instalar a IDE e aprovou explicitamente a reformulação.
Essa entrega segue o fluxo de publicação
existente; o resultado é conferido no manifesto público e nos registros de D.
A autorização não se estende a E ou a novas publicações posteriores.

F (26/11) não tem autorização de commit, push ou publicação. Criar a
pre-release do protótipo na IDE também exige pedido explícito.
