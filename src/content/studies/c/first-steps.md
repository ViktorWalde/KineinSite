---
title: "C basics: from a number to a result"
summary: "Calculate the average of two temperatures, check the output and make a small change. A first exercise with no hardware or external libraries."
language: "C"
standard: "C11"
platform: "Arch Linux x86_64"
toolchain: "GCC 16.2.1"
lastTested: 2026-10-08
status: verified
source: "c/primeiros-passos"
sourceSha256: "e649b4ce6e5b16335e8fb9319a2cedf062b463c7ca5f247b60d8b27603ca4e53"
translatedAt: 2026-11-26
---

## Your goal

When you finish, you will be able to store two numbers, calculate an average and show the result. The temperatures are made-up data for learning: 21 and 23 °C. This program does not read physical sensors.

You need a terminal and a C compiler. You don't need to install any libraries. If you are starting from scratch, read each step and run it before moving on.

## Think before you run it

What should the average of 21 and 23 be? Work it out without looking at the output: add the two values and divide by two. This prediction helps you check that the program does what you intended.

## 1. Write a small program

Create `main.c` and copy:

```c
#include <stdio.h>

int main(void) {
    const double first = 21.0;
    const double second = 23.0;
    const double average = (first + second) / 2.0;

    printf("average: %.2f C\n", average);
    return 0;
}
```

## 2. Run it and check

In the terminal, inside the file's folder:

```sh
gcc -std=c11 -Wall -Wextra -Wpedantic -Werror main.c -o average
./average
```

The output must be exactly:

```text
average: 22.00 C
```

The first line compiles the code and creates the `average` executable. The second runs that file. When you change the code, compile again before running.

## 3. Understand what you just did

`#include <stdio.h>` lets you use `printf`, which writes to the program's output. `double` stores numbers with a fractional part. `const` prevents these variables from changing after they are initialized. `int main(void)` is the entry function, with no arguments; `return 0` reports a successful finish. In `printf`, `%.2f` shows two decimal places and `\n` ends the line.

Does the result match your prediction? If not, check the parentheses and the numbers. The unit `C` is only output text; the program does not convert units.

## 4. Change one thing and test

Replace only `23.0` with `24.0`. Before running, work out the new result. Save, compile and run: the output should change to `average: 22.50 C`.

Now replace that second value with `20.0`. You should get `average: 20.50 C`. Changing one input at a time makes the effect easier to understand.

## Check without copying

1. Why is the sum in parentheses?
2. What changes if you set the second value to `25.0`?
3. How do you know you are running the file you just saved?

<details>
<summary>Check your reasoning</summary>

The sum has to happen before the division. With 21 and 25, the average is 23, shown as `average: 23.00 C`. Save, compile again without errors and run the `average` file created in the same folder.

</details>

## If something goes wrong

- **Command not found:** check that the compiler is installed and available in the terminal.
- **File not found:** check the file name and folder.
- **Different result:** check that you saved and recompiled the code and changed only the value indicated.

## Take it to Vectis

You can open the folder in the IDE and use the built-in terminal with **Alt+F12** to run the commands above. This study was verified with the compiler in the terminal; it is not a test of creating a C project through the interface.

## Go further

This is an original text. The technical reference is the [WG14 public draft of C11, sections 5.1.2.2.1, 6.5.5 and 7.21.6.1](https://open-std.org/JTC1/SC22/WG14/www/docs/n1570.pdf). The next step is to understand decisions and repetition; leave device integration for after you are comfortable with the write, run and check cycle.
