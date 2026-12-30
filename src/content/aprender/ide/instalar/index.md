---
title: "Instalar e abrir o protótipo da Kinein Vectis"
summary: "Baixe o protótipo 0.4, confira se o arquivo chegou íntegro, instale o atalho e o comando kinein-dev e abra a IDE pela primeira vez."
order: 1
minutes: 10
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
prerequisites:
  - "Linux x86_64 com glibc 2.36 ou mais nova."
  - "Uma sessão gráfica Wayland ou X11."
  - "curl e unzip para baixar e descompactar pelo terminal. Pelo navegador e pelo gerenciador de arquivos também dá."
references:
  - "https://github.com/ViktorWalde/KineinVectis/releases/tag/prototype-0.4.1-dev"
  - "https://github.com/ViktorWalde/KineinVectis#readme"
---

> **Seu objetivo:** conferir o pacote e abrir o protótipo a partir da sua pasta pessoal, sem precisar de sudo.
>
> **Pense antes de seguir:** Qual é a diferença entre baixar um AppImage e torná-lo executável?

Este guia instala o **protótipo legado 0.4**: um build de desenvolvimento da antiga interface Qt sobre o antigo core em Rust. Ele não é o estado atual da IDE — que agora avança no protótipo v0.1 em Kotlin, JDK 25 e Compose Desktop — e não receberá correções.

O protótipo é distribuído como um **AppImage**: um único arquivo executável que já traz a interface, o core e o Qt. Não há instalação de pacote nem `sudo`. Compiladores e ferramentas dos seus projetos continuam vindo do sistema.

## Confira o computador

Abra um terminal e rode:

```bash
uname -m
ldd --version | head -n 1
```

A primeira linha precisa ser `x86_64`. A segunda mostra a versão da glibc, que precisa ser 2.36 ou mais nova. No Fedora Linux 45, por exemplo, aparece `ldd (GNU libc) 2.44`.

## Baixe o pacote

O pacote `Prototipo0.4.zip` traz a pasta `dist` com o AppImage, o arquivo de verificação e o instalador. Guarde-o numa pasta permanente, e não em Downloads: o atalho vai apontar para esse lugar.

```bash
mkdir -p ~/Applications/KineinVectis-0.4
cd ~/Applications/KineinVectis-0.4
curl -LO https://github.com/ViktorWalde/KineinVectis/releases/download/prototype-0.4.1-dev/Prototipo0.4.zip
unzip -o Prototipo0.4.zip
```

O `unzip` lista os arquivos extraídos para `~/Applications/KineinVectis-0.4/dist/`. Se preferir o navegador, baixe o `Prototipo0.4.zip` pelo painel desta página e extraia no mesmo lugar.

## Confira se o arquivo chegou íntegro

O arquivo `.sha256` guarda a impressão digital do AppImage. Compare as duas antes de executar qualquer coisa:

```bash
cd ~/Applications/KineinVectis-0.4/dist
sha256sum -c Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage.sha256
```

Só continue se a resposta for:

```text
Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage: OK
```

> Se aparecer `FAILED`, não execute o arquivo. Apague a pasta, baixe de novo e repita a verificação.

## Instale o atalho e o comando kinein-dev

O instalador cria o item **Kinein Vectis (desenvolvimento)** no menu de aplicativos e o comando `kinein-dev` para abrir pastas pelo terminal. Ele não usa `sudo` e só escreve na sua pasta pessoal.

```bash
cd ~/Applications/KineinVectis-0.4/dist
chmod +x instalar-kinein-vectis.sh
./instalar-kinein-vectis.sh
```

A saída confirma o atalho e o comando. Ela mostra os caminhos completos da sua pasta pessoal; aqui, eles aparecem abreviados com `~`:

```text
==> usando a versão mais recente
~/Applications/KineinVectis-0.4/dist/Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage
==> atalho instalado/atualizado
~/.local/share/applications/io.github.viktorwalde.KineinVectis.Development.desktop
O menu agora abre: Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage
==> comando curto: ~/.local/bin/kinein-dev
    kinein-dev          abre a pasta atual
    kinein-dev <pasta>  abre outra pasta
```

Se a pasta `~/.local/bin` ainda não estiver no seu `PATH`, como numa conta recém-criada, o instalador acrescenta um aviso com a linha a usar.

Confira se o comando responde:

```bash
kinein-dev --version
```

A resposta é `kinein-vectis 0.4.1-dev.h4b2b4m`. Se o terminal disser que não encontrou o comando, abra um terminal novo. Se continuar, acrescente ao `PATH` a linha que o instalador mostrou: `export PATH="$HOME/.local/bin:$PATH"`.

## Abra a IDE

Procure **Kinein Vectis (desenvolvimento)** no menu de aplicativos e abra. Sem um projeto escolhido, o protótipo começa pela tela inicial:

![Tela inicial do protótipo da Kinein Vectis: a identificação do build 0.4.1-dev, o título “Do código à placa, no mesmo lugar.”, os botões Criar projeto, Abrir projeto e Configurações e a lista de projetos recentes, ainda vazia](./capturas/tela-inicial.png)

_A tela inicial do protótipo, aberta pela primeira vez._

Ela tem duas partes:

- **Os três botões**: **Criar projeto** (C/C++, Rust, Python ou uma pasta vazia), **Abrir projeto** para uma pasta que já existe e **Configurações**, com fonte, salvamento automático e rigor do build.
- **Projetos recentes**: os projetos que você abrir aparecem aqui, para voltar com um clique.

O topo da tela identifica o build como “beta público 0.4.1-dev”. O rótulo vem do antigo core: este download é o protótipo, não uma versão pública da IDE atual.

Pelo terminal, `kinein-dev` abre a pasta em que você está, e `kinein-dev ~/projetos/meu-projeto` abre outra.

> **Se algo der errado.** Erro de FUSE ao abrir: rode `APPIMAGE_EXTRACT_AND_RUN=1 ./Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage`, que dispensa a montagem. `Permission denied`: rode `chmod +x Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage` e confira se a pasta não está numa partição montada com `noexec`.

## Confira o que aprendeu

Sem reler as etapas, responda:

1. Qual é a diferença entre baixar um AppImage e torná-lo executável?
2. Qual comando confirma a integridade do download?
3. Por que os compiladores ainda precisam estar no sistema?

<details>
<summary>Conferir seu raciocínio</summary>

`chmod +x` permite executar o arquivo; não verifica sua integridade. `sha256sum -c Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage.sha256` confere os bytes contra o arquivo de verificação do pacote. O AppImage inclui a IDE, mas as ferramentas dos seus projetos vêm do sistema.

</details>
