---
title: "Get to know the screen"
summary: "A tour of the prototype window with a project open: the header, the rail, the editor, the bottom panel and what the status bar tells you."
order: 3
minutes: 10
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
source: "ide/conhecer-a-tela"
sourceSha256: "b9db7ffbad90b7ef093d06fd2306fed94ff6f66b4222ecab0f8f7597f6c28d8d"
translatedAt: 2026-11-26
prerequisites:
  - "The ola-kinein project, created in First C++ project."
references:
  - "https://github.com/ViktorWalde/KineinVectis#readme"
---

> **Your goal:** find your files, the editor and the results without having to memorize every panel.
>
> **Think before you continue:** where would you look for a program's output?

With a project open, the Kinein Vectis window puts files, the editor and results in their own areas. This chapter goes through each one, using the `ola-kinein` project from the First C++ project tutorial.

The prototype interface is in Portuguese, so labels appear here exactly as on screen, with a translation where it helps.

The screenshots show the message program. If you have already moved on to the temperature calculation, keep your code: the layout is the same. They were also taken with a demo home folder, `/tmp/kinein-demo/home`; on your computer, your own home folder appears there.

## Open the project again

Open the IDE. On the home screen, the project is under **Projetos recentes** (recent projects):

![The home screen with the buttons Criar projeto, Abrir projeto and Configurações and, below, Projetos recentes with ola-kinein, the project path, the Enter hint and the pin and remove buttons](../../../aprender/ide/conhecer-a-tela/capturas/recentes.png)

_The recent list keeps the path of each project._

Click **ola-kinein**, or press <kbd>Enter</kbd> with it selected. The pin keeps a project at the top of the list, **✕** removes the project from the list without deleting anything from disk, and **Limpar** (clear) empties the list.

From the terminal, `kinein-dev ~/projetos/ola-kinein` also opens the project.

## The whole screen

With `main.cpp` open, built and run as in the [First C++ project](../first-cpp-project/) tutorial, the window looks like this:

![The whole window with the project open: the header at the top, the icon rail and the project tree on the left, main.cpp in the editor, the Symbols icon on the right edge, the bottom panel on the Terminal tab with the output Kinein Vectis and the status bar at the bottom](../../../aprender/ide/conhecer-a-tela/capturas/visao-geral.png)

_The window with the project open, the bottom panel showing the last run._

From top to bottom and from left to right:

1. **Header**, at the top.
2. **Rail**: the thin column of icons on the left.
3. **Project tree**: folders and files.
4. **Editor**, in the center, with the **Símbolos** (symbols) icon on the right edge.
5. **Bottom panel**: terminal, build, problems and the rest.
6. **Status bar**, at the bottom of the window.

## At the top: the header

The left side of the header holds the project and the build choices:

![The header with the ≡ menu, the ola-kinein project with the CMake type and a green dot, the Debug selector and the Automática tool selector](../../../aprender/ide/conhecer-a-tela/capturas/topo.png)

_The project, the build configuration and the tool._

- The arrow next to **ola-kinein** opens the project menu: **Criar projeto…** (create), **Abrir projeto…** (open, <kbd>Ctrl</kbd>+<kbd>O</kbd>), the recent projects, **Limpar projetos recentes** (clear recent projects) and **Fechar projeto** (close project).
- **Debug** is the CMake preset chosen in the previous chapter.
- **Automática** (automatic) opens the project's toolchain, the tools the build will use:

![The Toolchain deste projeto dialog: C++ compiler /usr/bin/c++ from the project, C compiler chosen by CMake when configuring, Ninja generator from the project, automatic CMake, automatic lldb-dap debugger and Outros papéis](../../../aprender/ide/conhecer-a-tela/capturas/toolchain.png)

_Automatic means what the project already uses or what is on the PATH; choosing an item pins that choice._

Here the C++ compiler is `/usr/bin/c++`, the system GCC, which CMake found when configuring. A change takes effect from the next CMake configuration.

**≡** shows the full menu in place of these choices; a second click hides it:

![The IDE menu open: Arquivo, Editar, Exibir, Navegar, Código, Build, Executar, Ambiente, Ferramentas and Ajuda](../../../aprender/ide/conhecer-a-tela/capturas/menu.png)

_The menu stays collapsed to make room for the project._

The run actions are on the right:

![The Perfil: automático selector, the orange run button, the debug button and the build hammer](../../../aprender/ide/conhecer-a-tela/capturas/acoes.png)

_From left to right: the run configuration, run, debug and the hammer._

- **Perfil: automático** (profile: automatic): what **▶** runs. On automatic, it is the project's program.
- **▶**: runs the active configuration.
- The bug icon debugs the active configuration.
- The hammer opens the build menu:

![The hammer menu: Configurar CMake, Compilar with Ctrl+F9, Testes with Ctrl+Shift+F9, Análise (clang-tidy) with Ctrl+Shift+L and Cobertura dos testes, disabled](../../../aprender/ide/conhecer-a-tela/capturas/menu-build.png)

_The shortcuts appear next to each action._

## On the left: the rail and the tree

The rail has **Projeto** (the file tree), **Terminal**, **Containers** and **Ferramentas** (tools), which lists the compilers and programs the IDE found on the system. **…** opens **Áreas da IDE** (IDE areas), the list of everything that can go on the rail:

![The Áreas da IDE dialog: on the rail, Projeto, Terminal, Símbolos, Containers and Ferramentas; off the rail, Gravar e depurar, Banco de dados, Remoto, Observabilidade, PlatformIO and Instalar ferramentas, each with a shortcut, pin, eye and the Abrir button](../../../aprender/ide/conhecer-a-tela/capturas/areas.png)

_The pin keeps an area on the rail; the others appear when the project uses them._

The areas off the rail are for boards and microcontrollers (**Gravar e depurar**, flash and debug, and **PlatformIO**), databases, machines reached over SSH (**Remoto**, remote) and metrics (**Observabilidade**, observability). None of them is needed for the first projects. Containers appeared on the rail because the test system had a container manager installed.

In the tree, the project folders come first. Folders created by tools, such as `.kinein` and `build`, appear in gray.

## In the center: the editor and Symbols

Each open file becomes a tab at the top of the editor. The icon on the right edge, or <kbd>Alt</kbd>+<kbd>7</kbd>, opens **Símbolos** (symbols):

![The Símbolos panel next to the editor, with the field Buscar função, tipo… no projeto and the main function in the list](../../../aprender/ide/conhecer-a-tela/capturas/simbolos.png)

_With nothing typed, the panel shows the structure of the open file._

With the field empty, it lists what is in the open file, here the `main` function. When you type a name, it searches functions and types across the whole project; clicking a result opens the file at the right line.

## At the bottom: the panel and the status bar

The bottom panel has a tab for each kind of output. It starts with **Terminal**, **Problemas** (problems) and **Jobs**; tabs such as **Build**, **Testes** (tests), **Busca** (search) and **Ferramentas** (tools) appear when you use the feature. **✕** on the right closes the panel.

The **Jobs** tab keeps the history of what the IDE ran in the background:

![The Jobs tab with two finished jobs: Indexar o projeto ola-kinein and CMake Build, both successful, the build marked as medium](../../../aprender/ide/conhecer-a-tela/capturas/jobs.png)

_The project indexing and the build, both successful._

The orange **medium** is the risk level the IDE gives the job: a build writes files inside the project. Low-risk jobs show no label.

The status bar, at the bottom of the window, sums up the state of the project. On the left:

![The status bar: ola-kinein › src › main.cpp, índice: 5 arquivos · 7 linhas · 1 símbolos and contexto: c++ · 1 -I · 0 -D](../../../aprender/ide/conhecer-a-tela/capturas/status-esquerda.png)

_The open file, the index and the build context._

- The path of the open file inside the project.
- **índice** (index): the size of the index the IDE builds of the project, used by search and by Symbols.
- **contexto** (context): how the open file is compiled: the language and how many include paths (`-I`) and definitions (`-D`) it receives.

On the right:

![The status bar: position 1:1, LSP with one server, the IDE button and the core connected, IPC 0.223.0](../../../aprender/ide/conhecer-a-tela/capturas/status-direita.png)

_The cursor position, the language servers and the core._

- The cursor position, line and column.
- **LSP**: the running language servers, which provide completion and warnings. A dot with a number is normal; a red **✗** means one of them stopped, and hovering shows the reason.
- **IDE** opens the technical log of what the interface is doing. It is useful when reporting a problem.
- **core**: the process that does the IDE's heavy lifting. The green dot means connected. In the prototype, it is the old Rust core.

## Check what you learned

Without rereading the steps, answer:

1. Where would you look for a program's output?
2. Where would you check the history of jobs?
3. Where do you change the CMake preset the build uses?

<details>
<summary>Check your reasoning</summary>

The output is in the Terminal, in a tab named after the program; jobs appear in Jobs. The preset is in the header selector, next to the project name (Debug, here).

</details>
