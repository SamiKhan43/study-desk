# UNIT 3: Programming Fundamentals (Python)

**1.** Python's basic structures for single values (integers, floats, characters, booleans) are: A) abstract data structures  B) primitive data structures  C) linked lists  D) dictionaries **Ans: B**

**2.** Which is an abstract data structure? A) integer  B) float  C) tuple  D) boolean **Ans: C**

**3.** A list in Python is created using: A) round brackets  B) curly braces  C) angle brackets  D) square brackets **Ans: D**

**4.** A key characteristic of a list is that it is: A) immutable  B) mutable  C) unordered  D) unindexed **Ans: B**

**5.** Which represents a list with mixed data types? A) \["apple", 42, 3.142, True\]  B) ("apple", 42, 3.142, True)  C) {"apple", 42, 3.142, True}  D) none of these **Ans: A**

**6.** List indexing starts from: A) 1  B) -1  C) 0  D) 2 **Ans: C**

**7.** For `fruits = ["apple", "banana", "cherry"]`, `fruits[-1]` gives: A) apple  B) banana  C) TypeError  D) cherry **Ans: D**

**8.** For `nums = [0,1,2,3,4,5,6,7,8,9]`, `nums[2:6]` gives: A) \[2, 3, 4, 5\]  B) \[2, 3, 4, 5, 6\]  C) \[3, 4, 5, 6\]  D) \[2, 6\] **Ans: A**

**9.** In slicing `list[start:stop:step]`, the stop index is: A) included  B) excluded  C) always 0  D) the step **Ans: B**

**10.** `nums[::-1]` does what? A) removes items  B) sorts the list  C) reverses the list  D) copies half the list **Ans: C**

**11.** Slicing a list returns: A) the same list changed  B) an error  C) a tuple  D) a new list without changing the original **Ans: D**

**12.** The method that adds an item at the end of a list: A) insert()  B) append()  C) add()  D) update() **Ans: B**

**13.** `list.insert(0, x)` inserts: A) at the end  B) at the front  C) in the middle only  D) nothing **Ans: B**

**14.** `remove(value)` raises which error when the value is absent? A) KeyError  B) TypeError  C) ValueError  D) IndexError **Ans: C**

**15.** The method that removes all elements from a list: A) delete()  B) remove()  C) pop()  D) clear() **Ans: D**

**16.** `count(value)` returns: A) the number of occurrences of the value  B) the first index  C) the length  D) the largest item **Ans: A**

**17.** `sort(reverse=True)` sorts a list in: A) ascending order  B) descending order  C) random order  D) alphabetical order only **Ans: B**

**18.** A tuple is: A) ordered and mutable  B) unordered and mutable  C) ordered and immutable  D) unordered and unindexed **Ans: C**

**19.** A tuple is created with: A) ( )  B) \[ \]  C) { }  D) < > **Ans: A**

**20.** For `t = (1, 2, 3)`, the statement `t[0] = 99` gives: A) (99, 2, 3)  B) TypeError  C) KeyError  D) no output **Ans: B**

**21.** Tuples have only which methods? A) append() and insert()  B) add() and update()  C) count() and index()  D) sort() and reverse() **Ans: C**

**22.** For `t = (10, 20, 30, 40, 50)`, `t[1:4]` gives: A) (10, 20, 30)  B) (20, 30, 40)  C) (20, 30, 40, 50)  D) (30, 40) **Ans: B**

**23.** A tuple that contains a list: A) can never change  B) can have the inner list's contents changed  C) is not allowed  D) becomes a set **Ans: B**

**24.** This data structure is unordered and unindexed: A) list  B) tuple  C) dictionary  D) set **Ans: D**

**25.** A set stores: A) duplicate values  B) key-value pairs  C) only unique elements  D) only strings **Ans: C**

**26.** The correct way to create a set: A) s = \[1, 2, 3\]  B) s = (1, 2, 3)  C) s = 1,2,3  D) s = {1, 2, 3} **Ans: D**

**27.** The output of `print({1, 4, 3, 3, 2, 2})` is: A) {1, 4, 3, 3, 2, 2}  B) {1, 2, 3, 4}  C) error  D) {3, 2} **Ans: B**

**28.** Which method adds one element to a set? A) add()  B) update()  C) append()  D) insert() **Ans: A**

**29.** Which method adds many elements to a set at once? A) add()  B) discard()  C) remove()  D) update() **Ans: D**

**30.** `remove()` on a missing set element: A) raises an error  B) does nothing  C) adds it  D) clears the set **Ans: A**

**31.** `discard()` on a missing set element: A) raises an error  B) crashes  C) does not raise an error  D) returns True **Ans: C**

**32.** The union of two sets is written with: A) &  B) |  C) -  D) ^ **Ans: B**

**33.** For `A = {1,2,3,4}` and `B = {3,4,5,6}`, `A & B` is: A) {3, 4}  B) {1, 2}  C) {1, 2, 5, 6}  D) {1, 2, 3, 4, 5, 6} **Ans: A**

**34.** For the same sets, `A - B` is: A) {3, 4}  B) {5, 6}  C) {1, 2}  D) {1, 2, 5, 6} **Ans: C**

**35.** For the same sets, `A ^ B` (symmetric difference) is: A) {3, 4}  B) {1, 2, 5, 6}  C) {1, 2}  D) {1, 2, 3, 4, 5, 6} **Ans: B**

**36.** A dictionary stores data as: A) indexed items  B) unique elements only  C) key-value pairs  D) tuples only **Ans: C**

**37.** Accessing a missing dictionary key directly (`d["x"]`) raises: A) ValueError  B) KeyError  C) TypeError  D) IndexError **Ans: B**

**38.** `d.get("salary")` for a missing key returns: A) KeyError  B) 0 always  C) an empty string  D) None **Ans: D**

**39.** In `d = {"a": 1, "a": 2, "a": 3}`, `print(d)` gives: A) {'a': 1}  B) {'a': 3}  C) {'a': 6}  D) an error **Ans: B**

**40.** Which method returns key-value pairs as tuples? A) keys()  B) values()  C) items()  D) get() **Ans: C**

**41.** Dictionary view objects such as `keys()` are: A) fixed copies  B) strings  C) integers  D) live views that update automatically **Ans: D**

**42.** The keyword used to delete a dictionary key is: A) del  B) remove  C) drop  D) clear only **Ans: A**

**43.** Which built-in function returns the largest element? A) high()  B) max()  C) top()  D) large() **Ans: B**

**44.** `sum({5, 1, 9, 3, 7})` equals: A) 5  B) 9  C) 25  D) 15 **Ans: C**

**45.** `sorted()` on a set returns a: A) set  B) tuple  C) dictionary  D) list **Ans: D**

**46.** A function in Python is created with the keyword: A) function  B) def  C) fun  D) define **Ans: B**

**47.** Values passed into a function are called: A) parameters  B) returns  C) loops  D) modules **Ans: A**

**48.** The statement that sends a result back to the caller: A) print  B) input  C) return  D) break **Ans: C**

**49.** `len()`, `range()` and `sum()` are: A) user-defined functions  B) built-in functions  C) classes  D) modules **Ans: B**

**50.** A function written by the programmer is: A) built-in  B) a library  C) predefined  D) user-defined **Ans: D**

**51.** For `def add(a, b): return a + b`, `add(5, 3)` returns: A) 53  B) 2  C) 8  D) 15 **Ans: C**

**52.** A variable defined inside a function is: A) global  B) local  C) built-in  D) constant **Ans: B**

**53.** A variable defined outside all functions is: A) local  B) hidden  C) temporary  D) global **Ans: D**

**54.** Why are functions used? A) to repeat code many times  B) to make programs longer  C) for reusability and modularity  D) to avoid output **Ans: C**

**55.** File handling allows a program to: A) only print  B) create, read, write, update and delete files  C) compile code  D) draw graphs only **Ans: B**

**56.** The default file mode in `open()` is: A) 'w'  B) 'a'  C) 'rb'  D) 'r' **Ans: D**

**57.** Mode `'w'`: A) overwrites existing content  B) appends to the end  C) reads only  D) deletes the file **Ans: A**

**58.** Mode `'a'` writes data: A) at the beginning  B) at the end without deleting old data  C) over the old data  D) only in binary **Ans: B**

**59.** Mode `'rb'` is used to: A) write text  B) append text  C) read binary files such as images  D) delete a file **Ans: C**

**60.** Which file is human-readable? A) .jpg  B) .mp3  C) .dat  D) .txt **Ans: D**

**61.** `read()` returns the file contents as: A) a list  B) one string  C) a tuple  D) a dictionary **Ans: B**

**62.** `readline()` reads: A) all lines  B) one line at a time  C) one character  D) the file name **Ans: B**

**63.** `readlines()` reads: A) one line  B) a character  C) all lines at once  D) the mode **Ans: C**

**64.** The method that closes a file and saves the buffer: A) end()  B) stop()  C) exit()  D) close() **Ans: D**

**65.** The statement that closes a file automatically is: A) with  B) if  C) try  D) def **Ans: A**

**66.** Opening a nonexistent file in read mode raises: A) KeyError  B) FileNotFoundError  C) ValueError  D) TypeError **Ans: B**

**67.** Errors during file work are handled with: A) loops  B) functions only  C) try-except  D) sets **Ans: C**

---
