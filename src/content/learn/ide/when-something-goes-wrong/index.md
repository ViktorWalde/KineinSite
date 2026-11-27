---
title: "When something goes wrong"
summary: "Read a build error in the Problems tab, jump straight to the line, fix it and learn where the IDE records what it did so you can report a problem."
order: 8
minutes: 10
ideVersion: "0.3.5"
platform: "Ubuntu 24.04 x86_64, X11 (Xvfb)"
lastTested: 2026-10-02
status: verified
source: "ide/quando-algo-da-errado"
sourceSha256: "566a021d6a540516fd020bda134ea79833b0dfb502dd2b64e63857d39d3d4704"
translatedAt: 2026-11-26
prerequisites:
  - "The ola-kinein project, created in First C++ project."
references:
  - "https://github.com/ViktorWalde/KineinVectis/blob/v0.3.5/DocsPublic/manual.md"
---

> **Your goal:** read where an error comes from, fix the line and confirm that the build passes again.
>
> **Think before you continue:** why does an unused variable stop this build?

Errors are part of the work. This chapter causes one on purpose, shows where Kinein Vectis points it out and ends with what to bring when the problem is in the IDE itself.

The interface is in Portuguese, so labels appear here exactly as on screen, with a translation where it helps.

The screenshots use the message from the first C++ project. You can follow along with the temperature calculation: the error line may change, but the diagnosis and the fix are the same.

## Cause an error

In the `main.cpp` of `ola-kinein`, add a line right after the opening brace of the `main` function:

```cpp
    int nao_usada = 42;
```

Save. Within a few seconds, the line number turns red, with a dot in the gutter:

![main.cpp with the new line 5, int nao_usada = 42;, marked with a red dot and the line number in red](../../../aprender/ide/quando-algo-da-errado/capturas/diagnostico.png)

_The language server warns you before any build._

The warning comes from clangd, the C++ language server: it analyzes the code while you edit. (`nao_usada` means "unused" in Portuguese.)

## Read the error in the Problems tab

Build with <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd>. The build fails, and the IDE opens the **Problemas** (problems) tab on its own:

![The Problemas tab with two items on line 5 of main.cpp: the clangd warning, Unused variable nao_usada, with the Ações button, and the compiler error, unused variable nao_usada [-Werror=unused-variable]](../../../aprender/ide/quando-algo-da-errado/capturas/problemas.png)

_Two items for the same line: the clangd warning and the compiler error._

With warnings turned on in this project, the compiler detects the unused variable. The warning becomes an error because the project uses `-Werror` in `CMakeLists.txt`, as you saw in the [first C++ project](../first-cpp-project/). That is what `[-Werror=unused-variable]` means.

The **Ações** (actions) button appears when the language server offers an automatic fix; it is the same as <kbd>Alt</kbd>+<kbd>Enter</kbd> on the line.

## Go to the line and fix it

Click the error: the editor goes to the variable's line. Delete that line with <kbd>Ctrl</kbd>+<kbd>Y</kbd>, save and build again:

![The Build tab with cmake --build, the two Ninja steps and build concluido com sucesso](../../../aprender/ide/quando-algo-da-errado/capturas/corrigido.png)

_Without the variable, the build passes again._

## Where the IDE tells what it did

When the problem is not your code but the IDE itself, three places help:

- The **Jobs** tab keeps each job the IDE ran, with its result.
- The **IDE** tab shows the live technical log: what the interface asked for, what the core answered and what the language servers wrote. The **IDE** button in the status bar also opens this tab.
- When the IDE records an error, it also goes to the file `~/.cache/kinein-vectis/logs/kinein-ui-erros.txt`, which stays there after you close the IDE.

![The IDE tab with the technical log: lines with timestamps, requests and responses between the interface and the core and, at the end, build iniciado and build finalizado: sucesso](../../../aprender/ide/quando-algo-da-errado/capturas/ide.png)

_The last lines record the build that just passed._

In the status bar, a red **LSP ✗** means a language server is not running, and the **Ferramentas** (tools) tab lists what the IDE found on the machine, with the version of each program or the reason it doesn't work.

Problems with the AppImage itself, such as the FUSE error, are at the end of the [Install and open](../install/) chapter.

## Report the problem

If the IDE did something wrong, tell us on the [Kinein Vectis Discord](https://discord.gg/cWRkUGUmQU). Bring:

- what you did, what you expected and what happened;
- the version, which `kinein --version` shows;
- the Linux distribution and the project type: C/C++, Rust, Python or embedded, and which board;
- the `kinein-ui-erros.txt` file, if it exists, and the last lines of the IDE tab.

## Check what you learned

Without rereading the steps, answer:

1. Why does an unused variable stop this build?
2. What is the difference between the clangd warning and the compiler error?
3. What should you bring when reporting a problem with the IDE?

<details>
<summary>Check your reasoning</summary>

This project uses -Werror, which treats warnings as errors. clangd analyzes while you edit; the compiler answers during the build. Report the version, system, steps, expected and observed result, with useful logs and no personal data.

</details>
