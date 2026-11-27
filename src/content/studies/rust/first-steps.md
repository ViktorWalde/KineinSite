---
title: "Rust basics: from a number to a result"
summary: "Keep working on ola-rust: store two temperatures, calculate the average and run it with Cargo."
language: "Rust"
standard: "Rust 2024"
platform: "Arch Linux x86_64"
toolchain: "rustc 1.99.0"
lastTested: 2026-10-08
status: verified
source: "rust/primeiros-passos"
sourceSha256: "e505d4e162e3ce4f1338b528651d4fffce5c04e85e63db7c5b753dce97896498"
translatedAt: 2026-11-26
---

## Your goal

`ola-rust` already prints a message. Now it will calculate the average of 21 and 23 °C. The values are made up for the exercise; you can do everything on your computer, without a sensor.

Keep the project open in Vectis. If you haven't created it yet, follow the [first Rust project](../../../learn/ide/first-rust-project/). You can also follow along with just a terminal and Rust installed.

## Think before you run it

What should the average of 21 and 23 be? Work it out without looking at the output: add the two values and divide by two. This prediction helps you check that the program does what you intended.

## 1. Write a small program

In the same `ola-rust` project, open `src/main.rs`, replace its contents with the program below and save. You don't need to change `Cargo.toml`.

If you are following along without the IDE, create a `main.rs` in an exercise folder.

```rust
fn main() {
    let first: f64 = 21.0;
    let second: f64 = 23.0;
    let average = (first + second) / 2.0;

    println!("average: {average:.2} C");
}
```

## 2. Run it and check

**In Vectis 0.3.5:** save with <kbd>Ctrl</kbd>+<kbd>S</kbd>, keep a terminal open (<kbd>Alt</kbd>+<kbd>F12</kbd>) and click **▶**. Cargo rebuilds what changed before running.

**In the project terminal:**

```sh
cargo run
```

**If you created a standalone file:** go to the folder of `main.rs` and run:

```sh
rustc --edition=2024 -D warnings main.rs -o average
./average
```

The output must be exactly:

```text
average: 22.00 C
```

With `rustc`, the first line creates the `average` executable and the second runs it. In the `ola-rust` project, `cargo run` takes care of both steps. When you change the code, save and run again the way you chose.

## 3. Understand what you just did

`fn main()` is the entry function. `let` creates a variable that, by default, cannot be given another value later. `f64` makes it explicit that the number is a 64-bit floating-point value. Rust infers the type of `average` from the calculation. `println!` writes a line; `{average:.2}` inserts the average with two decimal places.

Does the result match your prediction? If not, check the parentheses and the numbers. The unit `C` is only output text; the program does not convert units.

## 4. Change one thing and test

Replace only `23.0` with `24.0`. Before running, work out the new result. Save, build and run: the output should change to `average: 22.50 C`.

Now replace that second value with `20.0`. You should get `average: 20.50 C`. Changing one input at a time makes the effect easier to understand.

## Check without copying

1. Why is the sum in parentheses?
2. What changes if you set the second value to `25.0`?
3. How do you know you are running the file you just saved?

<details>
<summary>Check your reasoning</summary>

The sum has to happen before the division. With 21 and 25, the average is 23, shown as `average: 23.00 C`. Save and repeat `cargo run`, or rebuild with `rustc` before running the standalone file.

</details>

## If something goes wrong

- **Command not found:** check that the compiler is installed and available in the terminal.
- **File not found:** check the file name and folder.
- **Different result:** check that you saved and rebuilt the code and changed only the value indicated.

## Keep practicing

Before running, pick two other values and work out the average on paper. Then check the result in `ola-rust`. If you want to go back to the IDE commands, the [project tutorial](../../../learn/ide/first-rust-project/) explains Cargo and the 0.3.5 panels.

## Go further

[The Rust Programming Language, in the data types chapter](https://doc.rust-lang.org/book/ch03-02-data-types.html), explains the numeric types used here. After this exercise, explore decisions and repetition so the program can work with more values.
