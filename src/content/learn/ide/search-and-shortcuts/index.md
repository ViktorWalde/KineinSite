---
title: "Search and shortcuts"
summary: "Open files by name, search text in the project and in the open file, find commands and their shortcuts."
order: 6
minutes: 10
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
source: "ide/busca-e-atalhos"
sourceSha256: "89459bf63d3ea92db11a15e79eff280b94915e97fc556acb2dfcb3c507ed54dc"
translatedAt: 2026-11-26
prerequisites:
  - "The ola-kinein project, created in First C++ project."
  - "Administrator permission (sudo) to install packages."
references:
  - "https://github.com/sharkdp/fd"
  - "https://github.com/BurntSushi/ripgrep"
---

> **Your goal:** pick the right search to find a file, a piece of text or an action.
>
> **Think before you continue:** to find a file name, which search would you choose?

Kinein Vectis has three searches: by file and command, by text across the whole project and by text in the open file. The first two use programs from your system, which you install first.

The prototype interface is in Portuguese, so labels appear here exactly as on screen, with a translation where it helps.

The screenshots use the message program from the first C++ project. You can keep your temperature calculation: names, lines and the number of results depend on what the project contains now.

## Install fd and ripgrep

**fd** finds files by name, and **ripgrep** searches text inside them. On Fedora:

```bash
sudo dnf install fd-find ripgrep
```

On Ubuntu and Debian, the packages have the same names, but the fd command is called `fdfind`; the IDE looks for both names:

```bash
sudo apt install fd-find ripgrep
```

Check (on Ubuntu, replace `fd` with `fdfind`):

```bash
fd --version
rg --version | head -n 1
```

## Open a file by name

With `ola-kinein` open, press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>. This is **Buscar em tudo** (search everything). Type part of the file name, such as `main`:

![The Buscar em tudo window with main typed and one result: main.cpp, in src/main.cpp](../../../aprender/ide/busca-e-atalhos/capturas/busca-arquivo.png)

_Each result shows the name and, below it, the path in the project._

The arrow keys choose a result, <kbd>Enter</kbd> opens it and <kbd>Esc</kbd> closes the window. Starting with `@`, the same window searches functions and types in the open file; with `#`, across the whole project.

## Search the open file

With `main.cpp` in the editor, <kbd>Ctrl</kbd>+<kbd>F</kbd> opens a bar in the corner of the editor. Type `cout`:

![The editor with main.cpp and the search bar in the corner: cout typed, 1 de 1, the Aa, W and .* buttons and the arrows; the occurrence of cout highlighted on line 5](../../../aprender/ide/busca-e-atalhos/capturas/busca-arquivo-aberto.png)

_The bar counts the occurrences and highlights each one in the code._

<kbd>Enter</kbd> goes to the next occurrence and <kbd>Esc</kbd> closes the bar. The buttons turn on case sensitivity (**Aa**), whole word (**W**) and regular expressions (**.\***).

## Search text in the project

<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> opens the **Busca** (search) tab of the bottom panel. Type `Kinein` and press <kbd>Enter</kbd>:

![The Busca tab with Kinein typed and 8 results, each with file and line: five in CMakeLists.txt, two in README.md and one in src/main.cpp](../../../aprender/ide/busca-e-atalhos/capturas/busca-projeto.png)

_Each result is file:line followed by the matching text._

Clicking a result opens the file with the cursor on that line. By default, the search ignores case: `Kinein` also found `ola-kinein`. The **Aa** button, next to the field, turns case sensitivity on.

## Find a command and its shortcut

Buscar em tudo also finds the IDE's commands, each with its group and shortcut below it. Type `build`:

![Buscar em tudo with build typed and 5 results: Compilar projeto with Ctrl+F9, Rodar testes with Ctrl+Shift+F9, Analisar (lint) with Ctrl+Shift+L, Cobertura dos testes and CMake: Configurar](../../../aprender/ide/busca-e-atalhos/capturas/comandos.png)

_Enter runs the chosen command._

The search looks at the command name and group: `build` finds the commands in the Build group, and `compilar` finds **Compilar projeto** (build project). It is a good way to discover shortcuts: search for the command and look at the key below it.

## The guide's shortcuts

These are the shortcuts used in the chapters so far:

| Shortcut                                       | What it does                          |
| ---------------------------------------------- | ------------------------------------- |
| <kbd>Ctrl</kbd>+<kbd>O</kbd>                   | Open a project                        |
| <kbd>Ctrl</kbd>+<kbd>S</kbd>                   | Save the file                         |
| <kbd>Ctrl</kbd>+<kbd>F9</kbd>                  | Build                                 |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F9</kbd> | Run the tests                         |
| <kbd>Alt</kbd>+<kbd>F12</kbd>                  | Open the terminal                     |
| <kbd>Alt</kbd>+<kbd>7</kbd>                    | Open or close Symbols                 |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>  | Search everything: files and commands |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>  | Search text in the project            |
| <kbd>Ctrl</kbd>+<kbd>F</kbd>                   | Search the open file                  |

## Check what you learned

Without rereading the steps, answer:

1. To find a file name, which search would you choose?
2. And to search text in several files?
3. How do you search only inside the open file?

<details>
<summary>Check your reasoning</summary>

Ctrl+Shift+N finds files and commands; Ctrl+Shift+F searches text in the project; Ctrl+F searches the open file. To discover a shortcut, search for the command in Buscar em tudo.

</details>
