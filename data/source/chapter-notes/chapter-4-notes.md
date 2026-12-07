# Unit 4: Data and Analysis

**Class XII Computer Science | Sindh Board | Exam Preparation**

# Section A: Short Questions

## Overview

These answers are written with definitions, explanations and examples to help prepare for 3-mark questions.

## Short Question 1: What is data analysis? Explain its importance.

Data analysis is the process of collecting, organizing, examining and interpreting data to obtain useful information and draw conclusions. It helps people understand information, identify patterns and make better decisions. For example, a school can analyze students' examination results to identify subjects in which students need improvement. Similarly, businesses use data analysis to understand customer preferences and improve their services. Therefore, data analysis converts raw data into meaningful information that helps in solving problems and making decisions.

## Short Question 2: Differentiate between data and information.

Data refers to raw facts, figures or observations that have not yet been processed. By itself, data may not provide a clear meaning. Information is processed and organized data that has meaning and is useful for decision-making. For example, the marks 65, 75 and 85 are raw data. When we calculate their average and find that it is 75, the result becomes useful information. Thus, information is obtained by processing and interpreting data.

## Short Question 3: Why is Python used for data analysis?

Python is widely used for data analysis because it has simple and easy-to-understand syntax. It allows programmers to write and understand programs with less code. Python also provides powerful libraries such as Pandas for data manipulation, NumPy for numerical calculations and Matplotlib for creating graphs and charts. These libraries make it easier to collect, process, analyze and visualize large amounts of data. Therefore, Python is a popular language for data analysis.

## Short Question 4: What is a database? Why is it used?

A database is an organized collection of related data stored electronically so that it can be easily accessed, managed and updated. It is used to store large amounts of information in a systematic way. A database allows users to insert, search, modify and delete records efficiently. For example, a school database can store students' names, roll numbers, classes and examination marks. It reduces data duplication and makes information easier to manage.

## Short Question 5: What is a database connection?

A database connection is a link established between a Python program and a database. It allows the program to communicate with the database and perform different operations. Through a database connection, a program can execute SQL commands to insert, retrieve, update and delete records. In Python, the

sqlite3.connect()

function is used to connect to an SQLite database. After completing the required operations, the connection should be closed.

## Short Question 6: What is a database cursor? Explain its purpose.

A cursor is an object used to execute SQL statements through a database connection. It acts as an interface between a Python program and the database. A cursor allows programmers to execute commands such as

CREATE

,

INSERT

,

UPDATE

and

SELECT

. It can also retrieve records returned by a query using methods such as

fetchone()

and

fetchall()

. In Python, a cursor is created using the

connection.cursor()

method.

## Short Question 7: What is Pandas in Python? State its uses.

Pandas is a popular Python library used for data manipulation and analysis. It provides tools for organizing, cleaning and examining structured data. Its main data structures are Series and DataFrame. Pandas can read data from different file formats, including CSV and Excel files. It also provides functions for handling missing values, filtering records and performing calculations. Therefore, Pandas makes working with large datasets easier and more efficient.

## Short Question 8: What is a DataFrame in Pandas?

A DataFrame is a two-dimensional data structure provided by the Pandas library. It stores data in rows and columns, similar to a table in a database or a spreadsheet. Each column can contain a different type of data, such as names, numbers or dates. DataFrames make it easy to access, organize, filter and analyze information. For example, a student DataFrame may contain columns for roll number, name and marks.

## Short Question 9: How can a CSV file be read using Pandas?

A CSV (Comma-Separated Values) file is a text file used to store tabular data. In Python, the Pandas library provides the

read_csv()

function to read data from a CSV file. First, we import Pandas using

import pandas as pd

. Then we use

pd.read_csv("filename.csv")

to load the file into a DataFrame. After loading the data, we can display, filter and analyze its rows and columns. This function is useful when working with data stored in CSV format.

## Short Question 10: What are missing values in a dataset? How can they be handled?

Missing values are entries in a dataset where no value has been recorded. They may occur because information was not provided, was lost or was entered incorrectly. Missing values can affect calculations and produce inaccurate results if they are not handled properly. In Pandas, the

isnull()

function is used to identify missing values. The

fillna()

function replaces them with suitable values, while

dropna()

removes rows or columns containing missing values.

## Short Question 11: What is data visualization? Why is it important?

Data visualization is the process of presenting data in graphical form, such as charts, graphs and diagrams. It makes complex information easier to understand by showing patterns, comparisons and trends visually. It also helps users identify unusual values and relationships in a dataset. For example, a bar chart can compare students' marks in different subjects, while a line graph can show changes in temperature over several days. Matplotlib is a Python library used for creating data visualizations.

## Short Question 12: What is a bar chart? Give an example.

A bar chart is a graphical representation of data using rectangular bars. The length or height of each bar represents the value of a particular category. Bar charts are mainly used to compare quantities among different categories. They make it easy to identify which category has the highest or lowest value. For example, a bar chart can compare the marks obtained by students in different subjects. In Matplotlib, the

plt.bar()

function is used to create a bar chart.

## Short Question 13: What is a line graph? State its uses.

A line graph is a graphical representation of data in which individual data points are connected by straight lines. It is mainly used to show changes and trends over a period of time. It helps users understand whether values are increasing, decreasing or remaining constant. For example, a line graph can show the temperature recorded during seven days. In Python's Matplotlib library, the

plt.plot()

function is used to create a line graph.

## Short Question 14: What is a pie chart? Where is it used?

A pie chart is a circular graph divided into different sectors. Each sector represents a category's proportion or percentage of the total data. It is used to show how a whole quantity is divided among different categories. The size of each sector depends on the value it represents. For example, a pie chart can show how a student spends time on sleeping, studying, playing and other activities. In Matplotlib, the

plt.pie()

function is used to create a pie chart.

## Short Question 15: What is a histogram? How is it different from a bar chart?

A histogram is a graphical representation used to show the frequency distribution of continuous numerical data. It groups values into intervals called bins and displays their frequencies using adjacent rectangular bars. A histogram helps us understand the distribution and spread of numerical data. For example, it can show how many students obtained marks within different score ranges. Unlike a bar chart, which compares separate categories, a histogram represents numerical intervals. In Matplotlib, the

plt.hist()

function is used to create a histogram.

## Short Question 16: What is a scatter plot? Explain its purpose.

A scatter plot is a graph that displays data as individual points on a coordinate system. Each point represents a pair of numerical values. It is used to examine the relationship between two numerical variables. By observing the pattern of points, we can identify whether the variables have a positive, negative or no clear relationship. For example, a scatter plot can show the relationship between the number of hours studied and examination marks. In Matplotlib, the

plt.scatter()

function is used to create it.

## Short Question 17: What is a box plot? What information does it show?

A box plot is a graphical method used to represent the distribution and spread of numerical data. It summarizes data using five important values known as the five-number summary. These values are minimum, first quartile (Q1), median, third quartile (Q3) and maximum. The box represents the middle 50% of the data, while the lines called whiskers show the spread of the values. A box plot helps compare distributions and identify possible outliers. In Matplotlib, the

plt.boxplot()

function is used to create it.

## Short Question 18: Define mean, median and mode.

Mean, median and mode are measures of central tendency used to describe the central value of a dataset. Mean is the average of all values, calculated by dividing their sum by the total number of values. Median is the middle value when data is arranged in ascending or descending order. Mode is the value that occurs most frequently in a dataset. For example, in the dataset 2, 3, 3, 4, 8, the mean is 4, the median is 3 and the mode is 3.

## Short Question 19: What is range? How is it calculated?

Range is a measure of statistical dispersion that shows the difference between the highest and lowest values in a dataset. It is calculated by subtracting the minimum value from the maximum value. Formula: Range = Maximum Value − Minimum Value. For example, if the values are 5, 10, 15, 20 and 25, the maximum value is 25 and the minimum value is 5. Therefore, the range is 25 − 5 = 20.

## Short Question 20: Define variance and standard deviation.

Variance and standard deviation are measures of dispersion that describe how far data values are spread from the mean. Variance is calculated by finding the average of the squared differences between each value and the mean. Standard deviation is the positive square root of variance. A small standard deviation indicates that values are close to the mean, while a large standard deviation indicates that they are more spread out. Both measures help us understand the consistency and variation of data.

## Short Question 21: Differentiate between descriptive statistics and data visualization.

Descriptive statistics is the process of summarizing and describing the main features of a dataset using numerical measures such as mean, median, mode, range, variance and standard deviation. Data visualization presents information in graphical form, such as bar charts, line graphs, pie charts and histograms. Descriptive statistics explains data through numerical values, while data visualization explains it through graphs and charts. Both methods help users understand datasets and identify important patterns.


# Section B: Long Questions (10 Marks Each)

## Overview

These answers are written in a detailed board-exam style. Include suitable headings and examples in your examination.

## Long Question 1: Explain data analysis, its steps and importance.

#### Introduction

Data analysis is the process of collecting, organizing, cleaning, examining and interpreting data to obtain useful information and draw meaningful conclusions. It helps individuals and organizations make better decisions based on facts rather than guesses.

#### Steps of Data Analysis

1. Data Collection

  


It is the first step in which data is gathered from different sources, such as surveys, questionnaires, databases, websites and experiments.

2. Data Cleaning

  


In this step, incorrect, incomplete and duplicate data is identified and corrected or removed. Missing values are also handled to improve data quality.

3. Data Organization

  


The collected data is arranged in a structured form, such as tables, rows and columns. This makes it easier to understand and process.

4. Data Analysis

  


Different statistical methods and calculations are applied to examine the data, identify patterns and find relationships between values.

5. Data Visualization

  


The results are presented through graphs, charts and diagrams. Visualization makes complex data easier to understand.

6. Interpretation and Decision-Making

  


Finally, the results are interpreted to draw conclusions and make decisions.

#### Importance of Data Analysis

1. It helps in making accurate and informed decisions. 2. It identifies patterns, trends and relationships in data. 3. It helps organizations solve problems and improve performance. 4. It reduces uncertainty by providing evidence. 5. It helps predict future trends using available data.

#### Applications of Data Analysis

- **Education:** Schools analyze examination results to evaluate student performance.
- **Business:** Companies study customer behavior and sales records.
- **Healthcare:** Hospitals analyze patient records to improve services.
- **Banking:** Banks examine financial transactions and customer activities.

#### Conclusion

Data analysis is an important part of modern computing. It converts raw data into meaningful information and helps people understand problems, discover useful patterns and make better decisions.

## Long Question 2: Explain how Python connects with a database and performs database operations using SQLite.

#### Introduction

A database is an organized collection of data that can be accessed and managed electronically. Python can communicate with databases using database libraries. SQLite is a lightweight database that stores data in a single file and does not require a separate database server.

#### Important Database Components

1. Database Connection:

Establishes communication between a Python program and the database.

2. Cursor:

An object used to execute SQL statements and retrieve query results.

3. SQL:

Structured Query Language is used to create tables and insert, retrieve, update and delete records.

4. Commit:

Saves changes made to the database.

#### Steps to Connect Python with SQLite

Step 1: Import SQLite

  


The sqlite3 module is imported to work with SQLite databases.

Step 2: Establish Connection

  


The

connect()

function creates a connection to the database. If the database file does not exist, SQLite creates it.

Step 3: Create Cursor

  


A cursor object is created using the

cursor()

method. It is used to execute SQL commands.

Step 4: Create a Table

  


The

CREATE TABLE

statement creates a table with the required columns.

Step 5: Insert Records

  


The

INSERT INTO

statement adds new records to the table.

Step 6: Commit Changes

  


The

commit()

method saves the changes permanently.

Step 7: Retrieve Records

  


The

SELECT

statement retrieves records from the database. Methods such as

fetchall()

are used to obtain the results.

Step 8: Close Connection

  


The database connection is closed after completing the operations.

#### Python Program

```
import sqlite3

# Connect to database
connection = sqlite3.connect("school.db")

# Create cursor
cursor = connection.cursor()

# Create table
cursor.execute("""
CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY,
    name TEXT,
    marks INTEGER
)
""")

# Insert record
cursor.execute(
    "INSERT INTO students (name, marks) VALUES (?, ?)",
    ("Ali", 85)
)

# Save changes
connection.commit()

# Retrieve records
cursor.execute("SELECT * FROM students")

# Display records
records = cursor.fetchall()

for record in records:
    print(record)

# Close connection
connection.close()
```

#### Conclusion

Python and SQLite provide a simple way to store and manage data. By using connections, cursors and SQL statements, Python programs can perform different database operations efficiently.

## Long Question 3: Explain Pandas DataFrame and describe how to create, read and manipulate data using Pandas.

#### Introduction

Pandas is a Python library used for data manipulation and analysis. It provides powerful tools for working with structured data. Its main data structures are Series and DataFrame.

#### What is a DataFrame?

A DataFrame is a two-dimensional data structure consisting of rows and columns. It is similar to a spreadsheet or database table. Each column can contain a different type of data.

#### Creating a DataFrame

A DataFrame can be created using a Python dictionary.

```
import pandas as pd

data = {
    "Name": ["Ali", "Ahmed", "Sara"],
    "Marks": [85, 90, 78]
}

df = pd.DataFrame(data)

print(df)
```

#### Reading a CSV File

Pandas provides the

read_csv()

function to load data from a CSV file into a DataFrame.

```
import pandas as pd

df = pd.read_csv("students.csv")

print(df)
```

#### Reading an Excel File

The

read_excel()

function is used to read data from an Excel file.

```
df = pd.read_excel("students.xlsx")

print(df)
```

#### Adding a New Column

A new column can be added by assigning calculated or existing values to a column name.

```
df["Total"] = df["Math"] + df["Science"]

print(df)
```

#### Handling Missing Values

Missing values are empty or unavailable entries in a dataset. Pandas provides several functions to handle them.

1. isnull()

  


Identifies missing values.

```
print(df.isnull())
```

2. isnull().sum()

  


Counts missing values in each column.

```
print(df.isnull().sum())
```

3. fillna()

  


Replaces missing values with a specified value.

```
df = df.fillna(0)
```

4. dropna()

  


Removes rows containing missing values.

```
df = df.dropna()
```

#### Advantages of Pandas

1. It makes data manipulation easier. 2. It can read CSV and Excel files. 3. It provides functions for handling missing values. 4. It supports filtering, sorting and calculations. 5. It helps organize large datasets efficiently.

#### Conclusion

Pandas is an important Python library for data analysis. Its DataFrame structure and built-in functions make it easy to load, organize, clean and manipulate data.

## Long Question 4: Explain different methods of data representation and organization.

#### Introduction

Data representation is the process of presenting information in an organized and understandable form. Proper organization makes data easier to read, compare, analyze and interpret.

#### 1. Tabular Representation

In tabular representation, data is arranged in rows and columns. Each row usually represents a record, while each column represents a particular attribute.

Example:

```
+----------+-------+-------+
| Name     | Math  | English |
+----------+-------+-------+
| Ali      | 85    | 78    |
| Ahmed    | 90    | 82    |
| Sara     | 88    | 91    |
+----------+-------+-------+
```

It is useful for storing and comparing structured information.

#### 2. Frequency Distribution Table

A frequency distribution table shows how many times a particular value or range of values occurs in a dataset.

Example:

```
Marks Range       Frequency
0 - 20                2
21 - 40               4
41 - 60               8
61 - 80              10
81 - 100              6
```

It helps summarize large datasets and understand how values are distributed.

#### 3. Graphical Representation

Graphical representation displays data using visual forms such as charts and graphs. Common types include:

- **Bar Chart:** Compares values among different categories.
- **Line Graph:** Shows changes and trends over time.
- **Pie Chart:** Shows proportions of a whole.
- **Histogram:** Displays the frequency distribution of continuous numerical data.
- **Scatter Plot:** Shows the relationship between two numerical variables.
- **Box Plot:** Summarizes the spread and distribution of numerical data.

#### Advantages of Data Representation

1. Makes complex information easier to understand. 2. Helps compare different categories and values. 3. Identifies patterns and trends. 4. Summarizes large amounts of data. 5. Supports better analysis and decision-making.

#### Conclusion

Data can be organized through tables, frequency distributions and graphs. Choosing a suitable representation makes information clearer and improves the analysis process.

## Long Question 5: Explain different types of graphs used in data visualization with their applications.

#### Introduction

Data visualization is the graphical presentation of data using charts and graphs. It helps users understand large datasets, compare values and identify patterns. Python's Matplotlib library is commonly used to create different types of graphs.

#### 1. Bar Chart

A bar chart uses rectangular bars to compare values among different categories. The height or length of each bar represents the corresponding value.

Application:

Comparing students' marks in different subjects.

Matplotlib function:

plt.bar()

#### 2. Line Graph

A line graph connects individual data points with straight lines. It is used to show changes and trends over time.

Application:

Showing temperature changes during a week.

Matplotlib function:

plt.plot()

#### 3. Pie Chart

A pie chart is a circular graph divided into sectors. Each sector represents a proportion or percentage of the total data.

Application:

Showing the percentage of a household budget spent on different items.

Matplotlib function:

plt.pie()

#### 4. Histogram

A histogram represents the frequency distribution of continuous numerical data. It groups data into intervals called bins.

Application:

Showing the distribution of examination marks among students.

Matplotlib function:

plt.hist()

#### 5. Scatter Plot

A scatter plot displays individual points to show the relationship between two numerical variables.

Application:

Studying the relationship between study hours and examination marks.

Matplotlib function:

plt.scatter()

#### 6. Box Plot

A box plot summarizes the distribution of numerical data using the minimum, first quartile, median, third quartile and maximum values.

Application:

Comparing the spread of examination marks in different classes.

Matplotlib function:

plt.boxplot()

#### Conclusion

Different graphs are used for different purposes. Selecting the correct graph helps present data clearly and makes comparisons, patterns and relationships easier to understand.

## Long Question 6: Explain the main functions of Matplotlib with suitable Python examples.

#### Introduction

Matplotlib is a popular Python library used to create graphs and charts. It helps convert numerical data into visual representations, making it easier to understand and analyze information. The

pyplot

module provides simple functions for creating and customizing graphs.

#### Importing Matplotlib

```
import matplotlib.pyplot as plt
```

#### Important Matplotlib Functions

1. plt.bar()

  


Creates a bar chart to compare different categories.

```
subjects = ["Math", "English", "Science"]
marks = [85, 78, 92]

plt.bar(subjects, marks)
plt.show()
```

2. plt.plot()

  


Creates a line graph to display trends and changes over time.

```
days = [1, 2, 3, 4, 5]
temperature = [25, 27, 26, 30, 32]

plt.plot(days, temperature)
plt.show()
```

3. plt.pie()

  


Creates a pie chart to represent proportions of a whole.

```
values = [40, 30, 20, 10]
labels = ["Study", "Sleep", "Play", "Other"]

plt.pie(values, labels=labels, autopct="%1.1f%%")
plt.show()
```

4. plt.hist()

  


Creates a histogram to display the frequency distribution of numerical data.

```
marks = [45, 50, 55, 60, 65, 70, 75, 80]

plt.hist(marks, bins=5)
plt.show()
```

5. plt.scatter()

  


Creates a scatter plot to show the relationship between two numerical variables.

```
hours = [1, 2, 3, 4, 5]
marks = [40, 50, 60, 75, 85]

plt.scatter(hours, marks)
plt.show()
```

6. plt.boxplot()

  


Creates a box plot to summarize the distribution of numerical data.

```
marks = [45, 50, 55, 60, 65, 70, 75, 80]

plt.boxplot(marks)
plt.show()
```

#### Other Useful Functions

- `plt.title()` adds a title to the graph.
- `plt.xlabel()` adds a label to the horizontal axis.
- `plt.ylabel()` adds a label to the vertical axis.
- `plt.show()` displays the graph.
- `plt.figure()` creates a new figure for plotting.

#### Example of Graph Customization

```
import matplotlib.pyplot as plt

subjects = ["Math", "English", "Science"]
marks = [85, 78, 92]

plt.figure()
plt.bar(subjects, marks)

plt.title("Students' Marks")
plt.xlabel("Subjects")
plt.ylabel("Marks")

plt.show()
```

#### Conclusion

Matplotlib provides several functions for creating different types of graphs. These functions help programmers visualize data, compare values and present analytical results clearly.

## Long Question 7: Explain measures of central tendency: Mean, Median and Mode with examples.

#### Introduction

Measures of central tendency are statistical methods used to identify the central or typical value of a dataset. The three main measures are mean, median and mode.

#### 1. Mean

Mean is the arithmetic average of all values in a dataset. It is calculated by adding all values and dividing the sum by the total number of values.

Formula:

```
Mean = Sum of all values / Number of values
```

Example:

Consider the values: 10, 20, 30, 40, 50. Sum = 10 + 20 + 30 + 40 + 50 = 150 Number of values = 5 Mean = 150 / 5 = 30

#### 2. Median

Median is the middle value of a dataset after arranging the values in ascending or descending order.

For an odd number of values:

  


The middle value is the median. Example: 10, 20, 30, 40, 50 Median = 30

For an even number of values:

  


The median is the average of the two middle values. Example: 10, 20, 30, 40 Median = (20 + 30) / 2 = 25

#### 3. Mode

Mode is the value that occurs most frequently in a dataset. A dataset may have one mode, more than one mode or no mode.

Example:

Values: 2, 3, 3, 4, 5, 3, 6 The number 3 occurs three times, more than any other value. Therefore, Mode = 3.

#### Comparison

- **Mean:** Average of all values.
- **Median:** Middle value after arranging the data.
- **Mode:** Most frequently occurring value.

#### Importance

1. They summarize large datasets using a single value. 2. They help compare different datasets. 3. They describe the typical value of data. 4. They support statistical analysis and decision-making.

#### Conclusion

Mean, median and mode are important measures of central tendency. They describe the center of a dataset in different ways and help us understand numerical information.

## Long Question 8: Explain measures of dispersion: Range, Variance and Standard Deviation with examples.

#### Introduction

Measures of dispersion are statistical methods used to describe how spread out or scattered the values in a dataset are. They help us understand the amount of variation among data values. The main measures include range, variance and standard deviation.

#### 1. Range

Range is the difference between the maximum and minimum values in a dataset.

Formula:

```
Range = Maximum Value - Minimum Value
```

Example:

Values: 10, 20, 30, 40, 50 Maximum = 50 Minimum = 10 Range = 50 - 10 = 40

#### 2. Variance

Variance measures the average of the squared differences between each value and the mean. It shows how far the values are spread around the mean.

Population Variance Formula:

```
σ² = Σ(x - μ)² / N
```

Where:

- **σ²:** Population variance.
- **x:** Individual data value.
- **μ:** Population mean.
- **N:** Total number of values.
- **Σ:** Sum of all values.

Example:

Values: 2, 4, 6 Mean = (2 + 4 + 6) / 3 = 4 Squared differences:

```
(2 - 4)² = 4
(4 - 4)² = 0
(6 - 4)² = 4

Variance = (4 + 0 + 4) / 3
         = 8 / 3
         = 2.67 (approximately)
```

#### 3. Standard Deviation

Standard deviation is the positive square root of variance. It measures how far the values generally spread from the mean.

Formula:

```
Standard Deviation = √Variance
```

Using the previous example:

```
Variance = 2.67

Standard Deviation = √2.67
                   = 1.63 (approximately)
```

#### Difference Between Variance and Standard Deviation

- Variance measures the average squared deviation from the mean.
- Standard deviation is the square root of variance.
- Variance is expressed in squared units, while standard deviation uses the original unit of measurement.

#### Importance of Measures of Dispersion

1. They show how spread out the data values are. 2. They help compare the consistency of different datasets. 3. They identify variation in numerical information. 4. They provide additional information beyond the mean.

#### Conclusion

Range, variance and standard deviation are important measures of dispersion. They help describe the spread and consistency of data and provide a better understanding of a dataset.


# Section C: Practical Python Questions

## Overview

These programs cover important practical concepts from SQLite, Pandas and Matplotlib.

## Practical 1: Write a Python program to connect with an SQLite database.

Program:

```
import sqlite3

connection = sqlite3.connect("school.db")

print("Database connected successfully.")

connection.close()
```

Explanation:

- `import sqlite3` imports the SQLite module.
- `connect()` establishes a connection with the database.
- If the database does not exist, SQLite creates it.
- `close()` closes the database connection.

## Practical 2: Write a Python program to create a table and insert records into SQLite.

Program:

```
import sqlite3

connection = sqlite3.connect("school.db")
cursor = connection.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY,
    name TEXT,
    marks INTEGER
)
""")

cursor.execute(
    "INSERT INTO students (name, marks) VALUES (?, ?)",
    ("Ali", 85)
)

connection.commit()

print("Record inserted successfully.")

connection.close()
```

Explanation:

The program connects to an SQLite database and creates a cursor. The

CREATE TABLE

statement creates a students table. The

INSERT INTO

statement adds a student's record. Finally,

commit()

saves the changes and

close()

closes the connection.

## Practical 3: Write a Python program to retrieve and display records from an SQLite database.

Program:

```
import sqlite3

connection = sqlite3.connect("school.db")
cursor = connection.cursor()

cursor.execute("SELECT * FROM students")

records = cursor.fetchall()

for record in records:
    print(record)

connection.close()
```

Explanation:

The

SELECT

statement retrieves all records from the students table. The

fetchall()

method returns all matching records. A

for

loop displays each record individually.

## Practical 4: Write a Python program to create a Pandas DataFrame.

Program:

```
import pandas as pd

data = {
    "Name": ["Ali", "Ahmed", "Sara"],
    "Marks": [85, 90, 78]
}

df = pd.DataFrame(data)

print(df)
```

Explanation:

First, the Pandas library is imported using the alias

pd

. A dictionary stores students' names and marks. The

pd.DataFrame()

function converts the dictionary into a DataFrame, which is then displayed.

## Practical 5: Write a Python program to read a CSV file using Pandas.

Program:

```
import pandas as pd

df = pd.read_csv("students.csv")

print(df)
```

Explanation:

The Pandas library is imported. The

read_csv()

function reads the contents of the students.csv file and stores the data in a DataFrame. The

print()

function displays the loaded data.

## Practical 6: Write a Python program to add a calculated column to a DataFrame.

Program:

```
import pandas as pd

data = {
    "Name": ["Ali", "Ahmed", "Sara"],
    "Math": [80, 90, 70],
    "Science": [85, 80, 90]
}

df = pd.DataFrame(data)

df["Total"] = df["Math"] + df["Science"]

df["Average"] = df["Total"] / 2

print(df)
```

Explanation:

The program creates a DataFrame containing students' names and marks. A new column named Total is calculated by adding Math and Science marks. Another column named Average is calculated by dividing the total by 2.

## Practical 7: Write a Python program to identify and handle missing values using Pandas.

Program:

```
import pandas as pd

data = {
    "Name": ["Ali", "Ahmed", "Sara"],
    "Marks": [85, None, 90]
}

df = pd.DataFrame(data)

print("Missing values:")
print(df.isnull())

print("Missing values in each column:")
print(df.isnull().sum())

df["Marks"] = df["Marks"].fillna(0)

print("After handling missing values:")
print(df)
```

Explanation:

The program creates a DataFrame containing a missing marks value. The

isnull()

function identifies missing entries, while

isnull().sum()

counts them in each column. The

fillna(0)

function replaces the missing marks value with zero.

## Practical 8: Write a Python program to create a bar chart using Matplotlib.

Program:

```
import matplotlib.pyplot as plt

subjects = ["Math", "English", "Science"]
marks = [85, 78, 92]

plt.bar(subjects, marks)

plt.title("Students' Marks")
plt.xlabel("Subjects")
plt.ylabel("Marks")

plt.show()
```

Explanation:

The program imports Matplotlib's pyplot module. The subjects and marks are stored in lists. The

plt.bar()

function creates a bar chart. The title and axis labels describe the graph, while

plt.show()

displays it.

## Practical 9: Write a Python program to create a line graph.

Program:

```
import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5]
temperature = [25, 27, 26, 30, 32]

plt.plot(days, temperature)

plt.title("Weekly Temperature")
plt.xlabel("Days")
plt.ylabel("Temperature")

plt.show()
```

Explanation:

The program stores days and their corresponding temperatures in two lists. The

plt.plot()

function connects the data points to create a line graph. The graph displays how temperature changes over the five days.

## Practical 10: Write a Python program to create a pie chart.

Program:

```
import matplotlib.pyplot as plt

activities = ["Study", "Sleep", "Play", "Other"]
hours = [6, 8, 3, 7]

plt.pie(
    hours,
    labels=activities,
    autopct="%1.1f%%"
)

plt.title("Daily Activities")

plt.show()
```

Explanation:

The program stores daily activities and their corresponding hours in lists. The

plt.pie()

function creates a circular chart. The

labels

parameter displays category names, while

autopct

displays percentages on the chart.

## Practical 11: Write a Python program to create a histogram using Matplotlib.

Program:

```
import matplotlib.pyplot as plt

marks = [45, 50, 55, 60, 65, 70, 75, 80, 85]

plt.hist(marks, bins=5)

plt.title("Distribution of Marks")
plt.xlabel("Marks")
plt.ylabel("Frequency")

plt.show()
```

Explanation:

The program stores students' marks in a list. The

plt.hist()

function groups the marks into intervals called bins and displays their frequencies. The histogram helps us understand how marks are distributed.


# Section D: Solved Statistics Numericals

## Overview

Practice these examples carefully. Show the formula, substitution and final answer in your examination.

## Numerical 1: Calculate the mean of the following values: 10, 20, 30, 40, 50.

Formula:

```
Mean = Sum of all values / Number of values
```

Solution:

```
Given values = 10, 20, 30, 40, 50

Sum = 10 + 20 + 30 + 40 + 50
    = 150

Number of values = 5

Mean = 150 / 5

Mean = 30
```

Answer: Mean = 30

## Numerical 2: Find the median of the following values: 12, 8, 15, 10, 20.

Step 1: Arrange the values in ascending order.

```
8, 10, 12, 15, 20
```

Step 2: Identify the middle value.

There are 5 values. Since the number of values is odd, the median is the middle value.

Answer: Median = 12

## Numerical 3: Find the median of the following values: 10, 20, 30, 40, 50, 60.

Step 1: Arrange the values.

```
10, 20, 30, 40, 50, 60
```

Step 2: Identify the two middle values.

The two middle values are 30 and 40.

Formula:

```
Median = (Middle value 1 + Middle value 2) / 2
```

Solution:

```
Median = (30 + 40) / 2
       = 70 / 2
       = 35
```

Answer: Median = 35

## Numerical 4: Find the mode of the following values: 2, 3, 4, 3, 5, 3, 6.

Solution:

```
Values = 2, 3, 4, 3, 5, 3, 6

Frequency of 2 = 1
Frequency of 3 = 3
Frequency of 4 = 1
Frequency of 5 = 1
Frequency of 6 = 1
```

The number 3 occurs three times, which is more frequent than the other values.

Answer: Mode = 3

## Numerical 5: Calculate the range of the following values: 5, 10, 15, 20, 25.

Formula:

```
Range = Maximum Value - Minimum Value
```

Solution:

```
Maximum value = 25
Minimum value = 5

Range = 25 - 5
      = 20
```

Answer: Range = 20

## Numerical 6: Calculate the population variance and standard deviation of the values: 2, 4, 6.

Step 1: Calculate the mean.

```
Mean = (2 + 4 + 6) / 3
     = 12 / 3
     = 4
```

Step 2: Calculate the squared differences from the mean.

```
Value     Difference     Squared Difference

2         2 - 4 = -2        4
4         4 - 4 = 0         0
6         6 - 4 = 2         4

Sum of squared differences = 4 + 0 + 4
                           = 8
```

Step 3: Calculate population variance.

```
Population Variance = Sum of squared differences / N

                    = 8 / 3

                    = 2.67 (approximately)
```

Step 4: Calculate standard deviation.

```
Standard Deviation = √Variance

                   = √2.67

                   = 1.63 (approximately)
```

Answers:

- Population Variance = 2.67
- Standard Deviation = 1.63


# Section E: Quick Revision

## Important Python Functions

| Function | Purpose |
| --- | --- |
| `sqlite3.connect()` | Connects to an SQLite database. |
| `connection.cursor()` | Creates a database cursor. |
| `cursor.execute()` | Executes an SQL statement. |
| `connection.commit()` | Saves database changes. |
| `cursor.fetchall()` | Retrieves all query results. |
| `pd.DataFrame()` | Creates a Pandas DataFrame. |
| `pd.read_csv()` | Reads a CSV file. |
| `pd.read_excel()` | Reads an Excel file. |
| `df.isnull()` | Identifies missing values. |
| `df.fillna()` | Replaces missing values. |
| `plt.bar()` | Creates a bar chart. |
| `plt.plot()` | Creates a line graph. |
| `plt.pie()` | Creates a pie chart. |
| `plt.hist()` | Creates a histogram. |
| `plt.scatter()` | Creates a scatter plot. |
| `plt.boxplot()` | Creates a box plot. |
| `plt.show()` | Displays the graph. |

## Important Statistical Formulas

```
Mean = Sum of Values / Number of Values

Median (Odd N) = Middle Value

Median (Even N) =
(Sum of Two Middle Values) / 2

Range = Maximum - Minimum

Population Variance =
Σ(x - μ)² / N

Standard Deviation = √Variance
```

## Final Exam Checklist

- Understand the meaning and importance of data analysis.
- Learn the difference between data and information.
- Understand database connections, cursors and SQL operations.
- Practise creating and reading Pandas DataFrames.
- Learn how to identify and handle missing values.
- Understand the uses of different graphs.
- Memorize important Matplotlib functions.
- Practise mean, median, mode and range numericals.
- Practise population variance and standard deviation.
- Write Python programs with correct indentation and syntax.
