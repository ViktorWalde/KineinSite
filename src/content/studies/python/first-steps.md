---
title: "Python basics: from a number to a result"
summary: "Keep working on ola-python: calculate the average of two temperatures in main.py and check the result in the same virtual environment."
language: "Python"
standard: "Python 3"
platform: "Arch Linux x86_64"
toolchain: "Python 3.14.7"
lastTested: 2026-10-08
status: verified
source: "python/primeiros-passos"
sourceSha256: "2982c2f7ac79fbabc491a518c3f636a3c4aac6313635f1af3ce89d897be991d1"
translatedAt: 2026-11-26
---

## Your goal

`ola-python` already runs a script. Now it will calculate the average of 21 and 23 °C. The values are made up for the exercise; you can do everything on your computer, without a sensor.

Keep the project open in Vectis. If you haven't set it up yet, follow the [first Python project](../../../learn/ide/first-python-project/). You can also follow along with just a terminal and Python 3.

## Think before you run it

What should the average of 21 and 23 be? Work it out without looking at the output: add the two values and divide by two. This prediction helps you check that the program does what you intended.

## 1. Write a small program

In the `ola-python` project, replace only the contents of `main.py` with the program below. Keep `ola_python/`, `tests/` and `.venv/`: the test of the `saudacao` function stays separate from this calculation.

If you are following along without the IDE, create a `main.py` in an exercise folder.

```python
first = 21.0
second = 23.0
average = (first + second) / 2.0

print(f"average: {average:.2f} C")
```

## 2. Run it and check

**In Vectis 0.3.5:** save with <kbd>Ctrl</kbd>+<kbd>S</kbd>, keep a terminal open (<kbd>Alt</kbd>+<kbd>F12</kbd>) and click **▶**. The project uses the Python from the `.venv` set up in the tutorial.

**In the project terminal:**

```sh
.venv/bin/python main.py
```

**If you created a standalone file:** in the folder of `main.py`, run:

```sh
python3 main.py
```

The output must be exactly:

```text
average: 22.00 C
```

Python reads the file you name and runs the program. When you change the code, save and repeat the command.

## 3. Understand what you just did

The assignments bind the names `first`, `second` and `average` to values. Numbers with a decimal point have the type `float`. The parentheses make the sum happen before the division. `print` writes a line; the `f` prefix lets you put expressions inside the text. `{average:.2f}` shows the result with two decimal places.

Does the result match your prediction? If not, check the parentheses and the numbers. The unit `C` is only output text; the program does not convert units.

## 4. Change one thing and test

Replace only `23.0` with `24.0`. Before running, work out the new result. Save and run: the output should change to `average: 22.50 C`.

Now replace that second value with `20.0`. You should get `average: 20.50 C`. Changing one input at a time makes the effect easier to understand.

## Check without copying

1. Why is the sum in parentheses?
2. What changes if you set the second value to `25.0`?
3. How do you know you are running the file you just saved?

<details>
<summary>Check your reasoning</summary>

The sum has to happen before the division. With 21 and 25, the average is 23, shown as `average: 23.00 C`. Save and run `main.py` again, with ▶, with the Python from `.venv` or with the standalone file command.

</details>

## If something goes wrong

- **Command not found:** check that `python3` is installed.
- **File not found:** check the file name and folder.
- **Different result:** check that you saved the code and changed only the value indicated.

## Keep practicing

Pick two other values and check the math before running. You stay in the same `main.py`. The tests created in the first tutorial check the `saudacao` function; they don't check this average calculation yet.

## Go further

The [official Python tutorial, in the section on numbers and text](https://docs.python.org/3/tutorial/introduction.html), goes deeper into the operations used here. After this exercise, explore decisions and repetition to work with more values.
