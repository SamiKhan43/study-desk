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


## Revision notes: concepts beyond basic gate definitions

### Series and parallel switch circuits

A series connection has one path for current. The switches are placed one after another, so the path is complete only when every switch is closed. This models AND: both inputs must be 1.

A parallel connection provides separate paths. Closing either switch can complete a path through the lamp. This models OR: at least one input must be 1.

| Connection | Current path | Lamp turns on when | Logic represented |
| --- | --- | --- | --- |
| Series | One path | Every switch is closed | AND |
| Parallel | Separate branches | At least one switch is closed | OR |

This is a simplified switch-and-lamp model used to explain logic. Real electronic gates use semiconductor circuits.

### Voltage swing

Voltage swing is the difference between the HIGH and LOW signal voltages.

\[
V_{swing}=V_H-V_L
\]

Example: if HIGH is 5 V and LOW is 0.5 V, the swing is 4.5 V. The voltage values are examples; actual logic levels depend on the logic family.

### Logic thresholds and noise margin

A digital input is interpreted as LOW or HIGH using specified voltage ranges. The region between the guaranteed LOW and HIGH ranges is not a valid logic level.

Noise margin describes how much unwanted voltage disturbance can be tolerated while preserving the correct logic interpretation.

\[
NM_H=V_{OH(min)}-V_{IH(min)}
\]

\[
NM_L=V_{IL(max)}-V_{OL(max)}
\]

- \(V_{OH(min)}\): minimum guaranteed HIGH output voltage.
- \(V_{IH(min)}\): minimum input voltage guaranteed to be read as HIGH.
- \(V_{IL(max)}\): maximum input voltage guaranteed to be read as LOW.
- \(V_{OL(max)}\): maximum guaranteed LOW output voltage.

Example: if \(V_{OH(min)}=4.4\,V\) and \(V_{IH(min)}=3.4\,V\), then \(NM_H=1.0\,V\).

### Positive and negative logic

These terms describe how voltage levels are assigned binary meanings.

- Positive logic: the HIGH voltage level represents 1 and LOW represents 0.
- Negative logic: the LOW voltage level represents 1 and HIGH represents 0.

Do not assume that HIGH always means 5 V. The actual voltage limits depend on the circuit family and its specifications.

### De Morgan's theorems

These identities are useful for rewriting Boolean expressions and understanding NAND/NOR implementations.

\[
\overline{A+B}=\overline A\cdot\overline B
\]

\[
\overline{A\cdot B}=\overline A+\overline B
\]

When a complement covers a whole expression, interchange AND and OR and complement each variable.

### XOR, half adders and parity

For two inputs, XOR gives 1 when the inputs differ. XNOR gives 1 when they match.

A half adder adds two binary bits:

\[
Sum=A\oplus B
\]
\[
Carry=A\cdot B
\]

Parity is a simple error-detection method. An XOR network can generate an even- or odd-parity bit. A parity check can detect some transmission errors, but it cannot identify or correct every error.

### Integrated circuits

An integrated circuit (IC) contains interconnected electronic components fabricated on a semiconductor chip. Integration categories are commonly listed in increasing order:

\[
SSI < MSI < LSI < VLSI
\]

| Category | Full form | General meaning |
| --- | --- | --- |
| SSI | Small-Scale Integration | A small number of logic functions |
| MSI | Medium-Scale Integration | More complex functions, such as adders or decoders |
| LSI | Large-Scale Integration | Large numbers of components |
| VLSI | Very-Large-Scale Integration | Very high component density; used in complex chips |

The exact component-count boundaries vary between references, so learn the order and full forms rather than memorising a universal numerical boundary.

### Additional digital-circuit terms

These are useful extension concepts; check the prescribed textbook before treating them as examinable chapter requirements.

- **Propagation delay:** time between an input transition and the corresponding output transition. It is commonly measured in nanoseconds (ns).
- **Fan-in:** number of inputs a logic gate is designed to accept.
- **Fan-out:** number of standard logic inputs that a gate output can drive reliably under specified conditions.

For a gate with \(n\) independent binary inputs, the number of possible input combinations is:

\[
N=2^n
\]

Example: a 4-input gate has \(2^4=16\) possible input combinations.

## Chapter 23 quick revision table

| Concept | Remember |
| --- | --- |
| Analog signal | Continuous-valued |
| Digital signal | Uses distinct levels |
| Logic HIGH / LOW | Logical states; voltage limits depend on the logic family |
| AND | Output 1 only when all inputs are 1 |
| OR | Output 1 when at least one input is 1 |
| NOT | Reverses the input |
| NAND / NOR | Universal gates |
| XOR / XNOR | Different / same |
| Series switches | AND demonstration |
| Parallel switches | OR demonstration |
| Positive logic | HIGH = 1 |
| Negative logic | LOW = 1 |
| Voltage swing | HIGH voltage minus LOW voltage |
| Noise margin | Tolerance to unwanted signal disturbance |
| IC integration order | SSI, MSI, LSI, VLSI |
| Input combinations | \(2^n\) |

## Formula sheet: revision

| Quantity | Formula |
| --- | --- |
| Input combinations | \(N=2^n\) |
| Voltage swing | \(V_H-V_L\) |
| HIGH noise margin | \(V_{OH(min)}-V_{IH(min)}\) |
| LOW noise margin | \(V_{IL(max)}-V_{OL(max)}\) |
| Propagation delay | Output transition time − input transition time |
| Half-adder sum | \(A\oplus B\) |
| Half-adder carry | \(A\cdot B\) |

## Worked numerical examples

### 1. Voltage swing

Given \(V_H=3.3\,V\) and \(V_L=0.3\,V\):

\[
V_{swing}=3.3-0.3=3.0\,V
\]

### 2. HIGH noise margin

Given \(V_{OH(min)}=4.5\,V\) and \(V_{IH(min)}=3.5\,V\):

\[
NM_H=4.5-3.5=1.0\,V
\]

### 3. LOW noise margin

Given \(V_{IL(max)}=1.5\,V\) and \(V_{OL(max)}=0.5\,V\):

\[
NM_L=1.5-0.5=1.0\,V
\]

### 4. Number of truth-table rows

For 5 independent inputs:

\[
N=2^5=32
\]

### 5. Propagation delay

If the input changes at 12 ns and the output responds at 19 ns:

\[
t_p=19-12=7\,ns
\]

