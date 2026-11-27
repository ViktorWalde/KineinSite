---
title: "First C++ project"
summary: "Create a C++ project with CMake from the prototype home screen, build it, run it and see your code change reach the program."
order: 2
minutes: 15
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
source: "ide/primeiro-projeto-cpp"
sourceSha256: "db3e9e4c0fa060aef418dab3d7a3703f910669dfd6ebfc4be13bad5a92a0cb15"
translatedAt: 2026-11-26
prerequisites:
  - "The prototype installed with the Install and open guide."
  - "Administrator permission (sudo) to install the compiler."
references:
  - "https://cmake.org/cmake/help/latest/manual/cmake-presets.7.html"
  - "https://clangd.llvm.org/installation"
---

> **Your goal:** create, build and run a program, then check a change in the output.
>
> **Think before you continue:** if you change the text and press ▶ without rebuilding, what output do you expect to see?

Kinein Vectis does not ship a compiler: it uses what is installed on your system. In this chapter you install the C++ tools, create a project with the prototype, build it, run it and make your first change.

The prototype interface is in Portuguese, so labels appear here exactly as on screen, with a translation where it helps.

## Install the compiler and CMake

One command installs the compiler (GCC), CMake, Ninja, which runs the build, and clangd, which gives the IDE completion and warnings as you type. On Fedora:

```bash
sudo dnf install gcc-c++ cmake ninja-build clang-tools-extra
```

On Ubuntu and Debian, the packages have other names:

```bash
sudo apt install build-essential cmake ninja-build clangd
```

Check that everything responds:

```bash
g++ --version | head -n 1
cmake --version | head -n 1
ninja --version
```

The three lines show versions. On Fedora Linux 45, for example, you see `g++ (GCC) 16.2.1`, `cmake version 4.3.0` and `1.13.2`. The project the IDE creates requires CMake 3.24 or newer.

If the IDE was already open, close it and open it again so it finds the new tools.

## Create the project

On the home screen, click **Criar projeto** (create project) and choose **C++ (CMake)**. Before creating anything, the dialog shows the detected environment and, below it, the files that will be created.

1. In **Nome do projeto** (project name), type `ola-kinein`.
2. Keep your projects in a folder of their own: click **Alterar local…** (change location), then the **+** at the top, type `projetos` and press <kbd>Enter</kbd>. The new folder is selected; click **Usar esta pasta** (use this folder).

The **Será criado em** (will be created in) line now ends in `projetos/ola-kinein`:

![The Criar projeto dialog with C++ (CMake) selected, the automatic environment, the name ola-kinein, the location ending in projetos/ola-kinein and the preview: CMakeLists.txt, CMakePresets.json with Debug and Release, src/main.cpp, include, tests, .gitignore and README.md](../../../aprender/ide/primeiro-projeto-cpp/capturas/novo-projeto.png)

_The preview lists the files; the IDE creates them itself, without running an external command._

Click **Criar projeto**. The prototype creates the folder and opens the project.

## Choose the build configuration

At the top of the editor, the **Project Health** strip warns that the project has two configure presets. Click **Escolher preset…** (choose preset) and then **debug**:

![The Project Health strip warning that the project has 2 configure presets, the Escolher preset… button and the open list with debug and release](../../../aprender/ide/primeiro-projeto-cpp/capturas/preset.png)

_Debug is the configuration for development; Release is the optimized one._

The IDE runs the CMake **configure** step, which prepares the build, and the result appears in the **Jobs** tab of the bottom panel. At the top, the selector now shows **Debug**.

## Get to know what was created

In the tree on the left, open `src` and click `main.cpp`:

![The prototype with the ola-kinein project open: the project name with the CMake type, the Debug configuration and the Automática tool at the top; the tree with include, src, main.cpp, tests, .kinein and the project files; and main.cpp in the editor](../../../aprender/ide/primeiro-projeto-cpp/capturas/projeto-criado.png)

_The newly created project, with main.cpp open._

What each item is:

- `src/main.cpp`: the program. It prints `Kinein Vectis`.
- `CMakeLists.txt`: the build recipe. It turns on strict warnings and treats warnings as errors (`-Werror`): a warning stops the build until it is fixed.
- `CMakePresets.json`: the **debug** and **release** configurations, both with Ninja.
- `include/` and `tests/`: empty, for your headers and tests.
- `.kinein/`: the IDE's folder in this project. The build goes to `build/debug`.

## Build

Press <kbd>Ctrl</kbd>+<kbd>F9</kbd>, or click the hammer at the top right and choose **Compilar** (build). The **Build** tab shows the command and the result:

![The Build tab with cmake --build, the two Ninja steps, compiling main.cpp and linking the ola-kinein executable, and the line build concluído com sucesso](../../../aprender/ide/primeiro-projeto-cpp/capturas/compilado.png)

_Two steps: compile main.cpp and create the executable._

## Run

Click the orange **▶** button at the top right.

The program runs in its own Terminal tab, named after it. When it finishes, the tab gets a **✓** in its name and the output stays there for you to read:

![The bottom panel on the Terminal tab, with the ola-kinein run tab marked with ✓ and the output Kinein Vectis](../../../aprender/ide/primeiro-projeto-cpp/capturas/primeira-execucao.png)

_The run tab; the ✓ says the program finished without errors._

## Change the code and run again

In `main.cpp`, replace the quoted text with `Olá, Kinein!` ("Hello, Kinein!" in Portuguese, as in the screenshots):

```cpp
    std::cout << "Olá, Kinein!" << '\n';
```

Save with <kbd>Ctrl</kbd>+<kbd>S</kbd>. Now build again (<kbd>Ctrl</kbd>+<kbd>F9</kbd>) and run (**▶**). The run tab shows the new text:

![The Terminal with the ola-kinein run tab marked with ✓, showing Olá, Kinein!](../../../aprender/ide/primeiro-projeto-cpp/capturas/executado.png)

_The second run, after building the change._

> **Build before you run.** In the prototype, **▶** runs the executable that already exists; it does not build first. If you change the code and run without building, you will see the old output.

The executable is an ordinary file. From the terminal, it runs the same way:

```bash
cd ~/projetos/ola-kinein
./build/debug/ola-kinein
```

The answer is `Olá, Kinein!`.

## Check what you learned

Without rereading the steps, answer:

1. If you change the text and press ▶ without rebuilding, what output do you expect to see?
2. Which panel confirms that the build finished?
3. What is choosing the debug preset for?

<details>
<summary>Check your reasoning</summary>

▶ runs the previous binary: save and build before running. The Build panel reports the build result. The preset tells CMake how to configure the build; debug creates an executable meant for development, in `build/debug`.

</details>

## Keep working on the same project

Your `ola-kinein` already builds and runs. Now turn the message into a program that [calculates the average of two temperatures](../../../studies/cpp/first-steps/). You stay in C++, in the same `src/main.cpp`, using the commands you just learned.
