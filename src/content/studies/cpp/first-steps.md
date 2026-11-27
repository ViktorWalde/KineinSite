---
title: "C++ basics: from a number to a result"
summary: "Keep working on the ola-kinein project: replace the message with a temperature calculation, run it and see how the result changes."
language: "C++"
standard: "C++20"
platform: "Arch Linux x86_64"
toolchain: "GCC 16.2.1"
lastTested: 2026-10-08
status: verified
source: "cpp/primeiros-passos"
sourceSha256: "71a738b17789b8973b42b77b4bd89ac6697500a9fa33801327e04289873f3792"
translatedAt: 2026-11-26
---

## Your goal

Your `ola-kinein` already shows a message in the terminal. Now it will calculate the average of two temperatures: 21 and 23 °C. The values are made up for the exercise; you can do everything on your computer, without a sensor.

Keep the project open in Vectis. If you haven't created it yet, follow the [first C++ project](../../../learn/ide/first-cpp-project/). You can also do this exercise with just a terminal and a C++ compiler.

## Think before you run it

What should the average of 21 and 23 be? Work it out without looking at the output: add the two values and divide by two. This prediction helps you check that the program does what you intended.

## 1. Write a small program

In the same `ola-kinein` project, open `src/main.cpp`. Replace its contents with the program below and save. The `CMakeLists.txt` from the first tutorial still works; you only change the C++ code.

If you are following along in the terminal, create a `main.cpp` in an exercise folder.

```cpp
#include <iomanip>
#include <iostream>

int main() {
    const double first = 21.0;
    const double second = 23.0;
    const double average = (first + second) / 2.0;

    std::cout << std::fixed << std::setprecision(2);
    std::cout << "average: " << average << " C\n";
}
```

## 2. Run it and check

**In Vectis 0.3.5:**

1. Save `src/main.cpp` with <kbd>Ctrl</kbd>+<kbd>S</kbd>.
2. Build with <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> and wait for the **Build** panel to report success.
3. Keep a terminal open with <kbd>Alt</kbd>+<kbd>F12</kbd> and click **▶**. The output appears in the `ola-kinein` run tab.

**From the terminal:** go to the folder that contains `main.cpp` (`src/`, if you are using the tutorial project) and run:

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic -Werror main.cpp -o average
./average
```

The output must be exactly:

```text
average: 22.00 C
```

In the terminal command, the first line creates an executable called `average` and the second runs it. In the IDE, the project is still called `ola-kinein`. Either way, save and build again whenever you change the code.

## 3. Understand what you just did

Execution starts in `main`. `double` stores numbers with a fractional part; `const` prevents these variables from changing after they are initialized. The parentheses add the readings before the division. `std::cout` writes the output. `std::fixed` with `std::setprecision(2)` shows two decimal places; `\n` ends the line. The two decimal places change the presentation, not the precision of the calculation.

Does the result match your prediction? If not, check the parentheses and the numbers. The unit `C` is only output text; the program does not convert units.

## 4. Change one thing and test

Replace only `23.0` with `24.0`. Before running, work out the new result. Save, build and run: the output should change to `average: 22.50 C`.

Now replace that second value with `20.0`. You should get `average: 20.50 C`. Changing one input at a time makes the effect easier to understand. In the IDE, keep using the same cycle: save, build and run.

## Check without copying

1. Why is the sum in parentheses?
2. What changes if you set the second value to `25.0`?
3. How do you know you are running the file you just saved?

<details>
<summary>Check your reasoning</summary>

The sum has to happen before the division. With 21 and 25, the average is 23, shown as `average: 23.00 C`. Save, wait for the build to finish without errors and run again. In the terminal, run the `average` file you just created; in the IDE, use the ▶ of the `ola-kinein` project.

</details>

## If something goes wrong

- **Command not found:** check that the compiler is installed and available in the terminal.
- **File not found:** check the file name and folder.
- **Different result:** check that you saved and rebuilt the code and changed only the value indicated.

## Continue with more temperatures

Your program now calculates with two values. In the [next step](../local-telemetry/), the same `src/main.cpp` works with a list of readings and with a sensor that has no data yet. The project and the IDE build commands stay the same.

## Go further

The features used here are in the [WG21 public draft of C++20, at [basic.start.main], [expr.mul] and [std.manip]](https://open-std.org/JTC1/SC22/WG21/docs/papers/2020/n4861.pdf). The project created by Vectis uses C++23, which also accepts this example.
