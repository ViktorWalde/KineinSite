---
title: "Conhecer a tela"
summary: "Um passeio pela janela do protótipo com o projeto aberto: o cabeçalho, o trilho, o editor, o painel de baixo e o que a barra de status conta."
order: 3
minutes: 10
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
prerequisites:
  - "O projeto ola-kinein, criado em Primeiro projeto em C++."
references:
  - "https://github.com/ViktorWalde/KineinVectis#readme"
---

> **Seu objetivo:** localizar arquivos, editor e resultados, sem precisar memorizar todos os painéis.
>
> **Pense antes de seguir:** Onde você procuraria a saída de um programa?

Com um projeto aberto, a janela da Kinein Vectis organiza arquivos, editor e resultados em áreas próprias. Este capítulo passa por cada uma, com o `ola-kinein` do tutorial Primeiro projeto em C++.

As capturas mostram o programa de mensagem. Se você já avançou para o cálculo de temperaturas, mantenha seu código: a organização das áreas é a mesma. Elas também foram feitas com uma pasta pessoal de demonstração, `/tmp/kinein-demo/home`; no seu computador, nesse lugar aparece a sua pasta pessoal.

## Abra o projeto de novo

Abra a IDE. Na tela inicial, o projeto está em **Projetos recentes**:

![A tela inicial com os botões Criar projeto, Abrir projeto e Configurações e, embaixo, Projetos recentes com ola-kinein, o caminho do projeto, a dica Enter e os botões fixar e remover](./capturas/recentes.png)

_Os recentes guardam o caminho de cada projeto._

Clique em **ola-kinein**, ou aperte <kbd>Enter</kbd> com ele selecionado. O alfinete mantém um projeto no topo da lista, o **✕** tira o projeto da lista sem apagar nada do disco, e **Limpar** esvazia a lista.

Pelo terminal, `kinein-dev ~/projetos/ola-kinein` também abre o projeto.

## A tela inteira

Com o `main.cpp` aberto, compilado e executado como no tutorial [Primeiro projeto em C++](../primeiro-projeto-cpp/), a janela fica assim:

![A janela inteira com o projeto aberto: o cabeçalho no alto, o trilho de ícones e a árvore do projeto à esquerda, o main.cpp no editor, o ícone de Símbolos na borda direita, o painel de baixo na aba Terminal com a saída Kinein Vectis e a barra de status no pé](./capturas/visao-geral.png)

_A janela com o projeto aberto, o painel de baixo mostrando a última execução._

De cima para baixo e da esquerda para a direita:

1. **Cabeçalho**, no alto.
2. **Trilho**: a coluna fina de ícones à esquerda.
3. **Árvore do projeto**: as pastas e os arquivos.
4. **Editor**, no centro, com o ícone de **Símbolos** na borda direita.
5. **Painel de baixo**: terminal, build, problemas e o resto.
6. **Barra de status**, no pé da janela.

## O alto: o cabeçalho

À esquerda do cabeçalho ficam o projeto e as escolhas de build:

![O cabeçalho com o menu ≡, o projeto ola-kinein com o tipo CMake e um ponto verde, o seletor Debug e o seletor de ferramenta Automática](./capturas/topo.png)

_O projeto, a configuração do build e a ferramenta._

- A seta ao lado de **ola-kinein** abre o menu do projeto: **Criar projeto…**, **Abrir projeto…** (<kbd>Ctrl</kbd>+<kbd>O</kbd>), os recentes, **Limpar projetos recentes** e **Fechar projeto**.
- **Debug** é o preset do CMake escolhido no capítulo anterior.
- **Automática** abre a toolchain do projeto, as ferramentas que o build vai usar:

![A caixa Toolchain deste projeto: Compilador C++ /usr/bin/c++ do projeto, Compilador C escolhido pelo CMake ao configurar, Gerador Ninja do projeto, CMake automático, Depurador lldb-dap automático e Outros papéis](./capturas/toolchain.png)

_Automático é o que o projeto já usa ou o que está no PATH; escolher um item fixa a escolha._

Aqui o compilador C++ é o `/usr/bin/c++`, o GCC do sistema, que o CMake encontrou ao configurar. Uma troca vale a partir da próxima configuração do CMake.

O **≡** mostra o menu completo no lugar dessas escolhas; um segundo clique o recolhe:

![O menu da IDE aberto: Arquivo, Editar, Exibir, Navegar, Código, Build, Executar, Ambiente, Ferramentas e Ajuda](./capturas/menu.png)

_O menu fica recolhido para dar espaço ao projeto._

À direita ficam as ações de executar:

![O seletor Perfil: automático, o botão laranja de rodar, o botão de depurar e o martelo de build](./capturas/acoes.png)

_Da esquerda para a direita: a configuração de execução, rodar, depurar e o martelo._

- **Perfil: automático**: o que o **▶** executa. No automático, é o programa do projeto.
- **▶**: roda a configuração ativa.
- O inseto depura a configuração ativa.
- O martelo abre o menu de build:

![O menu do martelo: Configurar CMake, Compilar com Ctrl+F9, Testes com Ctrl+Shift+F9, Análise (clang-tidy) com Ctrl+Shift+L e Cobertura dos testes, desativada](./capturas/menu-build.png)

_Os atalhos aparecem ao lado de cada ação._

## À esquerda: o trilho e a árvore

O trilho tem **Projeto** (a árvore de arquivos), **Terminal**, **Containers** e **Ferramentas**, que lista os compiladores e programas que a IDE encontrou no sistema. O **…** abre **Áreas da IDE**, a lista de tudo que pode ir para o trilho:

![A caixa Áreas da IDE: no trilho, Projeto, Terminal, Símbolos, Containers e Ferramentas; fora do trilho, Gravar e depurar, Banco de dados, Remoto, Observabilidade, PlatformIO e Instalar ferramentas, cada um com atalho, alfinete, olho e o botão Abrir](./capturas/areas.png)

_O alfinete fixa uma área no trilho; as outras aparecem quando o projeto usar._

As áreas fora do trilho servem a placas e microcontroladores (**Gravar e depurar**, **PlatformIO**), bancos de dados, máquinas acessadas por SSH (**Remoto**) e métricas (**Observabilidade**). Nenhuma é necessária para os primeiros projetos. Containers apareceu no trilho porque o sistema de teste tinha um gerenciador de containers instalado.

Na árvore, as pastas do projeto vêm primeiro. Pastas geradas por ferramentas, como `.kinein` e `build`, aparecem em cinza.

## No centro: o editor e os Símbolos

Cada arquivo aberto vira uma aba no alto do editor. O ícone na borda direita, ou <kbd>Alt</kbd>+<kbd>7</kbd>, abre os **Símbolos**:

![O painel Símbolos ao lado do editor, com o campo Buscar função, tipo… no projeto e a função main na lista](./capturas/simbolos.png)

_Sem nada digitado, o painel mostra a estrutura do arquivo aberto._

Com o campo vazio, ele lista o que há no arquivo aberto, aqui a função `main`. Digitando um nome, ele procura funções e tipos no projeto inteiro; clicar no resultado abre o arquivo na linha certa.

## Embaixo: o painel e a barra de status

O painel de baixo tem uma aba para cada tipo de saída. Ele começa com **Terminal**, **Problemas** e **Jobs**; abas como **Build**, **Testes**, **Busca** e **Ferramentas** aparecem quando você usa o recurso. O **✕** à direita fecha o painel.

A aba **Jobs** guarda o histórico do que a IDE rodou em segundo plano:

![A aba Jobs com dois trabalhos concluídos: Indexar o projeto ola-kinein e CMake Build, os dois com sucesso, o build marcado como medium](./capturas/jobs.png)

_A indexação do projeto e o build, os dois com sucesso._

O **medium** em laranja é o nível de risco que a IDE dá ao trabalho: um build escreve arquivos dentro do projeto. Trabalhos de risco baixo não mostram rótulo.

A barra de status, no pé da janela, resume o estado do projeto. À esquerda:

![A barra de status: ola-kinein › src › main.cpp, índice: 5 arquivos · 7 linhas · 1 símbolos e contexto: c++ · 1 -I · 0 -D](./capturas/status-esquerda.png)

_O arquivo aberto, o índice e o contexto de compilação._

- O caminho do arquivo aberto dentro do projeto.
- **índice**: o tamanho do índice que a IDE monta do projeto, usado pela busca e pelos Símbolos.
- **contexto**: como o arquivo aberto é compilado: a linguagem e quantos caminhos de include (`-I`) e definições (`-D`) ele recebe.

À direita:

![A barra de status: a posição 1:1, LSP com um servidor, o botão IDE e o core conectado, IPC 0.223.0](./capturas/status-direita.png)

_A posição do cursor, os servidores de linguagem e o core._

- A posição do cursor, linha e coluna.
- **LSP**: os servidores de linguagem rodando, que dão o autocompletar e os avisos. Uma bolinha com um número é o normal; um **✗** vermelho quer dizer que um deles parou, e passar o mouse mostra o motivo.
- **IDE** abre o registro técnico do que a interface está fazendo. É útil para relatar um problema.
- **core**: o processo que faz o trabalho pesado da IDE. A bolinha verde quer dizer conectado. No protótipo, é o antigo core em Rust.

## Confira o que aprendeu

Sem reler as etapas, responda:

1. Onde você procuraria a saída de um programa?
2. Onde consultaria o histórico dos trabalhos?
3. Onde muda o preset do CMake que o build usa?

<details>
<summary>Conferir seu raciocínio</summary>

A saída fica no Terminal, numa aba com o nome do programa; os trabalhos aparecem em Jobs. O preset fica no seletor do cabeçalho, ao lado do nome do projeto (Debug, aqui).

</details>
