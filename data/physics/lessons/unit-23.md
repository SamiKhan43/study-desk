# Unit 23 — Digital Electronics

## Chapter introduction
Digital circuits represent information using a small number of defined signal states, usually binary 0 and 1. A logic gate performs a simple decision on those states. Computers combine many gates, but the underlying rules can be checked with a truth table or a switch-and-lamp circuit.

## Learning objectives
- Distinguish low/high voltage levels, binary values, thresholds and noise margin.
- Read Boolean expressions and truth tables for AND, OR, NOT, NAND, NOR, XOR and XNOR.
- Work with two-, three- and four-input gates and recognise universal gates.
- Explain the switch-and-lamp demonstrations of AND and OR.

## 23.1–23.1.2 Digital signal levels
A digital signal has defined ranges interpreted as **LOW (0)** or **HIGH (1)**. The actual voltages depend on the logic family; +5 V and 0 V are examples, not universal values. A threshold separates the accepted low and high ranges. Voltages near the threshold may be ambiguous, so practical circuits leave a **noise margin**: a range in which small interference will not change the interpreted bit.

A waveform can switch between two voltage levels, making a pulse train. The binary labels are logical states, not statements that a wire is literally open or closed in every circuit. In the textbook's simple lamp model, open switch is 0/off and closed switch is 1/on.

## 23.2 Logic gates
A logic gate applies a Boolean rule to one or more binary input signals to produce an output. Truth tables list the output for every possible input combination, providing a reliable way to analyse a gate or circuit.

## 23.2.1 AND gate
AND is true only when every input is 1. Boolean multiplication is used: `Y = A·B`; for more inputs, `Y = A·B·C...`. For two inputs, the outputs for `00, 01, 10, 11` are `0, 0, 0, 1`. It is like two switches in series: both must close for the lamp to light.

## 23.2.1 OR gate
OR is true when at least one input is 1. The expression is `Y = A + B` (the plus sign here means logical OR, not numerical addition). For `00, 01, 10, 11`, outputs are `0, 1, 1, 1`. Two switches in parallel provide the lamp path if either switch closes.

## 23.2.1 NOT gate
NOT has one input and reverses it: `Y = Ā` (NOT A). The truth table is `0 → 1`, `1 → 0`. A small circle on a logic-gate symbol indicates inversion.

## 23.2.1 NAND and NOR gates
NAND is an AND followed by NOT: `Y = NOT(A·B)`. For inputs `00, 01, 10, 11`, output is `1, 1, 1, 0`. NOR is an OR followed by NOT: `Y = NOT(A + B)`, with outputs `1, 0, 0, 0`. NAND and NOR are **universal**: combinations of either one alone can build NOT, AND and OR, and therefore any Boolean circuit.

## 23.2.1 XOR and XNOR gates
XOR is 1 when its two inputs differ: `Y = A ⊕ B = ĀB + A B̄`; for `00, 01, 10, 11`, outputs are `0, 1, 1, 0`. It acts like an odd-parity detector for any number of inputs: output 1 when an odd number of inputs are 1.

XNOR is the inverse of XOR: `Y = NOT(A ⊕ B)`. It is 1 when two inputs match: `00, 01, 10, 11` gives `1, 0, 0, 1`. XOR answers “different?”; XNOR answers “same?”

## Truth tables for three and four inputs
For `n` independent binary inputs, there are `2ⁿ` possible input rows: 4 for two inputs, 8 for three, 16 for four. AND is 1 only in the all-ones row; OR is 0 only in the all-zeros row. NAND and NOR invert those results. For multi-input XOR, count the 1s: an odd count gives 1; an even count gives 0. XNOR reverses that output. Enumerate rows systematically in binary order to avoid omissions.

**Worked example.** A 3-input OR gate has `A=0, B=1, C=0`. Since at least one input is 1, `Y = A+B+C = 1`. For a 4-input AND gate with `1,1,1,0`, the output is 0 because every input must be 1. The defining rule is faster than writing all 16 rows.

## Reading and simplifying combinations
Evaluate a gate network from inputs toward output, writing each intermediate output in a column. For example, an XOR can be built from `A AND NOT B` OR `NOT A AND B`. Parentheses show which operation is performed first. A bar over an expression inverts the whole expression; do not confuse `NOT(A AND B)` with `(NOT A) AND B`.

## Chapter summary
Logic 0 and 1 are interpreted voltage ranges. AND requires all inputs high; OR requires one or more; NOT reverses; NAND/NOR invert AND/OR; XOR detects odd parity; XNOR detects matching states. A truth table lists every possible input combination and its output.

## Formula sheet
| Gate | Boolean expression | Two-input output condition |
| --- | --- | --- |
| AND | `Y = A·B` | Both inputs are 1 |
| OR | `Y = A + B` | At least one input is 1 |
| NOT | `Y = Ā` | Output is opposite input |
| NAND | `Y = NOT(A·B)` | Output is 0 only for 11 |
| NOR | `Y = NOT(A + B)` | Output is 1 only for 00 |
| XOR | `Y = ĀB + A B̄` | Inputs differ |
| XNOR | `Y = AB + ĀB̄` | Inputs match |

## Common mistakes
- Reading Boolean `+` as ordinary arithmetic addition.
- Claiming OR requires both inputs high; that is AND.
- Forgetting NAND/NOR invert their corresponding basic gate.
- Confusing XOR (“different”) with XNOR (“same”).
- Listing fewer than `2ⁿ` truth-table rows for n inputs.
- Treating +5 V as the only possible HIGH level in every digital system.

## NED entry-test focus
- For a 2-input gate, quickly test `00`, `01`, `10`, `11`.
- Three- and four-input AND/OR questions often use the all-one/all-zero shortcut.
- Universal gates are NAND and NOR.
- XOR is 1 for an odd number of 1 inputs; XNOR is 1 for an even number.
- An AND switch circuit uses series switches; an OR circuit uses parallel switches.
