---
title: "Primeiro projeto em Rust"
summary: "Crie um projeto Cargo pelo protótipo, execute pela IDE e confira sua primeira mudança. No Rust, o ▶ compila antes de executar."
order: 4
minutes: 15
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
prerequisites:
  - "O protótipo instalado pelo guia Instalar e abrir."
  - "Permissão de administrador (sudo) e cerca de 1,6 GB livres na pasta pessoal para o Rust."
references:
  - "https://rust-lang.github.io/rustup/"
  - "https://doc.rust-lang.org/cargo/commands/cargo-new.html"
---

> **Seu objetivo:** criar um projeto Cargo e ver a execução refletir uma mudança salva.
>
> **Pense antes de seguir:** Depois de mudar o texto e apertar ▶, o Rust deve recompilar?

A Kinein Vectis usa o Rust instalado no sistema. Este guia usa o **rustup**, o instalador oficial das versões do Rust, junto com o **rust-analyzer**, que fornece completamento e diagnósticos no editor.

## Instale o Rust

O Fedora tem o rustup no gerenciador de pacotes. Instale e rode o `rustup-init`, que baixa a versão estável mais recente; aceite a instalação padrão:

```bash
sudo dnf install rustup
rustup-init
```

No Ubuntu e no Debian, o pacote se chama igual, mas o rustup chega sem nenhuma versão; peça a estável:

```bash
sudo apt install rustup
rustup default stable
```

Abra um terminal novo e acrescente o rust-analyzer:

```bash
rustup component add rust-analyzer
```

Por padrão, as versões do compilador e suas ferramentas ficam em `~/.rustup`. O Cargo usa `~/.cargo` para seu cache e para programas instalados com `cargo install`. Uma versão estável com essas ferramentas ocupa cerca de 1,6 GB. Confira:

```bash
cargo --version
rust-analyzer --version
cargo clippy --version
```

Cada linha mostra uma versão. Nesta reprodução, o Rust já estava instalado pelo rustup, na versão `1.96.1`; os comandos de instalação acima não foram executados de novo. No perfil padrão, o **Clippy**, que a IDE usa na análise de código, vem junto; o último comando confirma se está disponível.

Se a IDE já estava aberta, feche e abra de novo para ela encontrar o Rust.

## Crie o projeto

Na tela inicial, clique em **Criar projeto** e escolha **Rust (Cargo)**. Em **Nome do projeto**, digite `ola-rust`. Se a linha **Será criado em** não terminar em `projetos/ola-rust`, clique em **Alterar local…**, escolha a pasta `projetos` (ou crie com o **+**, como no capítulo de C++) e clique em **Usar esta pasta**:

![A caixa Criar projeto com Rust (Cargo) marcado, o ambiente automático, a edição padrão do Cargo, o nome ola-rust, o local terminando em projetos/ola-rust e a prévia com Cargo.toml, src/main.rs e o comando cargo new --bin --vcs none ola-rust](./capturas/novo-projeto.png)

_No Rust, quem cria o projeto é o próprio Cargo, com o comando mostrado na prévia._

Clique em **Criar projeto**. Diferente do C++, a prévia mostra um comando: a IDE chama o `cargo new`, a ferramenta oficial do Rust para isso. O `--vcs none` diz para não criar um repositório Git.

Abra `src` e clique em `main.rs`:

![O protótipo com o projeto ola-rust aberto: no alto, o nome do projeto com o tipo Cargo e, à direita, a configuração Cargo: debug; a árvore com src, .kinein, target, Cargo.lock e Cargo.toml; o main.rs no editor](./capturas/projeto-criado.png)

_O projeto Cargo recém-criado. No alto à direita, a configuração de execução mostra Cargo: debug._

Os dois arquivos principais são:

- `Cargo.toml`: o nome, a versão e, mais tarde, as dependências do projeto.
- `src/main.rs`: o programa, que imprime `Hello, world!`.

## Execute

Clique no **▶**, no alto à direita.

No Rust, o **▶** roda `cargo run`, que compila o que mudou e executa em seguida. A aba mostra as duas coisas:

![O Terminal com a aba cargo run marcada com ✓: as linhas Compiling ola-rust, Finished e Running target/debug/ola-rust, e a saída Hello, world!](./capturas/primeira-execucao.png)

_Compiling, Finished e Running são do Cargo; a última linha é o programa._

O Cargo guarda os arquivos de compilação em `target`. O `Cargo.lock` registra as versões exatas das dependências resolvidas; ele é gerado pelo Cargo ao preparar o projeto para compilação.

## Mude o código e rode de novo

No `main.rs`, troque `Hello, world!` por `Olá, Rust!`:

```rust
    println!("Olá, Rust!");
```

Salve com <kbd>Ctrl</kbd>+<kbd>S</kbd> e clique no **▶** de novo. Não precisa compilar antes: o `cargo run` percebe a mudança e compila sozinho.

![A aba cargo run com ✓ depois da segunda execução: o Cargo compila de novo e o programa imprime Olá, Rust!](./capturas/executado.png)

_A mesma aba recebe a segunda execução, que já mostra o texto novo._

Pelo terminal, o mesmo comando faz o mesmo:

```bash
cd ~/projetos/ola-rust
cargo run
```

A última linha é `Olá, Rust!`.

## Confira o que aprendeu

Sem reler as etapas, responda:

1. Depois de mudar o texto e apertar ▶, o Rust deve recompilar?
2. Qual arquivo descreve o projeto?
3. Onde fica o código inicial?

<details>
<summary>Conferir seu raciocínio</summary>

A execução usa cargo run, que compila o que mudou antes de executar. Cargo.toml descreve o projeto; src/main.rs contém o programa inicial.

</details>

## Continue em Rust

O `ola-rust` já executa uma mensagem. Na [próxima etapa](../../../estudos/rust/primeiros-passos/), você continua no mesmo `src/main.rs` e faz o programa calcular temperaturas. O Cargo e o botão ▶ continuam sendo o caminho para executar.
