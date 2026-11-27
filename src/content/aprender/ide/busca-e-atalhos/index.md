---
title: "Busca e atalhos"
summary: "Abra arquivos pelo nome, procure texto no projeto e no arquivo aberto, ache comandos e os atalhos de cada um."
order: 6
minutes: 10
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
prerequisites:
  - "O projeto ola-kinein, criado em Primeiro projeto em C++."
  - "Permissão de administrador (sudo) para instalar pacotes."
references:
  - "https://github.com/sharkdp/fd"
  - "https://github.com/BurntSushi/ripgrep"
---

> **Seu objetivo:** escolher a busca certa para encontrar um arquivo, um trecho ou uma ação.
>
> **Pense antes de seguir:** Para encontrar um nome de arquivo, qual busca você escolheria?

A Kinein Vectis tem três buscas: por arquivo e comando, por texto no projeto inteiro e por texto no arquivo aberto. As duas primeiras usam programas do sistema, que você instala primeiro.

As capturas usam o programa de mensagem do primeiro projeto C++. Você pode manter seu cálculo de temperaturas: nomes, linhas e quantidade de resultados dependem do conteúdo atual do projeto.

## Instale o fd e o ripgrep

O **fd** encontra arquivos pelo nome, e o **ripgrep** procura texto dentro deles. No Fedora:

```bash
sudo dnf install fd-find ripgrep
```

No Ubuntu e no Debian, os pacotes têm os mesmos nomes, mas o comando do fd se chama `fdfind`; a IDE procura pelos dois nomes:

```bash
sudo apt install fd-find ripgrep
```

Confira (no Ubuntu, troque `fd` por `fdfind`):

```bash
fd --version
rg --version | head -n 1
```

## Abra um arquivo pelo nome

Com o `ola-kinein` aberto, aperte <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>. É o **Buscar em tudo**. Digite parte do nome do arquivo, como `main`:

![A janela Buscar em tudo com main digitado e um resultado: main.cpp, em src/main.cpp](./capturas/busca-arquivo.png)

_Cada resultado mostra o nome e, embaixo, o caminho no projeto._

As setas escolhem um resultado, <kbd>Enter</kbd> abre e <kbd>Esc</kbd> fecha. Começando com `@`, a mesma janela procura funções e tipos no arquivo aberto; com `#`, no projeto inteiro.

## Procure no arquivo aberto

Com o `main.cpp` no editor, <kbd>Ctrl</kbd>+<kbd>F</kbd> abre uma barra no canto do editor. Digite `cout`:

![O editor com o main.cpp e a barra de busca no canto: cout digitado, 1 de 1, os botões Aa, W e .* e as setas; a ocorrência de cout destacada na linha 5](./capturas/busca-arquivo-aberto.png)

_A barra conta as ocorrências e destaca cada uma no código._

<kbd>Enter</kbd> vai para a próxima ocorrência e <kbd>Esc</kbd> fecha a barra. Os botões ligam a diferença de maiúsculas (**Aa**), a palavra inteira (**W**) e as expressões regulares (**.\***).

## Procure um texto no projeto

<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> abre a aba **Busca** do painel de baixo. Digite `Kinein` e aperte <kbd>Enter</kbd>:

![A aba Busca com Kinein digitado e 8 resultados, cada um com arquivo e linha: cinco no CMakeLists.txt, dois no README.md e um no src/main.cpp](./capturas/busca-projeto.png)

_Cada resultado é arquivo:linha seguido do trecho encontrado._

Clicar num resultado abre o arquivo com o cursor naquela linha. Por padrão, a busca não diferencia maiúsculas: `Kinein` também achou `ola-kinein`. O botão **Aa**, ao lado do campo, liga a diferença.

## Ache um comando e o atalho dele

O Buscar em tudo também acha os comandos da IDE, cada um com o grupo e o atalho embaixo. Digite `build`:

![O Buscar em tudo com build digitado e 5 resultados: Compilar projeto com Ctrl+F9, Rodar testes com Ctrl+Shift+F9, Analisar (lint) com Ctrl+Shift+L, Cobertura dos testes e CMake: Configurar](./capturas/comandos.png)

_Enter roda o comando escolhido._

A busca considera o nome e o grupo do comando: `build` acha os comandos do grupo Build, e `compilar` acha **Compilar projeto**. É um bom jeito de descobrir atalhos: procure o comando e veja a tecla embaixo.

## Os atalhos do Guia

Estes são os atalhos usados nos capítulos até aqui:

| Atalho                                         | O que faz                               |
| ---------------------------------------------- | --------------------------------------- |
| <kbd>Ctrl</kbd>+<kbd>O</kbd>                   | Abrir um projeto                        |
| <kbd>Ctrl</kbd>+<kbd>S</kbd>                   | Salvar o arquivo                        |
| <kbd>Ctrl</kbd>+<kbd>F9</kbd>                  | Compilar                                |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F9</kbd> | Rodar os testes                         |
| <kbd>Alt</kbd>+<kbd>F12</kbd>                  | Abrir o terminal                        |
| <kbd>Alt</kbd>+<kbd>7</kbd>                    | Abrir ou fechar os Símbolos             |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>  | Buscar em tudo: arquivos e comandos     |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>  | Procurar texto no projeto               |
| <kbd>Ctrl</kbd>+<kbd>F</kbd>                   | Procurar no arquivo aberto              |

## Confira o que aprendeu

Sem reler as etapas, responda:

1. Para encontrar um nome de arquivo, qual busca você escolheria?
2. E para procurar texto em vários arquivos?
3. Como procurar somente dentro do arquivo aberto?

<details>
<summary>Conferir seu raciocínio</summary>

Ctrl+Shift+N encontra arquivos e comandos; Ctrl+Shift+F procura texto no projeto; Ctrl+F procura no arquivo aberto. Para descobrir um atalho, procure o comando no Buscar em tudo.

</details>
