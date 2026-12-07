# UNIT 2: Computational Thinking and Algorithms

2A. Short questions with answers (3 marks each)

Priority A – Very important
Q1. Define Big O notation and state its purpose. (model paper Q2-i, textbook exercise)
Big O notation is a method used to describe the efficiency of an algorithm by measuring
how its running time or memory usage grows as the input size increases.

Purpose: (1) to compare algorithms, (2) to predict performance for large inputs, (3) to
identify efficient and inefficient solutions.

Q2. Compare trace table and stepwise reasoning. (model paper Q2-i, other option)

 Feature       Trace table                             Stepwise reasoning

 Meaning       A "paper execution" (manual             Breaking the algorithm into logical
               walkthrough) that records how           sections and verifying its "state" at
               variable values change                  each stage (logic verification)

 Method        Uses a table with a column for each     Uses careful logical thinking, no table
               variable, input/output and condition
               checks

 Best for      Small algorithm blocks, complex loops   Large systems, architectural logic and
               and beginners                           abstract proofs

 Effort        High (tedious for 1,000 iterations)     Moderate (needs logical deduction)

 Goal          Catching syntax and arithmetic errors   Catching conceptual and structural
                                                       flaws

Q3. Construct a trace table for the following code. (model paper Q2-x)

 numbers = [5, 10, 15, 20]
 for i in range(4):
        print(numbers[i])

 Loop      List index (i)    number[i]

 1         0                 5

 2         1                 10

 3         2                 15

 4         3                 20

Output printed: 5, 10, 15, 20 (each on a new line). The loop runs four times because
range(4) gives i = 0, 1, 2, 3.
Q4. Write an algorithm that counts the students who pass a class test (pass marks ≥ 40
out of 100). (model paper Q2-ii, textbook activity 1)

 Step 1:      Start
 Step 2:      SET Total = 0
 Step 3:      SET AllMarks = [35, 72, 40, 39, 88]
 Step 4:      FOR EACH marks FROM AllMarks DO
 Step 5:          IF marks >= 40 THEN
 Step 6:              SET Total = Total + 1
 Step 7:          END IF
 Step 8:      END FOR EACH
 Step 9: Print Total
 Step 10: End

Trace for the sample data (activity 2):

 Step    marks    Condition (marks >= 40)   Total

 2                                          0

 4–5     35       False                     0

 4–6     72       True                      1

 4–6     40       True                      2

 4–5     39       False                     2

 4–6     88       True                      3

Output: 3 students passed. (Follows the textbook's soldier-height example in style.)

Q5. What is a trace table? State its purpose and components. (textbook exercise)

A trace table is a technique used to monitor how the values of variables change during the
execution of an algorithm; it is a manual walkthrough or "paper execution".

Purpose: dry running (acting as the computer line by line), debugging (finding logical
errors where the algorithm runs but gives wrong output) and validation (confirming it
does what it should).

Components: line number, a column for every variable, input/output columns, and a
condition-check column (IF, WHILE, FOR).
Q6. What are the two key aspects used to evaluate algorithm clarity? (textbook
exercise)

Modularity and readability. Clarity means an algorithm is easy to read, understand and
modify; a clear algorithm is easier to maintain, debug and extend.

Q7. Differentiate between O(1) and O(n) with examples. (textbook exercise)

 O(1) – constant time                           O(n) – linear time

 Time stays the same whatever the input         Time grows in proportion to input size;
 size                                           doubling the input roughly doubles the time

 Example: accessing the first element of an     Example: searching for a name in an unsorted
 array                                          list, checking each element until found or the
                                                end

Q8. Compare the retrieval principles of a stack and a queue. (textbook exercise)

 Stack                                        Queue

 Last-In, First-Out (LIFO)                    First-In, First-Out (FIFO)

 Add = PUSH, remove = POP, both at the        Add = ENQUEUE at the rear, remove =
 top                                          DEQUEUE from the front

 The last element added is removed first      The first element added is removed first

 Example: plates; undo/redo in text           Example: ticket-counter line; printer task
 editors                                      scheduling

Priority B – Important
Q9. Define modularity. Why does it matter?

Modularity means breaking an algorithm into smaller, independent parts such as
functions, classes or modules. It makes the algorithm easier to understand, simplifies
debugging, encourages reuse and reduces overall complexity. It is evaluated by the Single
Responsibility Principle, coupling and abstraction.

Q10. What is the Single Responsibility Principle (SRP)?
The Single Responsibility Principle states that each module or function should have one clear responsibility. For example, a function that calculates a student's average should perform the calculation, while another function can display the result. Keeping responsibilities separate makes a program easier to test, debug and update. A function that performs unrelated tasks becomes difficult to understand and maintain.

Q11. How is readability of an algorithm evaluated?

By (i) naming conventions (e.g. velocity = distance / time instead of v = d / t ), (ii)
self-documentation (clear enough to explain itself), (iii) control-flow simplicity (avoid
deep nesting and too many IF/SWITCH), and (iv) consistency (same indentation, spacing
and naming style).

Q12. What is a data structure? Name its two classes.

A data structure is a systematic way of organizing and storing data so that it can be accessed, modified and processed efficiently. It helps arrange information according to the operations a program needs to perform. Data structures are broadly classified as **linear** and **non-linear**. Linear structures arrange items in a sequence, such as arrays, linked lists, stacks and queues. Non-linear structures organize data in relationships or hierarchies, such as trees and graphs.

Q13. Differentiate between linear and non-linear data structures.

 Linear                                         Non-linear

 Elements in a sequence, one after the other    Elements connected in hierarchical or
                                                interconnected ways

 Clear "before and after" (next/previous)       An item can link to many others, forming
 relationship                                   layers, branches or networks

 Array, linked list, stack, queue               Tree, graph

Q14. Name and explain the basic operations on data structures.

The basic operations are **insertion**, adding a new item; **deletion**, removing an item; **traversal**, visiting each item in a structure; **searching**, finding a required item; and **sorting**, arranging items in a particular order. These operations are used to manage data efficiently.

Q15. What is short-circuiting?

Short-circuiting is a method of evaluating logical expressions in which evaluation stops as soon as the final result is known. For example, in an AND expression, if the first condition is false, the remaining condition does not need to be checked. Similarly, in an OR expression, a true first condition makes further checking unnecessary. It saves time and avoids unnecessary operations.

Q16. What are the key considerations for assessing algorithm efficiency?

Algorithm efficiency is mainly measured in terms of **time complexity** and **space complexity**. Time complexity describes how the number of operations grows as the input size increases, while space complexity describes the memory required. Other useful considerations include the number of steps, conditions and repetitions. An efficient algorithm should use reasonable time and memory while still producing the correct result.

Q17. Define a linked list. What is a node?
A linked list stores data in a chain-like structure, not in one continuous block of memory. It
is made of separate elements called nodes; each node has the data and a link (pointer)
holding the address of the next node. The first node is the head; the last points to NULL.

Priority C – Additional preparation
Q18. Define tree, root and graph with examples.

A **tree** is a non-linear data structure that organizes elements in a hierarchy. The **root** is the topmost node from which the other nodes branch. For example, a college organization chart may show the principal, departments and staff in a tree structure. A **graph** is a collection of vertices (nodes) connected by edges. It does not need to follow a hierarchy; a road map and a social network are common examples.

Q19. State the three questions used to evaluate algorithm efficiency.

The three questions are: **Does it scale?** This checks how performance changes when the input becomes larger. **What is the bottleneck?** This identifies the part of the algorithm that takes the most time or uses the most resources. **Is the cost worth it?** This considers whether the improvement in speed justifies extra complexity, development effort or memory use.

Q20. Compare the efficiency of linear, logarithmic and nested-loop repetition.

A **linear loop O(n)** performs work proportional to the number of input items, so doubling the input roughly doubles the work. **Logarithmic repetition O(log n)** reduces the remaining problem at each step, as in binary search, and grows very slowly. **Nested loops O(n²)** may compare each item with many others; doubling the input can make the work about four times greater. The best choice depends on the problem and input size.

Q21. How is data retrieved from an array?

Data is retrieved from an array by using its index, which identifies the position of an element. In a zero-based index, the first item is at index 0 and the last item is at index n−1. The required element can be accessed directly without checking all earlier elements. For example, if `Array = [10, 20, 30]`, then `Array[2]` returns 30.

Q22. Explain two ways to retrieve data from a linked list.

Data can be retrieved by **position** or by **value (key)**. In both cases, traversal normally starts at the head node and follows each node's link until the required position or value is reached. Unlike an array, a linked list does not normally provide direct access by index, so earlier nodes must be visited first.

Q23. Why is binary search not always the best searching method?

Binary search requires the data to be sorted before searching, so arranging an unsorted list may require extra time. It is useful for large sorted collections because it repeatedly divides the search area in half. For a small or unsorted list, linear search is often simpler because it checks items one by one and does not require sorting. The suitable method depends on the data and the task.

2B. Long questions with answers (10 marks each)

Priority A

L1. Describe the main characteristics and applications of linear data structures.
Compare arrays and linked lists with an example. (model paper Q3, first option)
Introduction. A data structure is a systematic way of organising, storing and managing
data for efficient access, modification and processing. In linear data structures, elements
are arranged in a sequence, one after the other.

Main characteristics.

    Elements follow a clear sequential order with a "next" and "previous" relationship.
    Each item has a definite before-and-after position, like a straight line.
    Common operations are insertion, deletion, traversal, searching and sorting.
Types: array, linked list, stack, queue.

Types and applications.

 1. Array: same-type items placed next to each other in memory, accessed by index
    starting from 0. Application: storing student grades for a class (fixed size, quick
    access and update by index).
 2. Linked list: nodes joined by pointers. Application: music playlists and browser history
    (back/forward), where insertion and deletion are frequent.
 3. Stack (LIFO): push and pop at the top. Application: undo/redo in text editors, where
    the latest action is reversed first.
 4. Queue (FIFO): enqueue at rear, dequeue from front. Application: printer task
    scheduling, where documents print in the order received.

Comparison of array and linked list.

 Basis                Array                                Linked list

 Storage              Items of the same data type          Separate nodes anywhere in
                      placed together in one block of      memory, joined by links
                      memory

 Structure            Data only, with an index             Each node = data + pointer to the
                                                           next node

 Access               Direct access by index, very fast:   Sequential only: start at the head
                       A[3]                                and follow links one node at a time

 Insertion/deletion   Inefficient; existing elements       Suitable for frequent insertion
                      must be shifted                      and deletion

 Best use             When quick, direct access is         When data changes often and
                      needed                               order is followed

Example. Array A = [23, 76, 12, 90, 34, 68] has 23 at index 0, 76 at index 1, and so
on, so A[2] = 12 immediately. The same data as a linked list is HEAD -> 23 -> 76 -> 12
-> 90 -> 34 -> 68 -> NULL ; to reach 12 we must pass through 23 and 76.

Conclusion. The structure should match the problem: arrays for fast direct access, linked
lists for flexible changes, stacks for reverse-order access and queues for first-come, first-
served tasks.
L2. Explain the three fundamental questions used to evaluate an algorithm.
(textbook exercise; also covers efficiency)
Introduction. Algorithm efficiency is measured in terms of time and space, i.e. how fast it
runs and how much memory it uses. At a conceptual level three questions are asked.

 1. Does it scale? If the input becomes about 10 times larger, does the running time grow
    10 times (linear) or jump to about 100 times (quadratic)? Quadratic solutions often
    become too slow for large-scale use.
 2. What is the bottleneck? Attention goes to the most time-consuming part, usually the
    deepest loop or the most repeated operation. The aim is to find a way to get the same
    result with fewer iterations or fewer passes over the data.
 3. Is the cost worth it? A theoretically better algorithm, e.g. O(log n), may not be
    practical if it is harder to develop, understand or maintain. For a list of only 50 items, a
    simple linear solution O(n) may be better because of its simplicity, readability and
    ease of maintenance.

Importance. Good algorithm design is about balancing performance with simplicity and
practicality.

 Problem type           Efficient approach     Work

 Lookup                 Hash table             O(1)

 Sorted search          Binary search          O(log n)

 General processing     Single loop            O(n)

 Sorting                Divide and conquer     O(n log n)

L3. Analyse the role of Big O notation in measuring efficiency and scalability.
Explain with examples. (textbook exercise)
Definition and role. Big O describes how running time or memory grows as input size (n)
increases. It helps compare algorithms, predict performance on large inputs and spot
inefficient solutions. Rather than counting every instruction, we look at how often the
main operation repeats.

Common growth rates.
Notation     Name             Behaviour                             Example

 O(1)         Constant         Same time for 10 or 10 million        Accessing the first array
                               items                                 element

 O(log n)     Logarithmic      Grows very slowly; problem            Binary search
                               size is halved each step

 O(n)         Linear           Time proportional to input size       Searching an unsorted list

 O(n²)        Quadratic        Time proportional to the square       Checking duplicates by
                               of the input; nested loops            comparing every item with
                                                                     every other

Repetitions and conditions. The number of repetitions (loops) is the most significant
factor: a linear loop is good O(n), logarithmic repetition is excellent, nested loops are poor
O(n²). Conditions cost little time but increase complexity; nested conditions suggest a
brute-force approach, so short-circuiting is a design goal.

Scalability. If n doubles, an O(n) algorithm takes about twice as long, but an O(n²)
algorithm takes about four times as long, so quadratic algorithms become impractical for
large data.

Priority B

L4. Explain how algorithms are analysed for correctness using trace tables and stepwise reasoning.

**Introduction.** An algorithm is correct when it produces the expected result for every valid input. Correctness can be checked by manually tracing the steps and by reasoning about the logic of the algorithm.

**1. Trace table.** A trace table records the values of variables as an algorithm runs. It is useful for dry running, finding logical errors and confirming the output. A trace table normally contains columns for variables, input values, conditions and output.

**Worked example.** Consider the list [1.91, 2.01, 1.87, 1.57, 1.48]. The algorithm counts values between 1.57 m and 1.91 m, including both limits.

| Height | Condition (1.57 <= height <= 1.91) | Total |
|---:|---|---:|
| 1.91 | True | 1 |
| 2.01 | False | 1 |
| 1.87 | True | 2 |
| 1.57 | True | 3 |
| 1.48 | False | 3 |

The final total is **3**, so three values satisfy the condition.

**2. Stepwise reasoning.** Stepwise reasoning divides an algorithm into logical stages and checks whether each stage produces the correct state. The programmer checks the initial values, conditions, loop behaviour and final result. It is especially useful when an algorithm has several connected steps.

**Example: sum of numbers from 1 to N.** Set Total = 0, then add each number from 1 to N. For N = 5, the total becomes 1 + 2 + 3 + 4 + 5 = 15. For N = 0, the loop does not run and the result remains 0. These checks show that the algorithm handles both a normal case and an edge case.

**Difference.** A trace table records variable values in columns during execution, while stepwise reasoning explains why each stage is logically correct. Both methods help detect errors before a program is used.

**Conclusion.** Trace tables provide a visible record of execution, and stepwise reasoning checks the logic behind it. Using both gives stronger confidence in an algorithm's correctness.

L5. Explain how the clarity and efficiency of an algorithm can be refined.

**Introduction.** Algorithm refinement means improving a solution so that it is easier to understand, maintain and execute. Refinement should preserve the correct result while improving the way the steps are written or performed.

**A. Refinement for clarity**
1. **Use meaningful names:** Choose names such as totalMarks and average instead of unclear names such as x and y.
2. **Divide the solution into modules:** Separate a large task into smaller functions, each with one responsibility. For example, one function can calculate a total and another can calculate an average.
3. **Keep the structure simple:** Use clear indentation and avoid unnecessary nesting of conditions and loops.
4. **Use helpful comments:** Add short comments where the purpose of a step is not obvious. Comments should explain the reason, not repeat the code.

**B. Refinement for efficiency**
1. **Remove unnecessary operations:** Avoid repeating calculations or checking values that do not need to be checked again.
2. **Choose a suitable algorithm:** Binary search is suitable for sorted data, while linear search can be simpler for small or unsorted lists.
3. **Reuse calculated results:** Store a value when it will be needed again instead of calculating it repeatedly.
4. **Choose a suitable data structure:** Arrays allow direct access by index, while linked lists can be useful when frequent insertion and deletion are required.
5. **Reduce repeated work in loops:** For example, a bubble-sort implementation can shorten the inner loop after each pass because the largest remaining value has moved to its final position.

**Conclusion.** Clear algorithms are easier to read and maintain, while efficient algorithms use time and memory sensibly. Good refinement aims to achieve both without changing the required result.

L6. Compare stepwise reasoning and pseudocode. Explain algorithm decomposition.

**Introduction.** Algorithms can be planned and checked in different ways before they are converted into a program. Stepwise reasoning, pseudocode and decomposition help organize the solution and make its logic clear.

**Stepwise reasoning** is the process of dividing a solution into logical stages and checking the state and result at each stage. It focuses on why the steps are correct.

**Pseudocode** is an informal, language-independent way of writing an algorithm using simple statements that resemble programming instructions. It shows the order of operations without requiring the exact syntax of Python or another language.

| Stepwise reasoning | Pseudocode |
|---|---|
| Explains and verifies the logic stage by stage. | Represents the algorithm as an ordered set of instructions. |
| Focuses on checking conditions, states and correctness. | Focuses on describing what the computer should do. |
| May be written as explanations or logical checks. | Commonly uses words such as INPUT, SET, IF, ELSE, WHILE and OUTPUT. |

**Algorithm decomposition** means dividing a complex problem into smaller, manageable sub-problems. Each part can be designed and tested separately, then combined to form the complete solution. For example, a student-result program can be divided into input marks, calculate total, calculate average, assign grade and display result.

**Example pseudocode:**

```text
INPUT marks1, marks2, marks3
SET total = marks1 + marks2 + marks3
SET average = total / 3
OUTPUT total, average
```

**Conclusion.** Pseudocode describes the steps of a solution, stepwise reasoning checks their logic, and decomposition makes a large problem easier to manage. Together they support clear algorithm design.

L7. Explain how suitable data structures are identified in different problem scenarios.

**Introduction.** A data structure is a way of organizing data so that it can be stored, accessed and modified efficiently. The correct structure is selected by considering how the data is related and which operations are performed most often.

**1. Array.** An array is suitable when items are stored in an ordered sequence and are often accessed by position. For example, a class's examination marks can be stored in an array, where each student's mark is accessed by an index.

**2. Linked list.** A linked list is useful when items form a sequence and insertion or deletion is frequent. A music playlist can be represented as linked nodes, where each node stores a song and a link to the next item.

**3. Stack.** A stack follows Last-In, First-Out (LIFO). The most recently added item is removed first. It is suitable for undo operations, browser history and reversing a sequence of actions.

**4. Queue.** A queue follows First-In, First-Out (FIFO). The first item added is the first item removed. It is suitable for printer jobs, ticket lines and tasks waiting for processing.

**5. Tree.** A tree represents hierarchical relationships using parent and child nodes. Examples include a college organization chart and folders arranged in directories.

**6. Graph.** A graph represents relationships or connections between nodes. It is useful for road maps, social networks and routes between locations.

| Clue in the problem | Suitable structure |
|---|---|
| Direct access by position | Array |
| Frequent insertion or deletion in a sequence | Linked list |
| Most recent item must be processed first | Stack |
| First-come, first-served processing | Queue |
| Parent-child hierarchy | Tree |
| Many-to-many connections or routes | Graph |

**Conclusion.** The choice depends on the arrangement of data and the operations required. Selecting a suitable structure can make a solution simpler and more efficient.

2C. Important MCQs

Question                                    Answer

1    Technique that monitors how variable        Trace table
     values change during execution

2    Stepwise reasoning is also known as         Logic verification

3    Breaking an algorithm into smaller          Modularity
     independent parts

4    Principle that each module does one task    Single Responsibility Principle

5    velocity = distance / time shows            Naming conventions
     good readability because of

6    Algorithm efficiency is measured in         Time and space
     terms of

7    Objective of short-circuiting               Terminate evaluation as soon as the
                                                 required result is obtained

8    In a linked list each element is called a   Node

9    Edges in a graph represent                  Connections between nodes

10   Term for adding an element at the           Enqueue
     queue's rear

11   Stack operation that adds an element at     Push
     the top

12   Data structure following LIFO               Stack

13   Best structure for undo/redo                Stack

14   Efficiency of binary search                 O(log n)

15   Nested loops give                           O(n²), poor efficiency

16   Array index starts from                     0

17   Which structure follows "parent/child"      Tree
     logic
(Options for each are as in the textbook exercise; the board paper repeats items 1, 3, 6, 8
and 11.)

2D. Important definitions
    Algorithm: a step-by-step logical procedure used to solve a problem, independent of
    any programming language.
    Correct algorithm: one whose output matches the expected result for a given input.
    Trace table: technique to monitor how variable values change during execution
    (paper execution).
    Stepwise reasoning: breaking an algorithm into logical sections and verifying its state
    at each stage.
    Modularity: breaking an algorithm into smaller independent parts.
    Readability: how easily another person can understand the purpose and logic without
    running it.
    Big O notation: describes how running time or memory grows as input size grows.
    Data structure: systematic way of organising, storing and managing data for efficient
    access and processing.
    Array / Linked list / Stack / Queue / Tree / Graph: as in the short answers above.
    Traversal: going through each item one by one. Searching: finding a specific item.
    Sorting: arranging items in order.
