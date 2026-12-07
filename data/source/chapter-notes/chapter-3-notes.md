# UNIT 3: Programming Fundamentals (Python)

3A. Short questions with answers (3 marks each)

Priority A – Very important
Q1. With the help of a program, show adding, updating and removing elements of a set.
(model paper Q2-iii)

A set is an unordered, unindexed, mutable collection of unique elements, written in curly
braces.
s = {1, 2, 3}

 # --- Adding ---
 s.add(4)                    # adds one element         -> {1, 2, 3, 4}

 # --- Updating (adding many) ---
 s.update([5, 6, 7])     # adds multiple items -> {1, 2, 3, 4, 5, 6, 7}
 s.update({8}, (9,))         # can mix any iterables

 # --- Removing ---
 s.remove(3)                 # removes 3; raises an error (KeyError) if not found
 s.discard(99)               # removes 99 if present; NO error if missing
 s.clear()                   # removes all elements -> set()

Explanation: add() inserts a single value, update() adds several values at once,
remove() deletes a value but raises an error if it is absent, discard() deletes only if it is
a member and stays silent otherwise, and clear() empties the set.

Q2. Differentiate between list and tuple in Python. (model paper Q2-iii, textbook
exercise)

 List                                           Tuple

 Ordered collection, mutable (items can be      Ordered collection, immutable (cannot be
 added, removed, changed)                       changed after creation); like a "read-only
                                                list"

 Created with square brackets [ ]               Created with parentheses ( )

 Allows duplicates and mixed data types         Allows duplicates and mixed data types

 Many methods: append, insert, remove,          Only two methods: count() and index()
 clear, count, index, sort, reverse

 Example: fruits = ["apple", "mango"]           Example: t = (10, 20, 30) ; t[0] = 99
                                                gives a TypeError

 Useful when data changes                       Protects data from accidental modification

Q3. Define the scope of a variable. (model paper Q2-vi)
Variable scope is the area of a program where a variable can be accessed or used. There
are two types: a local variable is defined inside a function and can be used only within
that function; a global variable is defined outside all functions and can be accessed
anywhere in the program.

 x = 10                 # global variable
 def show():
        print(x)        # accessible inside the function
 def add(a, b):
     result = a + b          # local variable
        return result

Q4. Differentiate between local and global variables.

| Local variable | Global variable |
|---|---|
| Declared inside a function. | Declared outside all functions. |
| Normally accessible only within the function where it is created. | Can be accessed by functions and statements throughout the module, subject to scope rules. |
| Usually exists while the function is running. | Remains available while the module is running. |
| Example: `result` created inside `add()`. | Example: `taxRate` declared at the top of a program. |

Local variables keep function data separate and reduce accidental changes. Global variables can be useful for shared values, but excessive use makes programs harder to test and maintain.

Q5. What are the different modes in file handling? (textbook exercise)

 Mode      Name          Description                              Pointer      If file

  'r'      Read          Opens for reading only; default mode     Beginning    Must exist

  'w'      Write         Opens for writing; overwrites all        Beginning    Created if
                         existing content                                      missing

  'a'      Append        Opens for writing; adds at the end       End          Created if
                                                                               missing

  'rb'     Read          Reads in binary (images, executables)    Beginning    Must exist
           binary

  'wb'     Write         Writes in binary; overwrites             Beginning    Created if
           binary                                                              missing

Q6. What is the benefit of using the with statement while working with files?
(textbook exercise)
The with block acts as a context manager. It closes the file automatically when the work
is done, even if an exception occurs, so the programmer need not remember close() .
This prevents wasted memory and file corruption. Example: with open('myfile.txt',
'w') as new_file: .

Q7. Define data structure and its types. (textbook exercise)

Data structures are fundamental components of programming languages that organise
data. Python's built-in data structures are classified as: primitive (basic structures for
single values: integers, floating-point numbers, characters, boolean) and abstract
(higher-level structures built from primitive types: arrays, linked lists, tuples, sets,
dictionaries).

Priority B – Important
Q8. What is a function? Why are functions used?

A function is a named, reusable block of code that performs a particular task. In Python, a user-defined function is created with the def keyword and runs when it is called. Functions help avoid repeating the same instructions in different parts of a program. They improve code reusability, modularity, readability and maintenance. For example, a function can calculate a student's average whenever it is needed.

Q9. Write the key components of a function.

(a) Function name: identifier used to call it. (b) Parameter (input): values passed into it. (c)
Function body: block that runs when it is called. (d) Return statement: sends a result back
to the caller.

 def add(a, b):               # name = add, parameters = a, b
      return a + b            # body with return statement
 print(add(10, 5))            # function call -> 15

Q10. Differentiate between built-in and user-defined functions.

**Built-in functions** are already provided by Python and can be used directly, such as len(), range() and sum(). **User-defined functions** are created by programmers with the def keyword to perform tasks needed by a program. For example, a programmer may define check_even_odd(number) to check whether a value is even or odd. Built-in functions save effort for common operations, while user-defined functions organize the program's own logic.

Q11. Name the common built-in functions used with data structures.

min() smallest element, max() largest element, len() number of elements, sum()
total of numeric elements, sorted() returns a sorted list. They work on lists, tuples, sets
and dictionaries ( sum() on dictionary values). For s = {5, 1, 9, 3, 7} : len 5, min 1,
max 9, sum 25, sorted [1, 3, 5, 7, 9] .
Q12. Define a dictionary. How is it different from .get() access?

A dictionary stores data as key-value pairs inside curly braces, with the key and value
separated by a colon. Keys are unique, it is mutable, ordered (insertion order preserved)
and duplicate keys are not allowed (the last value wins). d["salary"] raises a KeyError if
the key is missing, while d.get("salary") returns None (or a default value such as
d.get("salary", 0) ) with no error.

Q13. Define indexing and slicing in lists.

Indexing: using square brackets with an index number to read or update an element; starts
at 0, and negative indexes count from the right (-1 = last item). Slicing: extracting a portion
of a list using list[start:stop:step] ; start is inclusive, stop is exclusive, step is how
many to skip; it returns a new list without changing the original. E.g. nums[2:6] gives [2,
3, 4, 5] ; nums[::-1] reverses.

Q14. What is an exception? How are exceptions handled in file handling?

An exception is an error that occurs during execution and interrupts the normal flow,
possibly ending the program abnormally (e.g. opening a nonexistent file). It is handled by
enclosing file operations in a try block and catching errors such as FileNotFoundError ,
PermissionError or IOError in except blocks with a friendly message.

Q15. Name and explain common list methods in Python.

`append(value)` adds an item at the end; `insert(index, value)` adds an item at a chosen position; `remove(value)` removes the first matching value; `clear()` removes all items; `count(value)` counts occurrences; `index(value)` returns the position of the first match; `sort()` arranges the list in order; and `reverse()` reverses the current order. The `len()` function returns the number of items. These operations help programmers manage list data.

Q16. Give the advantages of lists, tuples and sets.

Lists: mutable, one list stores many values with an index from 0, easier than many separate
variables, can store different types. Tuples: immutable, protect data from accidental
change, store multiple data types, allow duplicates, keep order. Sets: mutable, unordered,
no indexing, remove duplicates automatically, support mathematical set operations.

Priority C – Additional preparation
Q17. Name the set operations: union | , intersection & , difference - , symmetric
difference ^ (each also has a method: union() , intersection() , difference() ,
symmetric_difference() ). For A = {1,2,3,4} , B = {3,4,5,6} : union {1,2,3,4,5,6} ,
intersection {3,4} , difference {1,2} , symmetric difference {1,2,5,6} .
Q18. Name the file object methods: read() (whole file as a string), readline() (one
line), readlines() (all lines at once), write("text") (add \n for new lines), close()
(flushes the buffer and frees resources).

Q19. Differentiate between text files and binary files.

A **text file** stores information as readable characters and can usually be opened in a text editor. Examples include `.txt`, `.csv` and `.py` files. A **binary file** stores information as bytes in a format intended to be interpreted by a particular program. Examples include images, audio and executable files such as `.jpg` and `.mp3`. Text files are suitable for readable records, while binary files are used for data such as pictures and sound.

Q20. What are dictionary views in Python?

Dictionary views are objects returned by the `keys()`, `values()` and `items()` methods. They provide a dynamic view of a dictionary's keys, values or key-value pairs. The `items()` method returns key-value pairs as tuples. A view reflects changes made to the dictionary, so it can be used to examine its current contents without creating a separate list.

Q21. Why is the `read()` method not efficient for very large files?

The `read()` method loads the entire file content into memory at once. If the file is very large, it may use a large amount of memory and slow down the program. Reading the file line by line processes a smaller portion at a time and is usually more suitable for large files.

Q22. What is the use of `end=""` in the `print()` function?

By default, `print()` moves the cursor to a new line after displaying a value. The `end` parameter changes what is printed at the end. When `end=""` is used, no extra character or new line is added, so the next output appears on the same line. It is useful when displaying file lines without adding unwanted blank lines.

3B. Long questions with answers (10 marks each)

Priority A

L1. What is file handling? What are the different modes available for file
handling in Python? Explain each in detail. (model paper Q5)
Introduction. File handling is the ability of a program to create, read, write, update and
delete files stored on a computer's disk. Variables lose their values when the program
ends, but files keep data permanent on storage. In Python it mainly means reading data
from files and writing data to files.

Types of files. Text file: data stored as readable characters (strings), openable in any text
editor, e.g. xyz.txt , abc.csv , xyz.py . Binary file: data stored as bytes for complex data
such as images, videos and compiled programs, e.g. xyz.jpg , abc.mp3 , xyz.dat .

Opening a file. Syntax: file_object = open(filepath, mode) . The function takes two
arguments, the file path (full name of the file) and the mode, and returns a file object.

Modes of file handling.

 1. Read 'r' : opens a file for reading only; this is the default mode (text read, 'rt' ).
    The pointer is at the beginning and the file must exist, otherwise an error occurs.
 2. Write 'w' : opens for writing and overwrites all existing content. The pointer is at
    the beginning; the file is created if missing.
3. Append 'a' : opens for writing and adds to the end of existing content without
    deleting it. The pointer is at the end; the file is created if missing.
 4. Read binary 'rb' : reads in binary mode (images, executables); pointer at the
    beginning; file must exist.
 5. Write binary 'wb' : writes in binary mode and overwrites content; pointer at the
    beginning; file created if missing.

Methods of the file object. read() returns the complete content as one string;
readline() reads one line at a time; readlines() reads all lines at once; write("text")
writes a string; close() closes the file, flushes the buffer to disk and frees resources.

Example (write, then read with with ).

 with open('myfile.txt', 'w') as new_file:
     new_file.write("the quick brown fox jumps over the lazy dog !!!")
 print("file has been created with text successfully")

 with open('myfile.txt', 'r') as new_file:
     for line in new_file:
           print(line, end="")

Line 1 opens myfile.txt in write mode (created if absent, old content erased); write()
puts the text in; the with statement closes the file automatically.

Error handling.

 try:
        with open('myfile.txt', 'r') as new_file:
           for line in new_file:
             print(line, end="")
 except FileNotFoundError:
        print("Error: The file does not exist.")
 except IOError:
        print("Error: An issue occurred while reading the file.")

Conclusion. Choosing the right mode matters: 'r' to read safely, 'w' to create or
replace, 'a' to add data, and 'rb' / 'wb' for binary data.
L2. Explain functions in Python with components and types of functions. (model
paper Q3, second option; textbook exercise)
Introduction. When the same instructions are written again and again, it is called
duplicate code, which makes programs long, hard to read and hard to update. A function
solves this by letting us write code once and reuse it wherever needed. Functions are
created with the def keyword and give code reusability, modularity, readability and
maintainability.

Components of a function.

 1. Function name: the identifier used to call it.
 2. Parameter (input): values passed into the function.
 3. Function body: the block of code that runs when the function is called.
 4. Return statement: sends a result back to the caller.

 def greet(name):                      # keyword def, function name, parameter
     print(f"Hello, {name}")           # body

 def add(a, b):
      return a + b                     # return statement

 greet("Ali")                          # function call
 print(add(10, 5))                     # call with arguments -> 15

Types of functions.

    Built-in functions: predefined in Python, e.g. len() , range() , sum() , min() ,
    max() , sorted() .
    User-defined functions: custom functions written by the programmer. Example:
    instead of rewriting the even/odd check, define check_even_odd(num) and call it as
    check_even_odd(10) (Even), check_even_odd(7) (Odd).

Functions with return values. A function can send results back using return . result =
add(5, 3) calls add with arguments 5 and 3, computes 5 + 3 and returns 8, so
print(result) outputs 8. In the calculator example, add , subtract , multiply and
divide each return a value (divide returns "Cannot divide by zero" when b is 0).

Scope. Variables inside a function are local; those outside are global.

Conclusion. Functions form the basis of modular and clean program design.
Priority B

L3. Discuss common built-in functions used with Python data structures.

**Introduction.** Python provides built-in functions that make it easier to examine and process collections such as lists, tuples and sets. They reduce the amount of code needed for common operations.

| Function | Purpose | Example |
|---|---|---|
| len() | Returns the number of items. | len([4, 7, 9]) gives 3. |
| min() | Returns the smallest item. | min([4, 7, 9]) gives 4. |
| max() | Returns the largest item. | max([4, 7, 9]) gives 9. |
| sum() | Adds numeric items. | sum([4, 7, 9]) gives 20. |
| sorted() | Returns a new sorted list. | sorted([9, 4, 7]) gives [4, 7, 9]. |

These functions can also be used with dictionaries. By default, min(), max() and sorted() operate on dictionary keys; use dictionary.values() when the required operation is on values. sum() is normally applied to numeric values, for example sum(marks.values()).

**Example program:**

```python
marks = [45, 22, 89, 34, 60]
print("Number of students:", len(marks))
print("Highest mark:", max(marks))
print("Lowest mark:", min(marks))
print("Total marks:", sum(marks))
print("Sorted marks:", sorted(marks))
```

**Common list methods.** append() adds an item at the end, insert() adds an item at a position, remove() deletes a matching item, clear() empties the list, count() counts a value, index() finds its position, sort() arranges the list and reverse() reverses its order.

**Conclusion.** Built-in functions and list methods simplify collection handling and help programmers write shorter, clearer programs.

L4. Explain the Python data structures: list, tuple, set and dictionary.

**Introduction.** Python provides built-in data structures to store and organize collections of values. The four commonly used structures are lists, tuples, sets and dictionaries. They differ in ordering, mutability and the way items are accessed.

**1. List.** A list is an ordered and mutable collection. It is written inside square brackets and allows duplicate values and different data types.

```python
subjects = ["English", "Physics", "English"]
subjects.append("Computer Science")
print(subjects[0])
```

A list is suitable when items may need to be added, removed or updated. It supports indexing and slicing.

**2. Tuple.** A tuple is an ordered but immutable collection, usually written inside parentheses. Its values cannot be changed after creation, although it can contain duplicate values.

```python
coordinates = (24.9, 67.0)
print(coordinates[0])
```

Tuples are useful for values that should remain fixed, such as a pair of coordinates.

**3. Set.** A set is a mutable collection of unique items. It is written using curly braces and does not support indexing because it is unordered.

```python
colours = {"red", "blue", "red"}
colours.add("green")
print(colours)
```

The repeated value red is stored only once. Sets are useful for removing duplicates and performing union, intersection and difference operations.

**4. Dictionary.** A dictionary stores data as key-value pairs. It is mutable and preserves insertion order. Keys must be unique and are used to retrieve their associated values.

```python
student = {"name": "Sara", "marks": 85}
student["grade"] = "A"
print(student["name"])
```

Dictionaries are useful when each value needs a meaningful label, such as storing a student's name, roll number and marks.

**Comparison of the four structures**

| Property | List | Tuple | Set | Dictionary |
|---|---|---|---|---|
| Brackets | [ ] | ( ) | { } | {key: value} |
| Ordered | Yes | Yes | No | Yes, insertion order |
| Mutable | Yes | No | Yes | Yes |
| Duplicates | Allowed | Allowed | Not stored | Keys must be unique |
| Access | By index | By index | Membership/iteration | By key |

**Traversing collections.** Lists and tuples can be traversed with a for loop. Sets can also be traversed, but their order should not be relied upon. Dictionaries can be traversed using keys(), values() or items() to access keys, values or key-value pairs.

**Conclusion.** Lists are useful for changeable sequences, tuples for fixed collections, sets for unique values and dictionaries for labelled data. The choice depends on how the information must be stored and used.

L5. Describe functions with return values using suitable examples.

**Introduction.** A function with a return value performs a task and sends its result back to the part of the program that called it. In Python, the return statement is used to send this result. The returned value can be stored in a variable, displayed or used in another calculation.

**Example 1: Addition**

```python
def add(a, b):
    result = a + b
    return result

total = add(10, 5)
print(total)
```

Here, a and b are parameters. When add(10, 5) is called, the function calculates 15 and returns it. The returned value is stored in total and displayed. The function can be called again with different arguments without rewriting the calculation.

**Example 2: Finding an average**

```python
def calculate_average(marks):
    total = sum(marks)
    return total / len(marks)

average = calculate_average([70, 80, 90])
print(average)
```

The function receives a list of marks, calculates their sum, divides it by the number of marks and returns the average. The caller does not need to know the internal steps to use the result.

**Importance of return values.** They allow functions to be reused, make programs modular, separate calculation from display and make testing easier. A function that only uses print() displays information, while a function that uses return gives a value back for further processing.

**Conclusion.** Return values make functions more flexible because their results can be stored, reused and combined with other operations.

L6. Write a Python program that stores student names in a list, records attendance, counts present students and displays a summary.

**Explanation.** The program stores student names in a list and asks for each student's attendance status. It counts the students marked as present and then displays the total.

```python
students = ["Ali", "Sara", "Ahmed", "Ayesha"]
present_count = 0

for name in students:
    status = input("Is " + name + " present? (yes/no): ")
    if status.lower() == "yes":
        present_count = present_count + 1

absent_count = len(students) - present_count
print("Total students:", len(students))
print("Present:", present_count)
print("Absent:", absent_count)
```

**Working.** The for loop visits each name in the list. The input() function receives the attendance status. If the answer is yes, the counter increases by one. After the loop, the number of absent students is calculated by subtracting the present count from the total number of students.

**Conclusion.** Lists and loops make it possible to process attendance records without writing separate instructions for every student.

L7. Describe a grade-tracker project using file handling in Python.

**Introduction.** A grade tracker is a simple program that stores student names and marks in a text file. It demonstrates how file handling can preserve information after a program ends. The project uses write, append and read modes.

**1. Create the file.** Write mode (w) creates a file if it does not exist and replaces its previous content if it already exists.

```python
with open("grades.txt", "w") as file:
    file.write("Ali: 75\n")
    file.write("Sara: 88\n")
```

**2. Add another student.** Append mode (a) adds new information at the end without removing existing records.

```python
with open("grades.txt", "a") as file:
    file.write("Ahmed: 80\n")
```

**3. Read and calculate results.** Read mode (r) opens the file for reading. Each line is split at the colon to separate the student's name from the marks.

```python
total = 0
count = 0

with open("grades.txt", "r") as file:
    for line in file:
        name, mark = line.strip().split(":")
        total = total + int(mark)
        count = count + 1
        print(name, mark)

if count > 0:
    average = total / count
    print("Total marks:", total)
    print("Average marks:", average)
```

**Working.** The with statement closes the file automatically after each operation. The strip() method removes the newline, split(":") separates the name and mark, and int() converts the mark from text into a number. A counter is used to calculate the average correctly.

**Conclusion.** This project demonstrates how a Python program can store, update and process student records using text files.

3C. Important MCQs

 #      Question                                     Answer

 1      Key characteristic of a list                 Mutable

 2      List with mixed data types                    ["apple", 42, 3.142, True]

 3      Output of fruits[-1] for ["apple",           cherry
        "banana", "cherry"]

 4         "geek" in data (dictionary has key        True
        "geek")
Question                                     Answer

 5        Correct way to create a set                  S = {1, 2, 3}

 6        Exception for a missing dictionary key       KeyError
          accessed directly

 7        Data structure that is unordered and         Set
          unindexed

 8        Built-in function that returns the largest   max()
          element

 9        Statement that automatically closes files    with (textbook's options are misprinted;
                                                       the answer is the with statement)

 10       Method that removes all elements from a      clear()
          list

 11       Python lists are created using               square brackets

 12       A tuple is an                                immutable data structure

 13       Dictionaries store data as                   key-value pairs

 14       The function that returns the number of      len()
          elements

 15       Default file mode                            'r' (read)

 16       Mode that adds data at the end of a file     'a' (append)

 17       .discard() on a missing element              No error

 18       Method that adds many elements to a set      update()
          at once

3D. Important definitions
      Data structure: a way of organising and storing data; Python's built-ins are lists,
      tuples, sets and dictionaries.
      List: ordered, mutable collection in square brackets that allows duplicates.
      Tuple: ordered, immutable collection in parentheses.
      Set: unordered, unindexed collection of unique elements.
Dictionary: collection of unique keys mapped to values.
    Function: reusable block of code that performs a specific task.
    Return statement: sends a result back to the caller.
    Scope: area of a program where a variable can be used (local or global).
    File handling: ability of a program to create, read, write, update and delete disk files.
    Exception: an error during execution that interrupts normal program flow.
    Context manager ( with ): automatically manages resources, closing the file even if
    an error occurs.

Interim priority list (Units 1–3)
Prepare in this order. Everything under First matches a model-paper question directly.

First (matches model paper wording):

 1. Unit 2: Big O (define and purpose); trace table vs stepwise reasoning; trace-table
    practice (loop over a list); algorithm for counting passing students; linear structures
    with array vs linked list (long).
 2. Unit 1: components of HCI; accessibility in HCI; testing and evaluation methods (long);
    prototype life cycle (long).
 3. Unit 3: set program (add, update, remove); list vs tuple; scope of a variable; file
    handling and modes (long); functions with components and types (long).
 4. MCQ facts: trace table, efficiency (time and space), node, set unordered, max() ,
    clear() , push, modularity, mixed list, set creation.

Second: SRP, readability, short-circuiting, O(1) vs O(n), stack vs queue, UI vs UX, low-fi vs
high-fi, need analysis, HCI problems, local vs global, with statement, dictionary .get() ,
slicing, exceptions.

Third: career opportunities, Figma steps, definitions of GUI/CLI/VUI/NUI, set
mathematical operations, dictionary views, infographic note.

Units 4 and 5 are included in the Study Desk chapter collection. Their notes cover data analysis, database connectivity, Pandas, statistics, machine learning, neural networks, secure collaboration and computer security.
