import type { Lesson } from '../types/academy';

const B = {
  overview: 'lesson-course-c-systems-1-b01',
  ch1Heading: 'lesson-course-c-systems-1-b02',
  ch1Guide: 'lesson-course-c-systems-1-b03',
  ch2Heading: 'lesson-course-c-systems-1-b04',
  ch2Guide: 'lesson-course-c-systems-1-b05',
  ch2Code: 'lesson-course-c-systems-1-b06',
  ch3Heading: 'lesson-course-c-systems-1-b07',
  ch3Guide: 'lesson-course-c-systems-1-b08',
  ch4Heading: 'lesson-course-c-systems-1-b09',
  ch4Guide: 'lesson-course-c-systems-1-b10',
  ch5Heading: 'lesson-course-c-systems-1-b11',
  ch5Guide: 'lesson-course-c-systems-1-b12',
  ch6Heading: 'lesson-course-c-systems-1-b13',
  ch6Guide: 'lesson-course-c-systems-1-b14',
  ch6Code: 'lesson-course-c-systems-1-b15',
  ch7Heading: 'lesson-course-c-systems-1-b16',
  ch7Guide: 'lesson-course-c-systems-1-b17',
  ch8Heading: 'lesson-course-c-systems-1-b18',
  ch8Guide: 'lesson-course-c-systems-1-b19',
  ch8Code: 'lesson-course-c-systems-1-b20',
  ch9Heading: 'lesson-course-c-systems-1-b21',
  ch9Guide: 'lesson-course-c-systems-1-b22',
  ch9Code: 'lesson-course-c-systems-1-b23',
  ch10Heading: 'lesson-course-c-systems-1-b24',
  ch10Guide: 'lesson-course-c-systems-1-b25',
  ch10Code: 'lesson-course-c-systems-1-b26',
  ch11And12Heading: 'lesson-course-c-systems-1-b27',
  ch11And12Guide: 'lesson-course-c-systems-1-b28',
  ch11And12Code: 'lesson-course-c-systems-1-b29',
  ch13Heading: 'lesson-course-c-systems-1-b30',
  ch13Guide: 'lesson-course-c-systems-1-b31',
  ch13Code: 'lesson-course-c-systems-1-b32',
  ch14Heading: 'lesson-course-c-systems-1-b33',
  ch14Guide: 'lesson-course-c-systems-1-b34',
  ch14Code: 'lesson-course-c-systems-1-b35',
  ch15And16Heading: 'lesson-course-c-systems-1-b36',
  ch15And16Guide: 'lesson-course-c-systems-1-b37',
  ch15And16Code: 'lesson-course-c-systems-1-b38',
  ch17To19Heading: 'lesson-course-c-systems-1-b39',
  ch17To19Guide: 'lesson-course-c-systems-1-b40',
  ch20And21Heading: 'lesson-course-c-systems-1-b41',
  ch20And21Guide: 'lesson-course-c-systems-1-b42',
  ch22Heading: 'lesson-course-c-systems-1-b43',
  ch22ProjectsCode: 'lesson-course-c-systems-1-b44',
  ch23Mistakes: 'lesson-course-c-systems-1-b45',
  ch24Exercises: 'lesson-course-c-systems-1-b46',
  exercise: 'lesson-course-c-systems-1-b47',
  quiz: 'lesson-course-c-systems-1-b48',
  ch25Conclusion: 'lesson-course-c-systems-1-b49',
} as const;

export const C_SYSTEMS_LESSON: Lesson = {
  id: 'lesson-course-c-systems-1',
  courseId: 'course-c-systems',
  orderIndex: 1,
  title: 'Conceptual Foundation & Core C Principles (25-Chapter Syllabus)',
  description:
    'Master C systems programming and memory architecture across 25 chapters: Algorithms, Flowcharts & IPO, C Structure, Variables/Constants, Data Types, Operators, printf/scanf, Control Flow, Loops, Functions & Recursion, Arrays & Strings, Pointers, Stack vs Heap (malloc/calloc/realloc/free), Structs/Enums, File I/O, Preprocessor, GCC Compilation, Debugging, Scope/static, 3 Projects & 11 Exercises.',
  durationMinutes: 140,
  published: true,
  objectives: [
    'Explain C origins, low-level memory capabilities, Algorithms, Flowcharts, Procedural Paradigm, and IPO',
    'Write standard C programs using Variables, const vs #define, Data Types, and Explicit Type Casting',
    'Apply Arithmetic, Relational, Logical, Assignment, Increment/Decrement, and Format Specifier rules',
    'Control program execution with if/else-if/switch/ternary and for/while/do-while/break/continue',
    'Design modular Functions, void procedures, and Recursion with proper Base Cases',
    'Manipulate 1D/2D Arrays and null-terminated char[] Strings safely using <string.h>',
    'Use Pointers (&, *) and manage Stack vs Heap memory via malloc, calloc, realloc, and free',
    'Build custom types with struct, typedef, and enum and persist data using FILE* File Handling',
    'Trace the 4-stage Compilation Pipeline, Scope/Lifetime/static, Debugging, and Memory Safety rules',
    'Implement 3 practical C projects and solve 11 progressive beginner-to-advanced C exercises',
  ],
  expectedOutput: 'Calls: 1 2\nSum: 350 | Avg: 87.50',
  commonMistakes: [
    'Forgetting & before scalar variables in scanf("%d", &var), causing invalid memory writes',
    'Leaving out free() after malloc()/calloc() or dereferencing pointers after free()',
    'Accessing array indices out of bounds or overflowing char[] buffers with strcpy/strcat',
    'Using mismatched format specifiers (e.g., %d for float) or omitting break inside switch cases',
    'Writing a recursive function without a terminating Base Case, triggering Stack Overflow',
    'Integer division truncation (10 / 3 == 3) when forgetting explicit (float)/(double) type casting',
  ],
  summary:
    'This 25-chapter C curriculum builds complete systems mastery from Algorithms, Flowcharts, Variables, Types, Control Flow, Loops, Functions, Arrays, and Strings to Pointers, Stack/Heap Dynamic Memory, Structs, File I/O, Preprocessor, GCC Compilation, Debugging, Scope/static, 3 Practical Projects, and 11 Exercises.',
  blocks: [
    {
      id: B.overview,
      type: 'info',
      title: 'Conceptual Foundation & Core C Principles — 25-Chapter Syllabus',
      content: `- **Full Coverage:** Chapters 1–25 spanning Intro to C, Conceptual Foundations (Algorithm, Flowchart, Procedural Paradigm, IPO), Program Structure, Variables & Constants, Data Types & Casting, Operators, I/O (\`printf\` / \`scanf\`), Control Flow, Loops, Functions & Recursion, Arrays & Strings, Pointers, Stack vs Heap Memory Management, Structs & Enums, File I/O, Preprocessor, 4-Stage Compilation, Debugging, Scope/Lifetime/\`static\`, Engineering Principles, 3 Projects, 10 Common Mistakes, 11 Exercises, and Conclusion.
- **Interactive C Compiler:** Run the hands-on C lab near the bottom directly on GCC (\`-O2 -Wall\`).`,
    },
    {
      id: B.ch1Heading,
      type: 'heading',
      title: 'Chapter 1: Introduction to C Programming',
    },
    {
      id: B.ch1Guide,
      type: 'explanation',
      title: '1.1–1.3 What Is C, Why Learn It & 8 Core Language Traits',
      content: `### 1.1 What Is C?
**C** is a general-purpose programming language created by **Dennis Ritchie** at **Bell Labs** (1969–1973) to build the **UNIX** operating system and high-speed software. Its key strengths:
1. Extremely fast compiled execution speed.
2. Direct memory access and manipulation.
3. Clean, compact, efficient syntax.
4. Pointer support for raw memory addresses.
5. Ideal for OS kernels, drivers, and System Programming.
6. Portable across Windows, Linux, macOS, and embedded microcontrollers.
7. Foundational ancestor for C++, C#, Java, Rust, and Python's CPython runtime.

### 1.2 Why Learn C?
1. **Memory Management Mastery:** Understand Variables, Memory Addresses, Pointers, Stack, Heap, and Dynamic Allocation.
2. **Problem Solving:** Break large systems into small, step-by-step modules.
3. **Compilation Internals:** See how human source code becomes native machine executables.
4. **Cross-Language Foundation:** Makes C++, Rust, Java, and Go dramatically easier.

### 1.3 Key Characteristics of C
| Characteristic | Explanation |
|---|---|
| **Procedural** | Executes structured step-by-step instructions and functions |
| **Compiled** | Translates source code directly to machine code |
| **Portable** | Runs across diverse hardware & operating systems |
| **Efficient** | Minimal runtime overhead and high resource control |
| **Structured** | Decomposes large programs into small modular functions |
| **Pointer Support** | Directly reads and writes memory addresses |
| **Static Typing** | Variable data types are checked at compile time |
| **Manual Memory Management** | Programmer explicitly allocates and frees heap memory |`,
    },
    {
      id: B.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: Conceptual Foundation (Algorithm, Flowchart, Paradigm & IPO)',
    },
    {
      id: B.ch2Guide,
      type: 'explanation',
      title: '2.1–2.4 Algorithms, Flowchart Symbols, Procedural Paradigm & IPO Model',
      content: `### 2.1 Algorithm
An **Algorithm** is a finite, ordered sequence of steps to solve a problem independent of any language—for example, adding \`A\` and \`B\`: Start -> Input \`A\` -> Input \`B\` -> \`Result = A + B\` -> Print \`Result\` -> End.

### 2.2 Flowchart Symbols & Even/Odd Flow
| Shape | Name | Meaning |
|---|---|---|
| **Oval** | Start / End | Program entry or termination |
| **Rectangle** | Process | Calculation or assignment step |
| **Parallelogram** | Input / Output | Reading user input or printing output |
| **Diamond** | Decision | Branching check (\`Number % 2 == 0?\` -> Yes: Print Even / No: Print Odd) |
| **Arrow** | Flow Line | Direction of execution flow |

### 2.3 Procedural Programming Paradigm
Organizes code into reusable **Functions / Procedures** (\`greet()\`, \`main()\`) executed sequentially—making code clearer, modular, maintainable, and DRY.

### 2.4 IPO Model (Input -> Process -> Output)
1. **Input:** Read external data (\`scanf("%d", &age);\`).
2. **Process:** Compute results (\`area = width * height;\`).
3. **Output:** Display results (\`printf("Area = %.2f\\n", area);\`).`,
    },
    {
      id: B.ch2Code,
      type: 'code',
      language: 'c',
      title: 'Chapter 2 Examples: Algorithm (A + B), Procedural Function & IPO Rectangle Area',
      content: `#include <stdio.h>

void greet(void) {
    printf("Hello World!\\n");
}

int main(void) {
    greet();

    /* Algorithm: Add two numbers */
    int a = 12, b = 8;
    int result = a + b;
    printf("Result = %d\\n", result);

    /* IPO Model: Input -> Process -> Output */
    float width = 5.0f, height = 3.5f;
    float area = width * height;
    printf("Area = %.2f\\n", area);

    return 0;
}`,
    },
    {
      id: B.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: Structure of a C Program',
    },
    {
      id: B.ch3Guide,
      type: 'explanation',
      title: '3.1–3.3 Anatomy, Hello World & Comments',
      content: `### 3.1 Core Program Anatomy
1. \`#include <stdio.h>\`: Imports Standard I/O declarations (\`printf\`, \`scanf\`, \`getchar\`, \`putchar\`).
2. \`int main()\`: Mandatory entry point called by the OS when launching the executable.
3. \`{ ... }\`: Curly braces define statement block scope.
4. \`Statements;\`: Instructions terminated with semicolons \`;\`.
5. \`return 0;\`: Signals successful termination to the operating system.

### 3.2 Hello World & Comments
- **Single-line comment:** \`// Explanation ignored by compiler\`
- **Multi-line comment:** \`/* Spans multiple lines to document complex logic */\`
Comments improve readability, team collaboration, and long-term maintenance without adding zero bytes to compiled machine code.`,
    },
    {
      id: B.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: Variables & Constants',
    },
    {
      id: B.ch4Guide,
      type: 'explanation',
      title: '4.1–4.3 Variables, Identifier Naming Rules & const vs #define',
      content: `### 4.1 Variables (Declaration, Initialization & Mutation)
A **Variable** is a named memory location whose stored value can change at runtime (e.g., \`int score = 50; score = 90;\`).

### 4.2 Five Variable Naming Rules
1. Must start with a letter (\`a–z\`, \`A–Z\`) or underscore (\`_\`).
2. Cannot start with a digit.
3. Cannot use reserved C keywords (\`int\`, \`return\`, \`while\`).
4. Cannot contain whitespace.
5. C is **case-sensitive** (\`age\` != \`Age\`).

| Identifier | Valid? | Identifier | Valid? |
|---|---|---|---|
| \`age\` | Yes | \`1number\` | No (starts with digit) |
| \`studentName\` | Yes | \`student name\` | No (contains space) |
| \`_total\` / \`number1\` | Yes | \`int\` | No (C keyword) |

### 4.3 Constants: \`const\` vs \`#define\`
| \`const\` (\`const float PI = 3.14159f;\`) | \`#define\` (\`#define PI 3.14159\`) |
|---|---|
| Typed read-only variable | Preprocessor text-substitution Macro |
| Enforces a concrete C data type | Untyped literal replacement |
| Checked during Compilation phase | Expanded before Compilation (Preprocessing) |`,
    },
    {
      id: B.ch5Heading,
      type: 'heading',
      title: 'Chapter 5: Data Types & Type Conversion',
    },
    {
      id: B.ch5Guide,
      type: 'explanation',
      title: '5.1–5.5 Basic Types, Modifiers, char ASCII & Type Casting',
      content: `### 5.1 Basic Data Types
| Type | Role | Example |
|---|---|---|
| \`int\` | Whole integers | \`int age = 20;\` |
| \`char\` | Single character (tiny integer / ASCII) | \`char grade = 'A';\` |
| \`float\` | Single-precision decimal | \`float price = 10.5f;\` |
| \`double\` | Higher-precision decimal (standard for math) | \`double pi = 3.14159;\` |
| \`void\` | Absence of value/type | \`void display(void)\` |

### 5.2–5.4 Integers, Floats & Characters
- **Integers:** \`short int\`, \`int\`, \`long int\`, \`long long int\`. Use \`signed\` (negative, zero, positive) or \`unsigned\` (\`0\` and positive only).
- **Floating-Point:** \`float\` (\`10.5f\`), \`double\` (\`1500.75\`), \`long double\` (\`12345.6789L\`).
- **Character (\`char\`):** Enclosed in **single quotes** (\`'A'\`) and stored numerically via ASCII encoding.

### 5.5 Type Conversion (Implicit vs Explicit)
- **Implicit:** \`int a = 10; float b = 2.5f; float r = a + b;\` automatically promotes \`a\` to \`12.50\`.
- **Explicit (Type Casting):** \`float r = (float)10 / 3;\` yields \`3.33\` instead of integer-truncated \`3\`.`,
    },
    {
      id: B.ch6Heading,
      type: 'heading',
      title: 'Chapter 6: Operators (Arithmetic, Relational, Logical, Assignment, ++/--)',
    },
    {
      id: B.ch6Guide,
      type: 'explanation',
      title: '6.1–6.5 Operator Reference & Post/Pre Increment',
      content: `### 6.1–6.4 Operator Categories
| Category | Operators | Notes / Examples |
|---|---|---|
| **Arithmetic** | \`+\`, \`-\`, \`*\`, \`/\`, \`%\` | \`%\` (modulus remainder) requires integer types |
| **Relational** | \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\` | Returns \`1\` (**True**) or \`0\` (**False**) |
| **Logical** | \`&&\` (AND), \`||\` (OR), \`!\` (NOT) | \`if (age >= 18 && age <= 60)\` |
| **Assignment** | \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\` | \`a += 5\` equals \`a = a + 5\` |

### 6.5 Increment (\`++\`) & Decrement (\`--\`)
- **Post-increment (\`a++\`):** Uses current value first, *then* adds \`1\` (printing \`a++\` then \`a\` from \`5\` outputs \`5\` then \`6\`).
- **Pre-increment (\`++a\`):** Adds \`1\` *before* evaluating the expression (same pattern for \`a--\` vs \`--a\`).`,
    },
    {
      id: B.ch6Code,
      type: 'code',
      language: 'c',
      title: 'Chapter 6 Example: Arithmetic, Relational (1/0), Logical && & Increment Trace',
      content: `#include <stdio.h>

int main(void) {
    int a = 10, b = 3;
    printf("Add=%d Sub=%d Mul=%d Div=%d Mod=%d\\n", a + b, a - b, a * b, a / b, a % b);
    printf("Relational (a>b, a<b, a==b): %d %d %d\\n", a > b, a < b, a == b);

    int age = 20;
    if (age >= 18 && age <= 60) {
        printf("Allowed\\n");
    }

    int x = 5;
    printf("Post x++ = %d, after = %d\\n", x++, x);
    return 0;
}`,
    },
    {
      id: B.ch7Heading,
      type: 'heading',
      title: 'Chapter 7: Input & Output (printf, scanf & Escape Sequences)',
    },
    {
      id: B.ch7Guide,
      type: 'explanation',
      title: '7.1–7.4 Format Specifiers, Safe Input & Escape Sequences',
      content: `### 7.2 Complete Format Specifiers Table
| Specifier | Type | Specifier | Type |
|---|---|---|---|
| \`%d\` / \`%i\` | \`int\` | \`%s\` | String (\`char *\`) |
| \`%u\` | \`unsigned int\` | \`%ld\` / \`%lld\` | \`long\` / \`long long int\` |
| \`%f\` | \`float\` (and \`double\` in \`printf\`) | \`%x\` / \`%o\` | Hexadecimal / Octal |
| \`%lf\` | \`double*\` in \`scanf\` | \`%p\` | Pointer Address |
| \`%c\` | \`char\` | | |

### 7.3 \`scanf()\` & Buffer Safety
- Pass the variable's **memory address** using \`&\` (\`scanf("%d", &age);\`) so \`scanf\` can write into it.
- Always bound string width (\`scanf("%49s", buf)\`) or prefer \`fgets(buf, sizeof(buf), stdin)\` for multi-word lines to prevent buffer overflows.

### 7.4 Escape Sequences
\`\\n\` (Newline), \`\\t\` (Tab), \`\\\\\` (Backslash), \`\\"\` (Double Quote), \`\\'\` (Single Quote), \`\\0\` (Null Terminator).`,
    },
    {
      id: B.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Control Flow (if, else-if, switch & Ternary)',
    },
    {
      id: B.ch8Guide,
      type: 'explanation',
      title: '8.1–8.6 Sequential Execution, Branching & Multi-Case Dispatch',
      content: `- **8.1 Sequential Structure:** Statements execute top-to-bottom in source order.
- **8.2–8.4 \`if\` / \`if-else\` / \`else-if\`:** Evaluates conditions sequentially (\`90–100\` Grade A, \`80–89\` B, \`70–79\` C, \`60–69\` D, \`0–59\` F, otherwise Invalid).
- **8.5 \`switch\` Statement:** Branches cleanly on discrete integer/char values using \`case\`, mandatory \`break;\` (to prevent fall-through), and fallback \`default:\`.
- **8.6 Ternary Operator:** Concise inline conditional \`condition ? value_if_true : value_if_false\`.`,
    },
    {
      id: B.ch8Code,
      type: 'code',
      language: 'c',
      title: 'Chapter 8 Example: else-if Grading, switch Weekday & Ternary Operator',
      content: `#include <stdio.h>

int main(void) {
    int score = 86;
    if (score >= 90 && score <= 100) printf("Grade A\\n");
    else if (score >= 80) printf("Grade B\\n");
    else if (score >= 70) printf("Grade C\\n");
    else if (score >= 60) printf("Grade D\\n");
    else if (score >= 0) printf("Grade F\\n");
    else printf("Invalid Score\\n");

    int day = 2;
    switch (day) {
        case 1: printf("Monday\\n"); break;
        case 2: printf("Tuesday\\n"); break;
        case 3: printf("Wednesday\\n"); break;
        default: printf("Invalid Day\\n");
    }

    int age = 20;
    const char *status = (age >= 18) ? "Adult" : "Minor";
    printf("Status: %s\\n", status);
    return 0;
}`,
    },
    {
      id: B.ch9Heading,
      type: 'heading',
      title: 'Chapter 9: Loops (for, while, do-while, break & continue)',
    },
    {
      id: B.ch9Guide,
      type: 'explanation',
      title: '9.1–9.5 Loop Structures Comparison & Flow Interrupts',
      content: `| Loop | Characteristic | Best Used When |
|---|---|---|
| \`for (init; cond; update)\` | Compact counter header | Exact iteration count is known |
| \`while (cond)\` | Pre-test condition check | Repetition stops on a runtime condition |
| \`do { ... } while (cond);\` | Post-test (runs **at least once**) | Menus, input prompts, guessing games |

- **\`break\`:** Exits the enclosing loop immediately.
- **\`continue\`:** Skips the rest of the current iteration and jumps straight to the next iteration check.`,
    },
    {
      id: B.ch9Code,
      type: 'code',
      language: 'c',
      title: 'Chapter 9 Example: for, while, do-while, break & continue',
      content: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue; /* skips 3 */
        printf("%d ", i);
    }
    printf("\\n");

    int k = 1;
    while (k <= 10) {
        if (k == 5) break; /* stops at 5 */
        printf("%d ", k++);
    }
    printf("\\n");
    return 0;
}`,
    },
    {
      id: B.ch10Heading,
      type: 'heading',
      title: 'Chapter 10: Functions & Recursion',
    },
    {
      id: B.ch10Guide,
      type: 'explanation',
      title: '10.1–10.7 Declarations, Parameters vs Arguments, void & Recursion',
      content: `- **10.1–10.4 Declaration, Definition & Call:** Prototype \`int add(int a, int b);\` lets \`main()\` call \`add(10, 20)\` even when the body appears later in the file.
- **10.5 Parameters vs Arguments:** Variables in the signature (\`x\`, \`y\`) are **Parameters**; actual passed values (\`5\`, \`4\`) are **Arguments**.
- **10.6 \`void\` Functions:** Perform side effects like printing without returning a value.
- **10.7 Recursion:** A function calling itself (\`factorial(n) = n * factorial(n - 1)\`) **must** define a terminating **Base Case** (\`if (n <= 1) return 1;\`) so the call stack unwinds cleanly.`,
    },
    {
      id: B.ch10Code,
      type: 'code',
      language: 'c',
      title: 'Chapter 10 Example: Prototype Declaration, void & Recursive Factorial (5! = 120)',
      content: `#include <stdio.h>

int add(int a, int b);
void greet(void) { printf("Welcome to C Programming!\\n"); }

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main(void) {
    greet();
    printf("Result = %d\\n", add(10, 20));
    printf("5! = %d\\n", factorial(5));
    return 0;
}

int add(int a, int b) {
    return a + b;
}`,
    },
    {
      id: B.ch11And12Heading,
      type: 'heading',
      title: 'Chapters 11 & 12: Arrays & Null-Terminated Strings',
    },
    {
      id: B.ch11And12Guide,
      type: 'explanation',
      title: '11.1–12.3 Indexing, 2D Matrices, \\0 Terminators & <string.h>',
      content: `### Chapter 11: Arrays (0-Based Contiguous Storage)
\`int scores[5] = {80, 90, 75, 85, 95};\` stores 5 homogeneous elements at indices \`0\` through \`4\`. Multi-dimensional arrays (\`int matrix[2][3]\`) lay out rows and columns contiguously in memory.

### Chapter 12: Strings (\`char[]\` + \`\\0\`)
C has no separate primitive string type—a string like \`"Dara"\` is stored in memory as \`'D' 'a' 'r' 'a' '\\0'\`, where the **Null Character \`\\0\`** marks the end.
Include \`#include <string.h>\` for:
| Function | Purpose |
|---|---|
| \`strlen(s)\` | Character count excluding \`\\0\` (use \`%zu\`) |
| \`strcpy(dst, src)\` | Copy string (verify destination size first!) |
| \`strcat(dst, src)\` | Append string (verify destination capacity!) |
| \`strcmp(a, b)\` | Compare lexicographically (\`0\` when equal) |`,
    },
    {
      id: B.ch11And12Code,
      type: 'code',
      language: 'c',
      title: 'Chapters 11–12 Example: Array Sum, 2D Matrix & strlen()',
      content: `#include <stdio.h>
#include <string.h>

int main(void) {
    int numbers[5] = {10, 20, 30, 40, 50};
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += numbers[i];
    printf("Sum = %d\\n", sum);

    int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("matrix[1][2] = %d\\n", matrix[1][2]);

    char name[] = "Dara";
    printf("Name = %s | Length = %zu\\n", name, strlen(name));
    return 0;
}`,
    },
    {
      id: B.ch13Heading,
      type: 'heading',
      title: 'Chapter 13: Pointers (Memory Addresses & Indirect Access)',
    },
    {
      id: B.ch13Guide,
      type: 'explanation',
      title: '13.1–13.5 Address (&), Dereference (*), Mutation & 6 Core Uses',
      content: `- **Pointer:** A variable holding the memory address of another variable (\`int *ptr = &number;\`).
- **Address-of Operator (\`&\`):** Obtains a variable's RAM address (print safely with \`printf("%p", (void *)&age)\`).
- **Dereference Operator (\`*\`):** Reads or overwrites the value living at that address (\`*ptr = 100;\` updates \`number\` to \`100\`).
- **6 Reasons Pointers Are Essential:** Direct hardware/memory access, pass-by-address out parameters to functions, dynamic heap arrays, linked lists/trees, efficient struct passing, and flexible buffers.`,
    },
    {
      id: B.ch13Code,
      type: 'code',
      language: 'c',
      title: 'Chapter 13 Example: Inspecting Addresses & Updating Values via Pointer',
      content: `#include <stdio.h>

int main(void) {
    int number = 10;
    int *ptr = &number;

    printf("Address: %p | Initial: %d\\n", (void *)ptr, *ptr);
    *ptr = 100;
    printf("Updated number via *ptr = %d\\n", number);
    return 0;
}`,
    },
    {
      id: B.ch14Heading,
      type: 'heading',
      title: 'Chapter 14: Stack vs Heap & Dynamic Memory Management',
    },
    {
      id: B.ch14Guide,
      type: 'explanation',
      title: '14.1–14.7 Stack Lifetime, Heap Functions (<stdlib.h>) & Leak Prevention',
      content: `### 14.2 Stack vs 14.3 Heap
- **Stack Memory:** Automatically stores local variables and function call frames; reclaimed immediately when the function returns.
- **Heap Memory:** Dynamically allocated via \`<stdlib.h>\` and persists until you explicitly release it:

| Function | Behavior |
|---|---|
| \`malloc(bytes)\` | Allocates uninitialized memory block (returns \`NULL\` on failure) |
| \`calloc(count, size)\` | Allocates and zero-initializes every byte |
| \`realloc(ptr, newBytes)\` | Resizes an existing heap block (assign to a \`temp\` pointer first!) |
| \`free(ptr)\` | Returns heap memory to the allocator (then set \`ptr = NULL;\`) |

### 14.7 Preventing Memory Leaks
Forgetting \`free(ptr)\` leaks memory continuously. Always pair allocation with \`if (ptr == NULL)\` error checking and \`free(ptr); ptr = NULL;\` cleanup.`,
    },
    {
      id: B.ch14Code,
      type: 'code',
      language: 'c',
      title: 'Chapter 14 Example: Safe malloc(), realloc() Temp Guard & free()',
      content: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *ptr = malloc(5 * sizeof(int));
    if (ptr == NULL) {
        printf("Memory allocation failed\\n");
        return 1;
    }
    for (int i = 0; i < 5; i++) ptr[i] = (i + 1) * 10;

    int *temp = realloc(ptr, 6 * sizeof(int));
    if (temp != NULL) {
        ptr = temp;
        ptr[5] = 60;
    }

    for (int i = 0; i < 6; i++) printf("%d ", ptr[i]);
    printf("\\n");

    free(ptr);
    ptr = NULL;
    return 0;
}`,
    },
    {
      id: B.ch15And16Heading,
      type: 'heading',
      title: 'Chapters 15 & 16: Structures, Enumerations & File Handling',
    },
    {
      id: B.ch15And16Guide,
      type: 'explanation',
      title: '15.1–16.5 struct, typedef, enum & FILE* Modes',
      content: `### Chapter 15: Structures & Enumerations
- **\`struct\`:** Bundles heterogeneous fields (\`id\`, \`name[50]\`, \`score\`) into one composite record.
- **\`typedef struct { ... } Student;\`:** Creates a clean type alias without repeating \`struct\`.
- **\`enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY };\`:** Assigns sequential integer constants starting at \`0\`.

### Chapter 16: File Handling (\`FILE *file\`)
| Mode | Operation | Mode | Operation |
|---|---|---|---|
| \`"r"\` | Read existing file | \`"r+"\` | Read & write existing |
| \`"w"\` | Create or truncate & write | \`"w+"\` | Truncate/create, read & write |
| \`"a"\` | Append at end of file | \`"a+"\` | Read & append |

Core APIs: \`fopen()\`, \`fclose()\`, \`fprintf()\`, \`fscanf()\`, \`fgets()\`, \`fputs()\`, \`fread()\`, \`fwrite()\`. Always verify \`file != NULL\`.`,
    },
    {
      id: B.ch15And16Code,
      type: 'code',
      language: 'c',
      title: 'Chapters 15–16 Example: typedef struct, enum & Safe File I/O',
      content: `#include <stdio.h>

typedef struct {
    int id;
    char name[50];
    float score;
} Student;

enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY };

int main(void) {
    Student s1 = {101, "Dara", 95.5f};
    enum Day today = WEDNESDAY;
    printf("Student %d: %s (%.2f) | Day=%d\\n", s1.id, s1.name, s1.score, today);

    FILE *file = fopen("data.txt", "w");
    if (file != NULL) {
        fprintf(file, "Hello C Programming!\\n");
        fclose(file);
    }
    return 0;
}`,
    },
    {
      id: B.ch17To19Heading,
      type: 'heading',
      title: 'Chapters 17, 18 & 19: Preprocessor, Compilation Pipeline & Debugging',
    },
    {
      id: B.ch17To19Guide,
      type: 'explanation',
      title: '17.1–19.2 Header Files, 4-Stage GCC Build & Error Types',
      content: `### Chapter 17: Preprocessor & Standard Headers
Processes \`#\` directives before compilation: \`stdio.h\` (I/O), \`stdlib.h\` (Memory/Utils), \`string.h\` (Strings), \`math.h\` (Math), \`time.h\` (Time), \`ctype.h\` (Char checks), \`#define SQUARE(x) ((x) * (x))\` (parentheses prevent precedence bugs), and Conditional Compilation (\`#ifdef DEBUG ... #endif\`, \`#ifndef\`, \`#if\`).

### Chapter 18: 4-Stage Compilation Process & GCC
\`Source (.c) -> Preprocessing -> Compilation (Assembly) -> Assembly (Object) -> Linking -> Executable\`
Compile strictly with warnings enabled: \`gcc -Wall -Wextra -Wpedantic main.c -o main\` then run \`./main\`.

### Chapter 19: 3 Error Categories & Debugging
1. **Syntax Error:** Missing \`;\` or mismatched braces caught by the compiler.
2. **Runtime Error:** Null pointer dereference, invalid memory access, or integer division by zero.
3. **Logical Error:** Program runs but gives wrong results (e.g., \`a - b\` instead of \`a + b\`).
Debug systematically: read compiler errors, print trace values, step with a debugger (\`gdb\`), verify loop bounds, audit pointers, and test edge inputs.`,
    },
    {
      id: B.ch20And21Heading,
      type: 'heading',
      title: 'Chapters 20 & 21: Scope, Lifetime, static & Core C Principles',
    },
    {
      id: B.ch20And21Guide,
      type: 'explanation',
      title: '20.1–21.6 Local vs Global, static Persistence & 6 Engineering Rules',
      content: `### Chapter 20: Scope, Lifetime & \`static\`
- **Local Scope:** Accessible only inside its block; automatic variables expire upon block exit.
- **Global Scope:** Declared outside functions; visible across the translation unit.
- **\`static\` Local Variable:** Preserves its value across repeated function calls (a counter calling \`count++\` prints \`1\`, \`2\`, \`3\`).

### Chapter 21: Six Core C Engineering Principles
1. **Simplicity:** Clear, readable formatting over cramped one-liners.
2. **Modularity:** Break programs into focused functions (\`add\`, \`subtract\`).
3. **Reusability:** Write general helpers like \`square(n)\` once and reuse everywhere.
4. **Memory Safety:** Never use uninitialized pointers, never access out-of-bounds memory, check \`NULL\` after \`malloc\`, always \`free()\`, never use-after-free, and guard array indices.
5. **Portability:** Use fixed-width \`<stdint.h>\` types (\`int32_t\`, \`uint64_t\`) when exact bit widths matter.
6. **Readability:** Prefer descriptive names (\`studentScore\`) over cryptic letters (\`x\`).`,
    },
    {
      id: B.ch22Heading,
      type: 'heading',
      title: 'Chapter 22: Three Practical C Projects',
    },
    {
      id: B.ch22ProjectsCode,
      type: 'code',
      language: 'c',
      title: 'Chapter 22 Reference Projects: Calculator, Student Grade Evaluator & Guessing Game',
      content: `#include <stdio.h>

/* Project 1: Simple Calculator */
void runCalculator(float a, char op, float b) {
    switch (op) {
        case '+': printf("%.2f\\n", a + b); break;
        case '-': printf("%.2f\\n", a - b); break;
        case '*': printf("%.2f\\n", a * b); break;
        case '/':
            if (b != 0.0f) printf("%.2f\\n", a / b);
            else printf("Cannot divide by zero\\n");
            break;
        default: printf("Invalid Operator\\n");
    }
}

/* Project 2: Student Grade Management */
void evaluateGrades(float s1, float s2, float s3) {
    if (s1 < 0 || s1 > 100 || s2 < 0 || s2 > 100 || s3 < 0 || s3 > 100) {
        printf("Invalid Score\\n");
        return;
    }
    float avg = (s1 + s2 + s3) / 3.0f;
    printf("Average = %.2f -> ", avg);
    if (avg >= 90) printf("Grade A\\n");
    else if (avg >= 80) printf("Grade B\\n");
    else if (avg >= 70) printf("Grade C\\n");
    else if (avg >= 60) printf("Grade D\\n");
    else printf("Grade F\\n");
}

int main(void) {
    runCalculator(15.0f, '/', 3.0f);
    evaluateGrades(88.0f, 92.0f, 84.0f);

    /* Project 3: Number Guessing Loop Simulation */
    int secret = 25, guesses[] = {10, 40, 25}, i = 0, guess;
    do {
        guess = guesses[i++];
        if (guess > secret) printf("%d -> Too High!\\n", guess);
        else if (guess < secret) printf("%d -> Too Low!\\n", guess);
        else printf("%d -> Correct! You Win!\\n", guess);
    } while (guess != secret && i < 3);
    return 0;
}`,
    },
    {
      id: B.ch23Mistakes,
      type: 'warning',
      title: 'Chapter 23: Ten Classic C Beginner Mistakes & Solutions',
      content: `| Mistake | Root Cause | Solution |
|---|---|---|
| **Missing Semicolon** | Forgot \`;\` at statement end | Inspect compiler line error |
| **Undefined Variable** | Used variable before declaration | Declare variable & type first |
| **Wrong Format Specifier** | Used \`%d\` for \`float\` | Match specifier to exact type |
| **Missing \`&\` in \`scanf\`** | Passed value instead of address | Pass \`&variable\` |
| **Array Out of Bounds** | Index \`>= length\` or \`< 0\` | Enforce \`0 <= i < length\` |
| **Infinite Loop** | Condition never turns false | Verify loop counter update |
| **Null Pointer Dereference** | Reading \`*ptr\` when \`ptr == NULL\` | Guard with \`if (ptr != NULL)\` |
| **Memory Leak** | Missing \`free()\` | Call \`free(ptr); ptr = NULL;\` |
| **Division by Zero** | Integer/float \`/ 0\` | Validate \`divisor != 0\` first |
| **Buffer Overflow** | Writing past \`char[]\` capacity | Bound input size & use \`fgets\` |`,
    },
    {
      id: B.ch24Exercises,
      type: 'explanation',
      title: 'Chapter 24: 11 Progressive Practice Exercises (Beginner to Advanced)',
      content: `### Beginner (1–4)
1. **Hello World:** Print \`Hello World!\` and \`Welcome to C Programming.\`.
2. **Basic Calculator:** Read 2 numbers and compute \`+\`, \`-\`, \`*\`, \`/\` (guarding zero division).
3. **Even or Odd:** Determine whether an integer is even or odd with \`% 2\`.
4. **Sign Checker:** Classify input as positive, negative, or zero.

### Intermediate (5–8)
5. **Iterative Factorial:** Compute \`N!\` using a \`for\` or \`while\` loop.
6. **Fibonacci Sequence:** Print the first \`N\` Fibonacci numbers (\`0 1 1 2 3 5 8 13 21\`).
7. **Array Maximum:** Scan an array and print its largest value.
8. **Custom String Length:** Count characters up to \`\\0\` without calling \`strlen()\`.

### Advanced (9–11)
9. **Student Management System:** Combine \`struct\`, Arrays, Functions, and Conditionals.
10. **Dynamic Memory Allocation:** Read \`N\`, allocate via \`malloc(N * sizeof(int))\`, compute sum & average, then \`free()\`.
11. **File Management:** Create, write, read, append, and close a file safely with \`FILE*\`.`,
    },
    {
      id: B.exercise,
      type: 'exercise',
      title: 'Interactive C Lab: static State, malloc(), Pointer Arithmetic & free()',
      language: 'c',
      content:
        'Compile and run this C program on GCC (`-O2 -Wall`). Verify that `nextId()` preserves its `static` counter (`1 2`) and the dynamically allocated array prints `Sum: 350 | Avg: 87.50` before freeing memory cleanly.',
      starterCode: `#include <stdio.h>
#include <stdlib.h>

int nextId(void) {
    static int id = 0;
    id++;
    return id;
}

int main(void) {
    int n = 4;
    int *scores = malloc((size_t)n * sizeof(int));
    if (scores == NULL) {
        return 1;
    }

    int sample[] = {80, 90, 85, 95};
    int sum = 0;
    for (int i = 0; i < n; i++) {
        *(scores + i) = sample[i];
        sum += *(scores + i);
    }

    int c1 = nextId();
    int c2 = nextId();
    printf("Calls: %d %d\\n", c1, c2);
    printf("Sum: %d | Avg: %.2f\\n", sum, (double)sum / n);

    free(scores);
    scores = NULL;
    return 0;
}`,
      expectedOutput: 'Calls: 1 2\nSum: 350 | Avg: 87.50',
    },
    {
      id: B.quiz,
      type: 'quiz',
      title: 'C Systems & Memory Architecture Knowledge Check',
      questions: [
        {
          question: 'Which operator retrieves the memory address of a variable x in C?',
          options: ['&x', '*x', '%x', '->x'],
          correctIndex: 0,
          explanation: 'The address-of operator & returns the memory address of x, while * dereferences a pointer.',
        },
        {
          question: 'Which heap allocation function initializes all allocated bytes to zero?',
          options: ['calloc()', 'malloc()', 'realloc()', 'free()'],
          correctIndex: 0,
          explanation: 'calloc(count, size) allocates count * size bytes and zero-initializes every byte.',
        },
        {
          question: 'What character marks the end of every valid C string in memory?',
          options: ['Null character \\0', 'Newline \\n', 'Space character', 'EOF -1'],
          correctIndex: 0,
          explanation: 'C strings are char arrays terminated by the null byte \\0.',
        },
        {
          question: 'What is the correct order of the 4 stages in the C build pipeline?',
          options: [
            'Preprocessing -> Compilation -> Assembly -> Linking',
            'Linking -> Assembly -> Preprocessing -> Compilation',
            'Compilation -> Preprocessing -> Linking -> Assembly',
            'Assembly -> Preprocessing -> Compilation -> Linking',
          ],
          correctIndex: 0,
          explanation: 'GCC runs Preprocessing (#include/#define), Compilation (to assembly), Assembly (object files), and Linking (executable).',
        },
        {
          question: 'What happens to a static local variable inside a C function across calls?',
          options: [
            'It retains its value between function invocations',
            'It resets to zero every time the function starts',
            'It can only hold const float values',
            'It is freed automatically with free()',
          ],
          correctIndex: 0,
          explanation: 'A static local variable has static storage duration, preserving state across calls while staying scoped to the function.',
        },
      ],
    },
    {
      id: B.ch25Conclusion,
      type: 'info',
      title: 'Chapter 25: Conclusion — 16 Core Pillars & Mastery Advice',
      content: `### Your 16-Pillar C & Memory Architecture Checklist
1. **Conceptual Foundation** (Algorithms, Flowcharts, IPO) · 2. **Program Structure** (\`stdio.h\`, \`main\`) · 3. **Variables & Constants** (\`const\`, \`#define\`) · 4. **Data Types & Casting** · 5. **Operators** · 6. **I/O** (\`printf\`, \`scanf\`) · 7. **Control Flow** (\`if\`, \`switch\`, \`?:\`) · 8. **Loops** (\`for\`, \`while\`, \`do-while\`) · 9. **Functions & Recursion** · 10. **Arrays & Strings** (\`\\0\`) · 11. **Pointers** (\`&\`, \`*\`) · 12. **Memory Management** (Stack vs Heap, \`malloc/free\`) · 13. **Structures & Enums** · 14. **File Handling** (\`FILE*\`) · 15. **Compilation Pipeline** (\`gcc\`) · 16. **Debugging & Memory Safety**.

**Study Advice:** Don't merely memorize syntax—trace memory addresses, compile with \`-Wall -Wextra -Wpedantic\`, write programs yourself, and practice pointers & dynamic memory regularly to build a rock-solid foundation for Data Structures, Algorithms, Operating Systems, and Systems Programming.`,
    },
  ],
};

export const C_SYSTEMS_LESSON_KH = {
  title: 'មូលដ្ឋានគ្រឹះគំនិត (Conceptual Foundation) និងគោលការណ៍ស្នូលនៃ C',
  description:
    'សិក្សាប្រព័ន្ធ C និងស្ថាបត្យកម្ម Memory ពេញលេញទាំង ២៥ ជំពូក៖ Algorithm, Flowchart & IPO, រចនាសម្ព័ន្ធ C, Variables/Constants, Data Types, Operators, printf/scanf, Control Flow, Loops, Functions & Recursion, Arrays & Strings, Pointers, Stack vs Heap (malloc/calloc/realloc/free), Structs/Enums, File Handling, Preprocessor, GCC Compilation, Debugging, Scope/static, គម្រោង ៣ និងលំហាត់ ១១។',
  objectives: [
    'យល់ពីប្រវត្តិភាសា C មុខងារ Low-Level Memory, Algorithm, Flowchart, Procedural Paradigm និង IPO',
    'សរសេរកម្មវិធី C ដោយប្រើ Variables, const vs #define, Data Types និង Type Casting',
    'ប្រើ Arithmetic, Relational, Logical, Assignment, Increment/Decrement និង Format Specifiers ត្រឹមត្រូវ',
    'គ្រប់គ្រងលំហូរកម្មវិធីដោយ if/else-if/switch/ternary និង Loops (for/while/do-while/break/continue)',
    'បង្កើត Functions, void Functions និង Recursion ដែលមាន Base Case ត្រឹមត្រូវ',
    'ប្រើ Arrays ១D/២D និង Strings បញ្ចប់ដោយ \\0 ជាមួយ <string.h> ដោយសុវត្ថិភាព',
    'ប្រើ Pointers (&, *) និងគ្រប់គ្រង Stack vs Heap តាម malloc, calloc, realloc និង free',
    'រចនាទិន្នន័យដោយ struct, typedef, enum និងអាន/សរសេរ File តាម FILE*',
    'យល់ពីដំណាក់កាល Compilation ទាំង ៤, Scope/Lifetime/static, Debugging និងសុវត្ថិភាព Memory',
    'អនុវត្តគម្រោង C ទាំង ៣ និងដោះស្រាយលំហាត់ ១១ ពីកម្រិត Beginner ដល់ Advanced',
  ],
  commonMistakes: [
    'ភ្លេចដាក់ & មុខអថេរក្នុង scanf("%d", &var) ដែលធ្វើអោយសរសេរខុសអាសយដ្ឋាន Memory',
    'ភ្លេចប្រើ free() បន្ទាប់ពី malloc()/calloc() ឬប្រើ Pointer បន្តក្រោយ free() រួច',
    'ចូលទៅកាន់ Array Index ហួសទំហំ ឬសរសេរ String លើសទំហំ Buffer (Buffer Overflow)',
    'ប្រើ Format Specifier ខុសប្រភេទ (ឧ. %d សម្រាប់ float) ឬភ្លេច break ក្នុង switch',
    'សរសេរ Recursion ដោយគ្មាន Base Case បញ្ឈប់ ដែលបណ្តាលអោយ Stack Overflow',
    'ការចែកចំនួនគត់ (10 / 3 == 3) ដោយភ្លេចប្រើ Explicit Type Casting (float)/(double)',
  ],
  summary:
    'មេរៀនភាសា C ទាំង ២៥ ជំពូកនេះបង្រៀនពីគ្រឹះ Algorithm, Flowchart, Variables, Data Types, Control Flow, Loops, Functions, Arrays, Strings រហូតដល់ Pointers, Stack vs Heap, Structs, File Handling, Preprocessor, GCC Compilation, Debugging, Scope/static, គម្រោង ៣ និងលំហាត់ ១១។',
  blocks: {
    [B.overview]: {
      title: 'ផែនទីមេរៀន៖ មូលដ្ឋានគ្រឹះគំនិត និងគោលការណ៍ស្នូលនៃ C (ជំពូកទី១–២៥)',
      content: `- **ខ្លឹមសារទាំង ២៥ ជំពូក៖** សេចក្តីផ្តើម C, Conceptual Foundation (Algorithm, Flowchart, Procedural Paradigm, IPO), រចនាសម្ព័ន្ធ C, Variables & Constants, Data Types & Casting, Operators, I/O (\`printf\`/\`scanf\`), Control Flow, Loops, Functions & Recursion, Arrays & Strings, Pointers, Stack vs Heap, Structs & Enums, File Handling, Preprocessor, Compilation ៤ ដំណាក់កាល, Error Handling & Debugging, Scope/Lifetime/\`static\`, គោលការណ៍ស្នូល ៦ ចំណុច, គម្រោង ៣, កំហុស ១០ ចំណុច, លំហាត់ ១១ និងសេចក្តីសន្និដ្ឋាន។
- **បរិស្ថាន GCC ផ្ទាល់៖** លោកអ្នកអាច Compile និងដំណើរការលំហាត់ C នៅខាងក្រោមផ្ទាល់ដោយប្រើ \`gcc\`។`,
    },
    [B.ch1Heading]: {
      title: 'ជំពូកទី១៖ សេចក្តីផ្តើមអំពីភាសា C (Introduction to C Programming)',
    },
    [B.ch1Guide]: {
      title: '១.១–១.៣ តើភាសា C ជាអ្វី? ហេតុអ្វីត្រូវរៀន និងលក្ខណៈសំខាន់ទាំង ៨',
      content: `### ១.១ តើភាសា C ជាអ្វី?
**ភាសា C** គឺជាភាសាសរសេរកម្មវិធីប្រភេទ General-Purpose ដែលបង្កើតឡើងដោយលោក **Dennis Ritchie** នៅ **Bell Labs** (១៩៦៩–១៩៧៣) ដើម្បីអភិវឌ្ឍប្រព័ន្ធប្រតិបត្តិការ **UNIX**។ លក្ខណៈពិសេសរួមមាន៖
1. មានល្បឿនប្រតិបត្តិការលឿន។
2. អាចគ្រប់គ្រង Memory ដោយផ្ទាល់។
3. មានរចនាសម្ព័ន្ធសាមញ្ញ និងប្រសិទ្ធភាពខ្ពស់។
4. អាចប្រើ Pointer គ្រប់គ្រងអាសយដ្ឋាន Memory។
5. ស័ក្តិសមសម្រាប់ System Programming (OS, Drivers)។
6. អាចដំណើរការលើប្រព័ន្ធប្រតិបត្តិការផ្សេងៗ។
7. ជាគ្រឹះសម្រាប់ C++, C#, Java, Rust និងភាសាផ្សេងៗ។

### ១.២ ហេតុអ្វីត្រូវរៀនភាសា C?
1. **យល់ដឹងអំពី Memory Management៖** Variables, Memory Addresses, Pointers, Stack, Heap និង Dynamic Memory Allocation។
2. **បង្កើនសមត្ថភាព Problem Solving៖** បំបែកបញ្ហាធំទៅជាជំហានតូចៗ។
3. **យល់ដឹងពីដំណើរការកម្មវិធី៖** ចាប់ពី Source Code រហូតដល់ Executable។
4. **មូលដ្ឋានសម្រាប់ភាសាផ្សេងៗ៖** ជួយអោយរៀន C++, Rust, Java កាន់តែងាយ។

### ១.៣ លក្ខណៈសំខាន់ៗរបស់ភាសា C
| លក្ខណៈ | ការពន្យល់ |
|---|---|
| **Procedural** | សរសេរកម្មវិធីតាមលំដាប់នៃការណែនាំ និង Functions |
| **Compiled** | បម្លែង Source Code ទៅជា Machine Code |
| **Portable** | អាចយកកូដទៅប្រើលើប្រព័ន្ធផ្សេងៗ |
| **Efficient** | មានប្រសិទ្ធភាពខ្ពស់ក្នុងការប្រើធនធាន |
| **Structured** | បែងចែកកម្មវិធីជាមុខងារតូចៗ |
| **Pointer Support** | ធ្វើការផ្ទាល់ជាមួយ Memory Address |
| **Static Typing** | កំណត់ប្រភេទទិន្នន័យជាមុន |
| **Manual Memory Management** | គ្រប់គ្រង Memory ដោយខ្លួនឯង |`,
    },
    [B.ch2Heading]: {
      title: 'ជំពូកទី២៖ មូលដ្ឋានគ្រឹះគំនិត (Conceptual Foundation)',
    },
    [B.ch2Guide]: {
      title: '២.១–២.៤ Algorithm, Flowchart, Procedural Paradigm និង IPO Model',
      content: `### ២.១ Algorithm (ក្បួនដោះស្រាយ)
ជាសំណុំជំហានតាមលំដាប់ដើម្បីដោះស្រាយបញ្ហាដោយមិនអាស្រ័យលើភាសា (ឧទាហរណ៍៖ ចាប់ផ្តើម -> បញ្ចូល A -> បញ្ចូល B -> គណនា Result = A + B -> បង្ហាញលទ្ធផល -> បញ្ចប់)។

### ២.២ Flowchart (គំនូសតាងលំហូរការងារ)
| រូបរាង | ឈ្មោះ | អត្ថន័យ |
|---|---|---|
| **Oval** | Start / End | ចាប់ផ្តើម ឬបញ្ចប់ |
| **Rectangle** | Process | ដំណើរការគណនា |
| **Parallelogram** | Input / Output | បញ្ចូល ឬបង្ហាញទិន្នន័យ |
| **Diamond** | Decision | ពិនិត្យលក្ខខណ្ឌ (ឧ. \`Number % 2 == 0?\` Yes: Even / No: Odd) |
| **Arrow** | Flow Line | ទិសដៅដំណើរការ |

### ២.៣ Procedural Programming
បែងចែកការងារជា Functions (\`greet()\`, \`main()\`) អនុវត្តតាមលំដាប់ ងាយយល់ ងាយកែប្រែ និងកាត់បន្ថយកូដដដែលៗ។

### ២.៤ IPO Model (Input → Process → Output)
១. **Input៖** ទទួលទិន្នន័យ (\`scanf\`) → ២. **Process៖** គណនា (\`area = width * height;\`) → ៣. **Output៖** បង្ហាញលទ្ធផល (\`printf\`)។`,
    },
    [B.ch2Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី២៖ Algorithm បូកលេខ, Procedural Function និង IPO ផ្ទៃក្រឡា',
    },
    [B.ch3Heading]: {
      title: 'ជំពូកទី៣៖ រចនាសម្ព័ន្ធកម្មវិធី C (Structure of a C Program)',
    },
    [B.ch3Guide]: {
      title: '៣.១–៣.៣ រចនាសម្ព័ន្ធទូទៅ, Hello World និង Comments',
      content: `### ៣.១ រចនាសម្ព័ន្ធមូលដ្ឋាន
1. \`#include <stdio.h>\`៖ បញ្ចូល Header សម្រាប់ Input/Output (\`printf\`, \`scanf\`, \`getchar\`, \`putchar\`)។
2. \`int main()\`៖ ចំណុចចាប់ផ្តើមចម្បងដែល OS ហៅដំណើរការ។
3. \`{ }\`៖ សម្គាល់ដែនកំណត់ Block Code។
4. \`Statements;\`៖ បញ្ជាប្រតិបត្តិដែលបញ្ចប់ដោយ \`;\`។
5. \`return 0;\`៖ បញ្ជាក់ថាកម្មវិធីបញ្ចប់ដោយជោគជ័យ។

### ៣.២–៣.៣ Hello World និង Comments
- **Single-line Comment:** \`// កំណត់សម្គាល់មួយបន្ទាត់\`
- **Multi-line Comment:** \`/* កំណត់សម្គាល់ច្រើនបន្ទាត់ */\`
Comments មិនត្រូវបាន Compiler ប្រតិបត្តិទេ ប៉ុន្តែជួយអោយកូដងាយយល់ ងាយសហការ និងងាយថែទាំ។`,
    },
    [B.ch4Heading]: {
      title: 'ជំពូកទី៤៖ Variables និង Constants',
    },
    [B.ch4Guide]: {
      title: '៤.១–៤.៣ អថេរ ច្បាប់ដាក់ឈ្មោះ និង const vs #define',
      content: `### ៤.១ Variable (អថេរ)
ជាកន្លែងផ្ទុកទិន្នន័យក្នុង Memory ដែលអាចប្តូរតម្លៃបាន (\`int score = 50; score = 90;\`)។

### ៤.២ ច្បាប់ដាក់ឈ្មោះ Variable ទាំង ៥
1. ត្រូវចាប់ផ្តើមដោយអក្សរ ឬ \`_\`។
2. មិនអាចចាប់ផ្តើមដោយលេខបានទេ។
3. មិនអាចប្រើ Keyword របស់ C (\`int\`, \`return\`)។
4. មិនអាចមានចន្លោះដកឃ្លារវាងអក្សរ។
5. ប្រកាន់អក្សរតូច និងអក្សរធំ (Case-Sensitive)។

| ឈ្មោះ | ត្រឹមត្រូវ? | ឈ្មោះ | ត្រឹមត្រូវ? |
|---|---|---|---|
| \`age\` / \`studentName\` | ត្រឹមត្រូវ | \`1number\` | មិនត្រឹមត្រូវ |
| \`_total\` / \`number1\` | ត្រឹមត្រូវ | \`student name\` / \`int\` | មិនត្រឹមត្រូវ |

### ៤.៣ ភាពខុសគ្នារវាង \`const\` និង \`#define\`
| \`const\` (\`const float PI = 3.14159f;\`) | \`#define\` (\`#define PI 3.14159\`) |
|---|---|
| ប្រកាស Constant Variable | បង្កើត Preprocessor Macro |
| មានប្រភេទទិន្នន័យច្បាស់លាស់ | គ្មានប្រភេទទិន្នន័យផ្ទាល់ខ្លួន |
| ស្ថិតក្នុងដំណាក់កាល Compilation | ដោះស្រាយដោយ Preprocessor |`,
    },
    [B.ch5Heading]: {
      title: 'ជំពូកទី៥៖ Data Types និង Type Conversion',
    },
    [B.ch5Guide]: {
      title: '៥.១–៥.៥ ប្រភេទទិន្នន័យមូលដ្ឋាន, char ASCII និង Type Casting',
      content: `### ៥.១ Basic Data Types
| Data Type | មុខងារ | ឧទាហរណ៍ |
|---|---|---|
| \`int\` | ចំនួនគត់ | \`int age = 20;\` |
| \`char\` | តួអក្សរ (តម្លៃ Integer តូច / ASCII) | \`char grade = 'A';\` |
| \`float\` | ចំនួនទសភាគ | \`float price = 10.5f;\` |
| \`double\` | ចំនួនទសភាគភាពជាក់លាក់ខ្ពស់ជាង float | \`double pi = 3.14159;\` |
| \`void\` | គ្មានប្រភេទតម្លៃ | \`void display(void)\` |

### ៥.២–៥.៤ Integers, Floating-Point & Character
- **Integers:** \`short int\`, \`int\`, \`long int\`, \`long long int\` រួមទាំង \`signed\` (មានដក និងបូក) និង \`unsigned\` (ពី \`0\` ឡើងទៅ)។
- **Floating-Point:** \`float\`, \`double\`, \`long double\`។
- **Character (\`char\`):** ត្រូវប្រើ Single Quotes \`'A'\` (តំណាងតាមតារាង ASCII)។

### ៥.៥ Type Conversion
- **Implicit Conversion:** បម្លែងស្វ័យប្រវត្តិ (ឧ. \`int 10 + float 2.5\` → \`12.50\`)។
- **Explicit (Type Casting):** កំណត់ដោយផ្ទាល់ (\`(float)10 / 3\` → \`3.33\` ជៀសវាងលទ្ធផល Integer \`3\`)។`,
    },
    [B.ch6Heading]: {
      title: 'ជំពូកទី៦៖ Operators (ប្រមាណវិធី)',
    },
    [B.ch6Guide]: {
      title: '៦.១–៦.៥ ប្រមាណវិធីគណិតវិទ្យា ប្រៀបធៀប តក្កវិទ្យា និង ++ / --',
      content: `### ៦.១–៦.៤ ក្រុម Operators សំខាន់ៗ
| ប្រភេទ | Operators | ចំណាំ |
|---|---|---|
| **Arithmetic** | \`+\`, \`-\`, \`*\`, \`/\`, \`%\` | \`%\` រកសំណល់ ប្រើជាមួយ Integer |
| **Relational** | \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\` | ត្រឡប់ \`1\` (True) ឬ \`0\` (False) |
| **Logical** | \`&&\` (AND), \`||\` (OR), \`!\` (NOT) | ភ្ជាប់លក្ខខណ្ឌច្រើន (\`age >= 18 && age <= 60\`) |
| **Assignment** | \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\` | \`a += 5\` ស្មើ \`a = a + 5\` |

### ៦.៥ Increment (\`++\`) និង Decrement (\`--\`)
- **\`a++\` (Post):** ប្រើតម្លៃបច្ចុប្បន្នជាមុន រួចបូក \`1\` តាមក្រោយ (បើ \`a=5\` បោះពុម្ព \`a++\` ចេញ \`5\` បន្ទាប់មក \`a\` ក្លាយជា \`6\`)។
- **\`++a\` (Pre):** បូក \`1\` មុនពេលប្រើតម្លៃ (ដូចគ្នាសម្រាប់ \`a--\` និង \`--a\`)។`,
    },
    [B.ch6Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៦៖ Arithmetic, Relational (1/0), Logical && និង a++',
    },
    [B.ch7Heading]: {
      title: 'ជំពូកទី៧៖ Input និង Output (printf, scanf & Escape Sequences)',
    },
    [B.ch7Guide]: {
      title: '៧.១–៧.៤ Format Specifiers, សុវត្ថិភាព scanf និង Escape Sequences',
      content: `### ៧.២ Format Specifiers សំខាន់ៗ
| Specifier | Data Type | Specifier | Data Type |
|---|---|---|---|
| \`%d\` / \`%i\` | \`int\` | \`%s\` | String |
| \`%u\` | \`unsigned int\` | \`%ld\` / \`%lld\` | \`long\` / \`long long int\` |
| \`%f\` | \`float\` (និង \`double\` ក្នុង \`printf\`) | \`%x\` / \`%o\` | Hexadecimal / Octal |
| \`%lf\` | \`double\` ក្នុង \`scanf\` | \`%p\` | Pointer Address |
| \`%c\` | \`char\` | | |

### ៧.៣ ការប្រើ \`scanf()\` និងសុវត្ថិភាព Buffer
- ត្រូវដាក់សញ្ញា \`&\` មុខអថេរ (\`scanf("%d", &age);\`) ដើម្បីបញ្ជូនអាសយដ្ឋាន Memory។
- សម្រាប់ String គួរកំណត់ទំហំ ឬប្រើ \`fgets()\` សម្រាប់ប្រយោគមានដកឃ្លា ដើម្បីការពារ Buffer Overflow។

### ៧.៤ Escape Sequences
\`\\n\` (ចុះបន្ទាត់), \`\\t\` (Tab), \`\\\\\` (Backslash), \`\\"\` (Double Quote), \`\\'\` (Single Quote), \`\\0\` (Null Character)។`,
    },
    [B.ch8Heading]: {
      title: 'ជំពូកទី៨៖ Control Flow (ការគ្រប់គ្រងលំហូរកម្មវិធី)',
    },
    [B.ch8Guide]: {
      title: '៨.១–៨.៦ Sequential, if/else-if, switch និង Ternary Operator',
      content: `- **៨.១ Sequential Structure៖** ដំណើរការកូដតាមលំដាប់ពីលើចុះក្រោម។
- **៨.២–៨.៤ \`if\` / \`if-else\` / \`else-if\`៖** ត្រួតពិនិត្យលក្ខខណ្ឌជាជំហាន (ដូចជាវាយតម្លៃពិន្ទុ Grade A–F)។
- **៨.៥ \`switch\` Statement៖** ជ្រើសរើសករណី \`case\` ជាក់លាក់ ដោយប្រើ \`break;\` ដើម្បីបញ្ឈប់ និង \`default:\` ពេលគ្មានករណីត្រូវគ្នា។
- **៨.៦ Ternary Operator៖** ទម្រង់ខ្លី \`condition ? value_if_true : value_if_false;\`។`,
    },
    [B.ch8Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៨៖ else-if វាយតម្លៃពិន្ទុ, switch ថ្ងៃ និង Ternary',
    },
    [B.ch9Heading]: {
      title: 'ជំពូកទី៩៖ Loops (for, while, do-while, break & continue)',
    },
    [B.ch9Guide]: {
      title: '៩.១–៩.៥ ប្រៀបធៀប Loops និងការប្រើ break / continue',
      content: `| Loop | លក្ខណៈ |
|---|---|
| \`for (init; cond; update)\` | ស័ក្តិសមនៅពេលដឹងចំនួនដងច្បាស់លាស់ |
| \`while (cond)\` | ពិនិត្យលក្ខខណ្ឌមុនពេលអនុវត្តកូដ |
| \`do { ... } while (cond);\` | អនុវត្តកូដយ៉ាងហោចណាស់ម្តង មុនពិនិត្យលក្ខខណ្ឌ |

- **\`break\`៖** បញ្ឈប់ Loop ភ្លាមៗ។
- **\`continue\`៖** រំលងជុំបច្ចុប្បន្ន ហើយបន្តទៅជុំបន្ទាប់។`,
    },
    [B.ch9Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៩៖ for, while, do-while, break និង continue',
    },
    [B.ch10Heading]: {
      title: 'ជំពូកទី១០៖ Functions (មុខងារ) និង Recursion',
    },
    [B.ch10Guide]: {
      title: '១០.១–១០.៧ Declaration, Parameters vs Arguments, void និង Recursion',
      content: `- **១០.១–១០.៤ Declaration / Definition / Call៖** ប្រកាស \`int add(int a, int b);\` មុនពេលហៅប្រើ \`add(10, 20)\` ជួយកាត់បន្ថយកូដដដែលៗ និងងាយស្រួលថែទាំ។
- **១០.៥ Parameters vs Arguments៖** អថេរក្នុង Definition (\`x\`, \`y\`) ហៅថា **Parameters** ចំណែកតម្លៃបញ្ជូនចូល (\`5\`, \`4\`) ហៅថា **Arguments**។
- **១០.៦ Void Function៖** ជា Function ដែលមិនបញ្ជូនតម្លៃត្រឡប់ (\`void greet()\`)។
- **១០.៧ Recursion៖** Function ហៅខ្លួនឯង (\`5! = 120\`) ដោយ **ត្រូវតែមាន Base Case** (\`if (n <= 1) return 1;\`) ដើម្បីបញ្ឈប់។`,
    },
    [B.ch10Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១០៖ Function Declaration, void និង Recursive Factorial',
    },
    [B.ch11And12Heading]: {
      title: 'ជំពូកទី១១ និងទី១២៖ Arrays និង Strings',
    },
    [B.ch11And12Guide]: {
      title: '១១.១–១២.៣ Array Index (០..N-1), 2D Matrix, \\0 និង <string.h>',
      content: `### ជំពូកទី១១៖ Arrays
\`int scores[5] = {80, 90, 75, 85, 95};\` ផ្ទុកទិន្នន័យប្រភេទដូចគ្នា ដោយ Index ចាប់ផ្តើមពី \`0\`។ យើងក៏អាចបង្កើត 2D Matrix ដូចជា \`int matrix[2][3]\`។

### ជំពូកទី១២៖ Strings (\`char[]\` + \`\\0\`)
ក្នុង C ខ្សែអក្សរ \`"Dara"\` ជា Array នៃ Character បញ្ចប់ដោយ **Null Character \`\\0\`** (\`D a r a \\0\`)។
បញ្ចូល \`#include <string.h>\` ដើម្បីប្រើ៖
| Function | មុខងារ |
|---|---|
| \`strlen()\` | រាប់ចំនួនតួអក្សរ ដោយមិនរាប់ \`\\0\` |
| \`strcpy()\` | ចម្លង String (ប្រយ័ត្នទំហំ Buffer!) |
| \`strcat()\` | ភ្ជាប់ String (ប្រយ័ត្ន Buffer Overflow!) |
| \`strcmp()\` | ប្រៀបធៀប String |`,
    },
    [B.ch11And12Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១១–១២៖ ផលបូក Array, 2D Matrix និង strlen()',
    },
    [B.ch13Heading]: {
      title: 'ជំពូកទី១៣៖ Pointers (ទ្រនិច Memory)',
    },
    [B.ch13Guide]: {
      title: '១៣.១–១៣.៥ អាសយដ្ឋាន (&), Dereference (*) និងសារៈសំខាន់ទាំង ៦',
      content: `- **Pointer៖** ជា Variable ផ្ទុកអាសយដ្ឋាន Memory របស់ Variable ផ្សេង (\`int *ptr = &number;\`)។
- **Address Operator (\`&\`)៖** យកអាសយដ្ឋាន Memory (\`printf("%p", (void *)&age)\`)។
- **Dereference Operator (\`*\`)៖** ចូលអាន ឬប្តូរតម្លៃនៅអាសយដ្ឋាននោះ (\`*ptr = 100;\` ប្តូរតម្លៃ \`number\` ទៅ \`100\`)។
- **ហេតុអ្វី Pointer សំខាន់ (៦ ចំណុច)៖** គ្រប់គ្រង Memory ផ្ទាល់, បញ្ជូនអាសយដ្ឋានទៅ Function, បង្កើត Dynamic Arrays, បង្កើត Linked Lists, ប្រើជាមួយ Structures និងគ្រប់គ្រងទិន្នន័យបត់បែន។`,
    },
    [B.ch13Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៣៖ ការបង្ហាញអាសយដ្ឋាន និងការប្តូរតម្លៃតាម *ptr',
    },
    [B.ch14Heading]: {
      title: 'ជំពូកទី១៤៖ Memory Management (Stack, Heap & Dynamic Allocation)',
    },
    [B.ch14Guide]: {
      title: '១៤.១–១៤.៧ Stack vs Heap (<stdlib.h>) និងការការពារ Memory Leak',
      content: `### ១៤.២ Stack vs ១៤.៣ Heap Memory
- **Stack Memory៖** ផ្ទុក Local Variables និងព័ត៌មានហៅ Function ដែលបញ្ចប់អាយុកាលភ្លាមពេល Function ត្រឡប់ចេញ។
- **Heap Memory៖** បែងចែកដោយថាមវន្តតាម \`#include <stdlib.h>\`៖

| Function | មុខងារ |
|---|---|
| \`malloc()\` | បែងចែក Memory (ពិនិត្យ \`== NULL\` ជានិច្ច) |
| \`calloc()\` | បែងចែក Memory និងកំណត់ Bytes ទាំងអស់ជា \`0\` |
| \`realloc()\` | ប្តូរទំហំ Memory (ប្រើ Temporary Pointer \`temp\` ជាមុន!) |
| \`free()\` | ដោះលែង Memory ពេលឈប់ប្រើ |

### ១៤.៧ Memory Leak
ការភ្លេច \`free(ptr)\` ធ្វើអោយបាត់បង់ Memory ឥតប្រយោជន៍។ ដំណោះស្រាយគឺប្រើ \`free(ptr); ptr = NULL;\` ជានិច្ច។`,
    },
    [B.ch14Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៤៖ malloc(), realloc() Temp Guard និង free()',
    },
    [B.ch15And16Heading]: {
      title: 'ជំពូកទី១៥ និងទី១៦៖ Structures, Enumerations និង File Handling',
    },
    [B.ch15And16Guide]: {
      title: '១៥.១–១៦.៥ struct, typedef, enum និង FILE* Modes',
      content: `### ជំពូកទី១៥៖ Structures & Enumerations
- **\`struct\`៖** ប្រមូលផ្តុំ Variables មាន Data Type ខុសៗគ្នា (\`id\`, \`name\`, \`score\`)។
- **\`typedef\`៖** បង្កើតឈ្មោះ Data Type ថ្មីខ្លីងាយប្រើ (\`Student s1;\`)។
- **\`enum\`៖** កំណត់ឈ្មោះ Constants ជាក្រុម (\`MONDAY = 0 .. FRIDAY = 4\`)។

### ជំពូកទី១៦៖ File Handling (\`FILE *file\`)
| Mode | មុខងារ | Mode | មុខងារ |
|---|---|---|---|
| \`"r"\` | អានឯកសារមានស្រាប់ | \`"r+"\` | អាន និងសរសេរ |
| \`"w"\` | បង្កើតថ្មី/លុបចាស់ រួចសរសេរ | \`"w+"\` | អាន និងសរសេរថ្មី |
| \`"a"\` | បន្ថែមនៅចុងឯកសារ | \`"a+"\` | អាន និងបន្ថែម |

Functions សំខាន់ៗ៖ \`fopen()\`, \`fclose()\`, \`fprintf()\`, \`fscanf()\`, \`fgets()\`, \`fputs()\`, \`fread()\`, \`fwrite()\`។`,
    },
    [B.ch15And16Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៥–១៦៖ typedef struct, enum និងការសរសេរ File',
    },
    [B.ch17To19Heading]: {
      title: 'ជំពូកទី១៧, ១៨ និង១៩៖ Preprocessor, Compilation Process & Debugging',
    },
    [B.ch17To19Guide]: {
      title: '១៧.១–១៩.២ Header Files, ដំណាក់កាល Compilation ទាំង ៤ និងប្រភេទ Error',
      content: `### ជំពូកទី១៧៖ Preprocessor & Header Files
ដំណើរការសញ្ញា \`#\` មុន Compiler៖ \`stdio.h\`, \`stdlib.h\`, \`string.h\`, \`math.h\`, \`time.h\`, \`ctype.h\`, Macro \`#define SQUARE(x) ((x) * (x))\` និង Conditional Compilation (\`#ifdef DEBUG ... #endif\`, \`#ifndef\`, \`#if\`)។

### ជំពូកទី១៨៖ ដំណើរការ Compilation ទាំង ៤ និង GCC
\`Source (.c) → Preprocessing → Compilation → Assembly → Linking → Executable\`
Compile ដោយបើក Warnings៖ \`gcc -Wall -Wextra -Wpedantic main.c -o main\` រួចដំណើរការ \`./main\`។

### ជំពូកទី១៩៖ Error Handling & Debugging
1. **Syntax Error៖** ខ្វះ \`;\` ឬខុសវេយ្យាករណ៍។
2. **Runtime Error៖** ចូល Memory ខុស, Null Pointer ឬចែកនឹងសូន្យ។
3. **Logical Error៖** កូដរត់បាន តែលទ្ធផលខុស (ដូចជា \`a - b\` ជំនួស \`a + b\`)។
វិធី Debug ទាំង ៦៖ អាន Error Message, ប្រើ \`printf()\`, ប្រើ Debugger, ពិនិត្យ Loop, ពិនិត្យ Pointer/Memory និងសាកល្បង Input ច្រើនប្រភេទ។`,
    },
    [B.ch20And21Heading]: {
      title: 'ជំពូកទី២០ និងទី២១៖ Scope, Lifetime, static និងគោលការណ៍ស្នូលទាំង ៦',
    },
    [B.ch20And21Guide]: {
      title: '២០.១–២១.៦ Local vs Global, Static Variable និងគោលការណ៍ស្នូល C',
      content: `### ជំពូកទី២០៖ Scope, Lifetime & Static Variable
- **Local Scope៖** ប្រកាសក្នុង Block/Function ហើយបញ្ចប់អាយុកាលពេលចេញពី Block។
- **Global Scope៖** ប្រកាសក្រៅ Function ទាំងអស់។
- **\`static\` Local Variable៖** រក្សាតម្លៃទុករវាងការហៅ Function ម្តងៗ (បោះពុម្ព \`1\`, \`2\`, \`3\`)។

### ជំពូកទី២១៖ គោលការណ៍ស្នូលទាំង ៦ ក្នុងការសរសេរ C
1. **Simplicity (ភាពសាមញ្ញ)៖** កូដស្អាត ងាយស្រួលអាន។
2. **Modularity (ការបែងចែកជាផ្នែក)៖** បំបែកជា Functions តូចៗ។
3. **Reusability (ការប្រើប្រាស់ឡើងវិញ)៖** ហៅ Function ប្រើឡើងវិញបានច្រើនដង។
4. **Memory Safety (សុវត្ថិភាព Memory)៖** កុំប្រើ Uninitialized/Freed Pointer, ពិនិត្យ \`NULL\`, ប្រើ \`free()\` និងកុំហួស Array Bounds។
5. **Portability៖** ប្រើ \`<stdint.h>\` (\`int32_t\`, \`uint64_t\`) ពេលត្រូវការទំហំ Bit ជាក់លាក់។
6. **Readability៖** ប្រើឈ្មោះមានន័យ (\`studentScore\` ជំនួស \`x\`)។`,
    },
    [B.ch22Heading]: {
      title: 'ជំពូកទី២២៖ កម្មវិធីអនុវត្តជាក់ស្តែង (គម្រោង C ទាំង ៣)',
    },
    [B.ch22ProjectsCode]: {
      title: 'គម្រោងជំពូកទី២២៖ Simple Calculator, Student Grade & Number Guessing Game',
    },
    [B.ch23Mistakes]: {
      title: 'ជំពូកទី២៣៖ កំហុសទាំង ១០ ដែលអ្នកចាប់ផ្តើមរៀន C តែងតែជួបប្រទះ',
      content: `| កំហុស | មូលហេតុ | ដំណោះស្រាយ |
|---|---|---|
| **Missing Semicolon** | ភ្លេចដាក់ \`;\` | ពិនិត្យចុងបន្ទាត់ |
| **Undefined Variable** | ប្រើ Variable មុនប្រកាស | ប្រកាស Variable ជាមុន |
| **Wrong Format Specifier** | ប្រើ \`%d\` ជំនួស \`%f\` | ប្រើ Format ត្រឹមត្រូវ |
| **Missing \`&\` in \`scanf\`** | មិនបានបញ្ជូន Address | ប្រើ \`&variable\` |
| **Array Out of Bounds** | ចូល Index ហួសទំហំ | ពិនិត្យ Index (\`0..N-1\`) |
| **Infinite Loop** | លក្ខខណ្ឌមិនអាចក្លាយជា False | កែប្រែ Loop Condition |
| **Null Pointer** | Pointer គ្មាន Address ត្រឹមត្រូវ | ពិនិត្យ \`!= NULL\` មុនប្រើ |
| **Memory Leak** | មិនបានប្រើ \`free()\` | ដោះលែង Memory ជានិច្ច |
| **Division by Zero** | ចែកនឹងសូន្យ | ពិនិត្យតម្លៃ \`!= 0\` មុនចែក |
| **Buffer Overflow** | ទិន្នន័យលើសទំហំ Buffer | កំណត់ទំហំ និងប្រើ \`fgets()\` |`,
    },
    [B.ch24Exercises]: {
      title: 'ជំពូកទី២៤៖ លំហាត់អនុវត្តទាំង ១១ (Beginner ដល់ Advanced)',
      content: `### កម្រិត Beginner (១–៤)
១. **Hello World៖** បង្ហាញ \`Hello World!\` និង \`Welcome to C Programming.\`។
២. **Basic Calculator៖** ទទួលលេខ ២ ហើយគណនា \`+\`, \`-\`, \`*\`, \`/\`។
៣. **Even or Odd៖** ពិនិត្យលេខគូ ឬសេស។
៤. **Positive, Negative or Zero៖** ពិនិត្យសញ្ញារបស់លេខ។

### កម្រិត Intermediate (៥–៨)
៥. **Factorial៖** គណនា Factorial ដោយប្រើ Loop។
៦. **Fibonacci Sequence៖** បង្ហាញលំដាប់ \`0 1 1 2 3 5 8 13 21\` ចំនួន N តួ។
៧. **Array Maximum៖** រកលេខធំបំផុតក្នុង Array។
៨. **String Length៖** រាប់ចំនួនតួអក្សរដោយមិនប្រើ \`strlen()\`។

### កម្រិត Advanced (៩–១១)
៩. **Student Management System៖** ប្រើ \`struct\`, Array, Functions និង Conditionals។
១០. **Dynamic Memory Allocation៖** ទទួល \`N\`, ប្រើ \`malloc()\`, គណនាផលបូក/មធ្យមភាគ រួច \`free()\`។
១១. **File Management៖** បង្កើត សរសេរ អាន បន្ថែម និងបិទ File ដោយត្រឹមត្រូវ។`,
    },
    [B.exercise]: {
      title: 'លំហាត់ C ផ្ទាល់៖ static Counter, malloc(), Pointer Arithmetic & free()',
      content:
        'ចុចដំណើរការកូដ C ខាងក្រោមលើម៉ាស៊ីន GCC (`-O2 -Wall`) ដើម្បីផ្ទៀងផ្ទាត់ការរក្សាតម្លៃ `static id` (`1 2`) និងការបែងចែក Heap Array ដោយ `malloc()` រួច `free()`។',
    },
    [B.quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹងប្រព័ន្ធ C និង Memory',
      questions: [
        {
          question: 'តើសញ្ញាណាប្រើសម្រាប់ទាញយកអាសយដ្ឋាន Memory របស់ Variable x ក្នុងភាសា C?',
          options: ['&x', '*x', '%x', '->x'],
          correctIndex: 0,
          explanation: 'សញ្ញា & យកអាសយដ្ឋាន Memory របស់ x ចំណែក * ប្រើសម្រាប់ Dereference ចូលទៅតម្លៃ។',
        },
        {
          question: 'តើ Function បែងចែក Heap Memory ណាដែលកំណត់ Bytes ទាំងអស់ជាសូន្យស្វ័យប្រវត្តិ?',
          options: ['calloc()', 'malloc()', 'realloc()', 'free()'],
          correctIndex: 0,
          explanation: 'calloc(count, size) បែងចែក Memory និងកំណត់ Bytes ទាំងអស់ជា 0។',
        },
        {
          question: 'តើតួអក្សរណាជាសញ្ញាសម្គាល់ចំណុចបញ្ចប់នៃ String ក្នុង Memory របស់ភាសា C?',
          options: ['Null character \\0', 'Newline \\n', 'ដកឃ្លា Space', 'EOF -1'],
          correctIndex: 0,
          explanation: 'String ក្នុង C គឺជា char[] ដែលបញ្ចប់ដោយ \\0។',
        },
        {
          question: 'តើដំណើរការ Compilation ទាំង ៤ ដំណាក់កាលក្នុង C រៀបតាមលំដាប់ណា?',
          options: [
            'Preprocessing -> Compilation -> Assembly -> Linking',
            'Linking -> Assembly -> Preprocessing -> Compilation',
            'Compilation -> Preprocessing -> Linking -> Assembly',
            'Assembly -> Preprocessing -> Compilation -> Linking',
          ],
          correctIndex: 0,
          explanation: 'GCC ដំណើរការ Preprocessing, Compilation, Assembly និង Linking ដើម្បីបង្កើត Executable។',
        },
        {
          question: 'តើ static Local Variable ក្នុង Function មានអាកប្បកិរិយាយ៉ាងដូចម្តេច?',
          options: [
            'រក្សាតម្លៃរបស់វារវាងការហៅ Function ម្តងៗ',
            'កំណត់ឡើងវិញទៅសូន្យរាល់ពេលហៅ Function',
            'ប្រើបានតែជាមួយ const float ប៉ុណ្ណោះ',
            'ត្រូវបានដោះលែងដោយ free()',
          ],
          correctIndex: 0,
          explanation: 'static Local Variable រក្សាតម្លៃចុងក្រោយទុកគ្រប់ពេលហៅ Function ម្តងៗ។',
        },
      ],
    },
    [B.ch25Conclusion]: {
      title: 'ជំពូកទី២៥៖ សេចក្តីសន្និដ្ឋាន និងដំបូន្មានសិក្សា (១៦ ចំណុចស្នូល)',
      content: `### ចំណុចស្នូលទាំង ១៦ ក្នុងភាសា C និង Memory Architecture
១. Conceptual Foundation · ២. Program Structure · ៣. Variables & Constants · ៤. Data Types · ៥. Operators · ៦. Input & Output · ៧. Control Flow · ៨. Loops · ៩. Functions & Recursion · ១០. Arrays & Strings · ១១. Pointers · ១២. Memory Management (Stack/Heap) · ១៣. Structures & Enums · ១៤. File Handling · ១៥. Compilation · ១៦. Debugging & Memory Safety។

**ដំបូន្មានសម្រាប់អ្នកសិក្សា៖** កុំរៀនត្រឹមចងចាំ Syntax—ត្រូវស្វែងយល់ពីដំណើរការ Memory, Compile ជាមួយ \`-Wall -Wextra -Wpedantic\`, សរសេរកូដ និងហ្វឹកហាត់ Pointers និង Dynamic Memory ជាប្រចាំ ដើម្បីកសាងគ្រឹះរឹងមាំសម្រាប់ Data Structures, Algorithms និង Operating Systems។`,
    },
  },
};
