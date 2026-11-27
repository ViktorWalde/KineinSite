---
title: "First Rust project"
summary: "Create a Cargo project with the prototype, run it from the IDE and check your first change. In Rust, ▶ builds before it runs."
order: 4
minutes: 15
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
source: "ide/primeiro-projeto-rust"
sourceSha256: "9083f6ff38509ea0c80ec49f9620706f0ffabd559af827255fde3f1d549ac75c"
translatedAt: 2026-11-26
prerequisites:
  - "The prototype installed with the Install and open guide."
  - "Administrator permission (sudo) and about 1.6 GB free in your home folder for Rust."
references:
  - "https://rust-lang.github.io/rustup/"
  - "https://doc.rust-lang.org/cargo/commands/cargo-new.html"
---

> **Your goal:** create a Cargo project and see the run reflect a saved change.
>
> **Think before you continue:** after changing the text and pressing ▶, should Rust rebuild?

Kinein Vectis uses the Rust installed on your system. This guide uses **rustup**, the official installer for Rust versions, together with **rust-analyzer**, which provides completion and diagnostics in the editor.

The prototype interface is in Portuguese, so labels appear here exactly as on screen, with a translation where it helps.

## Install Rust

Fedora has rustup in its package manager. Install it and run `rustup-init`, which downloads the latest stable version; accept the default installation:

```bash
sudo dnf install rustup
rustup-init
```

On Ubuntu and Debian, the package has the same name, but rustup comes without any version; ask for stable:

```bash
sudo apt install rustup
rustup default stable
```

Open a new terminal and add rust-analyzer:

```bash
rustup component add rust-analyzer
```

By default, the compiler versions and their tools live in `~/.rustup`. Cargo uses `~/.cargo` for its cache and for programs installed with `cargo install`. A stable version with these tools takes about 1.6 GB. Check:

```bash
cargo --version
rust-analyzer --version
cargo clippy --version
```

Each line shows a version. In this run, Rust was already installed with rustup, at version `1.96.1`; the installation commands above were not run again. In the default profile, **Clippy**, which the IDE uses for code analysis, comes along; the last command confirms that it is available.

If the IDE was already open, close it and open it again so it finds Rust.

## Create the project

On the home screen, click **Criar projeto** (create project) and choose **Rust (Cargo)**. In **Nome do projeto** (project name), type `ola-rust`. If the **Será criado em** (will be created in) line does not end in `projetos/ola-rust`, click **Alterar local…** (change location), choose the `projetos` folder (or create it with **+**, as in the C++ chapter) and click **Usar esta pasta** (use this folder):

![The Criar projeto dialog with Rust (Cargo) selected, the automatic environment, the default Cargo edition, the name ola-rust, the location ending in projetos/ola-rust and the preview with Cargo.toml, src/main.rs and the command cargo new --bin --vcs none ola-rust](../../../aprender/ide/primeiro-projeto-rust/capturas/novo-projeto.png)

_In Rust, Cargo itself creates the project, with the command shown in the preview._

Click **Criar projeto**. Unlike C++, the preview shows a command: the IDE calls `cargo new`, Rust's official tool for this. `--vcs none` tells it not to create a Git repository.

Open `src` and click `main.rs`:

![The prototype with the ola-rust project open: at the top, the project name with the Cargo type and, on the right, the Cargo: debug configuration; the tree with src, .kinein, target, Cargo.lock and Cargo.toml; main.rs in the editor](../../../aprender/ide/primeiro-projeto-rust/capturas/projeto-criado.png)

_The newly created Cargo project. At the top right, the run configuration shows Cargo: debug._

The two main files are:

- `Cargo.toml`: the name, the version and, later, the project's dependencies.
- `src/main.rs`: the program, which prints `Hello, world!`.

## Run

Click **▶** at the top right.

In Rust, **▶** runs `cargo run`, which builds what changed and then runs it. The tab shows both:

![The Terminal with the cargo run tab marked with ✓: the lines Compiling ola-rust, Finished and Running target/debug/ola-rust, and the output Hello, world!](../../../aprender/ide/primeiro-projeto-rust/capturas/primeira-execucao.png)

_Compiling, Finished and Running come from Cargo; the last line is the program._

Cargo keeps the build files in `target`. `Cargo.lock` records the exact versions of the resolved dependencies; Cargo creates it when it prepares the project for building.

## Change the code and run again

In `main.rs`, replace `Hello, world!` with `Olá, Rust!` ("Hello, Rust!" in Portuguese, as in the screenshots):

```rust
    println!("Olá, Rust!");
```

Save with <kbd>Ctrl</kbd>+<kbd>S</kbd> and click **▶** again. You don't need to build first: `cargo run` notices the change and builds on its own.

![The cargo run tab with ✓ after the second run: Cargo builds again and the program prints Olá, Rust!](../../../aprender/ide/primeiro-projeto-rust/capturas/executado.png)

_The same tab receives the second run, which already shows the new text._

From the terminal, the same command does the same thing:

```bash
cd ~/projetos/ola-rust
cargo run
```

The last line is `Olá, Rust!`.

## Check what you learned

Without rereading the steps, answer:

1. After changing the text and pressing ▶, should Rust rebuild?
2. Which file describes the project?
3. Where is the starting code?

<details>
<summary>Check your reasoning</summary>

The run uses cargo run, which builds what changed before running. Cargo.toml describes the project; src/main.rs holds the starting program.

</details>

## Keep going in Rust

`ola-rust` already prints a message. In the [next step](../../../studies/rust/first-steps/), you stay in the same `src/main.rs` and make the program calculate temperatures. Cargo and the ▶ button are still the way to run it.
