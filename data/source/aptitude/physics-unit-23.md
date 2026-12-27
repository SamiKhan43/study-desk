# Physics Unit 23: Digital Electronics — Aptitude MCQs

- Unit: 23
- Use: NED-style practice and chapter revision
- Note: Questions marked Extension cover supplementary digital-electronics terms; confirm syllabus coverage with the prescribed textbook.

## `physics-u23-q1`
- Type: Concept
- Difficulty: Foundation
- Question: For a two-input AND gate, when is the output 1?
- A: Only when both inputs are 1
- B: When either input is 1
- C: Only when both inputs are 0
- D: Whenever the inputs differ
- Answer: A
- Explanation: An AND gate outputs 1 only for the input combination 1,1.

## `physics-u23-q2`
- Type: Concept
- Difficulty: Standard
- Question: A NAND gate is equivalent to which operation?
- A: AND followed by NOT
- B: OR followed by NOT
- C: XOR followed by NOT
- D: NOT followed by OR
- Answer: A
- Explanation: NAND means NOT-AND: it is the complement of the AND output.

## `physics-u23-q3`
- Type: Application
- Difficulty: Standard
- Question: What is the output of a two-input XOR gate when both inputs are 1?
- A: 0
- B: 1
- C: Undefined
- D: It alternates between 0 and 1
- Answer: A
- Explanation: XOR is 1 only when its inputs differ. Equal inputs 1,1 produce 0.

## `physics-u23-q4`
- Type: Numerical
- Difficulty: Standard
- Question: How many input combinations are in a truth table for a four-input logic gate?
- A: 4
- B: 8
- C: 16
- D: 32
- Answer: C
- Explanation: Four binary inputs have 2^4 = 16 possible combinations.

## `physics-u23-q5`
- Type: Concept
- Difficulty: Standard
- Question: When is a two-input XOR output HIGH?
- A: When both inputs are LOW
- B: When both inputs are HIGH
- C: When exactly one input is HIGH
- D: For every input combination
- Answer: C
- Explanation: XOR outputs 1 when the input values differ; for two inputs, exactly one must be HIGH.

## `physics-u23-q6`
- Type: Concept
- Difficulty: Standard
- Question: Two switches are connected in series with a lamp. In the ideal switch model, when does the lamp turn on?
- A: When either switch is closed
- B: Only when both switches are closed
- C: Only when both switches are open
- D: When exactly one switch is open
- Answer: B
- Explanation: A series arrangement has one path. Both switches must close to complete that path, which models AND logic.

## `physics-u23-q7`
- Type: Concept
- Difficulty: Standard
- Question: Two switches are connected in parallel with a lamp. When can the lamp turn on?
- A: Only when both switches are closed
- B: Only when both switches are open
- C: When at least one switch is closed
- D: Only when the switches are connected in series
- Answer: C
- Explanation: Parallel branches provide alternative paths, so either closed switch can complete a path. This models OR logic.

## `physics-u23-q8`
- Type: Numerical
- Difficulty: Standard
- Question: A digital signal has a HIGH level of 3.3 V and a LOW level of 0.3 V. What is its voltage swing?
- A: 2.7 V
- B: 3.0 V
- C: 3.3 V
- D: 3.6 V
- Answer: B
- Explanation: Voltage swing = HIGH − LOW = 3.3 − 0.3 = 3.0 V.

## `physics-u23-q9`
- Type: Numerical
- Difficulty: Standard
- Question: A gate has V_OH(min) = 4.6 V and V_IH(min) = 3.4 V. Find its HIGH noise margin.
- A: 1.0 V
- B: 1.2 V
- C: 3.4 V
- D: 8.0 V
- Answer: B
- Explanation: NM_H = V_OH(min) − V_IH(min) = 4.6 − 3.4 = 1.2 V.

## `physics-u23-q10`
- Type: Numerical
- Difficulty: Standard
- Question: If V_IL(max) = 1.6 V and V_OL(max) = 0.4 V, what is the LOW noise margin?
- A: 0.4 V
- B: 1.0 V
- C: 1.2 V
- D: 2.0 V
- Answer: C
- Explanation: NM_L = V_IL(max) − V_OL(max) = 1.6 − 0.4 = 1.2 V.

## `physics-u23-q11`
- Type: Concept
- Difficulty: Standard
- Question: In positive logic, which assignment is used?
- A: HIGH = 0 and LOW = 1
- B: HIGH = 1 and LOW = 0
- C: Both HIGH and LOW = 1
- D: Both HIGH and LOW = 0
- Answer: B
- Explanation: Positive logic assigns binary 1 to the HIGH level and binary 0 to the LOW level.

## `physics-u23-q12`
- Type: Concept
- Difficulty: Standard
- Question: In negative logic, which voltage level represents binary 1?
- A: HIGH
- B: LOW
- C: Both levels
- D: Neither level
- Answer: B
- Explanation: Negative logic reverses the usual assignment: LOW represents 1 and HIGH represents 0.

## `physics-u23-q13`
- Type: Concept
- Difficulty: Standard
- Question: Which statement about digital HIGH voltage is correct?
- A: It is always exactly 5 V
- B: It is always exactly 3.3 V
- C: Its accepted range depends on the logic family
- D: It must be negative
- Answer: C
- Explanation: HIGH is a logical state defined by voltage limits. Different logic families use different voltage ranges.

## `physics-u23-q14`
- Type: Application
- Difficulty: Standard
- Question: Which gate is commonly used to produce the SUM output of a half adder?
- A: AND
- B: OR
- C: XOR
- D: NOR
- Answer: C
- Explanation: A half adder has Sum = A XOR B and Carry = A AND B.

## `physics-u23-q15`
- Type: Concept
- Difficulty: Standard
- Question: An XNOR gate produces output 1 when:
- A: Its inputs differ
- B: Its inputs are equal
- C: Both inputs are changing
- D: Exactly one input is 1
- Answer: B
- Explanation: XNOR is an equality detector: 00 and 11 both produce output 1.

## `physics-u23-q16`
- Type: Concept
- Difficulty: Standard
- Question: Which sequence shows increasing integration level?
- A: VLSI, LSI, MSI, SSI
- B: SSI, MSI, LSI, VLSI
- C: MSI, SSI, VLSI, LSI
- D: LSI, SSI, MSI, VLSI
- Answer: B
- Explanation: The usual order from lower to higher integration is SSI, MSI, LSI, VLSI.

## `physics-u23-q17`
- Type: Numerical
- Difficulty: Standard
- Question: A logic circuit has 6 independent binary inputs. How many possible input combinations are there?
- A: 12
- B: 32
- C: 36
- D: 64
- Answer: D
- Explanation: N = 2^n = 2^6 = 64.

## `physics-u23-q18`
- Type: Numerical
- Difficulty: Standard
- Question: An input changes at 14 ns and the corresponding output changes at 21 ns. What is the propagation delay?
- A: 7 ns
- B: 14 ns
- C: 21 ns
- D: 35 ns
- Answer: A
- Explanation: Propagation delay = output transition time − input transition time = 21 − 14 = 7 ns.

## `physics-u23-q19`
- Type: Concept
- Difficulty: Standard
- Question: What does fan-in describe? (Extension)
- A: Number of inputs a gate is designed to accept
- B: Number of gates a power supply contains
- C: Time taken for an output transition
- D: Power consumed by a circuit
- Answer: A
- Explanation: Fan-in is the number of input signals a logic gate is designed to accept.

## `physics-u23-q20`
- Type: Concept
- Difficulty: Standard
- Question: What does fan-out describe? (Extension)
- A: Number of inputs a gate has
- B: Number of standard logic inputs an output can drive reliably
- C: Number of truth-table rows
- D: Difference between HIGH and LOW voltage
- Answer: B
- Explanation: Fan-out is the maximum number of compatible standard logic inputs that one gate output can drive under specified conditions.

## `physics-u23-q21`
- Type: Concept
- Difficulty: Standard
- Question: What is propagation delay?
- A: The voltage difference between HIGH and LOW
- B: The time between an input change and the corresponding output change
- C: The number of inputs on a gate
- D: The amount of current in a parallel circuit
- Answer: B
- Explanation: Propagation delay measures how long a gate takes to respond to an input transition.

## `physics-u23-q22`
- Type: Application
- Difficulty: Standard
- Question: Which statement correctly describes a parity bit?
- A: It guarantees correction of every transmission error
- B: It is added to data to make the number of 1s even or odd
- C: It converts analog data directly into voltage
- D: It increases the number of data bits without any checking purpose
- Answer: B
- Explanation: A parity bit supports simple error detection by setting the total number of 1s to an even or odd count. It cannot detect every possible error or correct errors.

## `physics-u23-q23`
- Type: Application
- Difficulty: Standard
- Question: Which statement about NAND and NOR is correct?
- A: Only NAND is universal
- B: Only NOR is universal
- C: Both NAND and NOR are universal gates
- D: Neither can be used to build other gates
- Answer: C
- Explanation: Either NAND gates alone or NOR gates alone can be combined to build NOT, AND and OR operations.

## `physics-u23-q24`
- Type: Concept
- Difficulty: Standard
- Question: Which expression is the second De Morgan's theorem?
- A: NOT(A OR B) = NOT A OR NOT B
- B: NOT(A AND B) = NOT A OR NOT B
- C: NOT(A AND B) = A AND B
- D: NOT(A OR B) = A OR B
- Answer: B
- Explanation: The complement of an AND expression equals the OR of the individual complements.
