---
title: "Primeiro projeto em Python"
summary: "Crie um projeto Python pelo protótipo, dê a ele um ambiente próprio (.venv) com o uv, execute e rode os testes com o pytest."
order: 5
minutes: 15
ideVersion: "0.4.1-dev"
platform: "Fedora Linux 45 x86_64, X11 (Xvfb)"
lastTested: 2026-11-26
status: verified
prerequisites:
  - "O protótipo instalado pelo guia Instalar e abrir."
  - "Permissão de administrador (sudo) para instalar pacotes."
references:
  - "https://docs.astral.sh/uv/"
  - "https://docs.basedpyright.com/"
  - "https://docs.pytest.org/"
---

> **Seu objetivo:** executar um projeto no seu ambiente próprio e conferir um teste passando.
>
> **Pense antes de seguir:** Em qual Python o pytest deve ser instalado?

O Fedora já vem com o Python 3. Neste capítulo você instala o que a Kinein Vectis usa em volta dele, cria um projeto, dá a ele um ambiente próprio e roda o programa e os testes.

## Instale o que falta

A IDE usa o **uv** para criar o ambiente de cada projeto e instalar pacotes nele. No Fedora, ele está no gerenciador de pacotes:

```bash
sudo dnf install uv
```

No Ubuntu e no Debian, instale pelo `pipx`, que instala programas escritos em Python sem misturá-los com o Python do sistema:

```bash
sudo apt install pipx
pipx install uv
```

Depois, instale o **basedpyright**, o servidor de linguagem do Python, que dá o autocompletar e os avisos da IDE. O `uv tool` instala programas na sua pasta pessoal, sem `sudo`:

```bash
uv tool install basedpyright
```

Confira:

```bash
python3 --version
uv --version
basedpyright --version
```

Cada linha mostra uma versão. Nesta reprodução, apareceram `Python 3.15.2` e `uv 0.13.7`. Se o terminal não encontrar o `basedpyright`, rode `uv tool update-shell` e abra um terminal novo.

Se a IDE já estava aberta, feche e abra de novo para ela encontrar as ferramentas novas.

## Crie o projeto

Na tela inicial, clique em **Criar projeto**, escolha **Python** e digite `ola-python` em **Nome do projeto**. Se a linha **Será criado em** não terminar em `projetos/ola-python`, use **Alterar local…** para escolher a pasta `projetos`, como no capítulo de C++:

![A caixa Criar projeto com Python marcado, a descrição pyproject.toml — PEP 621, pytest e ruff; o .venv é um clique depois, o nome ola-python, o local terminando em projetos/ola-python e a prévia com pyproject.toml, main.py, o pacote ola_python, tests/test_main.py, .gitignore e README.md](./capturas/novo-projeto.png)

_O projeto Python é gerado pela própria IDE._

Clique em **Criar projeto**. O projeto vem com:

- `main.py`: o programa, que o **▶** executa.
- `ola_python/`: o pacote com a função `greet`, que o `main.py` usa.
- `tests/test_main.py`: um teste para essa função.
- `pyproject.toml`: o nome e a versão do projeto, o pytest como ferramenta de desenvolvimento e as regras do pytest e do Ruff.

## Dê ao projeto um ambiente próprio

Abra o `main.py`. No alto, ao lado do nome do projeto, a IDE mostra qual Python o projeto está usando, e a faixa **Project Health** avisa:

![O cabeçalho com o seletor sistema · 3.15.2 e um sinal de aviso, e a faixa Project Health: o projeto usa o Python do SISTEMA: crie um ambiente próprio (.venv) com o uv, com o botão Criar .venv com uv](./capturas/python-sistema.png)

_Sem ambiente próprio, a IDE usa o Python do sistema e avisa._

O aviso tem motivo: instalar pacotes no Python do sistema pode quebrar programas do próprio Fedora. Cada projeto deve ter o seu ambiente, a pasta `.venv`. Clique em **Criar .venv com uv**. A IDE roda `uv venv .venv`, e o trabalho aparece na aba **Jobs**:

![A aba Jobs com Indexar o projeto, Criar ambiente Python (uv venv .venv) com sucesso e Reler o contexto de compilador](./capturas/venv-job.png)

_O comando que a IDE rodou fica registrado no Jobs._

Em seguida, o seletor passa a mostrar o ambiente do projeto, sem aviso:

![O cabeçalho com o projeto ola-python e o seletor .venv · 3.15.2](./capturas/python-venv.png)

_Agora o projeto usa o Python do .venv._

## Execute

Clique no **▶**. A IDE roda o `main.py` com o Python do `.venv`, numa aba do Terminal:

![O Terminal com a aba python 'main.py' marcada com ✓ e a saída Olá, mundo!](./capturas/executado.png)

_A aba da execução leva o comando no nome._

O **▶** laranja que aparece ao lado do `main.py` na árvore faz o mesmo.

## Rode os testes

Aperte <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F9</kbd>, ou clique no martelo e escolha **Testes**. Na primeira vez, a IDE explica por que não rodou e qual é o comando:

![A aba Testes com a mensagem não rodou: pytest ausente: instale-o NO ambiente do projeto, sugerindo uv add --dev pytest ou .venv/bin/python -m pip install pytest, e embaixo o comando .venv/bin/python -m pytest -v com No module named pytest](./capturas/testes-sem-pytest.png)

_O pytest precisa estar no ambiente do projeto, não no sistema._

A mensagem sugere dois comandos. O `uv add --dev pytest` também registra o pytest no `pyproject.toml`. O segundo não serve aqui: o `.venv` criado pelo uv não traz o `pip`.

Instale o pytest no `.venv` com o uv. Dentro da pasta do projeto, o `uv pip` encontra o `.venv` sozinho:

```bash
cd ~/projetos/ola-python
uv pip install pytest
```

Rode os testes de novo (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F9</kbd>):

![A aba Testes 1/1 depois de instalar o pytest: passou: 1, falhou: 0, ignorado: 0, o caso tests/test_main.py::test_greet em verde e, embaixo, o início da saída do pytest](./capturas/testes.png)

_A aba mostra cada caso com o resultado, e a contagem aparece também no nome da aba._

Pelo terminal, o mesmo teste:

```bash
cd ~/projetos/ola-python
.venv/bin/python -m pytest
```

O resumo termina com `1 passed`.

## Confira o que aprendeu

Sem reler as etapas, responda:

1. Em qual Python o pytest deve ser instalado?
2. Como conferir se a IDE reconheceu o .venv?
3. O que fazer se a IDE disser que o pytest está ausente?

<details>
<summary>Conferir seu raciocínio</summary>

Instale o pytest no .venv do projeto, com `uv pip install pytest` dentro da pasta do projeto. O seletor ao lado do nome do projeto mostra `.venv` quando a IDE reconhece o ambiente. Depois de instalar, rode os testes de novo e leia o resultado de cada caso.

</details>

## Continue em Python

Com o `ola-python` preparado, siga para o [cálculo de temperaturas](../../../estudos/python/primeiros-passos/). Você vai mudar apenas o `main.py`, mantendo o ambiente virtual e os arquivos de teste do projeto.
