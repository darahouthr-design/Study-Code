import type { Lesson } from '../types/academy';

const B = {
  overview: 'lesson-py-2-b01',
  ch1Heading: 'lesson-py-2-b02',
  ch1Guide: 'lesson-py-2-b03',
  ch2Heading: 'lesson-py-2-b04',
  ch2Guide: 'lesson-py-2-b05',
  ch2Trace: 'lesson-py-2-b06',
  ch3Heading: 'lesson-py-2-b07',
  ch3Code: 'lesson-py-2-b08',
  ch3Walkthrough: 'lesson-py-2-b09',
  ch4Heading: 'lesson-py-2-b10',
  ch4Guide: 'lesson-py-2-b11',
  ch4Code: 'lesson-py-2-b12',
  ch5Heading: 'lesson-py-2-b13',
  ch5Guide: 'lesson-py-2-b14',
  ch5Code: 'lesson-py-2-b15',
  ch6Heading: 'lesson-py-2-b16',
  ch6Guide: 'lesson-py-2-b17',
  ch7Heading: 'lesson-py-2-b18',
  ch7Guide: 'lesson-py-2-b19',
  ch7Code: 'lesson-py-2-b20',
  ch8Heading: 'lesson-py-2-b21',
  ch8Guide: 'lesson-py-2-b22',
  ch9Heading: 'lesson-py-2-b23',
  ch9Code: 'lesson-py-2-b24',
  ch10And11Heading: 'lesson-py-2-b25',
  ch10Code: 'lesson-py-2-b26',
  ch11Guide: 'lesson-py-2-b27',
  ch11Code: 'lesson-py-2-b28',
  ch12Heading: 'lesson-py-2-b29',
  ch12Warning: 'lesson-py-2-b30',
  ch13Heading: 'lesson-py-2-b31',
  ch13Code: 'lesson-py-2-b32',
  ch14Heading: 'lesson-py-2-b33',
  ch14ProjectCode: 'lesson-py-2-b34',
  ch15And16Heading: 'lesson-py-2-b35',
  ch15Exercises: 'lesson-py-2-b36',
  ch16SolutionsCode: 'lesson-py-2-b37',
  ch16ComplexityTable: 'lesson-py-2-b38',
  ch17ExamQA: 'lesson-py-2-b39',
  exercise: 'lesson-py-2-b40',
  quiz: 'lesson-py-2-b41',
  ch18And19SummaryRefs: 'lesson-py-2-b42',
} as const;

export const PYTHON_BINARY_SEARCH_LESSON: Lesson = {
  id: 'lesson-py-2',
  courseId: 'course-python-mastery',
  orderIndex: 2,
  title: 'Algorithmic Binary Search & Complexity O(log N)',
  description:
    'Master Binary Search in Python (While Loop & Recursion), Big O Time & Space Complexity O(log N) / O(1), Linear vs Binary Search, Duplicate Boundaries (First/Last Occurrence), bisect module, Binary Search on Answer, Student Search Project, 5 Exercises, and 10 Exam Q&As.',
  durationMinutes: 90,
  published: true,
  objectives: [
    'Explain what Binary Search is and how Divide and Conquer halves sorted search intervals',
    'Verify sorted prerequisites and trace left, right, and mid = (left + right) // 2 step by step',
    'Implement Iterative Binary Search (While Loop) cleanly in O(log N) time and O(1) space',
    'Implement Recursive Binary Search with base case left > right and O(log N) call-stack space',
    'Understand Big O Notation (O(1), O(log N), O(N), O(N log N), O(N^2), O(2^N)) and log2(N) derivation',
    'Compare Linear Search vs Binary Search across sorted, unsorted, small, and million-item datasets',
    'Find First and Last Occurrence in lists containing duplicate values while preserving O(log N)',
    'Use Python built-in bisect_left() and bisect_right() and apply Binary Search on real-world IDs & names',
    'Prevent classic boundary bugs (unsorted input, len(arr), while left < right, and infinite loops)',
    'Apply safe midpoint overflow prevention and Monotonic Binary Search on Answer',
  ],
  expectedOutput: 'Index of 25: 3 | First 20: 1 | Last 20: 3 | bisect_left: 1 | Min >= 25: 25',
  commonMistakes: [
    'Running Binary Search on an unsorted list without sorting first',
    'Initializing right = len(arr) instead of len(arr) - 1',
    'Writing while left < right with inclusive boundaries, skipping the final remaining element',
    'Updating left = mid or right = mid instead of mid + 1 / mid - 1, causing an infinite loop',
  ],
  summary:
    'Binary Search solves search over sorted indexed collections in O(log N) time and O(1) iterative space (O(log N) recursive), powering first/last duplicate lookup, Python bisect utilities, and monotonic Binary Search on Answer.',
  blocks: [
    {
      id: B.overview,
      type: 'info',
      title: 'Binary Search & Complexity O(log N) Syllabus Roadmap (Chapters 1–19)',
      content: `- **Scope:** Chapters 1–19 (Algorithm Intro, Prerequisites & \`mid\` Formula, While Loop & Line-by-Line Walkthrough, Recursion, Big O Time Complexity, \`O(log N)\` Math & Scaling Table, Linear vs Binary Search, Space Complexity, First & Last Occurrence for Duplicates, Real-World Applications, \`bisect\`, 4 Common Pitfalls, Overflow-Safe Midpoint & Binary Search on Answer, Student Search System Project, 5 Exercises + Solutions, 10 Exam Q&As, Summary & References).
- **Target Complexity:** \`O(log N)\` time and \`O(1)\` iterative space.`,
    },
    {
      id: B.ch1Heading,
      type: 'heading',
      title: 'Chapter 1: Introduction to Binary Search',
    },
    {
      id: B.ch1Guide,
      type: 'explanation',
      title: '1.1–1.2 What Is Binary Search & Why Use It?',
      content: `### 1.1 Definition
**Binary Search** is an algorithm for locating a specific target inside an **already sorted** list or array. The word *Binary* means "two parts": on every step, Binary Search splits the remaining search interval in half and discards the half that cannot contain the target.

### 1.2 Why Binary Search Beats Linear Search
Suppose we have 16 sorted values: \`[5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80]\` and we search for \`70\`:
- **Linear Search** checks elements sequentially from left to right (\`5, 10, 15, ...\` up to 14 checks).
- **Binary Search** jumps directly to the middle, decides whether \`70\` lies to the left or right, and halves the problem immediately—making it dramatically faster on large sorted datasets.`,
    },
    {
      id: B.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: How Binary Search Works',
    },
    {
      id: B.ch2Guide,
      type: 'explanation',
      title: '2.1–2.2 Four Prerequisites & Core Search Variables',
      content: `### 2.1 Four Mandatory Prerequisites
1. **Sorted Data:** Elements must already be ordered (e.g. \`[10, 20, ..., 90]\`; an unsorted list like \`[50, 10, 80, 20, 40, 90, 30]\` fails standard Binary Search).
2. **Direct Index Access:** Elements must support \`O(1)\` random indexing (\`arr[mid]\`).
3. **Clear Target Value:** A target value to compare against.
4. **Left & Right Bounds:** Trackable search boundaries.

### 2.2 Three Variables & Midpoint Formula
| Variable | Meaning |
|---|---|
| \`left\` | Leftmost index of the active search window |
| \`right\` | Rightmost index of the active search window |
| \`mid\` | Middle index of the active search window |

Formula: \`mid = (left + right) // 2\` — Python's \`//\` operator performs **Floor Division**, returning an integer without decimals.`,
    },
    {
      id: B.ch2Trace,
      type: 'info',
      title: '2.3 Step-by-Step Trace: Finding 70 in [10, 20, 30, 40, 50, 60, 70, 80, 90]',
      content: `- **Step 1:** \`left = 0\`, \`right = 8\` -> \`mid = (0 + 8) // 2 = 4\`. \`numbers[4]\` is \`50\`. Since \`50 < 70\`, target must be on the right -> set \`left = mid + 1 = 5\`.
- **Step 2:** \`left = 5\`, \`right = 8\` -> \`mid = (5 + 8) // 2 = 6\`. \`numbers[6]\` is \`70\`. Since \`70 == 70\`, **Target found at index 6** in only 2 comparisons!`,
    },
    {
      id: B.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: Implementing Binary Search in Python (While Loop)',
    },
    {
      id: B.ch3Code,
      type: 'code',
      title: '3.1 Iterative Binary Search (Preferred Production Pattern)',
      language: 'python',
      content: `def binary_search(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1


numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90]
result = binary_search(numbers, 70)

if result != -1:
    print("Found at index:", result)
else:
    print("Not found")`,
    },
    {
      id: B.ch3Walkthrough,
      type: 'explanation',
      title: '3.2 Nine-Step Line-by-Line Walkthrough',
      content: `1. \`def binary_search(arr, target):\` accepts sorted list \`arr\` and \`target\`.
2. \`left = 0\` starts at index \`0\`.
3. \`right = len(arr) - 1\` sets the last valid index (for 5 items, last index is \`4\`).
4. \`while left <= right:\` continues as long as the search window has at least 1 element.
5. \`mid = (left + right) // 2\` computes the center index.
6. \`if arr[mid] == target: return mid\` returns immediately on match.
7. \`elif arr[mid] < target: left = mid + 1\` discards the left half.
8. \`else: right = mid - 1\` discards the right half.
9. \`return -1\` signals the target does not exist in \`arr\`.`,
    },
    {
      id: B.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: Binary Search Using Recursion',
    },
    {
      id: B.ch4Guide,
      type: 'explanation',
      title: '4.1 & 4.3 Recursion, Base Case & Call Stack Trade-Off',
      content: `**Recursion** is a technique where a function calls itself to solve smaller subproblems:
- **Base Case:** \`if left > right: return -1\` terminates recursion once the interval is empty.
- **Recursive Call:** Narrow the interval via \`mid + 1\` or \`mid - 1\`.
- **Memory Note:** Each recursive frame consumes Call Stack memory (\`O(log N)\` space), whereas an iterative \`while\` loop uses only \`O(1)\` extra space.`,
    },
    {
      id: B.ch4Code,
      type: 'code',
      title: '4.2 Recursive Binary Search Implementation',
      language: 'python',
      content: `def binary_search_recursive(arr, target, left, right):
    if left > right:
        return -1

    mid = (left + right) // 2

    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search_recursive(arr, target, mid + 1, right)
    else:
        return binary_search_recursive(arr, target, left, mid - 1)


numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90]
result = binary_search_recursive(numbers, 70, 0, len(numbers) - 1)
print(result)  # 6`,
    },
    {
      id: B.ch5Heading,
      type: 'heading',
      title: 'Chapter 5: Understanding Time Complexity & Big O Notation',
    },
    {
      id: B.ch5Guide,
      type: 'explanation',
      title: '5.1–5.2 Time Complexity & Common Big O Classes',
      content: `**Time Complexity** measures how the number of operations grows as input size \`N\` grows (e.g., \`100\` vs \`1,000\` elements), rather than measuring raw wall-clock seconds. **Big O Notation** expresses this growth rate mathematically:

| Complexity | Name | Meaning |
|---|---|---|
| \`O(1)\` | Constant Time | Operations do not depend on \`N\` |
| \`O(log N)\` | Logarithmic Time | Halves remaining data repeatedly |
| \`O(N)\` | Linear Time | Scales directly with \`N\` |
| \`O(N log N)\` | Linearithmic Time | Scales as \`N * log N\` (e.g. Merge/Timsort) |
| \`O(N²)\` | Quadratic Time | Scales with the square of \`N\` (nested loops) |
| \`O(2ᴺ)\` | Exponential Time | Doubles with each additional input |`,
    },
    {
      id: B.ch5Code,
      type: 'code',
      title: '5.2 Examples of O(1), O(N), and O(N²)',
      language: 'python',
      content: `numbers = [10, 20, 30]

# O(1) - Constant Time
print("O(1):", numbers[0])

# O(N) - Linear Time
for number in numbers:
    print("O(N):", number)

# O(N^2) - Quadratic Time
for i in numbers:
    for j in numbers:
        print("O(N^2):", i, j)`,
    },
    {
      id: B.ch6Heading,
      type: 'heading',
      title: 'Chapter 6: Understanding Complexity O(log N)',
    },
    {
      id: B.ch6Guide,
      type: 'explanation',
      title: '6.1–6.3 Halving, Logarithm Formula & Operations Scaling Table',
      content: `### 6.1 Halving 16 Elements: \`16 → 8 → 4 → 2 → 1\`
| Step | Remaining Data Size |
|---|---:|
| Start | 16 |
| Step 1 | 8 |
| Step 2 | 4 |
| Step 3 | 2 |
| Step 4 | 1 |

### 6.2 Logarithm Formula
Since \`2^k = N\`, taking base-2 logarithms gives \`k = log₂(N)\`, so \`T(N) = O(log₂ N)\`, written simply as **\`O(log N)\`** (logarithm bases differ only by a constant factor in Big O).

### 6.3 Linear Search vs Binary Search Operation Estimates (\`ceil(log₂ N)\`)
| Data Size (\`N\`) | Linear Search \`O(N)\` | Binary Search \`O(log₂ N)\` |
|---:|---:|---:|
| 10 | 10 | ~4 |
| 100 | 100 | ~7 |
| 1,000 | 1,000 | ~10 |
| 10,000 | 10,000 | ~14 |
| 100,000 | 100,000 | ~17 |
| 1,000,000 | 1,000,000 | ~20 |
| 10,000,000 | 10,000,000 | ~24 |

Growing from **1,000** to **1,000,000** items pushes Linear Search to 1,000,000 worst-case checks, while Binary Search needs only **~20 steps**!`,
    },
    {
      id: B.ch7Heading,
      type: 'heading',
      title: 'Chapter 7: Comparing Linear Search & Binary Search',
    },
    {
      id: B.ch7Guide,
      type: 'explanation',
      title: '7.1–7.3 Side-by-Side Comparison Table & When to Use Each',
      content: `| Feature | Linear Search | Binary Search |
|---|---|---|
| **Strategy** | Scans one element at a time | Divides search space in half |
| **Requires Sorted Data** | No | Yes |
| **Best Case** | \`O(1)\` | \`O(1)\` |
| **Average Case** | \`O(N)\` | \`O(log N)\` |
| **Worst Case** | \`O(N)\` | \`O(log N)\` |
| **Large Dataset Speed** | Slower | Much faster |
| **Implementation** | Very simple | Slightly more careful bounds |

- Use **Linear Search** when data is **unsorted** or very **small**.
- Use **Binary Search** when data is **sorted** and **large**.`,
    },
    {
      id: B.ch7Code,
      type: 'code',
      title: '7.1–7.2 Linear Search vs Binary Search in Python',
      language: 'python',
      content: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1


def binary_search(arr, target):
    left = 0
    right = len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1


numbers = [10, 20, 30, 40, 50, 60, 70]
print("Linear index:", linear_search(numbers, 70))
print("Binary index:", binary_search(numbers, 70))`,
    },
    {
      id: B.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Space Complexity Analysis',
    },
    {
      id: B.ch8Guide,
      type: 'explanation',
      title: '8.1–8.3 Iterative O(1) vs Recursive O(log N) Space',
      content: `**Space Complexity** measures the memory consumed during execution (variables, extra lists, recursive call stack, and working state):
- **Iterative Binary Search (While Loop):** Uses only fixed scalar variables (\`left\`, \`right\`, \`mid\`), regardless of whether \`N\` is \`1,000\` or \`1,000,000\` -> **Space Complexity = \`O(1)\`**.
- **Recursive Binary Search:** Pushes up to \`log₂(N)\` stack frames onto the Call Stack -> **Space Complexity = \`O(log N)\`**.

| Method | Time Complexity | Space Complexity |
|---|---|---|
| Iterative Binary Search | \`O(log N)\` | \`O(1)\` |
| Recursive Binary Search | \`O(log N)\` | \`O(log N)\` |`,
    },
    {
      id: B.ch9Heading,
      type: 'heading',
      title: 'Chapter 9: Binary Search with Duplicate Values',
    },
    {
      id: B.ch9Code,
      type: 'code',
      title: '9.1–9.3 Finding First Occurrence & Last Occurrence in O(log N)',
      language: 'python',
      content: `def first_occurrence(arr, target):
    left = 0
    right = len(arr) - 1
    result = -1

    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            result = mid
            right = mid - 1  # Keep searching left for an earlier match
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return result


def last_occurrence(arr, target):
    left = 0
    right = len(arr) - 1
    result = -1

    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            result = mid
            left = mid + 1  # Keep searching right for a later match
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return result


numbers = [10, 20, 20, 20, 30, 40, 50]
print("First 20 index:", first_occurrence(numbers, 20))  # 1
print("Last 20 index:", last_occurrence(numbers, 20))    # 3`,
    },
    {
      id: B.ch10And11Heading,
      type: 'heading',
      title: 'Chapters 10 & 11: Real-World Applications & Python bisect Module',
    },
    {
      id: B.ch10Code,
      type: 'code',
      title: '10.1–10.3 Searching Sorted Names, Student IDs & Store Prices',
      language: 'python',
      content: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1


# 10.1 Sorted Names (sorted by Python's lexicographical string order)
names = ["Dara", "Dina", "Kosal", "Mony", "Sokha", "Vanna"]
print("Sokha index:", binary_search(names, "Sokha"))  # 4

# 10.2 Student IDs
students = [1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008]
print("Student found!" if binary_search(students, 1005) != -1 else "Student not found!")

# 10.3 Store Prices
prices = [5, 10, 15, 20, 25, 30, 35, 40]
price_idx = binary_search(prices, 25)
print("Price found at index:" if price_idx != -1 else "Price not found", price_idx)`,
    },
    {
      id: B.ch11Guide,
      type: 'explanation',
      title: '11.1–11.3 Built-in bisect_left() vs bisect_right()',
      content: `Python's built-in \`bisect\` module finds insertion positions in sorted lists while preserving sorted order:

| Function | Meaning |
|---|---|
| \`bisect_left(arr, x)\` | Returns the leftmost insertion index before existing \`x\` duplicates |
| \`bisect_right(arr, x)\` | Returns the rightmost insertion index after existing \`x\` duplicates |

**Note:** \`bisect_left()\` and \`bisect_right()\` return the **sorted insertion index**, not necessarily a confirmation that \`x\` exists in the list (to verify presence, check \`pos < len(arr) and arr[pos] == x\`).`,
    },
    {
      id: B.ch11Code,
      type: 'code',
      title: '11.1–11.2 Using bisect.bisect_left() & bisect.bisect_right()',
      language: 'python',
      content: `import bisect

numbers = [10, 20, 30, 40, 50, 60]
print("bisect_left(30):", bisect.bisect_left(numbers, 30))   # 2

dups = [10, 20, 20, 20, 30, 40]
print("bisect_right(20):", bisect.bisect_right(dups, 20))    # 4`,
    },
    {
      id: B.ch12Heading,
      type: 'heading',
      title: 'Chapter 12: Common Beginner Mistakes',
    },
    {
      id: B.ch12Warning,
      type: 'warning',
      title: '12.1–12.4 Four Classic Binary Search Bugs & Fixes',
      content: `1. **Forgetting to sort first:** Running \`binary_search([50, 10, 90, 20, 70], 70)\` gives wrong results—always call \`numbers.sort()\` (or ensure sorted input) first.
2. **Wrong upper bound \`right = len(arr)\`:** Causes \`IndexError\`—always initialize \`right = len(arr) - 1\`.
3. **Using \`while left < right:\` with inclusive bounds:** Can skip the last remaining single element—use \`while left <= right:\` for inclusive \`[left, right]\` search.
4. **Updating \`left = mid\` or \`right = mid\`:** Can trigger an **infinite loop** because \`mid\` was already inspected—always advance past it with \`left = mid + 1\` and \`right = mid - 1\`.`,
    },
    {
      id: B.ch13Heading,
      type: 'heading',
      title: 'Chapter 13: Advanced Binary Search Techniques',
    },
    {
      id: B.ch13Code,
      type: 'code',
      title: '13.1–13.2 Overflow-Safe Midpoint & Monotonic Binary Search on Answer',
      language: 'python',
      content: `# 13.1 Overflow-safe midpoint (critical in C/C++ for large ints):
# mid = left + (right - left) // 2

# 13.2 Binary Search on Answer (Monotonic Predicate: mid >= 25)
def binary_search_answer():
    left = 1
    right = 100

    while left < right:
        mid = left + (right - left) // 2
        if mid >= 25:
            right = mid
        else:
            left = mid + 1

    return left


print("Smallest integer >= 25:", binary_search_answer())  # 25`,
    },
    {
      id: B.ch14Heading,
      type: 'heading',
      title: 'Chapter 14: Practical Project — Student Search System',
    },
    {
      id: B.ch14ProjectCode,
      type: 'code',
      title: 'Project: Complete Student ID Search CLI (Sorted IDs 1001–1010)',
      language: 'python',
      content: `def binary_search(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1


students = [1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009, 1010]

print("===== STUDENT SEARCH SYSTEM =====")
print("Student IDs:", students)

# For CLI interactive input, use: target = int(input("Enter Student ID: "))
target = 1005
result = binary_search(students, target)

if result != -1:
    print("Student Found!")
    print("Student ID:", target)
    print("Index:", result)
else:
    print("Student Not Found!")`,
    },
    {
      id: B.ch15And16Heading,
      type: 'heading',
      title: 'Chapters 15 & 16: Practice Exercises (1–5) & Sample Solutions',
    },
    {
      id: B.ch15Exercises,
      type: 'explanation',
      title: 'Chapter 15: Five Practice Exercises',
      content: `- **Exercise 1 (Basic Binary Search):** Use a \`while\` loop to find \`12\` in \`[2, 4, 6, 8, 10, 12, 14, 16, 18]\` (return index, or \`-1\`).
- **Exercise 2 (Missing Target):** Search for \`100\` in \`[5, 10, 15, 20, 25, 30, 35]\`. What value is returned?
- **Exercise 3 (First Occurrence):** Find the first index of \`2\` in \`[1, 2, 2, 2, 3, 4, 5]\`.
- **Exercise 4 (Last Occurrence):** Find the last index of \`2\` in \`[1, 2, 2, 2, 3, 4, 5]\`.
- **Exercise 5 (Complexity Analysis):** Determine Time Complexity for \`for i in range(n)\`, \`while n > 1: n = n // 2\`, and nested \`for i in range(n): for j in range(n)\`.`,
    },
    {
      id: B.ch16SolutionsCode,
      type: 'code',
      title: 'Chapter 16: Sample Solutions for Exercises 1–4',
      language: 'python',
      content: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1


def first_occurrence(arr, target):
    left, right, result = 0, len(arr) - 1, -1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            result = mid
            right = mid - 1
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return result


def last_occurrence(arr, target):
    left, right, result = 0, len(arr) - 1, -1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            result = mid
            left = mid + 1
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return result


print("Ex 1 (find 12):", binary_search([2, 4, 6, 8, 10, 12, 14, 16, 18], 12))  # 5
print("Ex 2 (find 100):", binary_search([5, 10, 15, 20, 25, 30, 35], 100))     # -1
print("Ex 3 (first 2):", first_occurrence([1, 2, 2, 2, 3, 4, 5], 2))          # 1
print("Ex 4 (last 2):", last_occurrence([1, 2, 2, 2, 3, 4, 5], 2))            # 3`,
    },
    {
      id: B.ch16ComplexityTable,
      type: 'explanation',
      title: '16.5 Exercise 5 Solution: Complexity Analysis',
      content: `| Code | Time Complexity | Reason |
|---|---|---|
| \`for i in range(n): print(i)\` | **\`O(N)\`** | Loop runs \`N\` times |
| \`while n > 1: n = n // 2\` | **\`O(log N)\`** | Halves \`n\` on every step |
| Nested \`for i ... for j ...\` | **\`O(N²)\`** | Inner loop runs \`N\` times per outer iteration |`,
    },
    {
      id: B.ch17ExamQA,
      type: 'explanation',
      title: 'Chapter 17: Ten Exam Questions & Model Answers',
      content: `1. **What is Binary Search?** An algorithm that locates an item by repeatedly dividing the sorted search interval in half.
2. **What prerequisites does Binary Search require?** The collection must be sorted and support random index access.
3. **What does \`O(log N)\` mean?** Operations grow very slowly (logarithmically) as the input size halves every iteration.
4. **What is Binary Search's worst-case Time Complexity?** \`O(log N)\`.
5. **Which is faster: Linear or Binary Search?** Binary Search is far faster on large, sorted datasets.
6. **What is the Space Complexity of Iterative Binary Search?** \`O(1)\`.
7. **What is the Space Complexity of Recursive Binary Search?** \`O(log N)\` due to the Call Stack.
8. **What does \`mid = (left + right) // 2\` compute?** The middle index of the current search interval.
9. **What does \`return -1\` signify?** The target value was not found in the list.
10. **Can standard Binary Search work on unsorted data?** No—you must sort the data first or use an alternative like Linear Search.`,
    },
    {
      id: B.exercise,
      type: 'exercise',
      title: 'Interactive Python Sandbox: Binary Search, Duplicates & Answer Search',
      language: 'python',
      starterCode: `import bisect

def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

def first_occurrence(arr, target):
    left, right, ans = 0, len(arr) - 1, -1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            ans = mid
            right = mid - 1
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return ans

def last_occurrence(arr, target):
    left, right, ans = 0, len(arr) - 1, -1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            ans = mid
            left = mid + 1
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return ans

def min_at_least(limit):
    left, right = 1, 100
    while left < right:
        mid = (left + right) // 2
        if mid >= limit:
            right = mid
        else:
            left = mid + 1
    return left

nums = [4, 11, 19, 25, 42, 68, 91]
dups = [10, 20, 20, 20, 30, 40, 50]
print(f"Index of 25: {binary_search(nums, 25)} | First 20: {first_occurrence(dups, 20)} | Last 20: {last_occurrence(dups, 20)} | bisect_left: {bisect.bisect_left(dups, 20)} | Min >= 25: {min_at_least(25)}")`,
      expectedOutput: 'Index of 25: 3 | First 20: 1 | Last 20: 3 | bisect_left: 1 | Min >= 25: 25',
      content:
        'Run the code below to verify standard Binary Search, First/Last Occurrence on duplicates, `bisect.bisect_left`, and Monotonic Binary Search on Answer.',
    },
    {
      id: B.quiz,
      type: 'quiz',
      title: 'Knowledge Check Quiz (Binary Search & Complexity)',
      questions: [
        {
          question: '1. What is the worst-case Time Complexity of Binary Search on a sorted list of N elements?',
          options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
          correctIndex: 1,
          explanation:
            'Binary Search halves the active interval on every comparison, yielding O(log N) worst-case time complexity.',
        },
        {
          question: '2. What is the Space Complexity of Iterative (While Loop) vs Recursive Binary Search?',
          options: [
            'Both are O(N)',
            'Iterative is O(1) and Recursive is O(log N)',
            'Iterative is O(log N) and Recursive is O(1)',
            'Both are O(1)',
          ],
          correctIndex: 1,
          explanation:
            'The iterative version keeps only fixed scalar variables O(1), while recursion consumes O(log N) stack frames.',
        },
        {
          question: '3. When searching for the First Occurrence of a duplicate value and arr[mid] == target, how do you update the bounds?',
          options: [
            'Save mid and set left = mid + 1',
            'Save mid and set right = mid - 1',
            'Return mid immediately',
            'Set right = len(arr)',
          ],
          correctIndex: 1,
          explanation:
            'Saving result = mid and continuing left (right = mid - 1) finds the earliest index matching target.',
        },
        {
          question: '4. What does bisect.bisect_right([10, 20, 20, 20, 30], 20) return?',
          options: ['1', '3', '4', '-1'],
          correctIndex: 2,
          explanation:
            'bisect_right returns the insertion index immediately to the right of all existing 20s, which is index 4.',
        },
        {
          question: '5. Why should you update left = mid + 1 / right = mid - 1 rather than left = mid / right = mid in standard while left <= right Binary Search?',
          options: [
            'To make the loop run faster on unsorted data',
            'Because arr[mid] was already checked; keeping mid can cause an infinite loop',
            'Because Python // rounds up',
            'To use O(N) memory',
          ],
          correctIndex: 1,
          explanation:
            'Keeping mid inside the inclusive window when left == right or mid == left prevents bounds from shrinking and causes an infinite loop.',
        },
      ],
    },
    {
      id: B.ch18And19SummaryRefs,
      type: 'info',
      title: 'Chapters 18 & 19: Lesson Summary, Formulas, Resources & Study Advice',
      content: `### Chapter 18: Key Metrics & Formulas Summary
| Item | Summary |
|---|---|
| Algorithm & Technique | Binary Search (**Divide and Conquer**) |
| Prerequisite | Sorted, indexable list |
| Bounds & Center | \`left\`, \`right\`, \`mid = (left + right) // 2\` |
| Time Complexity | Best \`O(1)\` · Average \`O(log N)\` · Worst **\`O(log N)\`** |
| Space Complexity | Iterative **\`O(1)\`** · Recursive **\`O(log N)\`** |

**Core Loop & Updates:** \`while left <= right:\` · Move right: \`left = mid + 1\` · Move left: \`right = mid - 1\` · Safe midpoint: \`left + (right - left) // 2\`.

### Chapter 19: Official Study Resources
1. **Python Official Documentation – \`bisect\`** — Array bisection algorithms for sorted lists.
2. **GeeksforGeeks – Binary Search** — Principles and variations tutorial.
3. **Programiz – Binary Search** — Step-by-step walkthrough and examples.
4. **Big-O Cheat Sheet** — Time and Space Complexity reference chart.

### Post-Lesson Mastery Checklist & Advice
After completing this lesson you should be able to explain Binary Search & Divide and Conquer, write both While Loop and Recursive versions, locate first/last duplicate indices, analyze \`O(log N)\` time and \`O(1)\`/\`O(log N)\` space, compare with Linear Search, use \`bisect\`, and apply Monotonic Binary Search on Answer. **Practice Tip:** Change \`target\`, add/remove list elements, and trace \`left\`, \`right\`, and \`mid\` at each iteration yourself.`,
    },
  ],
};

export const PYTHON_BINARY_SEARCH_LESSON_KH = {
  title: 'ក្បួនដោះស្រាយ Binary Search និង Complexity O(log N)',
  description:
    'សិក្សា Binary Search ទាំង While Loop និង Recursion, Big O Time & Space Complexity O(log N) / O(1), ប្រៀបធៀប Linear vs Binary Search, ស្វែងរកតម្លៃស្ទួន First/Last Occurrence, Module bisect, Binary Search on Answer, គម្រោងស្វែងរកសិស្ស, លំហាត់ ៥ និងសំណួរប្រឡង ១០។',
  objectives: [
    'ពន្យល់បានថា Binary Search ជាអ្វី និងរបៀប Divide and Conquer លើទិន្នន័យតម្រៀបរួច',
    'ផ្ទៀងផ្ទាត់លក្ខខណ្ឌតម្រៀបទិន្នន័យ និងតាមដាន left, right និង mid = (left + right) // 2',
    'សរសេរ Binary Search ដោយប្រើ While Loop ក្នុង Time O(log N) និង Space O(1)',
    'សរសេរ Binary Search ដោយប្រើ Recursion ជាមួយ Base Case left > right និង Space O(log N)',
    'យល់ពី Big O Notation (O(1), O(log N), O(N), O(N log N), O(N^2), O(2^N)) និងរូបមន្ត log₂(N)',
    'ប្រៀបធៀប Linear Search និង Binary Search លើទិន្នន័យតូច ធំ និងមិនទាន់តម្រៀប',
    'ស្វែងរកទីតាំងដំបូង (First) និងចុងក្រោយ (Last Occurrence) នៃតម្លៃស្ទួនក្នុង O(log N)',
    'ប្រើ Module bisect (bisect_left/bisect_right) និងដោះស្រាយបញ្ហាស្វែងរកឈ្មោះ លេខសិស្ស និងតម្លៃ',
    'ជៀសវាងកំហុសទូទៅទាំង ៤ (មិនបាន Sort, len(arr), while left < right, Loop មិនចេះចប់)',
    'ប្រើរូបមន្ត Midpoint សុវត្ថិភាព និង Monotonic Binary Search on Answer កម្រិតខ្ពស់',
  ],
  commonMistakes: [
    'ប្រើ Binary Search លើទិន្នន័យដែលមិនបាន Sort ជាមុន',
    'កំណត់ right = len(arr) ជំនួស len(arr) - 1',
    'ប្រើ while left < right ក្នុង Inclusive Boundaries ដែលអាចរំលងធាតុចុងក្រោយ',
    'កែប្រែ left = mid ឬ right = mid ជំនួស mid + 1 / mid - 1 បណ្ដាលឱ្យ Loop មិនចេះចប់',
  ],
  summary:
    'Binary Search ស្វែងរកទិន្នន័យដែលបានតម្រៀបក្នុង Time O(log N) និង Space O(1) (ឬ O(log N) សម្រាប់ Recursion) ព្រមទាំងគាំទ្រការរកតម្លៃស្ទួន bisect និង Binary Search on Answer។',
  blocks: {
    [B.overview]: {
      title: 'ផែនទីមេរៀន៖ Binary Search និង Complexity O(log N) (ជំពូកទី១–១៩)',
      content: `- **វិសាលភាព៖** ជំពូកទី១–១៩ (សេចក្ដីណែនាំ, គោលការណ៍ & រូបមន្ត \`mid\`, While Loop & ពន្យល់តាមបន្ទាត់, Recursion, Big O, ការគណនា \`O(log N)\` និងតារាងធៀប, Linear vs Binary Search, Space Complexity, តម្លៃស្ទួន First/Last, ការអនុវត្តជាក់ស្ដែង, \`bisect\`, កំហុស ៤ យ៉ាង, គន្លឹះកម្រិតខ្ពស់, គម្រោងស្វែងរកសិស្ស, លំហាត់ ៥ + ចម្លើយ, សំណួរប្រឡង ១០, សង្ខេប និងឯកសារយោង)។
- **ប្រសិទ្ធភាពគោលដៅ៖** Time \`O(log N)\` និង Iterative Space \`O(1)\`។`,
    },
    [B.ch1Heading]: { title: 'ជំពូកទី១៖ សេចក្ដីណែនាំអំពី Binary Search' },
    [B.ch1Guide]: {
      title: '១.១–១.២ តើ Binary Search ជាអ្វី និងហេតុអ្វីត្រូវប្រើវា?',
      content: `### ១.១ និយមន័យ Binary Search
**Binary Search** គឺជាក្បួនដោះស្រាយសម្រាប់ស្វែងរកទិន្នន័យជាក់លាក់មួយក្នុងបញ្ជី (Array ឬ List) ដែលត្រូវបាន**តម្រៀបតាមលំដាប់រួចជាស្រេច**។ ពាក្យ **Binary** មានន័យថា "ពីរផ្នែក"—រាល់ជំហានវាបែងចែកទិន្នន័យជាពីរផ្នែក ហើយជ្រើសរើសតែផ្នែកដែលអាចមានតម្លៃគោលដៅប៉ុណ្ណោះ។

### ១.២ ហេតុអ្វីត្រូវប្រើ Binary Search?
សន្មតថាមាន 16 តម្លៃ \`[5, 10, 15, ..., 80]\` ហើយចង់ស្វែងរកលេខ \`70\`៖
- **Linear Search** ពិនិត្យតម្លៃមួយៗតាមលំដាប់រហូតដល់រកឃើញ។
- **Binary Search** ចាប់ផ្ដើមពីចំណុចកណ្ដាល រួចសម្រេចចិត្តទៅឆ្វេង ឬស្ដាំភ្លាម ធ្វើឱ្យលឿនជាង Linear Search ខ្លាំងពេលទិន្នន័យច្រើន។`,
    },
    [B.ch2Heading]: { title: 'ជំពូកទី២៖ គោលការណ៍ដំណើរការរបស់ Binary Search' },
    [B.ch2Guide]: {
      title: '២.១–២.២ លក្ខខណ្ឌទាំង ៤ និងអថេរ left, right, mid',
      content: `### ២.១ លក្ខខណ្ឌសំខាន់មុនប្រើ Binary Search
1. ទិន្នន័យត្រូវបានតម្រៀបតាមលំដាប់ (**Sorted Data** — បញ្ជីមិនតម្រៀប \`[50, 10, 80, 20, 40, 90, 30]\` មិនអាចប្រើតាមវិធីស្តង់ដារបានទេ)។
2. អាចចូលប្រើទិន្នន័យតាមទីតាំង **Index** បាន។
3. មានតម្លៃគោលដៅដែលត្រូវស្វែងរក (**Target**)។
4. មានវិធីកំណត់ព្រំដែនខាងឆ្វេង និងខាងស្ដាំ។

### ២.២ អថេរសំខាន់ទាំង ៣ និងរូបមន្ត Midpoint
| អថេរ | អត្ថន័យ |
|---|---|
| \`left\` | Index ខាងឆ្វេងបំផុតនៃផ្នែកដែលត្រូវស្វែងរក |
| \`right\` | Index ខាងស្ដាំបំផុតនៃផ្នែកដែលត្រូវស្វែងរក |
| \`mid\` | Index នៅចំណុចកណ្ដាល |

រូបមន្ត៖ \`mid = (left + right) // 2\` — សញ្ញា \`//\` ជាការចែកចំនួនគត់ (**Floor Division**) ដោយមិនរក្សាទុកខ្ទង់ទសភាគ។`,
    },
    [B.ch2Trace]: {
      title: '២.៣ ដំណើរការជាក់ស្ដែង៖ ស្វែងរក 70 ក្នុង [10, 20, 30, 40, 50, 60, 70, 80, 90]',
      content: `- **ជំហានទី១៖** \`left = 0\`, \`right = 8\` -> \`mid = (0 + 8) // 2 = 4\` (តម្លៃ \`50\`)។ ដោយសារ \`50 < 70\` ត្រូវទៅស្ដាំ -> \`left = mid + 1 = 5\`។
- **ជំហានទី២៖** \`left = 5\`, \`right = 8\` -> \`mid = (5 + 8) // 2 = 6\` (តម្លៃ \`70\`)។ \`70 == 70\` -> **Target found at index 6** (ពិនិត្យតែ ២ ដងប៉ុណ្ណោះ!)។`,
    },
    [B.ch3Heading]: { title: 'ជំពូកទី៣៖ ការសរសេរ Binary Search ដោយប្រើ Python (While Loop)' },
    [B.ch3Code]: { title: '៣.១ កូដ Binary Search ដោយប្រើ While Loop' },
    [B.ch3Walkthrough]: {
      title: '៣.២ ពន្យល់កូដតាមបន្ទាត់ទាំង ៩ ជំហាន',
      content: `1. \`def binary_search(arr, target):\` ទទួលបញ្ជីតម្រៀប \`arr\` និងគោលដៅ \`target\`។
2. \`left = 0\` Index ដំបូងនៃ List។
3. \`right = len(arr) - 1\` Index ចុងក្រោយ (List ៥ ធាតុ មាន Index ចុងក្រោយ \`4\`)។
4. \`while left <= right:\` បន្តស្វែងរកដរាបណាព្រំដែនឆ្វេងមិនលើសស្ដាំ។
5. \`mid = (left + right) // 2\` គណនាទីតាំងកណ្ដាល។
6. \`if arr[mid] == target: return mid\` រកឃើញហើយត្រឡប់ Index។
7. \`elif arr[mid] < target: left = mid + 1\` ស្វែងរកផ្នែកខាងស្ដាំ។
8. \`else: right = mid - 1\` ស្វែងរកផ្នែកខាងឆ្វេង។
9. \`return -1\` មិនអាចរកឃើញ Target ក្នុង List។`,
    },
    [B.ch4Heading]: { title: 'ជំពូកទី៤៖ Binary Search ដោយប្រើ Recursion' },
    [B.ch4Guide]: {
      title: '៤.១ & ៤.៣ និយមន័យ Recursion, Base Case និង Call Stack Memory',
      content: `**Recursion** គឺជាបច្ចេកទេសដែល Function ហៅខ្លួនឯងឡើងវិញដើម្បីដោះស្រាយបញ្ហាតូចៗ៖
- **Base Case:** \`if left > right: return -1\` ជាលក្ខខណ្ឌបញ្ឈប់ Recursion ពេលអស់ទិន្នន័យ។
- **Recursive Call:** ហៅខ្លួនឯងម្ដងទៀតដោយបង្រួមព្រំដែន \`mid + 1\` ឬ \`mid - 1\`។
- **ចំណាំ Memory:** Recursion ប្រើ Call Stack បន្ថែម (\`O(log N)\`) ដូច្នេះ While Loop ចំណេញ Memory ជាង (\`O(1)\`)។`,
    },
    [B.ch4Code]: { title: '៤.២ កូដ Binary Search ដោយប្រើ Recursion' },
    [B.ch5Heading]: { title: 'ជំពូកទី៥៖ ការយល់ដឹងអំពី Time Complexity និង Big O Notation' },
    [B.ch5Guide]: {
      title: '៥.១–៥.២ Time Complexity និងតារាង Big O Notation',
      content: `**Time Complexity** វាស់ចំនួនប្រតិបត្តិការពេលទំហំទិន្នន័យ \`N\` កើនឡើង (ឧ. \`100\` ធៀបនឹង \`1,000\`) មិនមែនវាស់ជាវិនាទីផ្ទាល់ទេ។

| Complexity | ឈ្មោះ | អត្ថន័យ |
|---|---|---|
| \`O(1)\` | Constant Time | ចំនួនប្រតិបត្តិការមិនអាស្រ័យលើ \`N\` |
| \`O(log N)\` | Logarithmic Time | បន្ថយទំហំទិន្នន័យជាបន្តបន្ទាប់ |
| \`O(N)\` | Linear Time | កើនតាមចំនួនទិន្នន័យ |
| \`O(N log N)\` | Linearithmic Time | កើនតាម \`N\` គុណនឹង \`log N\` |
| \`O(N²)\` | Quadratic Time | កើនតាមការ៉េនៃ \`N\` |
| \`O(2ᴺ)\` | Exponential Time | កើនយ៉ាងលឿនតាមអានុភាព 2 |`,
    },
    [B.ch5Code]: { title: '៥.២ ឧទាហរណ៍ O(1), O(N) និង O(N²)' },
    [B.ch6Heading]: { title: 'ជំពូកទី៦៖ ស្វែងយល់អំពី Complexity O(log N)' },
    [B.ch6Guide]: {
      title: '៦.១–៦.៣ ការបែងចែកពាក់កណ្ដាល រូបមន្ត Logarithm និងតារាងធៀប N ដល់ 10,000,000',
      content: `### ៦.១ ការបែងចែក 16 ធាតុ៖ \`16 → 8 → 4 → 2 → 1\` (ប្រហែល ៤ ជំហាន)
| ជំហាន | ទំហំទិន្នន័យនៅសល់ |
|---|---:|
| ដំបូង | 16 |
| ជំហានទី 1 | 8 |
| ជំហានទី 2 | 4 |
| ជំហានទី 3 | 2 |
| ជំហានទី 4 | 1 |

### ៦.២ រូបមន្តគណនា Logarithm
\`2^k = N\` -> \`k = log₂(N)\` -> \`T(N) = O(log₂ N)\` ហើយសរសេរសាមញ្ញតាម Big O ថា **\`O(log N)\`**។

### ៦.៣ តារាងប្រៀបធៀបចំនួនប្រតិបត្តិការ (ប៉ាន់ស្មាន \`ceil(log₂ N)\`)
| ចំនួនទិន្នន័យ (N) | Linear Search O(N) | Binary Search O(log₂N) |
|---:|---:|---:|
| 10 | 10 | ប្រហែល 4 |
| 100 | 100 | ប្រហែល 7 |
| 1,000 | 1,000 | ប្រហែល 10 |
| 10,000 | 10,000 | ប្រហែល 14 |
| 100,000 | 100,000 | ប្រហែល 17 |
| 1,000,000 | 1,000,000 | ប្រហែល 20 |
| 10,000,000 | 10,000,000 | ប្រហែល 24 |`,
    },
    [B.ch7Heading]: { title: 'ជំពូកទី៧៖ ប្រៀបធៀប Linear Search និង Binary Search' },
    [B.ch7Guide]: {
      title: '៧.១–៧.៣ តារាងប្រៀបធៀប និងសេចក្ដីសន្និដ្ឋាន',
      content: `| លក្ខណៈ | Linear Search | Binary Search |
|---|---|---|
| **វិធីសាស្ត្រ** | ពិនិត្យម្ដងមួយ | បែងចែកជាពីរផ្នែក |
| **តម្រូវឱ្យ Sort** | មិនចាំបាច់ | ចាំបាច់ |
| **Best Case** | \`O(1)\` | \`O(1)\` |
| **Average Case** | \`O(N)\` | \`O(log N)\` |
| **Worst Case** | \`O(N)\` | \`O(log N)\` |
| **ល្បឿនលើទិន្នន័យធំ** | យឺតជាង | លឿនជាង |
| **ការអនុវត្ត** | សាមញ្ញ | ស្មុគស្មាញជាងបន្តិច |

- ទិន្នន័យ**មិនបានតម្រៀប ឬតិច** -> ប្រើ Linear Search។
- ទិន្នន័យ**បានតម្រៀប និងច្រើន** -> ប្រើ Binary Search។`,
    },
    [B.ch7Code]: { title: '៧.១–៧.២ កូដ Linear Search និង Binary Search' },
    [B.ch8Heading]: { title: 'ជំពូកទី៨៖ ការវិភាគ Space Complexity' },
    [B.ch8Guide]: {
      title: '៨.១–៨.៣ Iterative O(1) ធៀបនឹង Recursive O(log N)',
      content: `**Space Complexity** វាស់ Memory ដែល Algorithm ប្រើ (Variables, List បន្ថែម, Call Stack)៖
- **Iterative (While Loop):** ប្រើអថេរថេរតែ \`left\`, \`right\`, \`mid\` -> **\`Space Complexity = O(1)\`**។
- **Recursive Binary Search:** ប្រើ Call Stack ដែលកើនតាម \`log₂ N\` -> **\`Space Complexity = O(log N)\`**។

| វិធីសាស្ត្រ | Time Complexity | Space Complexity |
|---|---|---|
| Iterative Binary Search | \`O(log N)\` | \`O(1)\` |
| Recursive Binary Search | \`O(log N)\` | \`O(log N)\` |`,
    },
    [B.ch9Heading]: { title: 'ជំពូកទី៩៖ Binary Search ជាមួយទិន្នន័យដែលមានតម្លៃស្ទួន' },
    [B.ch9Code]: { title: '៩.១–៩.៣ ស្វែងរកទីតាំងដំបូង (First) និងចុងក្រោយ (Last Occurrence) ក្នុង O(log N)' },
    [B.ch10And11Heading]: { title: 'ជំពូកទី១០ និងទី១១៖ ការអនុវត្តជាក់ស្ដែង និង Module bisect' },
    [B.ch10Code]: { title: '១០.១–១០.៣ ស្វែងរកឈ្មោះ (តម្រៀបរួច) លេខសិស្ស និងតម្លៃទំនិញ' },
    [B.ch11Guide]: {
      title: '១១.១–១១.៣ bisect_left() និង bisect_right()',
      content: `Python មាន Module \`bisect\` សម្រាប់រកទីតាំងបញ្ចូលក្នុង List ដែលបានតម្រៀប៖

| Function | អត្ថន័យ |
|---|---|
| \`bisect_left()\` | រកទីតាំងដាក់នៅខាងឆ្វេងនៃតម្លៃស្ទួន |
| \`bisect_right()\` | រកទីតាំងដាក់នៅខាងស្ដាំនៃតម្លៃស្ទួន |

**ចំណាំ៖** \`bisect_left()\` និង \`bisect_right()\` Return ទីតាំងដែលអាចបញ្ចូលតម្លៃដោយរក្សាលំដាប់ (មិនមែន Return ថាមានឬអត់ដោយផ្ទាល់ទេ)។`,
    },
    [B.ch11Code]: { title: '១១.១–១១.២ ឧទាហរណ៍ bisect_left() និង bisect_right()' },
    [B.ch12Heading]: { title: 'ជំពូកទី១២៖ កំហុសដែលអ្នកចាប់ផ្ដើមសរសេរកម្មវិធីជួបប្រទះ' },
    [B.ch12Warning]: {
      title: '១២.១–១២.៤ កំហុសទាំង ៤ និងដំណោះស្រាយ',
      content: `1. **មិនបាន Sort ទិន្នន័យជាមុន៖** ហៅ \`numbers.sort()\` ជាមុនសិនមុនប្រើ \`binary_search()\`។
2. **កំណត់ \`right = len(arr)\`៖** ត្រូវកំណត់ \`right = len(arr) - 1\` ព្រោះ Index ចុងក្រោយគឺចំនួនធាតុដក \`1\`។
3. **ប្រើ \`while left < right:\` ក្នុង Inclusive Boundaries៖** ត្រូវប្រើ \`while left <= right:\` ដើម្បីកុំឱ្យរំលងធាតុចុងក្រោយ។
4. **សរសេរ \`left = mid\` ឬ \`right = mid\`៖** អាចបណ្ដាលឱ្យ Loop មិនចេះចប់—ត្រូវសរសេរ \`left = mid + 1\` និង \`right = mid - 1\` ព្រោះបានពិនិត្យ \`mid\` រួចហើយ។`,
    },
    [B.ch13Heading]: { title: 'ជំពូកទី១៣៖ គន្លឹះកម្រិតខ្ពស់នៃ Binary Search' },
    [B.ch13Code]: { title: '១៣.១–១៣.២ Midpoint សុវត្ថិភាព និង Binary Search on Answer (Monotonic)' },
    [B.ch14Heading]: { title: 'ជំពូកទី១៤៖ គម្រោងអនុវត្តជាក់ស្ដែង (កម្មវិធីស្វែងរកលេខសិស្ស)' },
    [B.ch14ProjectCode]: { title: 'គម្រោង៖ STUDENT SEARCH SYSTEM (Student IDs 1001–1010)' },
    [B.ch15And16Heading]: { title: 'ជំពូកទី១៥ និងទី១៦៖ លំហាត់អនុវត្ត (១–៥) និងចម្លើយ' },
    [B.ch15Exercises]: {
      title: 'ជំពូកទី១៥៖ លំហាត់អនុវត្តទាំង ៥',
      content: `- **លំហាត់ទី១៖** ប្រើ While Loop Binary Search រកលេខ \`12\` ក្នុង \`[2, 4, 6, 8, 10, 12, 14, 16, 18]\` (Return Index ឬ \`-1\`)។
- **លំហាត់ទី២៖** ស្វែងរកលេខ \`100\` ក្នុង \`[5, 10, 15, 20, 25, 30, 35]\`។ តើ Return អ្វី?
- **លំហាត់ទី៣៖** ស្វែងរកទីតាំងដំបូងនៃលេខ \`2\` ក្នុង \`[1, 2, 2, 2, 3, 4, 5]\`។
- **លំហាត់ទី៤៖** ស្វែងរកទីតាំងចុងក្រោយនៃលេខ \`2\` ក្នុង \`[1, 2, 2, 2, 3, 4, 5]\`។
- **លំហាត់ទី៥៖** វិភាគ Time Complexity នៃ \`for i in range(n)\`, \`while n > 1: n = n // 2\` និង Nested Loop \`for i ... for j ...\`។`,
    },
    [B.ch16SolutionsCode]: { title: 'ជំពូកទី១៦៖ ចម្លើយទី១ ដល់ ទី៤' },
    [B.ch16ComplexityTable]: {
      title: '១៦.៥ ចម្លើយទី៥៖ តារាងវិភាគ Time Complexity',
      content: `| កូដ | Complexity | មូលហេតុ |
|---|---|---|
| \`for i in range(n)\` | **\`O(N)\`** | Loop ដំណើរការ \`N\` ដង |
| \`while n > 1: n = n // 2\` | **\`O(log N)\`** | រាល់ជំហានបែងចែក \`N\` ជាពីរ |
| Nested Loop | **\`O(N²)\`** | Loop ខាងក្នុងដំណើរការ \`N\` ដង សម្រាប់ Loop ខាងក្រៅនីមួយៗ |`,
    },
    [B.ch17ExamQA]: {
      title: 'ជំពូកទី១៧៖ សំណួរប្រឡង និងចម្លើយទាំង ១០',
      content: `1. **តើ Binary Search ជាអ្វី?** ក្បួនដោះស្រាយស្វែងរកទិន្នន័យដោយបែងចែកផ្នែកស្វែងរកជាពីរផ្នែកជាបន្តបន្ទាប់។
2. **តម្រូវឱ្យមានលក្ខខណ្ឌអ្វីខ្លះ?** ទិន្នន័យត្រូវបានតម្រៀបតាមលំដាប់ ហើយអាចចូលប្រើតាម Index បាន។
3. **តើ \`O(log N)\` មានន័យដូចម្ដេច?** Time Complexity ដែលប្រតិបត្តិការកើនយឺត ព្រោះទំហំទិន្នន័យកាត់បន្ថយជាបន្តបន្ទាប់។
4. **Worst Case Time Complexity ប៉ុន្មាន?** \`O(log N)\`។
5. **Linear vs Binary មួយណាលឿនជាង?** Binary Search លឿនជាងពេលទិន្នន័យច្រើន និងបានតម្រៀបរួច។
6. **While Loop មាន Space Complexity ប៉ុន្មាន?** \`O(1)\`។
7. **Recursion មាន Space Complexity ប៉ុន្មាន?** \`O(log N)\` ដោយសារ Call Stack។
8. **\`mid = (left + right) // 2\` មានតួនាទីអ្វី?** គណនា Index កណ្ដាលនៃផ្នែកទិន្នន័យដែលកំពុងស្វែងរក។
9. **\`return -1\` មានន័យអ្វី?** បង្ហាញថា Algorithm មិនអាចរកឃើញតម្លៃដែលចង់បាន។
10. **អាចប្រើលើទិន្នន័យមិនតម្រៀបបានទេ?** មិនបានតាមវិធីស្តង់ដារទេ លុះត្រាតែតម្រៀបជាមុន ឬប្រើវិធីសាស្ត្រផ្សេងសមស្រប។`,
    },
    [B.exercise]: {
      title: 'លំហាត់អនុវត្តផ្ទាល់៖ Binary Search, Duplicates & Answer Search Sandbox',
      content:
        'ដំណើរការកូដខាងក្រោមដើម្បីផ្ទៀងផ្ទាត់ Binary Search, ទីតាំងដំបូង/ចុងក្រោយនៃតម្លៃស្ទួន, bisect_left និង Binary Search on Answer។',
    },
    [B.quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង (Binary Search & Complexity O(log N))',
      questions: [
        {
          question: '១. តើ Time Complexity អាក្រក់បំផុត (Worst Case) នៃ Binary Search លើបញ្ជីតម្រៀបមាន N ធាតុគឺជាអ្វី?',
          options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
          explanation: 'Binary Search កាត់បន្ថយចន្លោះស្វែងរកពាក់កណ្ដាលរាល់ការប្រៀបធៀប ដូច្នេះវាមានភាពស្មុគស្មាញ O(log N)។',
        },
        {
          question: '២. តើ Space Complexity របស់ Iterative (While Loop) និង Recursive Binary Search ខុសគ្នាដូចម្ដេច?',
          options: [
            'ទាំងពីរ O(N)',
            'Iterative គឺ O(1) និង Recursive គឺ O(log N)',
            'Iterative គឺ O(log N) និង Recursive គឺ O(1)',
            'ទាំងពីរ O(1)',
          ],
          explanation: 'Iterative ប្រើតែអថេរថេរ O(1) រីឯ Recursive ប្រើ Call Stack O(log N)។',
        },
        {
          question: '៣. ពេលស្វែងរកទីតាំងដំបូង (First Occurrence) នៃតម្លៃស្ទួន ហើយ arr[mid] == target ត្រូវធ្វើអ្វី?',
          options: [
            'រក្សា mid ហើយកំណត់ left = mid + 1',
            'រក្សា mid ហើយកំណត់ right = mid - 1',
            'Return mid ភ្លាមៗ',
            'កំណត់ right = len(arr)',
          ],
          explanation: 'រក្សាទុក result = mid ហើយបន្តស្វែងរកទៅខាងឆ្វេង (right = mid - 1) ដើម្បីរកទីតាំងដំបូង។',
        },
        {
          question: '៤. តើ bisect.bisect_right([10, 20, 20, 20, 30], 20) ត្រឡប់តម្លៃអ្វី?',
          options: ['1', '3', '4', '-1'],
          explanation: 'bisect_right រកទីតាំងបញ្ចូលនៅខាងស្ដាំនៃលេខ 20 ទាំងអស់ គឺ Index 4។',
        },
        {
          question: '៥. ហេតុអ្វីត្រូវកែប្រែ left = mid + 1 / right = mid - 1 ជំនួស left = mid / right = mid?',
          options: [
            'ដើម្បីឱ្យលឿនលើទិន្នន័យមិនតម្រៀប',
            'ព្រោះបានពិនិត្យ arr[mid] រួចហើយ—បើទុក mid អាចបណ្ដាលឱ្យ Loop មិនចេះចប់',
            'ព្រោះ // បង្គត់ឡើង',
            'ដើម្បីប្រើ Memory O(N)',
          ],
          explanation: 'ការទុក mid ក្នុង Inclusive Window អាចធ្វើឱ្យព្រំដែនមិនរួមតូច ហើយ Loop ដំណើរការមិនចេះចប់។',
        },
      ],
    },
    [B.ch18And19SummaryRefs]: {
      title: 'ជំពូកទី១៨ និងទី១៩៖ សេចក្ដីសង្ខេប រូបមន្ត ឯកសារយោង និងដំបូន្មាន',
      content: `### ជំពូកទី១៨៖ សេចក្ដីសង្ខេប និងរូបមន្តសំខាន់ៗ
| ចំណុច | សេចក្ដីសង្ខេប |
|---|---|
| Algorithm & វិធីសាស្ត្រ | Binary Search (**Divide and Conquer**) |
| លក្ខខណ្ឌ & អថេរ | ទិន្នន័យតម្រៀប · \`left\`, \`right\`, \`mid = (left + right) // 2\` |
| Time Complexity | Best \`O(1)\` · Average \`O(log N)\` · Worst **\`O(log N)\`** |
| Space Complexity | Iterative **\`O(1)\`** · Recursive **\`O(log N)\`** |

**រូបមន្ត៖** \`while left <= right:\` · ស្ដាំ៖ \`left = mid + 1\` · ឆ្វេង៖ \`right = mid - 1\` · Midpoint សុវត្ថិភាព៖ \`left + (right - left) // 2\`។

### ជំពូកទី១៩៖ ឯកសារយោងសម្រាប់សិក្សាបន្ថែម
1. **Python Official Documentation – \`bisect\`** — ការស្វែងរក និងបញ្ចូលក្នុង List តម្រៀប។
2. **GeeksforGeeks – Binary Search** — គោលការណ៍ដំណើរការ និងការអនុវត្ត។
3. **Programiz – Binary Search** — ឧទាហរណ៍ និងការពន្យល់លម្អិត។
4. **Big-O Cheat Sheet** — តារាងប្រៀបធៀប Time & Space Complexity។

### ចំណេះដឹងក្រោយបញ្ចប់មេរៀន និងដំបូន្មាន
ក្រោយសិក្សាចប់ អ្នកអាចពន្យល់ Binary Search & Divide and Conquer, សរសេរ While Loop & Recursion, រកទីតាំងដំបូង/ចុងក្រោយ, វិភាគ \`O(log N)\` និង \`O(1)\`/\`O(log N)\`, ប្រៀបធៀប Linear vs Binary, ប្រើ \`bisect\` និង Binary Search on Answer។ **ដំបូន្មាន៖** ប្ដូរ \`target\` បន្ថែម/ដកទិន្នន័យ ហើយតាមដានតម្លៃ \`left\`, \`right\` និង \`mid\` រាល់ជំហានដោយខ្លួនឯង។`,
    },
  },
};
