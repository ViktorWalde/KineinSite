---
title: "Install and open the Kinein Vectis prototype"
summary: "Download the 0.4 prototype, check that the file arrived intact, install the shortcut and the kinein-dev command, and open the IDE for the first time."
order: 1
minutes: 10
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
source: "ide/instalar"
sourceSha256: "d59b4968d37784d1490c663534d30b8cbea4344cf5d4970b8a692de96b701822"
translatedAt: 2026-12-30
prerequisites:
  - "Linux x86_64 with glibc 2.36 or newer."
  - "A Wayland or X11 graphical session."
  - "curl and unzip to download and extract from the terminal. The browser and the file manager work too."
references:
  - "https://github.com/ViktorWalde/KineinVectis/releases/tag/prototype-0.4.1-dev"
  - "https://github.com/ViktorWalde/KineinVectis#readme"
---

> **Your goal:** check the package and open the prototype from your home folder, without needing sudo.
>
> **Think before you continue:** what is the difference between downloading an AppImage and making it executable?

This guide installs the **legacy 0.4 prototype**: a development build of the earlier Qt interface on top of the old Rust core. It is not the current state of the IDE — which is now advancing as a v0.1 prototype in Kotlin, JDK 25 and Compose Desktop — and it will not receive fixes.

The prototype is distributed as an **AppImage**: a single executable file that already contains the interface, the core and Qt. There is no package to install and no `sudo`. The compilers and tools for your projects still come from your system.

The installer and the IDE print their messages in Portuguese, so the terminal output below is shown exactly as it appears.

## Check your computer

Open a terminal and run:

```bash
uname -m
ldd --version | head -n 1
```

The first line must be `x86_64`. The second shows the glibc version, which must be 2.36 or newer. On Fedora Linux 45, for example, it shows `ldd (GNU libc) 2.44`.

## Download the package

The `Prototipo0.4.zip` package contains the `dist` folder with the AppImage, the checksum file and the installer. Keep it in a permanent folder, not in Downloads: the shortcut will point to that place.

```bash
mkdir -p ~/Applications/KineinVectis-0.4
cd ~/Applications/KineinVectis-0.4
curl -LO https://github.com/ViktorWalde/KineinVectis/releases/download/prototype-0.4.1-dev/Prototipo0.4.zip
unzip -o Prototipo0.4.zip
```

`unzip` lists the files extracted to `~/Applications/KineinVectis-0.4/dist/`. If you prefer the browser, download `Prototipo0.4.zip` from the panel on this page and extract it to the same place.

## Check that the file arrived intact

The `.sha256` file holds the AppImage's fingerprint. Compare the two before running anything:

```bash
cd ~/Applications/KineinVectis-0.4/dist
sha256sum -c Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage.sha256
```

Only continue if the answer is:

```text
Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage: OK
```

> If it says `FAILED`, do not run the file. Delete the folder, download it again and repeat the check.

## Install the shortcut and the kinein-dev command

The installer creates the **Kinein Vectis (desenvolvimento)** item in the application menu and the `kinein-dev` command to open folders from the terminal. It does not use `sudo` and only writes to your home folder.

```bash
cd ~/Applications/KineinVectis-0.4/dist
chmod +x instalar-kinein-vectis.sh
./instalar-kinein-vectis.sh
```

The output confirms the shortcut and the command. It shows the full paths of your home folder; here they are shortened with `~`:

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

If `~/.local/bin` is not in your `PATH` yet, as in a freshly created account, the installer adds a warning with the line to use.

Check that the command answers:

```bash
kinein-dev --version
```

The answer is `kinein-vectis 0.4.1-dev.h4b2b4m`. If the terminal cannot find the command, open a new terminal. If it still cannot, add the line the installer showed to your `PATH`: `export PATH="$HOME/.local/bin:$PATH"`.

## Open the IDE

Look for **Kinein Vectis (desenvolvimento)** in the application menu and open it. Without a project, the prototype starts on the home screen:

![Home screen of the Kinein Vectis prototype: the 0.4.1-dev build label, the title “Do código à placa, no mesmo lugar.”, the buttons Criar projeto, Abrir projeto and Configurações, and the list of recent projects, still empty](../../../aprender/ide/instalar/capturas/tela-inicial.png)

_The prototype's home screen, opened for the first time._

It has two parts:

- **The three buttons**: **Criar projeto** (create a C/C++, Rust or Python project, or an empty folder), **Abrir projeto** (open a folder that already exists) and **Configurações** (settings: font, autosave and build strictness).
- **Projetos recentes**: the projects you open appear here, so you can return with one click.

The top of the screen labels the build as “beta público 0.4.1-dev”. The label comes from the old core: this download is the prototype, not a public release of the current IDE.

From the terminal, `kinein-dev` opens the folder you are in, and `kinein-dev ~/projetos/my-project` opens another one.

> **If something goes wrong.** A FUSE error when opening: run `APPIMAGE_EXTRACT_AND_RUN=1 ./Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage`, which skips mounting. `Permission denied`: run `chmod +x Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage` and check that the folder is not on a partition mounted with `noexec`.

## Check what you learned

Without rereading the steps, answer:

1. What is the difference between downloading an AppImage and making it executable?
2. Which command confirms the integrity of the download?
3. Why do the compilers still need to be on the system?

<details>
<summary>Check your reasoning</summary>

`chmod +x` lets you run the file; it does not check its integrity. `sha256sum -c Kinein-Vectis-0.4.1-dev.h4b2b4m-x86_64.AppImage.sha256` checks the bytes against the package's checksum file. The AppImage contains the IDE, but the tools for your projects come from the system.

</details>
