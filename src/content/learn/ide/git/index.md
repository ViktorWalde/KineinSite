---
title: "Git"
summary: "Turn the project into a repository, make the first commit from the Git window, see what changed and look at the history."
order: 7
minutes: 15
ideVersion: "0.3.5"
platform: "Ubuntu 24.04 x86_64, X11 (Xvfb)"
lastTested: 2026-10-02
status: verified
source: "ide/git"
sourceSha256: "c04bc5ddc90c3bd43f0f8b404b646056bf42d52f0ed8fa8fbaac7ea7015f9740"
translatedAt: 2026-11-26
prerequisites:
  - "The ola-kinein project, created in First C++ project."
  - "Administrator permission (sudo) to install Git."
references:
  - "https://github.com/ViktorWalde/KineinVectis/blob/v0.3.5/DocsPublic/manual.md"
  - "https://git-scm.com/book/en/v2"
---

> **Your goal:** keep two versions of the project and explain the difference between them.
>
> **Think before you continue:** does a commit send the project to GitHub automatically?

Git keeps versions of the project: each **commit** is a snapshot of the files, with a message saying what changed. Kinein Vectis shows the Git state in the tree, in the editor and in a window of its own. In this chapter, `ola-kinein` becomes a repository.

The interface is in Portuguese, so labels appear here exactly as on screen, with a translation where it helps.

The screenshots use the message program from the first project. If you have already moved on to temperatures, keep your code: you will change only one piece of output text. The number of files and the line numbers may be different.

## Install Git and say who you are

```bash
sudo apt install git
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

The first two settings go into each of your commits; use your own name and email. The third names the main branch of new repositories `main`. Check the installation:

```bash
git --version
```

## Create the repository

In the terminal:

```bash
cd ~/projetos/ola-kinein
git init
```

If this project already has a Git repository, keep using it and skip `git init`.

The answer starts with `Initialized empty Git repository`. In 0.3.5, the IDE doesn't show anything yet: it notices the new repository the next time a project file changes, which is what happens in the next step. To refresh right away, use **Git: Atualizar status** (refresh status) in <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>.

## Tell Git what to ignore

Before the first commit, decide what should **not** go into the repository. The project's `.gitignore` already ignores build folders, but in 0.3.5 it is missing the `.kinein` folder, where the IDE keeps the build and its own data. Without that line, the first commit would take the executable and hundreds of generated files.

Open `.gitignore` in the tree and add the line `/.kinein/` at the end. Save with <kbd>Ctrl</kbd>+<kbd>S</kbd>:

![The .gitignore open in the editor with four lines: /build/, /.cache/, /compile_commands.json and the new /.kinein/](../../../aprender/ide/git/capturas/gitignore.png)

_The fourth line is the one you added._

When you save, the IDE starts showing the repository:

![The header with the main branch and the number 5 next to it; in the tree, the project files in green and the new .git folder in gray](../../../aprender/ide/git/capturas/repositorio.png)

_Green in the tree: new files that Git doesn't keep yet. The 5 counts the changes._

## Make the first commit

Click the branch name, **main** in this example, in the header. The Git window opens in place of the tree, on the **Commit** tab, with the list of what changed. Check the files you want to keep, write the message below and click **Commit**. The number on the button counts the checked files; in this screenshot, there are five:

![The Git window with the five files checked, the message Primeiro commit and the Commit (5) button; above the message, in red, git diff falhou: fatal: bad revision 'HEAD'](../../../aprender/ide/git/capturas/primeiro-commit.png)

_Only what is checked goes into the commit._

> **The red warning before the first commit.** In 0.3.5, a repository with no commits yet shows `git diff falhou: fatal: bad revision 'HEAD'` ("git diff failed"). It only happens because there is no commit to compare with yet; the commit works normally.

After the commit, the list is empty and the number disappears from the header.

## Change, compare and commit again

The Git window takes the place of the tree. To open `main.cpp`, use <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>, as in the Search and shortcuts guide. Choose the change that matches your program:

- **Message program:** replace the quoted text with `Olá, Git!`.
- **Temperature calculation:** replace only the label `average: ` with `Calculated average: `. Keep the calculation and the rest of the output.

Save. The screenshot shows the change in the message program:

![main.cpp with line 5 changed and a blue bar in the gutter next to it; the header shows main with 1 change and the Git window lists main.cpp in blue](../../../aprender/ide/git/capturas/modificado.png)

_Blue: file and line changed since the last commit._

Click the file name in the Git window to see exactly what changed:

![The diff of main.cpp: the old line in red, with the minus sign, and the new one in green, with the plus sign](../../../aprender/ide/git/capturas/diff.png)

_Red went out, green came in. Esc returns to the editor._

Press <kbd>Esc</kbd>, check `main.cpp`, write `Change the message` and click **Commit**. With only that file checked, the button shows **Commit (1)**.

## Look at the history

In the Git window, the **Log** tab lists the commits, from newest to oldest:

![The Log tab with the two commits, each with its short identifier and age: Muda a mensagem, with the main badge, and Primeiro commit](../../../aprender/ide/git/capturas/log.png)

_The main badge marks where the branch is now._

Click a commit to see, in the editor, who made it, which files changed and what changed in each:

![The details of the Muda a mensagem commit: the author, the table with src/main.cpp, one line added and one removed, and the patch](../../../aprender/ide/git/capturas/commit.png)

_The details of the last commit._

From the terminal, the same history:

```bash
cd ~/projetos/ola-kinein
git log --oneline
```

The two new commits appear at the top, the most recent first. If the repository already had history, the earlier versions stay below them.

## Check what you learned

Without rereading the steps, answer:

1. Does a commit send the project to GitHub automatically?
2. Why ignore .kinein before the first commit?
3. What does the diff let you check before saving a version?

<details>
<summary>Check your reasoning</summary>

A commit keeps a version in the local repository; it does not push. Ignoring .kinein avoids storing the build and the IDE's local state. The diff shows the removed and added lines, so you can check what will go into the commit.

</details>
