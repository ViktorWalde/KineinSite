---
title: "First Python project"
summary: "Create a Python project with the prototype, give it its own environment (.venv) with uv, run it and run the tests with pytest."
order: 5
minutes: 15
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
source: "ide/primeiro-projeto-python"
sourceSha256: "db4f87eb4e394c79e287ee370f40cb5547c4bcf96464682bf562587c6d1cef6e"
translatedAt: 2026-11-26
prerequisites:
  - "The prototype installed with the Install and open guide."
  - "Administrator permission (sudo) to install packages."
references:
  - "https://docs.astral.sh/uv/"
  - "https://docs.basedpyright.com/"
  - "https://docs.pytest.org/"
---

> **Your goal:** run a project in its own environment and see a test pass.
>
> **Think before you continue:** which Python should pytest be installed in?

Fedora already comes with Python 3. In this chapter you install what Kinein Vectis uses around it, create a project, give it its own environment and run the program and the tests.

The prototype interface is in Portuguese, so labels appear here exactly as on screen, with a translation where it helps.

## Install what is missing

The IDE uses **uv** to create each project's environment and install packages in it. On Fedora, it is in the package manager:

```bash
sudo dnf install uv
```

On Ubuntu and Debian, install it with `pipx`, which installs programs written in Python without mixing them with the system Python:

```bash
sudo apt install pipx
pipx install uv
```

Then install **basedpyright**, the Python language server, which gives the IDE completion and warnings. `uv tool` installs programs in your home folder, without `sudo`:

```bash
uv tool install basedpyright
```

Check:

```bash
python3 --version
uv --version
basedpyright --version
```

Each line shows a version. In this run, `Python 3.15.2` and `uv 0.13.7` appeared. If the terminal can't find `basedpyright`, run `uv tool update-shell` and open a new terminal.

If the IDE was already open, close it and open it again so it finds the new tools.

## Create the project

On the home screen, click **Criar projeto** (create project), choose **Python** and type `ola-python` in **Nome do projeto** (project name). If the **Será criado em** (will be created in) line does not end in `projetos/ola-python`, use **Alterar local…** (change location) to choose the `projetos` folder, as in the C++ chapter:

![The Criar projeto dialog with Python selected, the description pyproject.toml — PEP 621, pytest e ruff; o .venv é um clique depois, the name ola-python, the location ending in projetos/ola-python and the preview with pyproject.toml, main.py, the ola_python package, tests/test_main.py, .gitignore and README.md](../../../aprender/ide/primeiro-projeto-python/capturas/novo-projeto.png)

_The IDE generates the Python project itself._

Click **Criar projeto**. The project comes with:

- `main.py`: the program, which **▶** runs.
- `ola_python/`: the package with the `greet` function, which `main.py` uses.
- `tests/test_main.py`: a test for that function.
- `pyproject.toml`: the project name and version, pytest as a development tool and the pytest and Ruff rules.

## Give the project its own environment

Open `main.py`. At the top, next to the project name, the IDE shows which Python the project is using, and the **Project Health** strip warns you:

![The header with the sistema · 3.15.2 selector and a warning sign, and the Project Health strip: the project uses the SYSTEM Python: create its own environment (.venv) with uv, with the button Criar .venv com uv](../../../aprender/ide/primeiro-projeto-python/capturas/python-sistema.png)

_Without its own environment, the IDE uses the system Python and warns you._

The warning has a reason: installing packages into the system Python can break Fedora's own programs. Each project should have its own environment, the `.venv` folder. Click **Criar .venv com uv** (create .venv with uv). The IDE runs `uv venv .venv`, and the job appears in the **Jobs** tab:

![The Jobs tab with Indexar o projeto, Criar ambiente Python (uv venv .venv) successful and Reler o contexto de compilador](../../../aprender/ide/primeiro-projeto-python/capturas/venv-job.png)

_The command the IDE ran is recorded in Jobs._

Then the selector shows the project environment, with no warning:

![The header with the ola-python project and the .venv · 3.15.2 selector](../../../aprender/ide/primeiro-projeto-python/capturas/python-venv.png)

_Now the project uses the Python from .venv._

## Run

Click **▶**. The IDE runs `main.py` with the Python from `.venv`, in a Terminal tab:

![The Terminal with the python 'main.py' tab marked with ✓ and the output Olá, mundo!](../../../aprender/ide/primeiro-projeto-python/capturas/executado.png)

_The run tab carries the command in its name._

The orange **▶** that appears next to `main.py` in the tree does the same. The program greets in Portuguese: `Olá, mundo!` means "Hello, world!".

## Run the tests

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F9</kbd>, or click the hammer and choose **Testes** (tests). The first time, the IDE explains why it didn't run and what the command is:

![The Testes tab with the message não rodou: pytest ausente: instale-o NO ambiente do projeto, suggesting uv add --dev pytest or .venv/bin/python -m pip install pytest, and below the command .venv/bin/python -m pytest -v with No module named pytest](../../../aprender/ide/primeiro-projeto-python/capturas/testes-sem-pytest.png)

_pytest has to be in the project environment, not in the system._

The message ("did not run: pytest missing: install it IN the project environment") suggests two commands. `uv add --dev pytest` also records pytest in `pyproject.toml`. The second one doesn't work here: the `.venv` created by uv doesn't include `pip`.

Install pytest in `.venv` with uv. Inside the project folder, `uv pip` finds `.venv` on its own:

```bash
cd ~/projetos/ola-python
uv pip install pytest
```

Run the tests again (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F9</kbd>):

![The Testes 1/1 tab after installing pytest: passou: 1, falhou: 0, ignorado: 0, the case tests/test_main.py::test_greet in green and, below, the start of the pytest output](../../../aprender/ide/primeiro-projeto-python/capturas/testes.png)

_The tab shows each case with its result, and the count also appears in the tab name._

From the terminal, the same test:

```bash
cd ~/projetos/ola-python
.venv/bin/python -m pytest
```

The summary ends with `1 passed`.

## Check what you learned

Without rereading the steps, answer:

1. Which Python should pytest be installed in?
2. How do you check that the IDE recognized .venv?
3. What do you do if the IDE says pytest is missing?

<details>
<summary>Check your reasoning</summary>

Install pytest in the project's .venv, with `uv pip install pytest` inside the project folder. The selector next to the project name shows `.venv` when the IDE recognizes the environment. After installing, run the tests again and read the result of each case.

</details>

## Keep going in Python

With `ola-python` ready, move on to the [temperature calculation](../../../studies/python/first-steps/). You will change only `main.py`, keeping the virtual environment and the project's test files.
