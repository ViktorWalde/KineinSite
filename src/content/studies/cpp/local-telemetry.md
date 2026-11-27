---
title: "C++20: process local telemetry"
summary: "Grow the same C++ project into a list of temperatures. Calculate the average per sensor and handle missing readings."
language: "C++"
standard: "C++20"
platform: "Linux x86_64"
toolchain: "GCC 15.2.0"
lastTested: 2026-09-26
status: verified
source: "cpp/telemetria-local"
sourceSha256: "51109feea09aaca2cfd4c36bbce50b9e2d59dd277e9fbb2800ca74f015d3c57a"
translatedAt: 2026-11-26
---

## What you will build

A command-line program that receives simulated temperature readings from two sensors and shows the average of one of them. It is a first exercise in the **software layer of an IoT system**: organizing samples, selecting a device and handling missing data.

After the [average of two temperatures](../first-steps/), you will store several readings and choose which sensor to average. There are three C++ ideas to explore: a collection, a function and a result that may not exist.

Keep working in the `ola-kinein` project, in Vectis, with the tools from the first tutorial. You can also follow along in the terminal with `g++` and C++20 support. The samples are still made up: this step still runs entirely on your computer.

## Step 1: write the program

Open the same `src/main.cpp` and replace the previous calculation with the code below. Save before building. You stay in the same project and don't need to change `CMakeLists.txt`.

If you are using only the terminal, replace the contents of your `main.cpp`.

```cpp
#include <array>
#include <cstddef>
#include <iomanip>
#include <iostream>
#include <optional>
#include <span>
#include <string>
#include <string_view>

struct Reading {
  std::string sensor;
  int millicelsius;
};

std::optional<double> average_celsius(
    std::span<const Reading> readings,
    std::string_view sensor) {
  double sum = 0.0;
  std::size_t count = 0;

  for (const Reading& reading : readings) {
    if (reading.sensor == sensor) {
      sum += static_cast<double>(reading.millicelsius) / 1000.0;
      ++count;
    }
  }

  if (count == 0) {
    return std::nullopt;
  }

  return sum / static_cast<double>(count);
}

int main() {
  const std::array<Reading, 4> readings{{
      {"room", 21500},
      {"outdoor", 19100},
      {"room", 22000},
      {"room", 21750},
  }};

  std::cout << std::fixed << std::setprecision(2);

  for (std::string_view sensor : {"room", "yard"}) {
    const auto average = average_celsius(readings, sensor);
    if (average) {
      std::cout << sensor << ": " << *average << " C\n";
    } else {
      std::cout << sensor << ": no readings\n";
    }
  }
}
```

Each temperature is stored as an integer in thousandths of a degree Celsius: `21500` means `21.5 °C`. The conversion to `double` happens when the average is calculated.

## Step 2: build and check the result

**In Vectis 0.3.5:** save with <kbd>Ctrl</kbd>+<kbd>S</kbd>, build with <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> and wait for success in the **Build** panel. Keep a terminal open (<kbd>Alt</kbd>+<kbd>F12</kbd>) and run with **▶**, as in the previous step.

**From the terminal:** in the folder where you saved `main.cpp`, run:

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic -Werror main.cpp -o telemetry
./telemetry
```

Expected result:

```text
room: 21.75 C
yard: no readings
```

The three room readings add up to `65.25 °C`; divided by three, they give `21.75 °C`. The yard does not appear in the samples, so the program reports that there are no readings instead of dividing by zero.

If the compiler says it doesn't know `std::span`, check that it accepts `-std=c++20`. In GCC, that option selects the C++20 standard.

## Step 3: understand the modern C++ choices

- `std::array` holds a small, fixed set of samples in this exercise. In an application that collects samples dynamically, `std::vector` is a better choice.
- `std::string` stores each sensor's name with its reading. `std::string_view` receives the name used in the search without creating another string.
- `std::span<const Reading>` lets you walk through the samples without copying them. It is a **view**: the code that calls the function remains responsible for keeping the samples alive during the call.
- `std::optional<double>` represents an average that may not exist. The code only reads `*average` after checking that there is a value.

The ideas of explicit interfaces, objects that own their data and non-owning views are developed in the [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines). `std::span` became part of the library in C++20, according to the [WG21 committee documents](https://open-std.org/JTC1/SC22/WG21/docs/papers/2020/p2131r0.html). This text and the example were written for this guide; they don't reproduce the documentation of those sources.

## Step 4: make three small changes

1. Replace `"yard"` with `"outdoor"` in the final loop. The second line should now show `outdoor: 19.10 C`.
2. Add `{"room", 22500}` to the end of the samples and change the size from `std::array<Reading, 4>` to `std::array<Reading, 5>`. The room average should become `21.94 C` after rounding to two decimal places.
3. Remove or rename all `"room"` readings. The program should show `room: no readings`.

Rebuild and run after each change. If the result is different, check the sensor name, the number of elements in the `std::array` and the unit of each value.

## Next studies

You have reached the end of this path: your `ola-kinein` went from a message to a calculation with several readings. Before adding a device or a network, practice the exercises and check the output. This example does not yet handle invalid readings or the moment each sample was taken.

To keep going on your own, a good task is to write tests for `average_celsius` with CTest and to study how to validate input the program receives.

To go further, also see the [GCC documentation on language standards](https://gcc.gnu.org/onlinedocs/gcc/Standards.html) and the [official CMake and CTest testing tutorial](https://cmake.org/cmake/help/latest/guide/tutorial/Testing%20and%20CTest.html).
