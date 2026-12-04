import type { Lesson } from '../types/academy';

const B = {
  overview: 'lesson-py-1-b01',
  ch2Heading: 'lesson-py-1-b02',
  ch2Guide: 'lesson-py-1-b03',
  ch2Code: 'lesson-py-1-b04',
  ch3Heading: 'lesson-py-1-b05',
  ch3Guide: 'lesson-py-1-b06',
  ch3Code: 'lesson-py-1-b07',
  ch4Heading: 'lesson-py-1-b08',
  ch4Guide: 'lesson-py-1-b09',
  ch4Code: 'lesson-py-1-b10',
  ch5And6Heading: 'lesson-py-1-b11',
  ch5And6Code: 'lesson-py-1-b12',
  ch7And8Heading: 'lesson-py-1-b13',
  ch7And8Guide: 'lesson-py-1-b14',
  ch7And8Code: 'lesson-py-1-b15',
  ch9To11Heading: 'lesson-py-1-b16',
  ch9To11Guide: 'lesson-py-1-b17',
  ch10And11Code: 'lesson-py-1-b18',
  ch12And13Heading: 'lesson-py-1-b19',
  ch12And13Guide: 'lesson-py-1-b20',
  ch12And13Code: 'lesson-py-1-b21',
  ch14Heading: 'lesson-py-1-b22',
  ch14Code: 'lesson-py-1-b23',
  ch15Heading: 'lesson-py-1-b24',
  ch15Project1Code: 'lesson-py-1-b25',
  ch15Project2And3Code: 'lesson-py-1-b26',
  ch16Heading: 'lesson-py-1-b27',
  ch16Guide: 'lesson-py-1-b28',
  ch17Heading: 'lesson-py-1-b29',
  ch17Guide: 'lesson-py-1-b30',
  ch18Heading: 'lesson-py-1-b31',
  ch18Warning: 'lesson-py-1-b32',
  ch18Code: 'lesson-py-1-b33',
  ch19Heading: 'lesson-py-1-b34',
  ch19Exercises: 'lesson-py-1-b35',
  ch20Heading: 'lesson-py-1-b36',
  ch20Sol1To4Code: 'lesson-py-1-b37',
  ch20Sol5To9Code: 'lesson-py-1-b38',
  exercise: 'lesson-py-1-b39',
  quiz: 'lesson-py-1-b40',
  ch21And22Heading: 'lesson-py-1-b41',
  ch21Summary: 'lesson-py-1-b42',
  ch22References: 'lesson-py-1-b43',
} as const;

export const PYTHON_COMPREHENSIONS_LESSON: Lesson = {
  id: 'lesson-py-1',
  courseId: 'course-python-mastery',
  orderIndex: 1,
  title: 'Comprehensions, Dictionaries & Frequency Maps',
  description:
    'Master List, Dictionary, and Set Comprehensions, Dictionaries & CRUD/methods, Nested Dictionaries, Frequency Maps (loops, get(), collections.Counter), Time Complexity O(1)/O(n), 3 Practical Projects, 9 Exercises with Sample Solutions, and Official References in Python 3.',
  durationMinutes: 95,
  published: true,
  objectives: [
    'Understand the meaning and usage of Comprehensions in Python',
    'Build List Comprehensions with expressions, if filters, if-else transforms, and nested loops',
    'Create Dictionary Comprehensions including zip() pairing and value transformations',
    'Create Set Comprehensions to eliminate duplicates cleanly',
    'Understand Dictionary structure, Key hashability/immutability, and insertion ordering',
    'Add, modify, access safely via get(), and remove items with pop(), del, clear(), and popitem()',
    'Use essential Dictionary methods: keys(), values(), items(), update(), setdefault(), and copy()',
    'Iterate cleanly over Dictionary keys, values, and key-value items',
    'Build Frequency Maps with loops and dict.get(key, 0) + 1',
    'Count words, characters, numbers, product sales, and student grade distributions',
    'Use collections.Counter and most_common() for fast data counting',
    'Apply Comprehensions, Dictionaries, and Frequency Maps in real-world programs with optimal O(1)/O(n) complexity',
  ],
  expectedOutput:
    "Normalized: ['python', 'python', 'python', 'data', 'data', 'ai']\nFrequency: {'python': 3, 'data': 2, 'ai': 1}\nRepeated: {'python': 3, 'data': 2}",
  commonMistakes: [
    'Using () instead of [] in a comprehension, producing a Generator Expression instead of a List',
    'Forgetting key: value syntax inside {}, creating a Set instead of a Dictionary Comprehension',
    'Indexing a missing key with dict[key] causing KeyError instead of dict.get(key, default)',
    'Writing frequency[item] += 1 before initializing missing keys with frequency.get(item, 0)',
    'Repeating duplicate keys in a Dictionary literal, silently overwriting the earlier value',
  ],
  summary:
    'Comprehensions let you construct lists, sets, and dictionaries concisely; Dictionaries store fast O(1) key-value lookups; and Frequency Maps (using dict.get or collections.Counter) count and analyze occurrences in O(n) time across Data Analysis, Algorithms, Backend, and AI.',
  blocks: [
    {
      id: B.overview,
      type: 'info',
      title: 'Chapter 1: Introduction & Syllabus Roadmap (Chapters 1–22)',
      content: `In Python programming, we regularly work with student rosters, exam scores, product prices, word counts, user profiles, and repeated item counts. Python equips us with three core tools:

1. **Comprehensions** — Concise, readable syntax for constructing Lists, Sets, and Dictionaries from existing iterables.
2. **Dictionaries** — Key-Value data structures providing fast \`O(1)\` average-time lookup and structured storage.
3. **Frequency Maps** — A Dictionary technique (or \`collections.Counter\`) for counting how many times each element occurs.

- **Full Curriculum Scope:** Chapters 1–22 (Comprehensions, List/Dict/Set Comprehensions, Dictionary CRUD & Methods, Loops, Nested Dictionaries, Frequency Maps via Loops/\`get()\`/\`Counter\`, 3 Practical Projects, Loop vs Comprehension Comparison, Complexity \`O(1)/O(n)\`, 5 Common Pitfalls, 9 Exercises + Solutions, Summary & Official Python Docs).`,
    },
    {
      id: B.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: What Are Comprehensions?',
    },
    {
      id: B.ch2Guide,
      type: 'explanation',
      title: '2.1–2.2 Definition & General Comprehension Syntax',
      content: `**Comprehensions** let us construct a new data structure from an existing iterable in a single, expressive line instead of writing multi-line \`for\` loops with \`.append()\`.

General syntax: \`[expression for item in iterable]\`

| Element | Meaning |
|---|---|
| \`[]\` | Brackets that construct a new List |
| \`expression\` | Calculation or transformation applied to each item |
| \`for\` | Starts the comprehension loop |
| \`item\` | Variable holding each element |
| \`in\` | Specifies the source iterable |
| \`iterable\` | Any sequence or iterable (List, \`range\`, Tuple, String, Set, Dict) |`,
    },
    {
      id: B.ch2Code,
      type: 'code',
      title: '2.1–2.2 For Loop vs List Comprehension & Squares',
      language: 'python',
      content: `numbers = [1, 2, 3, 4, 5]

# Method 1: Standard For Loop
result_loop = []
for number in numbers:
    result_loop.append(number * 2)
print("Loop:", result_loop)  # [2, 4, 6, 8, 10]

# Method 2: List Comprehension
result_comp = [number * 2 for number in numbers]
print("Comp:", result_comp)  # [2, 4, 6, 8, 10]

# Squares from range(1, 6)
squares = [x ** 2 for x in range(1, 6)]
print("Squares:", squares)  # [1, 4, 9, 16, 25]`,
    },
    {
      id: B.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: List Comprehensions',
    },
    {
      id: B.ch3Guide,
      type: 'explanation',
      title: '3.1–3.6 Expressions, Filtering (if), Conditional Values (if-else) & Nested Loops',
      content: `**List Comprehensions** transform, compute, select, filter, or generate new lists cleanly:
- **Basic:** \`[expression for item in iterable]\`
- **Filter with \`if\`:** \`[expression for item in iterable if condition]\` — keeps only elements where \`condition\` evaluates true (e.g. \`x % 2 == 0\`).
- **Conditional output with \`if-else\`:** \`[expr_true if condition else expr_false for item in iterable]\` — transforms every element into one of two outputs.
- **Important distinction:** \`if\` at the **end** *filters* items (\`[x for x in numbers if x > 5]\`); \`if-else\` **before \`for\`** *chooses the output value* (\`["Pass" if x >= 50 else "Fail" for x in scores]\`).
- **Nested List Comprehension:** Chains multiple \`for\` clauses (\`[number for row in matrix for number in row]\`) to flatten 2D matrices or filter nested items.`,
    },
    {
      id: B.ch3Code,
      type: 'code',
      title: '3.2–3.6 List Comprehension Patterns (Filter, If-Else, Nested Matrix)',
      language: 'python',
      content: `numbers = [1, 2, 3, 4, 5, 6, 7, 8]

# 3.2–3.3 Copy & Expressions
copy_nums = [x for x in numbers[:5]]
squares = [x ** 2 for x in numbers[:5]]
times_ten = [x * 10 for x in [2, 4, 6, 8]]
print("Copy:", copy_nums, "| Squares:", squares, "| x10:", times_ten)

# 3.4 Filtering with if
even_numbers = [x for x in numbers if x % 2 == 0]
greater_than_5 = [x for x in [2, 4, 6, 8, 10, 12] if x > 5]
print("Evens:", even_numbers, "| >5:", greater_than_5)

# 3.5 Value selection with if-else
labels = ["Even" if x % 2 == 0 else "Odd" for x in numbers[:6]]
scores = [90, 42, 75]
outcomes = ["Pass" if s >= 50 else "Fail" for s in scores]
print("Labels:", labels)
print("Outcomes:", outcomes)

# 3.6 Nested List Comprehension (Flatten 2D Matrix & Filter Evens)
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]
flat = [number for row in matrix for number in row]
flat_evens = [
    number
    for row in matrix
    for number in row
    if number % 2 == 0
]
print("Flat:", flat)
print("Matrix Evens:", flat_evens)`,
    },
    {
      id: B.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: What Is a Dictionary?',
    },
    {
      id: B.ch4Guide,
      type: 'explanation',
      title: '4.1–4.7 Key-Value Structure, Creation, Safe Access & Deletion',
      content: `A **Dictionary** stores data as **Key : Value** pairs, where the **Key** identifies the entry and the **Value** holds the associated data.

| Key | Value |
|---|---|
| \`"name"\` | \`"Dara"\` |
| \`"age"\` | \`20\` |
| \`"grade"\` | \`"A"\` |

### 4.2 Seven Core Properties
1. Stores entries as \`key: value\` pairs.
2. Keys **cannot be duplicated**.
3. Values **can** be duplicated.
4. Keys must be **Immutable & Hashable** (e.g., \`str\`, \`int\`, \`tuple\`).
5. Values can hold any Python type (lists, dicts, objects, numbers).
6. Preserves insertion order (guaranteed since Python 3.7+).
7. Mutable: you can add, update, and delete entries dynamically.

### 4.4 & 4.7 Access & Deletion Summary
- \`student["email"]\` raises \`KeyError\` if missing; prefer \`student.get("email", "Not Found")\`.
- \`pop("age")\` removes the key and returns its value; \`del student["age"]\` deletes by key; \`popitem()\` removes the last inserted pair; \`clear()\` empties the dictionary.`,
    },
    {
      id: B.ch4Code,
      type: 'code',
      title: '4.1–4.7 Creating, Accessing (get), Updating & Deleting Dictionary Items',
      language: 'python',
      content: `# 4.3 Four ways to create Dictionaries
person = {"name": "Sokha", "age": 25, "city": "Phnom Penh"}
empty_dict = {}
student = dict(name="Dara", age=20, grade="A")
from_tuples = dict([("name", "Dara"), ("age", 20), ("grade", "A")])

# 4.4 Accessing safely with get()
print(student["name"], student["age"])
print("Missing email:", student.get("email"))            # None
print("With fallback:", student.get("email", "Not Found"))

# 4.5–4.6 Adding & Updating
student_edit = {"name": "Dara", "age": 20}
student_edit["grade"] = "B"   # Add
student_edit["grade"] = "A"   # Update
print("Updated:", student_edit)

# 4.7 Deleting items (pop, del, popitem, clear)
removed_age = student_edit.pop("age")
print("After pop('age'):", student_edit, "Removed:", removed_age)

sample = {"name": "Dara", "age": 20, "grade": "A"}
sample.popitem()  # Removes ('grade', 'A')
del sample["age"]
print("After popitem & del:", sample)
sample.clear()
print("After clear():", sample)`,
    },
    {
      id: B.ch5And6Heading,
      type: 'heading',
      title: 'Chapters 5 & 6: Essential Dictionary Methods & For Loops',
    },
    {
      id: B.ch5And6Code,
      type: 'code',
      title: '5.1–6.5 keys(), values(), items(), update(), setdefault(), copy() & Loops',
      language: 'python',
      content: `student = {"name": "Dara", "age": 20, "grade": "A"}

# 5.1–5.3 Views
print("Keys:", list(student.keys()))
print("Values:", list(student.values()))
print("Items:", list(student.items()))

# 5.4–5.6 update(), setdefault(), copy() (Shallow Copy!)
student.update({"grade": "A+", "city": "Phnom Penh"})
student.setdefault("age", 99)      # Ignored because 'age' exists (remains 20)
student.setdefault("major", "CS")  # Added because 'major' is missing
cloned = student.copy()
print("Cloned:", cloned)

# 6.1–6.5 Iterating over Dictionaries
scores = {"Dara": 90, "Sokha": 85, "Vanna": 75, "Sophea": 95}
for key in scores:
    print("Key:", key)
for value in scores.values():
    print("Value:", value)
for name, score in scores.items():
    print(f"{name} scored {score}")

total = sum(scores.values())
average = total / len(scores)
print("Total:", total, "| Average:", average)`,
    },
    {
      id: B.ch7And8Heading,
      type: 'heading',
      title: 'Chapters 7 & 8: Dictionary & Set Comprehensions',
    },
    {
      id: B.ch7And8Guide,
      type: 'explanation',
      title: '7.1–8.3 Dictionary Comprehensions, zip(), Set Comprehensions & Comparison',
      content: `### Dictionary Comprehension
Syntax: \`{key_expression: value_expression for item in iterable}\`
- **Pairing two lists with \`zip()\`:** Pairs elements index-by-index and stops at the shortest iterable.
- **Currency & conditional transformations:** Easily convert USD prices to KHR (\`* 4000\`) or assign \`"Pass"\` / \`"Fail"\` statuses.

### Set Comprehension
Syntax: \`{expression for item in iterable}\` — produces a **Set** with unique elements only (element order in a Set is not guaranteed).

### 8.3 Comparing List, Dictionary & Set Comprehensions
| Type | Syntax | Result Type | Duplicates |
|---|---|---|---|
| List Comprehension | \`[x for x in data]\` | \`list\` | Preserves duplicates |
| Dictionary Comprehension | \`{k: v for k, v in data}\` | \`dict\` | Unique Keys (last Value wins) |
| Set Comprehension | \`{x for x in data}\` | \`set\` | Removes duplicates |`,
    },
    {
      id: B.ch7And8Code,
      type: 'code',
      title: '7.1–8.3 Dictionary & Set Comprehension Examples',
      language: 'python',
      content: `# 7.1–7.2 Dict squares & filtering evens
numbers = [1, 2, 3, 4, 5, 6]
squares_dict = {x: x ** 2 for x in numbers[:5]}
even_squares = {x: x ** 2 for x in numbers if x % 2 == 0}
print("Dict squares:", squares_dict)
print("Even squares:", even_squares)

# 7.3 Pair two lists using zip()
names = ["Dara", "Sokha", "Vanna"]
scores_list = [90, 85, 75]
students = {name: score for name, score in zip(names, scores_list)}
print("Zipped:", students)

# 7.4–7.5 Currency conversion & if-else grading
prices_usd = {"Book": 5, "Pen": 2, "Bag": 15}
prices_khr = {product: price * 4000 for product, price in prices_usd.items()}
grades = {name: ("Pass" if s >= 50 else "Fail") for name, s in {"Dara": 90, "Sokha": 40, "Vanna": 75}.items()}
print("Prices KHR:", prices_khr)
print("Grades:", grades)

# 8.1–8.3 Comparing List vs Set vs Dict comprehensions
raw = [1, 2, 2, 3, 3]
list_result = [x * 2 for x in raw]
set_result = {x * 2 for x in raw}
dict_result = {x: x * 2 for x in raw}
print("List:", list_result, "| Set:", set_result, "| Dict:", dict_result)`,
    },
    {
      id: B.ch9To11Heading,
      type: 'heading',
      title: 'Chapters 9, 10 & 11: Frequency Maps (Loop & get())',
    },
    {
      id: B.ch9To11Guide,
      type: 'explanation',
      title: '9.1–11 Frequency Map Concept, 8 Use Cases, 6-Step Trace & get()',
      content: `A **Frequency Map** uses a Dictionary to count how many times each element appears in a dataset (**Frequency** = occurrence count, **Map** = Key-to-Value mapping).

### 9.2 Eight Real-World Use Cases
1. Count words inside articles or documents
2. Count character frequencies in strings
3. Count recurring numbers in streams
4. Find the most frequent (mode) item
5. Analyze product sales volumes
6. Group student grade counts (\`A\`, \`B\`, \`C\`, \`D\`)
7. Categorize user segments
8. Detect duplicate records

### 10.2 Step-by-Step Trace on \`[1, 2, 2, 3, 3, 3]\`
| Step | Current Number | Frequency Map |
|---|---:|---|
| 1 | 1 | \`{1: 1}\` |
| 2 | 2 | \`{1: 1, 2: 1}\` |
| 3 | 2 | \`{1: 1, 2: 2}\` |
| 4 | 3 | \`{1: 1, 2: 2, 3: 1}\` |
| 5 | 3 | \`{1: 1, 2: 2, 3: 2}\` |
| 6 | 3 | \`{1: 1, 2: 2, 3: 3}\` |

Using \`frequency[n] = frequency.get(n, 0) + 1\` replaces the 4-line \`if/else\` branch with one clean, idiomatic expression.`,
    },
    {
      id: B.ch10And11Code,
      type: 'code',
      title: '10.1–11 Building Frequency Maps with if/else vs dict.get()',
      language: 'python',
      content: `numbers = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4]

# Chapter 10: Explicit if / else
freq_loop = {}
for number in numbers:
    if number in freq_loop:
        freq_loop[number] += 1
    else:
        freq_loop[number] = 1
print("Loop Frequency:", freq_loop)

# Chapter 11: Concise dict.get(key, 0) + 1
freq_get = {}
for number in numbers:
    freq_get[number] = freq_get.get(number, 0) + 1
print("get() Frequency:", freq_get)`,
    },
    {
      id: B.ch12And13Heading,
      type: 'heading',
      title: 'Chapters 12 & 13: Frequency Maps with Counter & Practical Applications',
    },
    {
      id: B.ch12And13Guide,
      type: 'explanation',
      title: '12.1–13.5 collections.Counter, most_common() & Real-World Counting',
      content: `\`Counter\` (from \`collections\`) is a specialized \`dict\` subclass built specifically to count elements across any iterable (numbers, characters, split words, tuples):
- \`Counter(iterable)\` counts all items immediately.
- \`text.lower().split()\` normalizes case before counting so \`"Python"\`, \`"python"\`, and \`"PYTHON"\` map to a single key.
- \`frequency.most_common(k)\` returns the top \`k\` \`(element, count)\` tuples sorted descending by frequency.`,
    },
    {
      id: B.ch12And13Code,
      type: 'code',
      title: '12.1–13.5 Counter, Word/Char/Sales/Grade Counting & Most Frequent Element',
      language: 'python',
      content: `from collections import Counter

# 12.1 & 12.3 Counter and most_common()
nums = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4]
num_freq = Counter(nums)
print("All counts:", num_freq.most_common())
print("Top 2:", num_freq.most_common(2))
top_num, top_count = num_freq.most_common(1)[0]
print("Most Frequent:", top_num, "Count:", top_count)

# 12.2 & 13.2 Word Frequency (case-insensitive)
text = "Python is easy and python is powerful PYTHON"
word_freq = Counter(text.lower().split())
print("Words:", dict(word_freq))

# 13.1 Character Frequency
print("Chars in 'programming':", dict(Counter("programming")))

# 13.3–13.4 Product Sales & Student Grades
sales = ["Phone", "Laptop", "Phone", "Mouse", "Laptop", "Phone"]
for product, qty in Counter(sales).items():
    print(f"{product} : {qty}")

grades = ["A", "B", "A", "C", "B", "A", "D"]
print("Grades:", dict(Counter(grades)))`,
    },
    {
      id: B.ch14Heading,
      type: 'heading',
      title: 'Chapter 14: Nested Dictionaries',
    },
    {
      id: B.ch14Code,
      type: 'code',
      title: '14.1–14.3 Nested Dictionary Access, Traversal & Dictionary Comprehension',
      language: 'python',
      content: `students = {
    "student1": {"name": "Dara", "age": 20, "score": 90},
    "student2": {"name": "Sokha", "age": 21, "score": 85},
}

# 14.1 Access nested keys
print("Student 1:", students["student1"]["name"])
print("Student 2 Score:", students["student2"]["score"])

# 14.2 Nested traversal
for student_id, details in students.items():
    print("ID:", student_id)
    for key, value in details.items():
        print(" ", key, ":", value)

# 14.3 Build Nested Dictionary using Comprehension
raw_scores = {"Dara": 90, "Sokha": 40, "Vanna": 75}
results = {
    name: {
        "score": score,
        "status": "Pass" if score >= 50 else "Fail",
    }
    for name, score in raw_scores.items()
}
print("Nested Results:", results)`,
    },
    {
      id: B.ch15Heading,
      type: 'heading',
      title: 'Chapter 15: Practical Projects (Projects 1–3)',
    },
    {
      id: B.ch15Project1Code,
      type: 'code',
      title: 'Project 1: Student Grade Manager (Pass/Fail, Average & Top Scorers)',
      language: 'python',
      content: `students = {
    "Dara": 90,
    "Sokha": 45,
    "Vanna": 80,
    "Sophea": 95,
    "Rith": 60,
}

results = {
    name: ("Pass" if score >= 50 else "Fail")
    for name, score in students.items()
}
average = sum(students.values()) / len(students)
top_students = {
    name: score
    for name, score in students.items()
    if score > 80
}

print("Student Results:", results)
print("Average Score:", average)
print("Top Students:", top_students)`,
    },
    {
      id: B.ch15Project2And3Code,
      type: 'code',
      title: 'Project 2: Word Frequency Analyzer & Project 3: Numeric Data Analyzer',
      language: 'python',
      content: `from collections import Counter

# Project 2: Word Frequency Analyzer
# Note: split() alone retains trailing punctuation (e.g. 'easy.' vs 'easy')
text = """Python is easy.
Python is powerful.
Python is popular."""
words = text.lower().split()
word_freq = Counter(words)
print("Word Frequency:")
for word, count in word_freq.items():
    print(word, ":", count)
print("Most Common Words:", word_freq.most_common(3))

# Project 3: Numeric Data Analyzer
numbers = [10, 20, 20, 30, 30, 30, 40, 40, 50, 50, 50, 50]
num_freq = Counter(numbers)
even_numbers = [n for n in numbers if n % 2 == 0]
print("Frequency:", num_freq)
print("Even Numbers:", even_numbers)
print("Most Common:", num_freq.most_common(1))
print("Total:", sum(numbers), "| Count:", len(numbers))`,
    },
    {
      id: B.ch16Heading,
      type: 'heading',
      title: 'Chapter 16: Comprehensions vs For Loops',
    },
    {
      id: B.ch16Guide,
      type: 'explanation',
      title: '16.1–16.3 Side-by-Side Comparison & When to Choose Each',
      content: `| Dimension | For Loop | Comprehension |
|---|---|---|
| **Syntax** | Multiple lines | Compact single expression |
| **Readability** | Better for complex multi-step logic | Better for simple transformations |
| **Building a List** | Usually calls \`append()\` repeatedly | Builds the List directly |
| **Building a Dict** | Assigns \`key\` & \`value\` manually | Builds the Dictionary directly |
| **Usage** | Multi-purpose control flow | Transforming & filtering data |
| **Maintainability** | Clearer when handling rich logic | Clearer when logic is short |

- **Use a For Loop** when you have multiple conditions, multi-step side effects, error handling (\`try/except\`), \`break\`, \`continue\`, or complex logic.
- **Use a Comprehension** when creating a new List/Set/Dictionary, filtering, or transforming values with simple, readable logic.
- **Golden Rule:** Never force a Comprehension if it harms readability—clear, maintainable code beats ultra-short cleverness.`,
    },
    {
      id: B.ch17Heading,
      type: 'heading',
      title: 'Chapter 17: Performance & Time Complexity',
    },
    {
      id: B.ch17Guide,
      type: 'explanation',
      title: '17.1–17.4 Big-O Complexity of Comprehensions, Dictionaries & Frequency Maps',
      content: `1. **Why Time Complexity Matters:** Processing 10 items is instant regardless of algorithm, whereas 1,000,000 items require scalable algorithms.
2. **Comprehensions — \`O(n)\`:** Visiting \`n\` elements to compute \`[x ** 2 for x in numbers]\` scales linearly with input size.
3. **Dictionary Key Lookup — \`O(1)\` Average:** Hash tables locate keys in constant average time (worst case can degrade on hash collisions).
4. **Frequency Maps — \`O(n)\` Time, \`O(k)\` Space:** A single loop over \`n\` elements combined with \`O(1)\` dictionary inserts/lookups yields \`O(n)\` average runtime and \`O(k)\` memory, where \`k\` is the number of unique keys.`,
    },
    {
      id: B.ch18Heading,
      type: 'heading',
      title: 'Chapter 18: Common Beginner Mistakes',
    },
    {
      id: B.ch18Warning,
      type: 'warning',
      title: '18.1–18.5 Five Classic Mistakes to Avoid',
      content: `1. **Wrong brackets \`()\`:** \`(x for x in numbers)\` builds a **Generator Expression**, not a List—use \`[x for x in numbers]\`.
2. **Missing \`key: value\` in \`{}\`:** \`{x for x in numbers}\` creates a **Set**, not a Dictionary—include \`:\` like \`{x: x * 2 for x in numbers}\`.
3. **Accessing missing keys directly:** \`student["age"]\` throws \`KeyError\`—use \`student.get("age", "Unknown")\`.
4. **Incrementing uninitialized counters:** \`frequency[number] += 1\` fails on unseen keys—use \`frequency[number] = frequency.get(number, 0) + 1\`.
5. **Duplicate keys in a Dictionary literal:** Repeating \`"name"\` silently overwrites the earlier entry with the last value.`,
    },
    {
      id: B.ch18Code,
      type: 'code',
      title: '18.1–18.5 Common Pitfalls Fixed cleanly',
      language: 'python',
      content: `numbers = [1, 2, 3, 4]

# 18.1 Generator () vs List []
gen = (x for x in numbers)
lst = [x for x in numbers]
print("Type () vs []:", type(gen).__name__, "vs", type(lst).__name__)

# 18.2 Set {} vs Dict {k: v}
as_set = {x for x in [1, 2, 3]}
as_dict = {x: x * 2 for x in [1, 2, 3]}
print("Set vs Dict:", as_set, "vs", as_dict)

# 18.3–18.4 Safe access & safe Frequency Map counting
student = {"name": "Dara"}
print("Safe age:", student.get("age", "Unknown"))

frequency = {}
for n in [1, 2, 2]:
    frequency[n] = frequency.get(n, 0) + 1
print("Safe frequency:", frequency)

# 18.5 Duplicate keys overwrite earlier value
dup = {"name": "Dara", "age": 20, "name": "Sokha"}
print("Duplicate key result:", dup)  # {'name': 'Sokha', 'age': 20}`,
    },
    {
      id: B.ch19Heading,
      type: 'heading',
      title: 'Chapter 19: Practice Exercises (Beginner, Intermediate & Advanced)',
    },
    {
      id: B.ch19Exercises,
      type: 'explanation',
      title: 'Nine Graduated Practice Problems (Levels 1–3)',
      content: `### Level 1: Beginner
- **Exercise 1 (Even List Comprehension):** Given \`numbers = [1..10]\`, build a list containing only even numbers \`[2, 4, 6, 8, 10]\`.
- **Exercise 2 (Squares):** Given \`numbers = [2, 3, 4, 5]\`, compute squares \`[4, 9, 16, 25]\` using a List Comprehension.
- **Exercise 3 (Student Dictionary):** Create a dictionary with \`name: "Dara"\`, \`age: 20\`, \`city: "Phnom Penh"\`, \`subject: "Python"\` and print every key-value pair.

### Level 2: Intermediate
- **Exercise 4 (Dictionary Comprehension):** Map \`numbers = [1, 2, 3, 4, 5]\` to \`{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}\`.
- **Exercise 5 (Student Score Analytics):** Given \`{"Dara": 85, "Sokha": 45, "Vanna": 90, "Sophea": 30}\`, find passed (\`>= 50\`), failed, average score, and top scorer.
- **Exercise 6 (Number Frequency Map):** Count occurrences in \`[1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 4]\` to produce \`{1: 2, 2: 3, 3: 2, 4: 4}\`.

### Level 3: Advanced
- **Exercise 7 (Word Frequency Analyzer):** Split \`"python is powerful python is easy python is popular"\`, count word frequencies, find the most common word, and filter words occurring \`> 1\` time.
- **Exercise 8 (Product Sales Analyzer):** Count sales in \`["Phone", "Laptop", "Phone", "Tablet", "Laptop", "Phone", "Mouse"]\`, find best-seller, items sold \`> 1\`, and total items sold.
- **Exercise 9 (Student Management Data):** Build a Nested Dictionary for 3 students (\`ID\`, \`Name\`, \`Age\`, \`Score\`, \`Grade\`, \`Status\`) and derive Pass/Fail status using a Dictionary Comprehension.`,
    },
    {
      id: B.ch20Heading,
      type: 'heading',
      title: 'Chapter 20: Sample Solutions (Exercises 1–9)',
    },
    {
      id: B.ch20Sol1To4Code,
      type: 'code',
      title: '20.1–20.4 Sample Solutions for Exercises 1–4',
      language: 'python',
      content: `# Solution 1: Even numbers
numbers_10 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
even_numbers = [x for x in numbers_10 if x % 2 == 0]
print("Ex 1:", even_numbers)

# Solution 2: Squares
squares = [x ** 2 for x in [2, 3, 4, 5]]
print("Ex 2:", squares)

# Solution 3: Student Dictionary
student = {
    "name": "Dara",
    "age": 20,
    "city": "Phnom Penh",
    "subject": "Python",
}
for key, value in student.items():
    print("Ex 3:", key, ":", value)

# Solution 4: Dictionary Comprehension
squares_dict = {x: x ** 2 for x in [1, 2, 3, 4, 5]}
print("Ex 4:", squares_dict)`,
    },
    {
      id: B.ch20Sol5To9Code,
      type: 'code',
      title: '20.5–20.9 Sample Solutions for Exercises 5–9',
      language: 'python',
      content: `from collections import Counter

# Solution 5: Student Score Analytics
students = {"Dara": 85, "Sokha": 45, "Vanna": 90, "Sophea": 30}
passed = {name: score for name, score in students.items() if score >= 50}
failed = {name: score for name, score in students.items() if score < 50}
average = sum(students.values()) / len(students)
top_student = max(students, key=students.get)
print("Passed:", passed, "| Failed:", failed, "| Average:", average, "| Top:", top_student)

# Solution 6: Number Frequency Map
freq_nums = {}
for n in [1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 4]:
    freq_nums[n] = freq_nums.get(n, 0) + 1
print("Ex 6:", freq_nums)

# Solution 7: Word Frequency Analyzer
words = "python is powerful python is easy python is popular".lower().split()
word_freq = Counter(words)
repeated_words = {w: c for w, c in word_freq.items() if c > 1}
print("Ex 7 Most Common:", word_freq.most_common(1), "| Repeated:", repeated_words)

# Solution 8: Product Sales Analyzer
products = ["Phone", "Laptop", "Phone", "Tablet", "Laptop", "Phone", "Mouse"]
prod_freq = Counter(products)
repeated_products = {p: c for p, c in prod_freq.items() if c > 1}
print("Ex 8 Best Seller:", prod_freq.most_common(1), "| Repeated:", repeated_products, "| Total:", sum(prod_freq.values()))

# Solution 9: Nested Student Management Data
roster = {
    "S001": {"name": "Dara", "age": 20, "score": 88, "grade": "A"},
    "S002": {"name": "Sokha", "age": 21, "score": 44, "grade": "F"},
    "S003": {"name": "Vanna", "age": 19, "score": 76, "grade": "B"},
}
statuses = {
    sid: {**info, "status": "Pass" if info["score"] >= 50 else "Fail"}
    for sid, info in roster.items()
}
print("Ex 9:", statuses)`,
    },
    {
      id: B.exercise,
      type: 'exercise',
      title: 'Interactive Python Sandbox: Comprehension & Frequency Analyzer',
      language: 'python',
      starterCode: `from collections import Counter

words = ["Python", "python", "PYTHON", "Data", "data", "AI"]
normalized = [w.lower() for w in words]
freq = dict(Counter(normalized))
repeated = {word: count for word, count in freq.items() if count > 1}

print("Normalized:", normalized)
print("Frequency:", freq)
print("Repeated:", repeated)`,
      expectedOutput:
        "Normalized: ['python', 'python', 'python', 'data', 'data', 'ai']\nFrequency: {'python': 3, 'data': 2, 'ai': 1}\nRepeated: {'python': 3, 'data': 2}",
      content:
        'Run or complete the code below using a List Comprehension (`lower()`), `Counter`, and a filtered Dictionary Comprehension (`count > 1`) to match the expected output.',
    },
    {
      id: B.quiz,
      type: 'quiz',
      title: 'Knowledge Check Quiz (Comprehensions, Dictionaries & Frequency Maps)',
      questions: [
        {
          question: '1. Why is counts.get(key, 0) preferred over counts[key] when building a Frequency Map?',
          options: [
            'It sorts dictionary keys automatically',
            'It prevents KeyError by returning the default value 0 when a key is missing',
            'It compresses integers in memory',
            'It converts strings into tuples',
          ],
          correctIndex: 1,
          explanation:
            'dict.get(key, 0) returns 0 safely when a key has not been seen yet instead of raising KeyError.',
        },
        {
          question: '2. What does the expression (x * 2 for x in [1, 2, 3]) create in Python?',
          options: ['A List', 'A Tuple', 'A Generator Expression', 'A Set'],
          correctIndex: 2,
          explanation:
            'Parentheses () create a lazy Generator Expression. Use square brackets [] to construct a List.',
        },
        {
          question: '3. What is the result of {x for x in [1, 2, 2, 3, 3]}?',
          options: [
            'A Dictionary {1: 1, 2: 2, 3: 3}',
            'A List [1, 2, 2, 3, 3]',
            'A Set {1, 2, 3} with unique values',
            'A SyntaxError',
          ],
          correctIndex: 2,
          explanation:
            'Curly braces without key: value colons construct a Set Comprehension, automatically removing duplicates.',
        },
        {
          question: '4. Which comprehension syntax classifies scores into "Pass" or "Fail"?',
          options: [
            '[score for score in scores if >= 50 else "Fail"]',
            '["Pass" if score >= 50 else "Fail" for score in scores]',
            '{score if >= 50: "Pass" for score in scores}',
            '[if score >= 50 "Pass" else "Fail" in scores]',
          ],
          correctIndex: 1,
          explanation:
            'When choosing between two output values (if-else), the conditional expression comes before the for clause.',
        },
        {
          question: '5. What is the average Time Complexity of looking up a key in a Python Dictionary and building a Frequency Map over N items?',
          options: [
            'O(n) lookup and O(n^2) frequency map',
            'O(1) average lookup and O(n) frequency map',
            'O(log n) lookup and O(1) frequency map',
            'O(n^2) for both operations',
          ],
          correctIndex: 1,
          explanation:
            'Hash-table key lookups run in O(1) average time, so iterating over n items builds a Frequency Map in O(n) time and O(k) space.',
        },
      ],
    },
    {
      id: B.ch21And22Heading,
      type: 'heading',
      title: 'Chapters 21 & 22: Lesson Summary, References & Conclusion',
    },
    {
      id: B.ch21Summary,
      type: 'explanation',
      title: 'Chapter 21: Complete Lesson Summary & Dictionary Methods Reference',
      content: `### 1. Comprehensions
- **List:** \`[x * 2 for x in numbers]\` · **Dictionary:** \`{x: x * 2 for x in numbers}\` · **Set:** \`{x * 2 for x in numbers}\`

### 2. Dictionary Methods Reference
| Method | Purpose |
|---|---|
| \`get()\` | Retrieve Value safely with optional default |
| \`keys()\` | Return view of all Keys |
| \`values()\` | Return view of all Values |
| \`items()\` | Return view of \`(Key, Value)\` pairs |
| \`update()\` | Insert or update multiple entries at once |
| \`pop()\` | Remove specified Key and return its Value |
| \`popitem()\` | Remove and return the last inserted pair |
| \`clear()\` | Remove all entries from Dictionary |
| \`copy()\` | Return a Shallow Copy of the Dictionary |
| \`setdefault()\` | Insert Key with default only if missing |

### 3. Frequency Maps
Count item frequencies cleanly with \`freq[x] = freq.get(x, 0) + 1\` or \`from collections import Counter; Counter(numbers)\`.`,
    },
    {
      id: B.ch22References,
      type: 'info',
      title: 'Chapter 22: Official Resources & Next Steps',
      content: `### Official Python Study Resources
1. **Python Official Documentation** (docs.python.org/3/) — Complete reference for Python 3.
2. **Python Tutorial – Data Structures** (docs.python.org/3/tutorial/datastructures.html) — Lists, Sets, Dictionaries, and Comprehensions.
3. **Python Dictionary Documentation** (Mapping Types — \`dict\`) — All built-in Dictionary operations and methods.
4. **Python Collections – Counter** (docs.python.org/3/library/collections.html) — High-speed counting and \`most_common()\`.
5. **Python List Comprehensions** — Official syntax and nested comprehension guide.

### Conclusion & Career Pathways
Mastering **Comprehensions**, **Dictionaries**, and **Frequency Maps** prepares you for **Data Structures & Algorithms**, **Data Analysis**, **Backend Development**, **Web Apps**, **Database Management**, **Artificial Intelligence**, **Machine Learning**, and **Competitive Programming**. Type every example by hand, tweak inputs, and inspect outputs regularly to build lasting fluency.`,
    },
  ],
};

export const PYTHON_COMPREHENSIONS_LESSON_KH = {
  title: 'Comprehensions, Dictionaries និង Frequency Maps',
  description:
    'ការបង្កើតទិន្នន័យដោយសង្ខេប វចនានុក្រម និងការរាប់ប្រេកង់ទិន្នន័យក្នុង Python ៣៖ សិក្សា List/Dictionary/Set Comprehensions, Dictionary & Methods, Nested Dictionaries, Frequency Maps (Loop, get(), Counter), Time Complexity O(1)/O(n), គម្រោងអនុវត្ត ៣ និងលំហាត់ ៩ កម្រិតព្រមទាំងចម្លើយគំរូ។',
  objectives: [
    'យល់ពីអត្ថន័យ និងរបៀបប្រើ Comprehensions',
    'បង្កើត List Comprehensions (Expression, if, if-else និង Nested)',
    'បង្កើត Dictionary Comprehensions (រួមទាំង zip() និងការបម្លែងតម្លៃ)',
    'បង្កើត Set Comprehensions និងប្រៀបធៀប List, Dictionary និង Set',
    'យល់ពីរចនាសម្ព័ន្ធ Dictionary និងលក្ខណៈ Key Immutable / Hashable',
    'បន្ថែម កែប្រែ ចូលប្រើដោយសុវត្ថិភាព (get) និងលុបទិន្នន័យ (pop, del, clear, popitem)',
    'ប្រើប្រាស់ Methods សំខាន់ៗរបស់ Dictionary (keys, values, items, update, setdefault, copy)',
    'ស្វែងរក និង Loop ទិន្នន័យតាម Key, Value និង Items',
    'បង្កើត Frequency Maps ដោយប្រើ For Loop និង dict.get(key, 0) + 1',
    'រាប់ចំនួនពាក្យ អក្សរ លេខ ការលក់ផលិតផល និងកម្រិតពិន្ទុសិស្ស',
    'ប្រើ collections.Counter និង most_common() សម្រាប់រាប់ទិន្នន័យ',
    'អនុវត្តចំណេះដឹងទៅក្នុងកម្មវិធីពិត និងវិភាគ Complexity O(1) / O(n)',
  ],
  commonMistakes: [
    'ប្រើសញ្ញា () ជំនួស [] ក្នុង Comprehension ដែលបង្កើតជា Generator Expression ជំនួស List',
    'ភ្លេចដាក់ key: value ក្នុង {} ដែលបង្កើតជា Set ជំនួស Dictionary Comprehension',
    'ប្រើ dictionary[key] លើ Key ដែលមិនមាន បង្កឱ្យមាន KeyError ជំនួសការប្រើ get()',
    'ភ្លេចកំណត់តម្លៃដំបូងក្នុង Frequency Map (frequency[number] += 1) មុននឹងប្រើ get(number, 0)',
    'ប្រើ Dictionary Key ស្ទួនគ្នា ដែលធ្វើឱ្យ Value ចុងក្រោយជំនួស Value មុនដោយស្វ័យប្រវត្តិ',
  ],
  summary:
    'Comprehensions ជួយសរសេរកូដបង្កើតទិន្នន័យថ្មីបានខ្លី និងងាយអាន Dictionaries រក្សាទុកព័ត៌មានជាគូ Key និង Value ល្បឿន O(1) ហើយ Frequency Maps (ប្រើ get() ឬ Counter) ជួយរាប់ប្រេកង់ និងវិភាគទិន្នន័យក្នុង O(n)។',
  blocks: {
    [B.overview]: {
      title: 'ជំពូកទី១៖ សេចក្តីផ្តើម និងផែនទីមេរៀន (ជំពូកទី១–២២)',
      content: `ក្នុងការសរសេរកម្មវិធី Python យើងតែងតែធ្វើការជាមួយបញ្ជីឈ្មោះសិស្ស ពិន្ទុប្រឡង តម្លៃផលិតផល ចំនួនពាក្យ ទិន្នន័យអ្នកប្រើប្រាស់ និងការរាប់ធាតុដែលកើតឡើងម្តងហើយម្តងទៀត។ ដើម្បីគ្រប់គ្រងទិន្នន័យទាំងនេះ Python ផ្តល់នូវឧបករណ៍សំខាន់ៗចំនួនបី៖

1. **Comprehensions** — វិធីសាស្ត្របង្កើត List, Set និង Dictionary ដោយសរសេរកូដខ្លី និងងាយស្រួលយល់។
2. **Dictionaries** — រចនាសម្ព័ន្ធទិន្នន័យរក្សាទុកព័ត៌មានជាគូ **Key និង Value**។
3. **Frequency Maps** — បច្ចេកទេសប្រើ Dictionary (ឬ \`Counter\`) ដើម្បីរាប់ចំនួនដងនៃការកើតឡើងរបស់ទិន្នន័យនីមួយៗ។

- **វិសាលភាពមេរៀន៖** ជំពូកទី១ ដល់ ជំពូកទី២២ (Comprehensions, List/Dict/Set Comprehensions, Dictionary & Methods, Loops, Nested Dictionaries, Frequency Maps ដោយ Loop/\`get()\`/\`Counter\`, គម្រោង ៣, For Loop vs Comprehension, Complexity \`O(1)/O(n)\`, កំហុសគួរជៀសវាង ៥, លំហាត់ ៩ + ចម្លើយគំរូ និងឯកសារយោងផ្លូវការ)។`,
    },
    [B.ch2Heading]: { title: 'ជំពូកទី២៖ Comprehensions ជាអ្វី?' },
    [B.ch2Guide]: {
      title: '២.១–២.២ និយមន័យ និងរចនាសម្ព័ន្ធទូទៅរបស់ Comprehension',
      content: `**Comprehensions** គឺជាវិធីសាស្ត្រមួយក្នុង Python ដែលអនុញ្ញាតឱ្យយើងបង្កើតរចនាសម្ព័ន្ធទិន្នន័យថ្មីពីទិន្នន័យដែលមានស្រាប់ ដោយប្រើកូដខ្លី ១ បន្ទាត់ជំនួសឱ្យ \`for loop\` ច្រើនបន្ទាត់។

រចនាសម្ព័ន្ធទូទៅ៖ \`[expression for item in iterable]\`

| ធាតុ | អត្ថន័យ |
|---|---|
| \`[]\` | សញ្ញាបង្កើត List |
| \`expression\` | កន្សោម ឬការគណនាដែលត្រូវអនុវត្ត |
| \`for\` | ចាប់ផ្តើមរង្វិលជុំ |
| \`item\` | អថេរដែលផ្ទុកធាតុនីមួយៗ |
| \`in\` | បញ្ជាក់ប្រភពទិន្នន័យ |
| \`iterable\` | ទិន្នន័យដែលអាចធ្វើរង្វិលជុំបាន |`,
    },
    [B.ch2Code]: { title: '២.១–២.២ ប្រៀបធៀប For Loop ធម្មតា និង List Comprehension' },
    [B.ch3Heading]: { title: 'ជំពូកទី៣៖ List Comprehensions' },
    [B.ch3Guide]: {
      title: '៣.១–៣.៦ Expression, លក្ខខណ្ឌ If, If-Else និង Nested List Comprehension',
      content: `**List Comprehension** ប្រើសម្រាប់បម្លែងទិន្នន័យ គណនាតម្លៃថ្មី ជ្រើសរើសតាមលក្ខខណ្ឌ ត្រងទិន្នន័យ និងបង្កើតបញ្ជីលេខ៖
- **ធម្មតា៖** \`[expression for item in iterable]\`
- **ជាមួយ \`if\`៖** \`[expression for item in iterable if condition]\` (ឧ. \`x % 2 == 0\` ដោយប្រើ Modulo \`%\`)។
- **ជាមួយ \`if-else\`៖** \`[expr_if_true if condition else expr_if_false for item in iterable]\`។
- **ចំណាំសំខាន់៖** \`if\` ខាងចុងប្រើសម្រាប់**ត្រងទិន្នន័យ** (\`[x for x in numbers if x > 5]\`) រីឯ \`if-else\` ខាងមុខ \`for\` ប្រើសម្រាប់**ជ្រើសរើសតម្លៃលទ្ធផល** (\`["Pass" if x >= 50 else "Fail" for x in scores]\`)។
- **Nested List Comprehension៖** មានរង្វិលជុំច្រើនជាន់ដើម្បីទាញធាតុពី Matrix 2D (\`[number for row in matrix for number in row]\`)។`,
    },
    [B.ch3Code]: { title: '៣.២–៣.៦ ឧទាហរណ៍ List Comprehension (If, If-Else និង Matrix)' },
    [B.ch4Heading]: { title: 'ជំពូកទី៤៖ Dictionary ជាអ្វី?' },
    [B.ch4Guide]: {
      title: '៤.១–៤.៧ និយមន័យ រចនាសម្ព័ន្ធ ការបង្កើត ចូលប្រើ កែប្រែ និងលុបទិន្នន័យ',
      content: `**Dictionary** រក្សាទុកទិន្នន័យជាគូរវាង **Key** (សោសម្គាល់ទិន្នន័យ) និង **Value** (តម្លៃព័ត៌មាន)។

| Key | Value |
|---|---|
| \`"name"\` | \`"Dara"\` |
| \`"age"\` | \`20\` |
| \`"grade"\` | \`"A"\` |

### ៤.២ លក្ខណៈសំខាន់ៗទាំង ៧ របស់ Dictionary
1. រក្សាទុកទិន្នន័យជា Key និង Value។
2. Key មិនអាចស្ទួនគ្នាបានទេ។
3. Value អាចមានតម្លៃស្ទួនគ្នាបាន។
4. Key ត្រូវតែជា **Immutable និង Hashable**។
5. Value អាចជាប្រភេទទិន្នន័យផ្សេងៗ។
6. រក្សាលំដាប់បញ្ចូលទិន្នន័យតាំងពី Python 3.7។
7. អាចបន្ថែម កែប្រែ និងលុបទិន្នន័យបាន។

### ៤.៤ & ៤.៧ ការចូលប្រើដោយសុវត្ថិភាព និងការលុប
- ប្រើ \`student.get("email", "Not Found")\` ដើម្បីជៀសវាង \`KeyError\`។
- វិធីលុប៖ \`pop("age")\` (លុប និងត្រឡប់ Value), \`del student["age"]\`, \`popitem()\` (លុបគូចុងក្រោយ) និង \`clear()\` (លុបទាំងអស់)។`,
    },
    [B.ch4Code]: { title: '៤.១–៤.៧ ការបង្កើត dictionary (៤ វិធី), get(), កែប្រែ និងលុប' },
    [B.ch5And6Heading]: { title: 'ជំពូកទី៥ និងទី៦៖ Dictionary Methods សំខាន់ៗ និង For Loop' },
    [B.ch5And6Code]: { title: '៥.១–៦.៥ keys(), values(), items(), update(), setdefault(), copy() (Shallow Copy) និង Loop' },
    [B.ch7And8Heading]: { title: 'ជំពូកទី៧ និងទី៨៖ Dictionary Comprehensions និង Set Comprehensions' },
    [B.ch7And8Guide]: {
      title: '៧.១–៨.៣ Dictionary Comprehension (zip), Set Comprehension និងតារាងប្រៀបធៀប',
      content: `### Dictionary Comprehension
រចនាសម្ព័ន្ធ៖ \`{key_expression: value_expression for item in iterable}\`
- ប្រើ \`zip(names, scores)\` ដើម្បីផ្គូផ្គង List ពីរតាមលំដាប់ (ឈប់នៅ Iterable ដែលខ្លីជាងគេ) ឬគុណតម្លៃដុល្លារនឹង \`4000\` ជារៀល ឬកំណត់ \`"Pass"\`/\`"Fail"\` ដោយ \`if-else\`។

### Set Comprehension
រចនាសម្ព័ន្ធ៖ \`{expression for item in iterable}\` — រក្សាទុកតែតម្លៃមិនស្ទួនគ្នា (លំដាប់ធាតុក្នុង Set មិនត្រូវបានធានាទេ)។

### ៨.៣ ប្រៀបធៀប List, Dictionary និង Set Comprehensions
| ប្រភេទ | រចនាសម្ព័ន្ធ | លទ្ធផល | ភាពស្ទួន |
|---|---|---|---|
| List Comprehension | \`[x for x in data]\` | List | អាចមានតម្លៃស្ទួន |
| Dictionary Comprehension | \`{k: v for k, v in data}\` | Dictionary | មិនអនុញ្ញាត Key ស្ទួន (Value ចុងក្រោយឈ្នះ) |
| Set Comprehension | \`{x for x in data}\` | Set | មិនរក្សាតម្លៃស្ទួន |`,
    },
    [B.ch7And8Code]: { title: '៧.១–៨.៣ ឧទាហរណ៍ Dictionary & Set Comprehensions' },
    [B.ch9To11Heading]: { title: 'ជំពូកទី៩, ១០ និង១១៖ Frequency Maps (For Loop និង get())' },
    [B.ch9To11Guide]: {
      title: '៩.១–១១ អត្ថន័យ ប្រយោជន៍ទាំង ៨ ដំណើរការ ៦ ជំហាន និង get()',
      content: `**Frequency Map** គឺជាបច្ចេកទេសប្រើ Dictionary ដើម្បីរាប់ចំនួនដងដែលធាតុនីមួយៗកើតឡើង (**Frequency** = ប្រេកង់/ចំនួនដង, **Map** = ការផ្គូផ្គង Key និង Value)។

### ៩.២ ប្រយោជន៍ទាំង ៨ ក្នុងការវិភាគទិន្នន័យ
1. រាប់ចំនួនពាក្យក្នុងអត្ថបទ។
2. រាប់ចំនួនអក្សរនីមួយៗ។
3. រាប់ចំនួនលេខដែលកើតឡើង។
4. រកលេខដែលកើតឡើងញឹកញាប់បំផុត។
5. វិភាគចំនួនការលក់ផលិតផល។
6. រាប់ចំនួនសិស្សតាមកម្រិតពិន្ទុ។
7. វិភាគចំនួនអ្នកប្រើប្រាស់តាមប្រភេទ។
8. រកទិន្នន័យស្ទួន។

### ១០.២ ការបង្ហាញដំណើរការលើ \`[1, 2, 2, 3, 3, 3]\`
| ជំហាន | លេខដែលកំពុងពិនិត្យ | Frequency Map |
|---|---:|---|
| 1 | 1 | \`{1: 1}\` |
| 2 | 2 | \`{1: 1, 2: 1}\` |
| 3 | 2 | \`{1: 1, 2: 2}\` |
| 4 | 3 | \`{1: 1, 2: 2, 3: 1}\` |
| 5 | 3 | \`{1: 1, 2: 2, 3: 2}\` |
| 6 | 3 | \`{1: 1, 2: 2, 3: 3}\` |

ការប្រើ \`frequency[number] = frequency.get(number, 0) + 1\` ជួយឱ្យកូដខ្លីជាង \`if/else\` ដោយយក \`0\` បើ Key មិនទាន់មាន។`,
    },
    [B.ch10And11Code]: { title: '១០.១–១១ ការបង្កើត Frequency Map ដោយ For Loop និង get()' },
    [B.ch12And13Heading]: { title: 'ជំពូកទី១២ និងទី១៣៖ Frequency Maps ដោយ Counter និងការអនុវត្តផ្សេងៗ' },
    [B.ch12And13Guide]: {
      title: '១២.១–១៣.៥ Counter ក្នុង collections, most_common() និងការអនុវត្តជាក់ស្ដែង',
      content: `\`Counter\` គឺជា Subclass របស់ Dictionary នៅក្នុង Module \`collections\` សម្រាប់រាប់លេខ អក្សរ ពាក្យ ធាតុក្នុង List និង Tuple៖
- \`from collections import Counter\`
- \`text.lower().split()\` បំលែងអក្សរតូច និងបំបែកជាពាក្យ ដើម្បីរាប់ដោយមិនប្រកាន់អក្សរធំ/តូច។
- \`frequency.most_common(n)\` ទាញយក \`n\` ធាតុដែលកើតឡើងញឹកញាប់ជាងគេ។`,
    },
    [B.ch12And13Code]: { title: '១២.១–១៣.៥ Counter, ពាក្យ, អក្សរ, ការលក់ផលិតផល, កម្រិតពិន្ទុ និងធាតុញឹកញាប់បំផុត' },
    [B.ch14Heading]: { title: 'ជំពូកទី១៤៖ ការប្រើប្រាស់ Nested Dictionaries' },
    [B.ch14Code]: { title: '១៤.១–១៤.៣ ចូលប្រើ Loop និងបង្កើត Nested Dictionary ដោយ Comprehension' },
    [B.ch15Heading]: { title: 'ជំពូកទី១៥៖ ការអនុវត្តជាក់ស្តែង (Practical Projects 1–3)' },
    [B.ch15Project1Code]: { title: 'Project 1៖ កម្មវិធីគ្រប់គ្រងពិន្ទុសិស្ស (Pass/Fail, មធ្យម និង Top Students)' },
    [B.ch15Project2And3Code]: { title: 'Project 2៖ រាប់ពាក្យក្នុងអត្ថបទ (ចំណាំវណ្ណយុត្តិ) និង Project 3៖ វិភាគទិន្នន័យលេខ' },
    [B.ch16Heading]: { title: 'ជំពូកទី១៦៖ ភាពខុសគ្នារវាង Comprehensions និង For Loop' },
    [B.ch16Guide]: {
      title: '១៦.១–១៦.៣ តារាងប្រៀបធៀប និងគោលការណ៍ជ្រើសរើសប្រើប្រាស់',
      content: `| ចំណុចប្រៀបធៀប | For Loop | Comprehension |
|---|---|---|
| **រចនាសម្ព័ន្ធ** | ច្រើនបន្ទាត់ | ខ្លីជាង |
| **ការអានកូដ** | ងាយសម្រាប់ដំណើរការស្មុគស្មាញ | ងាយសម្រាប់ការបម្លែងសាមញ្ញ |
| **ការបង្កើត List** | ត្រូវប្រើ \`append()\` ជាទូទៅ | បង្កើតដោយផ្ទាល់ |
| **ការបង្កើត Dictionary** | ត្រូវបន្ថែម Key និង Value | បង្កើតដោយផ្ទាល់ |
| **ការប្រើប្រាស់** | សកម្មភាពច្រើនប្រភេទ | បម្លែង និងត្រងទិន្នន័យ |
| **ការថែទាំកូដ** | ងាយពេលមាន Logic ច្រើន | ងាយពេល Logic ខ្លី |

- **គួរប្រើ For Loop៖** ពេលមានលក្ខខណ្ឌច្រើន ការងារច្រើនក្នុងមួយជំហាន គ្រប់គ្រង Error ត្រូវការ \`break\`/\`continue\` ឬ Logic ស្មុគស្មាញ។
- **គួរប្រើ Comprehension៖** ពេលចង់បង្កើត List/Dict ថ្មី ត្រងទិន្នន័យ ឬបម្លែងតម្លៃដែលមាន Logic សាមញ្ញ និងងាយអាន។
- **គោលការណ៍សំខាន់៖** កុំបង្ខំប្រើ Comprehension បើវាធ្វើឱ្យកូដពិបាកអាន—កូដងាយយល់ និងងាយថែទាំសំខាន់ជាងកូដខ្លីបំផុត។`,
    },
    [B.ch17Heading]: { title: 'ជំពូកទី១៧៖ Performance និង Time Complexity' },
    [B.ch17Guide]: {
      title: '១៧.១–១៧.៤ Time & Space Complexity នៃ Comprehension, Dictionary និង Frequency Map',
      content: `1. **Time Complexity:** វាស់វែងពេលវេលាដំណើរការពេលទំហំទិន្នន័យកើនឡើង (ឧ. ១០ ធាតុ ធៀបនឹង ១,០០០,០០០ ធាតុ)។
2. **Comprehension — \`O(n)\`:** ពេលវេលាដំណើរការកើនឡើងតាមចំនួនធាតុ \`n\`។
3. **Dictionary — \`O(1)\` ជាមធ្យម៖** ការស្វែងរក Key ធ្វើបានក្នុងពេលថេរ \`O(1)\` (ករណីអាក្រក់បំផុតអាចយឺតជាងនេះដោយសារ Hash Collision)។
4. **Frequency Map — Time \`O(n)\`, Space \`O(k)\`:** Loop ឆ្លងកាត់ទិន្នន័យ ១ ជុំ បូកនឹងការបញ្ចូល/រក Key \`O(1)\` ផ្ដល់ Time Complexity ជាមធ្យម \`O(n)\` និង Space \`O(k)\` ដែល \`k\` ជាចំនួនធាតុផ្សេងគ្នា (Unique Elements)។`,
    },
    [B.ch18Heading]: { title: 'ជំពូកទី១៨៖ កំហុសដែលអ្នកចាប់ផ្តើមរៀនតែងជួបប្រទះ' },
    [B.ch18Warning]: {
      title: '១៨.១–១៨.៥ កំហុសទូទៅទាំង ៥ និងដំណោះស្រាយ',
      content: `1. **ប្រើ \`()\` ជំនួស \`[]\`៖** \`(x for x in numbers)\` បង្កើត **Generator Expression** មិនមែន List ទេ—ត្រូវប្រើ \`[x for x in numbers]\`។
2. **ភ្លេច \`key: value\` ក្នុង \`{}\`៖** \`{x for x in numbers}\` បង្កើត **Set** មិនមែន Dictionary ទេ—ត្រូវសរសេរ \`{x: x * 2 for x in numbers}\`។
3. **ប្រើ Key ដែលមិនមាន៖** \`student["age"]\` បង្ក \`KeyError\`—ប្រើ \`student.get("age", "Unknown")\`។
4. **ភ្លេចកំណត់តម្លៃដំបូងក្នុង Frequency Map៖** \`frequency[number] += 1\` បង្ក Error ពេលគ្មាន Key—ប្រើ \`frequency[number] = frequency.get(number, 0) + 1\`។
5. **ប្រើ Dictionary Key ស្ទួន៖** បើដាក់ Key \`"name"\` ពីរដង Value ចុងក្រោយនឹងជំនួស Value មុន។`,
    },
    [B.ch18Code]: { title: '១៨.១–១៨.៥ កូដប្រៀបធៀបកំហុស និងកូដត្រឹមត្រូវ' },
    [B.ch19Heading]: { title: 'ជំពូកទី១៩៖ លំហាត់អនុវត្ត (Beginner, Intermediate និង Advanced)' },
    [B.ch19Exercises]: {
      title: 'លំហាត់អនុវត្តទាំង ៩ កម្រិត (កម្រិតទី១ ដល់ ទី៣)',
      content: `### កម្រិតទី១៖ Beginner
- **លំហាត់ទី១៖** ប្រើ List Comprehension បង្កើត List លេខគូ \`[2, 4, 6, 8, 10]\` ពី \`[1..10]\`។
- **លំហាត់ទី២៖** គណនាការ៉េនៃ \`[2, 3, 4, 5]\` ជា \`[4, 9, 16, 25]\` ដោយ List Comprehension។
- **លំហាត់ទី៣៖** បង្កើត Dictionary ព័ត៌មានសិស្ស (\`name: "Dara"\`, \`age: 20\`, \`city: "Phnom Penh"\`, \`subject: "Python"\`) ហើយបង្ហាញតម្លៃនីមួយៗ។

### កម្រិតទី២៖ Intermediate
- **លំហាត់ទី៤៖** បង្កើត Dictionary \`{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}\` ពី \`[1, 2, 3, 4, 5]\`។
- **លំហាត់ទី៥៖** គ្រប់គ្រងពិន្ទុ \`{"Dara": 85, "Sokha": 45, "Vanna": 90, "Sophea": 30}\` (រកសិស្សជាប់ ធ្លាក់ មធ្យម និងខ្ពស់ជាងគេ)។
- **លំហាត់ទី៦៖** បង្កើត Frequency Map លើ \`[1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 4]\` ឱ្យបាន \`{1: 2, 2: 3, 3: 2, 4: 4}\`។

### កម្រិតទី៣៖ Advanced
- **លំហាត់ទី៧ (Word Frequency Analyzer)៖** បំបែក \`"python is powerful python is easy python is popular"\` រាប់ពាក្យ រកពាក្យញឹកញាប់បំផុត និងពាក្យដែលកើតឡើង \`> 1\` ដង។
- **លំហាត់ទី៨ (វិភាគទិន្នន័យផលិតផល)៖** រាប់ការលក់ \`["Phone", "Laptop", "Phone", "Tablet", "Laptop", "Phone", "Mouse"]\` រកផលិតផលលក់ដាច់បំផុត លក់ \`> 1\` និងចំនួនលក់សរុប។
- **លំហាត់ទី៩ (Student Management Data)៖** បង្កើត Nested Dictionary សម្រាប់សិស្ស ៣ នាក់ (\`ID, Name, Age, Score, Grade, Status\`) ហើយប្រើ Dictionary Comprehension បង្កើត Pass/Fail។`,
    },
    [B.ch20Heading]: { title: 'ជំពូកទី២០៖ ចម្លើយគំរូសម្រាប់លំហាត់ (ទី១–ទី៩)' },
    [B.ch20Sol1To4Code]: { title: '២០.១–២០.៤ ចម្លើយគំរូលំហាត់ទី១ ដល់ ទី៤' },
    [B.ch20Sol5To9Code]: { title: '២០.៥–២០.៩ ចម្លើយគំរូលំហាត់ទី៥ ដល់ ទី៩' },
    [B.exercise]: {
      title: 'លំហាត់អនុវត្តផ្ទាល់៖ Comprehension & Frequency Map Sandbox',
      content:
        'ដំណើរការកូដខាងក្រោមដើម្បីបម្លែងពាក្យទៅជាអក្សរតូចដោយ List Comprehension រាប់ដោយ Counter និងត្រងពាក្យស្ទួន (`> 1`) ដោយ Dictionary Comprehension។',
    },
    [B.quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង (Comprehensions, Dictionaries & Frequency Maps)',
      questions: [
        {
          question: '១. ហេតុអ្វីបានជា counts.get(key, 0) ប្រសើរជាង counts[key] ពេលបង្កើត Frequency Map?',
          options: [
            'វាតម្រៀប Key ដោយស្វ័យប្រវត្តិ',
            'វាជៀសវាង KeyError ដោយត្រឡប់តម្លៃលំនាំដើម 0 ពេលគ្មាន Key',
            'វាសន្សំ Memory លើលេខ',
            'វាបម្លែង String ទៅជា Tuple',
          ],
          explanation: 'dict.get(key, 0) ត្រឡប់ 0 ដោយសុវត្ថិភាពពេល Key មិនទាន់មាន ជំនួសការបង្ក KeyError។',
        },
        {
          question: '២. តើកន្សោម (x * 2 for x in [1, 2, 3]) បង្កើតអ្វីនៅក្នុង Python?',
          options: ['List', 'Tuple', 'Generator Expression', 'Set'],
          explanation: 'សញ្ញាវង់ក្រចក () បង្កើត Generator Expression។ ត្រូវប្រើ [] ដើម្បីបង្កើត List។',
        },
        {
          question: '៣. តើ {x for x in [1, 2, 2, 3, 3]} ផ្ដល់លទ្ធផលជាអ្វី?',
          options: [
            'Dictionary {1: 1, 2: 2, 3: 3}',
            'List [1, 2, 2, 3, 3]',
            'Set {1, 2, 3} ដែលគ្មានតម្លៃស្ទួន',
            'SyntaxError',
          ],
          explanation: 'សញ្ញា {} ដោយគ្មាន key: value បង្កើត Set Comprehension ដែលលុបតម្លៃស្ទួនដោយស្វ័យប្រវត្តិ។',
        },
        {
          question: '៤. តើ Comprehension មួយណាត្រឹមត្រូវសម្រាប់បង្កើតលទ្ធផល "Pass" ឬ "Fail"?',
          options: [
            '[score for score in scores if >= 50 else "Fail"]',
            '["Pass" if score >= 50 else "Fail" for score in scores]',
            '{score if >= 50: "Pass" for score in scores}',
            '[if score >= 50 "Pass" else "Fail" in scores]',
          ],
          explanation: 'ពេលប្រើ if-else ជ្រើសរើសតម្លៃលទ្ធផល កន្សោម if-else ត្រូវស្ថិតនៅខាងមុខ for។',
        },
        {
          question: '៥. តើ Time Complexity នៃការស្វែងរក Key ក្នុង Dictionary និង Frequency Map លើ N ធាតុជាមធ្យមគឺជាអ្វី?',
          options: [
            'O(n) សម្រាប់ Lookup និង O(n^2) សម្រាប់ Frequency Map',
            'O(1) ជាមធ្យមសម្រាប់ Lookup និង O(n) សម្រាប់ Frequency Map',
            'O(log n) សម្រាប់ Lookup និង O(1) សម្រាប់ Frequency Map',
            'O(n^2) ទាំងពីរ',
          ],
          explanation: 'ការស្វែងរក Key ក្នុង Dictionary មាន O(1) ជាមធ្យម ដូច្នេះការឆ្លងកាត់ N ធាតុបង្កើត Frequency Map ក្នុងពេល O(n) និង Space O(k)។',
        },
      ],
    },
    [B.ch21And22Heading]: { title: 'ជំពូកទី២១ និងទី២២៖ សេចក្តីសង្ខេប ឯកសារយោង និងសេចក្តីបញ្ចប់' },
    [B.ch21Summary]: {
      title: 'ជំពូកទី២១៖ សេចក្តីសង្ខេបមេរៀន និងតារាង Dictionary Methods',
      content: `### ១. Comprehensions
- **List:** \`[x * 2 for x in numbers]\` · **Dictionary:** \`{x: x * 2 for x in numbers}\` · **Set:** \`{x * 2 for x in numbers}\`

### ២. Methods សំខាន់ៗរបស់ Dictionary
| Method | មុខងារ |
|---|---|
| \`get()\` | ទាញយក Value ដោយសុវត្ថិភាព |
| \`keys()\` | ទាញយក Keys |
| \`values()\` | ទាញយក Values |
| \`items()\` | ទាញយក Key និង Value |
| \`update()\` | បន្ថែម ឬកែប្រែទិន្នន័យ |
| \`pop()\` | លុប Key និងទទួលបាន Value |
| \`popitem()\` | លុបគូ Key និង Value ចុងក្រោយ |
| \`clear()\` | លុបទិន្នន័យទាំងអស់ |
| \`copy()\` | ចម្លង Dictionary (Shallow Copy) |
| \`setdefault()\` | បង្កើត Key ប្រសិនបើមិនមាន |

### ៣. Frequency Maps
រាប់ប្រេកង់ទិន្នន័យដោយ \`frequency[number] = frequency.get(number, 0) + 1\` ឬ \`from collections import Counter; Counter(numbers)\`។`,
    },
    [B.ch22References]: {
      title: 'ជំពូកទី២២៖ ឯកសារយោងសម្រាប់សិក្សាបន្ថែម និងសេចក្តីបញ្ចប់',
      content: `### ឯកសារយោងផ្លូវការរបស់ Python
1. **Python Official Documentation** — ឯកសារផ្លូវការសម្រាប់សិក្សាភាសា Python ទាំងមូល។
2. **Python Tutorial – Data Structures** — សិក្សាអំពី List, Dictionary, Set និង Comprehensions។
3. **Python Dictionary Documentation** — សិក្សាអំពី Dictionary និង Methods ទាំងអស់។
4. **Python Collections – Counter** — សិក្សាអំពី \`Counter\` និងការរាប់ប្រេកង់ទិន្នន័យ។
5. **Python Comprehensions** — សិក្សាអំពីការបង្កើត List ដោយប្រើ Comprehension។

### សេចក្តីបញ្ចប់ និងជំនាញបន្ត
ចំណេះដឹង **Comprehensions**, **Dictionaries** និង **Frequency Maps** គឺជាមូលដ្ឋានគ្រឹះដ៏សំខាន់សម្រាប់៖ **Data Structures & Algorithms**, **Data Analysis**, **Backend Development**, **Web Application Development**, **Database Management**, **Artificial Intelligence**, **Machine Learning** និង **Competitive Programming**។

**អនុសាសន៍៖** កុំគ្រាន់តែអានទ្រឹស្តី—សាកល្បងវាយកូដគ្រប់ឧទាហរណ៍ កែប្រែតម្លៃ បង្កើតលំហាត់ថ្មី និងស្វែងយល់ពីលទ្ធផលជាប្រចាំ។`,
    },
  },
};
