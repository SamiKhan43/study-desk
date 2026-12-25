# NED University BSCS Admission Test 2027
# Number Systems, Logic Gates & Boolean Algebra — Complete Preparation Notes

> **Purpose:** Concept-first preparation, worked examples, key rules, and admission-test-style practice.
>
> **Syllabus note:** These notes cover the major topics commonly taught under number systems and digital logic. They are a preparation guide, not an official NED 2027 topic-wise syllabus or weightage. Confirm the final scope against the official admission-test information and your prescribed textbook.

---

# Study Roadmap

Study the sections in this order:

1. Number systems and place values
2. Converting between number systems
3. Binary arithmetic
4. 1's and 2's complements
5. Bits, bytes, and number ranges
6. Basic logic gates
7. Universal gates (NAND and NOR)
8. XOR and XNOR
9. Truth tables and combined circuits
10. Boolean algebra laws
11. De Morgan's theorems and simplification
12. Logic circuit analysis and design
13. Half adders and full adders
14. Multiplexers, demultiplexers, encoders, and decoders
15. Introductory sequential circuits and flip-flops
16. Optional introduction to Karnaugh maps

---

# PART A — NUMBER SYSTEMS

## 1. What Is a Number System?

A number system is a way of representing numbers using a set of symbols and rules.

The **base** (also called radix) tells us how many different digits are available.

| Number system | Base | Allowed digits |
|---|---:|---|
| Decimal | 10 | 0–9 |
| Binary | 2 | 0, 1 |
| Octal | 8 | 0–7 |
| Hexadecimal | 16 | 0–9 and A–F |

In hexadecimal:

| Symbol | Decimal value |
|---|---:|
| A | 10 |
| B | 11 |
| C | 12 |
| D | 13 |
| E | 14 |
| F | 15 |

A base is written as a subscript when needed. For example, `(1011)₂` is binary and `(1011)₁₀` is decimal. They do not represent the same value.

## 2. Place Value

Each digit's value depends on its position.

In a positional number system, positions are powers of the base.

For example:

`(352)₁₀`

= 3 × 10² + 5 × 10¹ + 2 × 10⁰

= 300 + 50 + 2

= 352

For binary:

`(1011)₂`

= 1 × 2³ + 0 × 2² + 1 × 2¹ + 1 × 2⁰

= 8 + 0 + 2 + 1

= **11₁₀**

### Remember

- The rightmost position has power 0.
- Moving left increases the power by 1.
- In a fractional number, positions to the right of the binary point have powers −1, −2, −3, and so on.

## 3. Decimal to Binary Conversion

**Method: repeated division by 2**

1. Divide the decimal number by 2.
2. Record the remainder (0 or 1).
3. Divide the quotient by 2 again.
4. Continue until the quotient becomes 0.
5. Read the remainders from bottom to top.

### Example: Convert `(25)₁₀` to binary

| Division | Quotient | Remainder |
|---|---:|---:|
| 25 ÷ 2 | 12 | 1 |
| 12 ÷ 2 | 6 | 0 |
| 6 ÷ 2 | 3 | 0 |
| 3 ÷ 2 | 1 | 1 |
| 1 ÷ 2 | 0 | 1 |

Read bottom to top:

**(25)₁₀ = (11001)₂**

### Check

`11001₂ = 16 + 8 + 1 = 25`

## 4. Binary to Decimal Conversion

Multiply each bit by its positional power of 2, then add the results.

### Example: Convert `(101101)₂` to decimal

| Bit | Place value | Result |
|---:|---:|---:|
| 1 | 2⁵ = 32 | 32 |
| 0 | 2⁴ = 16 | 0 |
| 1 | 2³ = 8 | 8 |
| 1 | 2² = 4 | 4 |
| 0 | 2¹ = 2 | 0 |
| 1 | 2⁰ = 1 | 1 |

Total = 32 + 8 + 4 + 1 = **45₁₀**

## 5. Decimal to Octal Conversion

Use repeated division by 8 and read remainders from bottom to top.

### Example: Convert `(83)₁₀` to octal

- 83 ÷ 8 = 10 remainder 3
- 10 ÷ 8 = 1 remainder 2
- 1 ÷ 8 = 0 remainder 1

Therefore:

**(83)₁₀ = (123)₈**

## 6. Octal to Decimal Conversion

Multiply each digit by its positional power of 8.

### Example: Convert `(157)₈` to decimal

= 1 × 8² + 5 × 8¹ + 7 × 8⁰

= 64 + 40 + 7

= **111₁₀**

## 7. Decimal to Hexadecimal Conversion

Use repeated division by 16. Convert remainders 10–15 into A–F.

### Example: Convert `(254)₁₀` to hexadecimal

- 254 ÷ 16 = 15 remainder 14 (E)
- 15 ÷ 16 = 0 remainder 15 (F)

Therefore:

**(254)₁₀ = (FE)₁₆**

## 8. Hexadecimal to Decimal Conversion

Multiply each digit by its positional power of 16.

### Example: Convert `(2A)₁₆` to decimal

= 2 × 16¹ + 10 × 16⁰

= 32 + 10

= **42₁₀**

## 9. Binary to Octal Conversion

Because 8 = 2³, group binary digits into groups of **three**, starting from the right. Add leading zeros if needed.

### Example: Convert `(1101011)₂` to octal

Group from the right:

`001 101 011`

Convert each group:

- 001 = 1
- 101 = 5
- 011 = 3

Therefore:

**(1101011)₂ = (153)₈**

## 10. Octal to Binary Conversion

Replace each octal digit with its 3-bit binary equivalent.

| Octal | Binary |
|---:|---|
| 0 | 000 |
| 1 | 001 |
| 2 | 010 |
| 3 | 011 |
| 4 | 100 |
| 5 | 101 |
| 6 | 110 |
| 7 | 111 |

Example:

`(572)₈ = 101 111 010₂`

Therefore, `(572)₈ = (101111010)₂`.

## 11. Binary to Hexadecimal Conversion

Because 16 = 2⁴, group binary digits into groups of **four**, starting from the right.

### Example: Convert `(11101010)₂` to hexadecimal

Group:

`1110 1010`

- 1110 = E
- 1010 = A

Therefore:

**(11101010)₂ = (EA)₁₆**

## 12. Hexadecimal to Binary Conversion

Replace every hexadecimal digit with its 4-bit binary equivalent.

| Hex | Binary | Hex | Binary |
|---:|---|---:|---|
| 0 | 0000 | 8 | 1000 |
| 1 | 0001 | 9 | 1001 |
| 2 | 0010 | A | 1010 |
| 3 | 0011 | B | 1011 |
| 4 | 0100 | C | 1100 |
| 5 | 0101 | D | 1101 |
| 6 | 0110 | E | 1110 |
| 7 | 0111 | F | 1111 |

Example:

`(3C)₁₆ = 0011 1100₂`

## 13. Binary Fractions (Basic)

Digits after the binary point use negative powers of 2.

Example:

`(10.101)₂`

= 1 × 2¹ + 0 × 2⁰ + 1 × 2⁻¹ + 0 × 2⁻² + 1 × 2⁻³

= 2 + 0.5 + 0 + 0.125

= **2.625₁₀**

For decimal fractions to binary, repeatedly multiply the fractional part by 2 and record each integer part in order.

Example: 0.625 × 2 = 1.25 → record 1  
0.25 × 2 = 0.5 → record 0  
0.5 × 2 = 1.0 → record 1

So `(0.625)₁₀ = (0.101)₂`.

---

# PART B — BINARY ARITHMETIC

## 14. Binary Addition

Binary addition follows these rules:

| Addition | Result |
|---|---|
| 0 + 0 | 0 |
| 0 + 1 | 1 |
| 1 + 0 | 1 |
| 1 + 1 | 10 (write 0, carry 1) |
| 1 + 1 + 1 | 11 (write 1, carry 1) |

### Example

```text
   1011
 + 0110
 ------
  10001
```

Check in decimal: 11 + 6 = 17, and 10001₂ = 17.

## 15. Binary Subtraction

Basic rules:

| Subtraction | Result |
|---|---|
| 0 − 0 | 0 |
| 1 − 0 | 1 |
| 1 − 1 | 0 |
| 0 − 1 | Borrow: 10₂ − 1 = 1 |

### Example

```text
   1010
 - 0011
 ------
   0111
```

Check: 10 − 3 = 7.

## 16. Binary Multiplication

Rules:

- 0 × 0 = 0
- 0 × 1 = 0
- 1 × 0 = 0
- 1 × 1 = 1

Example:

```text
      101
    ×  11
    -----
      101
     1010
    -----
     1111
```

Check: 5 × 3 = 15.

## 17. 1's Complement

The 1's complement is obtained by changing every 0 to 1 and every 1 to 0.

Example:

Original: `10110010`  
1's complement: `01001101`

It is a bitwise inversion.

## 18. 2's Complement

To find the 2's complement:

1. Find the 1's complement.
2. Add 1.

Example:

Original: `00010110`  
1's complement: `11101001`  
Add 1: `11101010`

Therefore, the 2's complement is **11101010**.

### Using 2's Complement for Subtraction

For fixed-width binary subtraction A − B:

1. Write A and B using the same number of bits.
2. Find the 2's complement of B.
3. Add it to A.
4. In the usual unsigned fixed-width method, discard a final carry if one occurs.

Example: 9 − 5 using 4 bits

- A = 1001
- B = 0101
- 2's complement of B = 1011
- Add:

```text
  1001
+ 1011
------
 10100
```

Discard the carry beyond 4 bits: `0100` = 4.

### Important distinction

- 1's complement: invert all bits.
- 2's complement: invert all bits and add 1.

## 19. Bits, Bytes, and Number Range

- Bit: one binary digit (0 or 1).
- Nibble: 4 bits.
- Byte: 8 bits.
- 1 byte = 8 bits.
- 1 KB is commonly taught as 1024 bytes in traditional computing contexts; some storage contexts use 1000 bytes for kB. Read the wording carefully.

### Unsigned n-bit range

Minimum = 0  
Maximum = 2ⁿ − 1

For 4 bits:

0 to 15

For 8 bits:

0 to 255

Number of different patterns = 2ⁿ.

### Signed numbers (two's complement)

For n-bit two's-complement representation:

Minimum = −2⁽ⁿ⁻¹⁾  
Maximum = 2⁽ⁿ⁻¹⁾ − 1

For 8 bits: −128 to +127.

---

# PART C — LOGIC GATES

## 20. What Is a Logic Gate?

A logic gate is an electronic circuit that performs a Boolean operation on one or more binary inputs and produces a binary output.

- 0 usually represents LOW/FALSE.
- 1 usually represents HIGH/TRUE.

A truth table lists the output for every possible input combination.

For n binary inputs, the number of possible combinations is **2ⁿ**.

For example:
- 1 input → 2 combinations
- 2 inputs → 4 combinations
- 3 inputs → 8 combinations

## 21. AND Gate

The AND gate gives output 1 only when **all inputs are 1**.

Boolean expression:

`Y = A · B` or `Y = AB`

| A | B | Y = AB |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Memory tip: AND means all conditions must be true.

## 22. OR Gate

The OR gate gives output 1 when **at least one input is 1**.

Boolean expression:

`Y = A + B`

| A | B | Y = A + B |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

In Boolean algebra, `+` means OR, not ordinary arithmetic addition.

## 23. NOT Gate

The NOT gate reverses its input. It is also called an inverter.

Boolean expression:

`Y = A'` or `¬A`

| A | Y = A' |
|---:|---:|
| 0 | 1 |
| 1 | 0 |

## 24. NAND Gate

NAND means NOT-AND. It is the opposite of an AND gate.

Boolean expression:

`Y = (AB)'`

| A | B | Y |
|---:|---:|---:|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

It gives 0 only when all inputs are 1.

## 25. NOR Gate

NOR means NOT-OR. It is the opposite of an OR gate.

Boolean expression:

`Y = (A + B)'`

| A | B | Y |
|---:|---:|---:|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 0 |

It gives 1 only when all inputs are 0.

## 26. XOR Gate

XOR means exclusive OR. For two inputs, it gives 1 when the inputs are **different**.

Boolean expression:

`Y = A ⊕ B = A'B + AB'`

| A | B | Y |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Memory tip: XOR = different inputs.

## 27. XNOR Gate

XNOR is the opposite of XOR. It gives 1 when the two inputs are **the same**.

Boolean expression:

`Y = (A ⊕ B)' = AB + A'B'`

| A | B | Y |
|---:|---:|---:|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Memory tip: XNOR = same inputs.

## 28. Combined Truth Table of Two-Input Gates

| A | B | AND | OR | NAND | NOR | XOR | XNOR |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

## 29. Universal Gates

NAND and NOR are called **universal gates** because any Boolean function can be implemented using only NAND gates or only NOR gates.

### Building basic gates using NAND

Let `↑` represent NAND.

- NOT: `A ↑ A = A'`
- AND: `(A ↑ B) ↑ (A ↑ B) = AB`
- OR: `(A ↑ A) ↑ (B ↑ B) = A + B`

### Building basic gates using NOR

Let `↓` represent NOR.

- NOT: `A ↓ A = A'`
- OR: `(A ↓ B) ↓ (A ↓ B) = A + B`
- AND: `(A ↓ A) ↓ (B ↓ B) = AB`

For admission-test questions, understand why NAND and NOR are universal and practise identifying their outputs.

---

# PART D — BOOLEAN ALGEBRA

## 30. What Is Boolean Algebra?

Boolean algebra is a mathematical system used to represent and simplify logical operations.

A Boolean variable can have only two values:

- 0 = FALSE
- 1 = TRUE

Main operations:

| Operation | Symbol | Meaning |
|---|---|---|
| AND | `·` or no symbol | Both conditions true |
| OR | `+` | At least one condition true |
| NOT | `'` or bar | Opposite value |

Example:

`Y = A + BC`

This means:

1. First calculate B AND C.
2. Then OR that result with A.

Use brackets to make the intended order clear.

## 31. Identity Laws

`A + 0 = A`

`A · 1 = A`

Meaning:
- OR with 0 does not change A.
- AND with 1 does not change A.

## 32. Null or Domination Laws

`A + 1 = 1`

`A · 0 = 0`

Meaning:
- OR with 1 always gives 1.
- AND with 0 always gives 0.

## 33. Idempotent Laws

`A + A = A`

`A · A = A`

Repeating the same variable does not change the result.

## 34. Complement Laws

`A + A' = 1`

`A · A' = 0`

A variable and its complement:
- OR together give 1.
- AND together give 0.

## 35. Involution Law

`(A')' = A`

Taking the complement twice returns the original value.

## 36. Commutative Laws

`A + B = B + A`

`AB = BA`

Changing the order of variables does not change the result.

## 37. Associative Laws

`(A + B) + C = A + (B + C)`

`(AB)C = A(BC)`

Changing the grouping does not change the result when the operation is the same.

## 38. Distributive Laws

`A(B + C) = AB + AC`

`A + BC = (A + B)(A + C)`

These are important for expanding and factoring Boolean expressions.

## 39. Absorption Laws

`A + AB = A`

`A(A + B) = A`

Example:

`X + XY = X`

The extra term `XY` is already covered whenever X is 1.

## 40. De Morgan's Theorems

These are especially important for NED-style conceptual and expression questions.

### First theorem

`(A + B)' = A'B'`

The complement of OR becomes AND of the complements.

### Second theorem

`(AB)' = A' + B'`

The complement of AND becomes OR of the complements.

### For three variables

`(A + B + C)' = A'B'C'`

`(ABC)' = A' + B' + C'`

### How to apply De Morgan's theorem

When removing a bar over a bracket:

1. Complement each variable.
2. Change OR to AND.
3. Change AND to OR.

Example:

`(A + BC)'`

= `A' · (BC)'`

= `A'(B' + C')`

Do not forget to complement the variables and change the operation.

## 41. Principle of Duality

The dual of a Boolean expression is obtained by swapping:

- `+` with `·`
- `0` with `1`

Variables and complements remain unchanged.

Example:

Original: `A + 0 = A`  
Dual: `A · 1 = A`

## 42. Simplifying Boolean Expressions

Use Boolean laws to make an expression shorter without changing its output.

### Example 1

Simplify:

`A + AB`

Using absorption:

`A + AB = A`

### Example 2

Simplify:

`A + A'B`

Use the distributive identity:

`A + A'B = (A + A')(A + B)`

Complement law:

`= 1(A + B)`

Identity law:

`= A + B`

### Example 3

Simplify:

`AB + AB'`

Take A common:

`= A(B + B')`

Complement law:

`= A(1)`

Therefore:

`= A`

### Example 4

Simplify:

`(A + B)(A + B')`

Use the identity `(X + Y)(X + Z) = X + YZ`:

`= A + BB'`

`= A + 0`

`= A`

### Exam approach

- Identify a common variable.
- Look for a complement pair such as `B + B'`.
- Apply absorption where possible.
- Use De Morgan's theorem when a complemented bracket appears.
- Verify a result with a truth table if uncertain.

---

# PART E — LOGIC CIRCUITS

## 43. Reading a Logic Circuit

A logic circuit combines gates. To find its output:

1. Start with the input values.
2. Evaluate the first gate.
3. Use that result as the input to the next gate.
4. Continue until the final output is found.

Example:

`Y = AB + C`

For A = 1, B = 0, C = 1:

- AB = 1 × 0 = 0
- Y = 0 + 1 = 1

Therefore, **Y = 1**.

## 44. Constructing a Truth Table for a Combined Circuit

Example:

`Y = AB + C`

There are three inputs, so the table needs `2³ = 8` rows.

| A | B | C | AB | Y = AB + C |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 |

## 45. From Boolean Expression to Circuit

For `Y = AB + C`:

1. Connect A and B to an AND gate.
2. Connect the AND output and C to an OR gate.
3. The OR output is Y.

## 46. From Circuit to Boolean Expression

Work from the inputs toward the final output.

- AND gate → multiply variables.
- OR gate → add variables.
- NOT gate → complement the variable or expression.
- NAND gate → complement the AND result.
- NOR gate → complement the OR result.

Always use brackets to show which operation happens first.

---

# PART F — ADDERS AND OTHER DIGITAL CIRCUITS

## 47. Half Adder

A half adder adds two single-bit binary inputs and produces:

- Sum (S)
- Carry (C)

Equations:

`S = A ⊕ B`

`C = AB`

Truth table:

| A | B | Sum | Carry |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

A half adder does not accept a carry input from a previous stage.

## 48. Full Adder

A full adder adds three one-bit inputs:

- A
- B
- Carry-in (`Cin`)

It produces Sum and Carry-out (`Cout`).

Equations:

`S = A ⊕ B ⊕ Cin`

`Cout = AB + ACin + BCin`

Truth table:

| A | B | Cin | Sum | Cout |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

### Half Adder vs Full Adder

| Feature | Half adder | Full adder |
|---|---|---|
| Inputs | 2 | 3 |
| Carry input | No | Yes |
| Outputs | Sum, Carry | Sum, Carry |
| Main use | Adds two bits | Adds bits with incoming carry |

## 49. Multiplexer (MUX)

A multiplexer selects one of several input signals and sends the selected signal to one output.

A 2-to-1 MUX has:
- Two data inputs: I0 and I1
- One select input: S
- One output: Y

When S = 0, output is I0.  
When S = 1, output is I1.

Equation:

`Y = S'I0 + SI1`

For a MUX with 2ⁿ data inputs, n select lines are needed.

Examples:
- 2-to-1 MUX → 1 select line
- 4-to-1 MUX → 2 select lines
- 8-to-1 MUX → 3 select lines

## 50. Demultiplexer (DEMUX)

A demultiplexer takes one input and routes it to one of several outputs according to select lines.

Difference:
- MUX: many inputs → one output.
- DEMUX: one input → many possible outputs.

## 51. Decoder

A decoder takes an n-bit input and activates one of up to 2ⁿ output lines for each input combination.

Example:
- A 2-to-4 decoder has 2 input bits and 4 output lines.
- Normally, one output line is active for each input combination, depending on the decoder's enable and output conventions.

## 52. Encoder

An encoder performs the reverse general task of a decoder: it converts an active input line into a coded binary output.

A basic 4-to-2 encoder has 4 input lines and 2 output bits, assuming only one input is active at a time.

### Quick comparison

| Circuit | Main function |
|---|---|
| Encoder | Active input line → binary code |
| Decoder | Binary code → selected output line |
| MUX | Selects one of many inputs |
| DEMUX | Routes one input to a selected output |

## 53. Sequential Circuits and Flip-Flops (Introduction)

Combinational circuits depend on the current inputs. Sequential circuits depend on current inputs **and stored previous state**.

A flip-flop is a basic memory element that stores one bit.

Common names:
- SR flip-flop
- JK flip-flop
- D flip-flop
- T flip-flop

At introductory level, know that flip-flops store binary information and are used in registers and counters. Detailed characteristic tables and triggering behavior should be studied if they are in your prescribed syllabus.

---

# PART G — INTRODUCTION TO KARNAUGH MAPS

## 54. What Is a Karnaugh Map?

A Karnaugh map (K-map) is a visual method for simplifying Boolean expressions.

It groups adjacent 1s (for a sum-of-products simplification) to produce a simpler expression.

Basic points:
- A 2-variable K-map has 4 cells.
- A 3-variable K-map has 8 cells.
- A 4-variable K-map has 16 cells.
- Groups must contain 1, 2, 4, 8, or 16 cells.
- Groups should be as large as possible.
- Edges can be adjacent because K-maps wrap around.

K-maps are useful, but prioritize number conversions, binary arithmetic, gates, truth tables, and Boolean laws first.

---

# PART H — HIGH-PRIORITY REVISION SHEET

## Number Systems

- Binary base = 2
- Octal base = 8
- Decimal base = 10
- Hexadecimal base = 16
- Octal digit ↔ 3 binary bits
- Hexadecimal digit ↔ 4 binary bits
- n bits give 2ⁿ possible patterns.
- Unsigned n-bit maximum = 2ⁿ − 1.
- n-bit two's-complement range = −2⁽ⁿ⁻¹⁾ to 2⁽ⁿ⁻¹⁾ − 1.

## Complements

- 1's complement: change 0 to 1 and 1 to 0.
- 2's complement: 1's complement + 1.

## Logic Gates

- AND: 1 only if all inputs are 1.
- OR: 1 if at least one input is 1.
- NOT: reverses input.
- NAND: opposite of AND.
- NOR: opposite of OR.
- XOR: 1 when two inputs differ.
- XNOR: 1 when two inputs are the same.
- NAND and NOR are universal gates.

## Boolean Algebra

- `A + 0 = A`
- `A · 1 = A`
- `A + 1 = 1`
- `A · 0 = 0`
- `A + A = A`
- `A · A = A`
- `A + A' = 1`
- `A · A' = 0`
- `(A')' = A`
- `A + AB = A`
- `A(A + B) = A`
- `(A + B)' = A'B'`
- `(AB)' = A' + B'`

## Digital Circuits

- Half adder: 2 inputs, Sum and Carry.
- Full adder: 3 inputs, Sum and Carry.
- MUX: many inputs to one output.
- DEMUX: one input to one selected output.
- Decoder: binary input code to selected output.
- Encoder: active input to binary code.
- Flip-flop: stores one bit.

---

# VISUAL GATE AND CIRCUIT CHEAT SHEET

## AND / OR / NOT symbols

```text
AND:  A ──\       OR:  A ──\       NOT: A ──o| triangle |── Y
            ) Y       ) Y
       B ──/         B ──/

AND rule: Y = A · B       OR rule: Y = A + B       NOT rule: Y = A'
```

## NAND / NOR / XOR / XNOR symbols

```text
NAND: (AND output) with bubble on output
NOR:  (OR output) with bubble on output
XOR:  A ──D shaped OR with extra curve── Y, Y = 1 when A != B
XNOR: XOR with bubble on output, Y = 1 when A = B
```

## Universal-gate construction map

```text
NOT  = A NAND A              NOT  = A NOR A
AND  = (A NAND B) NAND 1     AND  = (A NOR A) NOR (B NOR B)
OR   = (A NAND A) NAND (B NAND B)
OR   = (A NOR B) NOR 1
```

## Half-adder circuit

```text
A ──┬── XOR ── Sum
    │
    └── AND ── Carry
B ──┴──────────────

Sum = A XOR B
Carry = A · B
```

## Full-adder circuit

```text
A, B ── first half adder ── partial sum ── XOR ── Final Sum
                                 └── AND ──┐
Cin ──────────────────────────────────────┴── OR ── Carry

Sum = A XOR B XOR Cin
Carry = AB + Cin(A XOR B)
```

## Multiplexer and demultiplexer

```text
MUX:  D0 ──┐
       D1 ──┤ choose with S ── Y
       Dn ──┘

DEMUX:        D ── selected by S ── Y0
                                   ├ Y1
                                   └ Yn
```

## Three-variable Karnaugh map pattern

```text
             BC
         00  01  11  10
A 0 |  m0  m1  m3  m2
  1 |  m4  m5  m7  m6

Gray-code rule: adjacent columns differ by one bit.
Group 1-cells in 1, 2, 4, 8... cells: sizes must be powers of two.
Wrap-around edges are also adjacent.
```

# FINAL PREPARATION CHECKLIST

Before moving to a full mock test, make sure you can:

- [ ] Explain the base of binary, octal, decimal, and hexadecimal.
- [ ] Convert decimal to binary and binary to decimal.
- [ ] Convert binary to octal and hexadecimal.
- [ ] Convert octal and hexadecimal to binary.
- [ ] Perform binary addition, subtraction, and basic multiplication.
- [ ] Find 1's and 2's complements.
- [ ] Calculate unsigned and signed n-bit ranges.
- [ ] Write truth tables for all seven basic gates.
- [ ] Explain why NAND and NOR are universal.
- [ ] Apply Boolean algebra laws.
- [ ] Apply De Morgan's theorems.
- [ ] Simplify Boolean expressions.
- [ ] Evaluate a combined logic circuit.
- [ ] Distinguish a half adder from a full adder.
- [ ] Explain the basic functions of MUX, DEMUX, encoder, and decoder.

**Suggested approach:** Learn one section, solve its examples without looking at the solution, then attempt the related MCQs. Keep the revision sheet for quick review. Do not treat the practice questions or priority labels as a prediction of the exact 2027 paper.