# UNIT 4: Data and Analysis

**1.** Data analysis is used to: A) delete data  B) interpret data  C) encrypt data  D) compress data **Ans: B**

**2.** Data analysis means: A) only storing data  B) hiding data  C) examining, organising and interpreting data  D) printing data **Ans: C**

**3.** Which library is commonly used for data analysis in Python? A) Flask  B) TensorFlow  C) Numpy only  D) Pandas **Ans: D**

**4.** Libraries are installed using: A) pip  B) def  C) print  D) open **Ans: A**

**5.** Which is NOT a data source? A) CSV file  B) database  C) compiler  D) API **Ans: C**

**6.** The communication that lets a program access and manage a data source is called: A) data connectivity  B) compilation  C) encryption  D) sorting **Ans: A**

**7.** A database is: A) a random file  B) an organised collection of related data  C) a program  D) a driver **Ans: B**

**8.** A lightweight database built into Python for small applications: A) MySQL  B) Oracle  C) SQLite  D) Excel **Ans: C**

**9.** A popular relational database for websites and large business applications: A) SQLite  B) MySQL  C) Pandas  D) Matplotlib **Ans: B**

**10.** Software that enables communication between Python and the database system: A) driver  B) cursor  C) table  D) query **Ans: A**

**11.** The object that creates, manages and closes the connection: A) cursor object  B) driver  C) connection object  D) SQL query **Ans: C**

**12.** The object that executes SQL queries and fetches results: A) connection object  B) cursor object  C) driver  D) database file **Ans: B**

**13.** The first step of connecting Python to SQLite: A) execute query  B) fetch results  C) close connection  D) import the library (sqlite3) **Ans: D**

**14.** `sqlite3.connect("school.db")` does what if the file does not exist? A) raises an error  B) creates it automatically  C) deletes data  D) closes **Ans: B**

**15.** `cur = conn.cursor()` creates a: A) table  B) driver  C) cursor object  D) database **Ans: C**

**16.** `CREATE TABLE` is an: A) SQL command  B) Python loop  C) pandas function  D) graph **Ans: A**

**17.** `conn.commit()` is used to: A) close the connection  B) save changes permanently  C) delete a table  D) fetch rows **Ans: B**

**18.** In `SELECT * FROM students`, `*` means: A) multiply  B) one row  C) comment  D) all records **Ans: D**

**19.** `cur.fetchall()` returns: A) one value  B) all rows from the query result  C) the cursor  D) nothing **Ans: B**

**20.** The last step of database connectivity: A) conn.close()  B) conn.commit()  C) cur.execute()  D) import sqlite3 **Ans: A**

**21.** A DataFrame in Pandas represents: A) a single value  B) a one-dimensional array  C) a two-dimensional table-like structure  D) a graph **Ans: C**

**22.** A DataFrame stores data in rows (records) and: A) keys  B) columns (attributes)  C) nodes  D) edges **Ans: B**

**23.** The function to read a CSV file in Pandas: A) read\_excel()  B) open\_csv()  C) read\_csv()  D) load() **Ans: C**

**24.** The function to read an Excel file: A) read\_csv()  B) read\_excel()  C) excel()  D) readfile() **Ans: B**

**25.** `df.head()` displays by default: A) the first five records  B) the last five records  C) all records  D) the column names only **Ans: A**

**26.** Creating `df['Total'] = df['Math'] + df['Science']` is: A) deleting data  B) creating a new variable (column)  C) plotting  D) reading a file **Ans: B**

**27.** In Pandas, a missing value is represented as: A) 0  B) blank  C) NaN  D) null string **Ans: C**

**28.** The function that identifies missing values: A) fillna()  B) isnull()  C) dropna()  D) mean() **Ans: B**

**29.** `df.isnull().sum()` gives: A) the sum of marks  B) the missing values removed  C) the mean  D) the count of missing values in each column **Ans: D**

**30.** The function that replaces missing values: A) fillna()  B) dropna()  C) isnull()  D) head() **Ans: A**

**31.** The function that removes rows containing missing values: A) fillna()  B) isnull()  C) mean()  D) dropna() **Ans: D**

**32.** Common ways to organise and represent data are tables, frequency distributions and: A) loops  B) graphs  C) functions  D) keys **Ans: B**

**33.** A frequency distribution table shows: A) how many values fall in each range  B) the mean only  C) the graph colours  D) the file path **Ans: A**

**34.** The most common Python library for data visualisation: A) Pandas  B) sqlite3  C) Matplotlib  D) Flask **Ans: C**

**35.** The command that creates a new graph figure in Matplotlib: A) plt.show()  B) plt.plot()  C) plt.draw()  D) plt.figure() **Ans: D**

**36.** The command that displays the final graph: A) plt.show()  B) plt.title()  C) plt.xlabel()  D) plt.figure() **Ans: A**

**37.** A bar graph compares values across: A) time only  B) categories  C) ranges only  D) two variables **Ans: B**

**38.** The syntax for a bar graph: A) plt.hist(x, y)  B) plt.pie(x, y)  C) plt.bar(x, y)  D) plt.scatter(x, y) **Ans: C**

**39.** The best graph for showing trends over time: A) line graph  B) pie chart  C) histogram  D) scatter plot **Ans: A**

**40.** A pie chart shows: A) trends  B) parts of a whole  C) relationships  D) quartiles **Ans: B**

**41.** `autopct` in a pie chart is used to show: A) the title  B) colours  C) percentages on slices  D) axis labels **Ans: C**

**42.** A histogram mainly shows: A) category comparison  B) relationship between variables  C) percentage of a whole  D) the distribution of continuous data **Ans: D**

**43.** In a histogram the bars: A) touch each other  B) are separate  C) are circles  D) are lines **Ans: A**

**44.** The ranges in a histogram are called: A) keys  B) bins  C) nodes  D) rows **Ans: B**

**45.** A scatter plot shows: A) the relationship between two numerical variables  B) parts of a whole  C) one category  D) file data **Ans: A**

**46.** In a scatter plot each dot represents: A) a category  B) a bin  C) one data point  D) a title **Ans: C**

**47.** A box plot summarises data using: A) mean only  B) five values: minimum, Q1, median, Q3, maximum  C) mode and range  D) three values **Ans: B**

**48.** The box in a box plot shows the middle: A) 25% of the data  B) 100% of the data  C) 75% of the data  D) 50% of the data **Ans: D**

**49.** The mean is calculated as: A) sum of values ÷ number of values  B) the middle value  C) the most frequent value  D) highest − lowest **Ans: A**

**50.** The mean of 70, 80 and 90 is: A) 70  B) 90  C) 80  D) 85 **Ans: C**

**51.** The median of 35, 10, 15, 70, 95 is: A) 35  B) 15  C) 70  D) 45 **Ans: A**

**52.** The median of an even number of values is: A) the first value  B) the average of the two middle values  C) the mode  D) the largest value **Ans: B**

**53.** The mode of 20, 25, 20, 30, 20, 25, 20 is: A) 25  B) 30  C) 20  D) 23 **Ans: C**

**54.** A data set may have: A) exactly one mode always  B) no mode only  C) two modes only  D) one, more than one, or no mode **Ans: D**

**55.** The measure most affected by extreme values: A) median  B) mode  C) range  D) mean **Ans: D**

**56.** The best measure for salaries with a few very high values: A) mean  B) median  C) mode  D) variance **Ans: B**

**57.** The best measure for "favourite fruit of students": A) mode  B) mean  C) median  D) range **Ans: A**

**58.** Range equals: A) highest + lowest  B) mean − mode  C) highest − lowest  D) median ÷ 2 **Ans: C**

**59.** A shop sold 120, 150 and 180 notebooks. The range is: A) 150  B) 60  C) 30  D) 180 **Ans: B**

**60.** Variance measures: A) the middle value  B) the most common value  C) the total  D) how far values differ from the mean **Ans: D**

**61.** A small variance means values are: A) close to the mean  B) far apart  C) all different  D) negative **Ans: A**

**62.** A value below the mean has: A) positive deviation  B) zero deviation  C) negative deviation  D) no deviation **Ans: C**

**63.** Marks 70, 80, 90, 60, 75: the minimum is: A) 70  B) 90  C) 75  D) 60 **Ans: D**

**64.** For marks 45, 60, 70, 55, 80, 70, 90, 65, 70 the median is: A) 65  B) 70  C) 67  D) 80 **Ans: B**

**65.** For the same marks the mode is: A) 70  B) 65  C) 45  D) 90 **Ans: A**

---
