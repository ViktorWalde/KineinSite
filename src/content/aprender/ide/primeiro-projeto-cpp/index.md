---
title: "Primeiro projeto em C++"
summary: "Crie um projeto C++ com CMake pela tela inicial do protótipo, compile, execute e veja a sua mudança no código chegar ao programa."
order: 2
minutes: 15
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
prerequisites:
  - "O protótipo instalado pelo guia Instalar e abrir."
  - "Permissão de administrador (sudo) para instalar o compilador."
references:
  - "https://cmake.org/cmake/help/latest/manual/cmake-presets.7.html"
  - "https://clangd.llvm.org/installation"
---

> **Seu objetivo:** criar, compilar e executar um programa, depois conferir uma mudança na saída.
>
> **Pense antes de seguir:** Se mudar o texto e apertar ▶ sem recompilar, qual saída espera ver?

A Kinein Vectis não traz compilador: ela usa o que está instalado no sistema. Neste capítulo você instala as ferramentas de C++, cria um projeto pelo protótipo, compila, executa e faz a primeira mudança.

## Instale o compilador e o CMake

Um comando instala o compilador (GCC), o CMake, o Ninja, que é quem executa o build, e o clangd, que dá à IDE o autocompletar e os avisos enquanto você digita. No Fedora:

```bash
sudo dnf install gcc-c++ cmake ninja-build clang-tools-extra
```

No Ubuntu e no Debian, os pacotes têm outros nomes:

```bash
sudo apt install build-essential cmake ninja-build clangd
```

Confira se tudo responde:

```bash
g++ --version | head -n 1
cmake --version | head -n 1
ninja --version
```

As três linhas mostram versões. No Fedora Linux 45, por exemplo, aparecem `g++ (GCC) 16.2.1`, `cmake version 4.3.0` e `1.13.2`. O projeto que a IDE cria pede CMake 3.24 ou mais novo.

Se a IDE já estava aberta, feche e abra de novo para ela encontrar as ferramentas novas.

## Crie o projeto

Na tela inicial, clique em **Criar projeto** e escolha **C++ (CMake)**. A caixa mostra o ambiente detectado e, embaixo, os arquivos que vão ser criados, antes de criar qualquer coisa.

1. Em **Nome do projeto**, digite `ola-kinein`.
2. Guarde os projetos numa pasta só para eles: clique em **Alterar local…**, depois no **+** do alto, digite `projetos` e aperte <kbd>Enter</kbd>. A pasta nova fica selecionada; clique em **Usar esta pasta**.

A linha **Será criado em** passa a terminar em `projetos/ola-kinein`:

![A caixa Criar projeto com C++ (CMake) marcado, o ambiente automático, o nome ola-kinein, o local terminando em projetos/ola-kinein e a prévia: CMakeLists.txt, CMakePresets.json com Debug e Release, src/main.cpp, include, tests, .gitignore e README.md](./capturas/novo-projeto.png)

_A prévia lista os arquivos; a criação é feita pela própria IDE, sem rodar comando externo._

Clique em **Criar projeto**. O protótipo cria a pasta e abre o projeto.

## Escolha a configuração do build

No alto do editor, a faixa **Project Health** avisa que o projeto tem dois presets de configuração. Clique em **Escolher preset…** e depois em **debug**:

![A faixa Project Health avisando que o projeto tem 2 presets de configure, o botão Escolher preset… e a lista aberta com debug e release](./capturas/preset.png)

_Debug é a configuração para desenvolver; Release é a otimizada._

A IDE roda o **configure** do CMake, o passo que prepara o build, e o resultado aparece na aba **Jobs** do painel de baixo. No alto, o seletor passa a mostrar **Debug**.

## Conheça o que foi criado

Na árvore à esquerda, abra `src` e clique em `main.cpp`:

![O protótipo com o projeto ola-kinein aberto: o nome do projeto com o tipo CMake, a configuração Debug e a ferramenta Automática no alto; a árvore com include, src, main.cpp, tests, .kinein e os arquivos do projeto; e o main.cpp no editor](./capturas/projeto-criado.png)

_O projeto recém-criado, com o main.cpp aberto._

O que cada item é:

- `src/main.cpp`: o programa. Ele imprime `Kinein Vectis`.
- `CMakeLists.txt`: a receita da compilação. Ativa avisos rigorosos e trata avisos como erros (`-Werror`): um aviso impede a compilação até ser corrigido.
- `CMakePresets.json`: as configurações **debug** e **release**, as duas com Ninja.
- `include/` e `tests/`: vazias, para os seus cabeçalhos e testes.
- `.kinein/`: a pasta da IDE nesse projeto. O build sai em `build/debug`.

## Compile

Aperte <kbd>Ctrl</kbd>+<kbd>F9</kbd>, ou clique no martelo, no alto à direita, e escolha **Compilar**. A aba **Build** mostra o comando e o resultado:

![A aba Build com cmake --build, as duas etapas do Ninja, compilar main.cpp e ligar o executável ola-kinein, e a linha build concluído com sucesso](./capturas/compilado.png)

_Duas etapas: compilar o main.cpp e gerar o executável._

## Execute

Clique no botão **▶** laranja, no alto à direita.

O programa roda numa aba própria do Terminal, com o nome dele. Quando termina, a aba fica com **✓** no nome e a saída continua lá para você ler:

![O painel de baixo na aba Terminal, com a aba da execução ola-kinein marcada com ✓ e a saída Kinein Vectis](./capturas/primeira-execucao.png)

_A aba da execução; o ✓ diz que o programa terminou sem erro._

## Mude o código e rode de novo

No `main.cpp`, troque o texto entre aspas por `Olá, Kinein!`:

```cpp
    std::cout << "Olá, Kinein!" << '\n';
```

Salve com <kbd>Ctrl</kbd>+<kbd>S</kbd>. Agora compile de novo (<kbd>Ctrl</kbd>+<kbd>F9</kbd>) e execute (**▶**). A aba da execução mostra o texto novo:

![O Terminal com a aba da execução ola-kinein marcada com ✓, mostrando Olá, Kinein!](./capturas/executado.png)

_A segunda execução, depois de compilar a mudança._

> **Compile antes de executar.** No protótipo, o **▶** roda o executável que já existe; ele não compila antes. Se você mudar o código e executar sem compilar, vai ver a saída antiga.

O executável é um arquivo comum. Pelo terminal, ele roda do mesmo jeito:

```bash
cd ~/projetos/ola-kinein
./build/debug/ola-kinein
```

A resposta é `Olá, Kinein!`.

## Confira o que aprendeu

Sem reler as etapas, responda:

1. Se mudar o texto e apertar ▶ sem recompilar, qual saída espera ver?
2. Qual painel confirma que a compilação terminou?
3. Para que serve escolher o preset debug?

<details>
<summary>Conferir seu raciocínio</summary>

O ▶ executa o binário anterior: salve e compile antes de rodar. O painel Build informa o resultado da compilação. O preset diz ao CMake como configurar o build; o debug gera um executável próprio para desenvolver, em `build/debug`.

</details>

## Continue no mesmo projeto

Seu `ola-kinein` já compila e executa. Agora transforme a mensagem em um programa que [calcula a média de duas temperaturas](../../../estudos/cpp/primeiros-passos/). Você continua em C++, no mesmo `src/main.cpp`, usando os comandos que acabou de aprender.
