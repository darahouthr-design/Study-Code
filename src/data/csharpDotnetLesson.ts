import type { Lesson } from '../types/academy';

const B = {
  overview: 'lesson-course-csharp-dotnet-1-b01',
  ch1And2Heading: 'lesson-course-csharp-dotnet-1-b02',
  ch1And2Guide: 'lesson-course-csharp-dotnet-1-b03',
  ch3Heading: 'lesson-course-csharp-dotnet-1-b04',
  ch3Guide: 'lesson-course-csharp-dotnet-1-b05',
  ch3Code: 'lesson-course-csharp-dotnet-1-b06',
  ch4And5Heading: 'lesson-course-csharp-dotnet-1-b07',
  ch4And5Guide: 'lesson-course-csharp-dotnet-1-b08',
  ch4And5Code: 'lesson-course-csharp-dotnet-1-b09',
  ch6And7Heading: 'lesson-course-csharp-dotnet-1-b10',
  ch6And7Guide: 'lesson-course-csharp-dotnet-1-b11',
  ch8Heading: 'lesson-course-csharp-dotnet-1-b12',
  ch8Guide: 'lesson-course-csharp-dotnet-1-b13',
  ch6To8Code: 'lesson-course-csharp-dotnet-1-b14',
  ch9And10Heading: 'lesson-course-csharp-dotnet-1-b15',
  ch9And10Guide: 'lesson-course-csharp-dotnet-1-b16',
  ch9And10Code: 'lesson-course-csharp-dotnet-1-b17',
  ch11Heading: 'lesson-course-csharp-dotnet-1-b18',
  ch11Part1Guide: 'lesson-course-csharp-dotnet-1-b19',
  ch11Part2Guide: 'lesson-course-csharp-dotnet-1-b20',
  ch11Code: 'lesson-course-csharp-dotnet-1-b21',
  ch12And13Heading: 'lesson-course-csharp-dotnet-1-b22',
  ch12And13Guide: 'lesson-course-csharp-dotnet-1-b23',
  ch14Heading: 'lesson-course-csharp-dotnet-1-b24',
  ch14Guide: 'lesson-course-csharp-dotnet-1-b25',
  ch14Code: 'lesson-course-csharp-dotnet-1-b26',
  ch15And16Heading: 'lesson-course-csharp-dotnet-1-b27',
  ch15And16Guide: 'lesson-course-csharp-dotnet-1-b28',
  ch15And16Code: 'lesson-course-csharp-dotnet-1-b29',
  ch17And18Heading: 'lesson-course-csharp-dotnet-1-b30',
  ch17And18Guide: 'lesson-course-csharp-dotnet-1-b31',
  ch17And18Code: 'lesson-course-csharp-dotnet-1-b32',
  ch19And20Heading: 'lesson-course-csharp-dotnet-1-b33',
  ch19And20Guide: 'lesson-course-csharp-dotnet-1-b34',
  ch19And20Code: 'lesson-course-csharp-dotnet-1-b35',
  ch21To23Heading: 'lesson-course-csharp-dotnet-1-b36',
  ch21To23Guide: 'lesson-course-csharp-dotnet-1-b37',
  ch21To23Code: 'lesson-course-csharp-dotnet-1-b38',
  ch24To27Heading: 'lesson-course-csharp-dotnet-1-b39',
  ch24To27Guide: 'lesson-course-csharp-dotnet-1-b40',
  ch28And29Heading: 'lesson-course-csharp-dotnet-1-b41',
  ch28And29Guide: 'lesson-course-csharp-dotnet-1-b42',
  ch30Heading: 'lesson-course-csharp-dotnet-1-b43',
  ch30ProjectCode: 'lesson-course-csharp-dotnet-1-b44',
  ch30And31Practice: 'lesson-course-csharp-dotnet-1-b45',
  exercise: 'lesson-course-csharp-dotnet-1-b46',
  quiz: 'lesson-course-csharp-dotnet-1-b47',
  ch32Conclusion: 'lesson-course-csharp-dotnet-1-b48',
} as const;

export const CSHARP_DOTNET_LESSON: Lesson = {
  id: 'lesson-course-csharp-dotnet-1',
  courseId: 'course-csharp-dotnet',
  orderIndex: 1,
  title: 'Core Principles of C# & Conceptual Foundation (32-Chapter Syllabus)',
  description:
    'Master C# and .NET clean architecture across 32 chapters: Roslyn/IL/CLR/JIT/AOT execution, C# vs .NET, Top-Level Statements, Variables/const/readonly, Value vs Reference Types, var, Operators, Control Flow & switch expressions, Loops, Methods & Overloading, OOP (Encapsulation, Inheritance, Polymorphism, Abstraction, Interfaces), Access Modifiers, Properties, Collections, Exceptions, GC & IDisposable, Strings, Generics, LINQ, Lambdas/Delegates, Async/Await, Records/Nullability, File I/O, NuGet/CLI, DRY/KISS/YAGNI/SOLID, and Student Management System.',
  durationMinutes: 160,
  published: true,
  objectives: [
    'Explain how C# compiles via Roslyn to IL and runs on CLR with JIT/AOT, and distinguish C# from .NET',
    'Write classic Main() and modern Top-Level Statements using Variables, const vs readonly, and var',
    'Differentiate Value Types (int, decimal, struct) from Reference Types (class, array, string)',
    'Control logic using Operators, switch expressions, loops (for, while, do-while, foreach), and Methods',
    'Design maintainable systems using OOP (Encapsulation, Inheritance, Polymorphism, Abstraction, Interfaces)',
    'Manage Access Modifiers, validated Properties, Collections (List, Dictionary, HashSet, Queue, Stack), and Exceptions',
    'Understand .NET Garbage Collection (Gen 0/1/2), IDisposable/using, Immutable Strings, and Generics',
    'Query data declaratively with LINQ, Lambda Expressions, Delegates (Func/Action), and Async/Await',
    'Apply Records, Nullable Safety (??, ?., #nullable enable), System.IO Files, NuGet, and .NET CLI',
    'Architect clean code via DRY, KISS, YAGNI, SOLID, and build the Student Management System project',
  ],
  expectedOutput: 'Average: 90.00 | Top: Mey',
  commonMistakes: [
    'Assuming var is dynamically typed like JavaScript—var is strictly typed at compile time',
    'Confusing Value Type copying with Reference Type object aliasing across two variables',
    'Omitting f on float literals (36.5f) or m on financial decimal literals (1500.50m)',
    'Modifying strings expecting in-place mutation when C# strings are immutable',
    'Attempting to overload methods solely by return type without changing parameter lists',
    'Relying on Garbage Collection to immediately close files/DB handles instead of IDisposable / using',
  ],
  summary:
    'This 32-chapter C# and .NET roadmap takes you from Roslyn, IL, CLR, and core syntax through OOP, Collections, Garbage Collection, Generics, LINQ, Async/Await, Nullability, NuGet, SOLID architecture, and a complete Student Management System.',
  blocks: [
    {
      id: B.overview,
      type: 'info',
      title: 'Core Principles of C# & Conceptual Foundation — 32-Chapter Syllabus',
      content: `- **Complete Scope:** Chapters 1–32 covering C# & .NET Execution (Roslyn -> IL -> CLR -> JIT/AOT), Program Structure & Top-Level Statements, Variables/\`const\`/\`readonly\`, Value vs Reference Types, \`var\`, Operators, Control Flow & Switch Expressions, Loops, Methods & Overloading, OOP & Interfaces, Access Modifiers, Properties, Collections, Exception Handling, GC & \`IDisposable\`, Immutable Strings, Generics, LINQ, Lambdas/Delegates, Async/Await, Namespaces/Assemblies, Struct/Enum/Record, Nullability, File I/O, NuGet & CLI, DRY/KISS/YAGNI/SOLID, Error Types, the Student Management System project, 20 Theory Questions + 10 Coding Exercises, and an 18-Topic Mastery Map.
- **Note on Execution:** C# compiles via the .NET SDK (\`dotnet run\`). Use the interactive lab and Playground link to inspect and practice C# code cleanly.`,
    },
    {
      id: B.ch1And2Heading,
      type: 'heading',
      title: 'Chapters 1 & 2: Introduction to C# and .NET Foundations',
    },
    {
      id: B.ch1And2Guide,
      type: 'explanation',
      title: '1.1–2.2 C# Traits, Roslyn/IL/CLR/JIT Pipeline & C# vs .NET',
      content: `### Chapter 1: What Is C# & How Does It Run?
**C# (C-Sharp)** was created by Microsoft in **2000** led by **Anders Hejlsberg**. It is **OOP**, **Strongly Typed**, **Type-Safe**, **Modern**, **Managed**, **Multi-Paradigm**, and **Cross-Platform** via .NET—powering Desktop, Web, APIs, Mobile, Cloud, Games, Enterprise, Backend, and IoT.

**Execution Pipeline:**
\`C# Source Code -> C# Compiler (Roslyn) -> Intermediate Language (IL) -> .NET Runtime (CLR) -> JIT Compiler (or AOT) -> Machine Code -> CPU Execution\`
- **CLR (Common Language Runtime):** Manages execution, memory, Garbage Collection, exceptions, type safety, and concurrency.
- **JIT / AOT:** Just-In-Time compiles IL to native code on demand (while Ahead-of-Time AOT precompiles directly to native binaries).

### Chapter 2: What Is .NET & C# vs .NET
**.NET** is the cross-platform development platform supporting **C#**, **F#**, and **Visual Basic**, built on 6 pillars: **CLR**, **Base Class Library (BCL)**, **SDK**, **Runtime**, **Compiler**, and **NuGet Package Manager**.

| C# | .NET |
|---|---|
| Programming language | Development & execution platform |
| Used to write instructions | Used to build & run applications |
| Defines syntax & type rules | Provides CLR runtime & rich BCL libraries |
| One language in the ecosystem | Hosts multiple languages |`,
    },
    {
      id: B.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: Basic Structure of a C# Program',
    },
    {
      id: B.ch3Guide,
      type: 'explanation',
      title: '3.1–3.2 Classic Program Entry Point vs Top-Level Statements',
      content: `- **Classic Structure:** \`using System;\` imports the \`Console\` namespace; \`class Program\` defines the blueprint; \`static void Main()\` serves as the traditional entry point (\`static\` runs without instantiating \`Program\`, \`void\` returns nothing); \`Console.WriteLine()\` prints a line.
- **Top-Level Statements (Modern C#):** Eliminates ceremonial \`class Program\` and \`Main\` boilerplate so beginners and concise utilities start directly with executable statements.`,
    },
    {
      id: B.ch3Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapter 3 Example: Classic Main() Entry vs Modern Top-Level Statements',
      content: `// Traditional C# structure
using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, World!");
    }
}

// Modern Top-Level Statements equivalent (in Program.cs):
// Console.WriteLine("Hello, World!");
// Console.WriteLine("Welcome to C#");`,
    },
    {
      id: B.ch4And5Heading,
      type: 'heading',
      title: 'Chapters 4 & 5: Variables, Constants & Data Types (Value vs Reference)',
    },
    {
      id: B.ch4And5Guide,
      type: 'explanation',
      title: '4.1–5.3 const vs readonly, Primitive Types & Copying Behavior',
      content: `### Chapter 4: Variables, \`const\` & \`readonly\`
- **Variables:** Typed memory slots (\`int age = 20;\`, \`string name = "Dara";\`, \`double price = 15.5;\`, \`bool isActive = true;\`) whose values can change within their declared type.
- **\`const\` vs \`readonly\`:**

| \`const\` | \`readonly\` |
|---|---|
| Value must be fixed at compile time | Can be assigned at declaration or inside a **Constructor** |
| Compile-Time Constant | Runtime Readonly Field |

### Chapter 5: Value Types vs Reference Types
- **Value Types** (\`int\`, \`long\`, \`short\`, \`byte\`, \`float\` with \`f\`, \`double\`, \`decimal\` with \`m\`, \`bool\`, \`char\`, \`struct\`): Store data directly; copying \`int b = a;\` creates an independent copy.
- **Reference Types** (\`string\`, \`object\`, \`class\`, \`array\`, \`interface\`, \`delegate\`): Store a reference to an object; copying \`Person p2 = p1;\` shares the same underlying object instance. *(Note: actual stack vs heap placement depends on runtime context and escape analysis, not a rigid blanket rule.)*`,
    },
    {
      id: B.ch4And5Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapters 4–5 Example: const vs readonly & Value vs Reference Semantics',
      content: `class Student
{
    public const double Pi = 3.14159;
    public readonly int Id;

    public Student(int id)
    {
        Id = id; // allowed in constructor
    }
}

// Value Type copy (a stays 10, b becomes 20)
int a = 10;
int b = a;
b = 20;

// Reference Type aliasing (both p1.Name and p2.Name reflect "Sok")
class Person { public string Name = ""; }
Person p1 = new Person { Name = "Dara" };
Person p2 = p1;
p2.Name = "Sok";
Console.WriteLine($"a={a}, b={b}, p1.Name={p1.Name}");`,
    },
    {
      id: B.ch6And7Heading,
      type: 'heading',
      title: 'Chapters 6 & 7: Type Inference (var) & Operators',
    },
    {
      id: B.ch6And7Guide,
      type: 'explanation',
      title: '6.1–7.6 var Rules, Arithmetic, Comparison, Logical, Assignment & Ternary',
      content: `### Chapter 6: \`var\` (Compile-Time Type Inference)
\`var age = 20;\` lets Roslyn infer \`int\` at compile time. \`var\` is **still strictly typed**—reassigning \`number = "Hello";\` after \`var number = 10;\` causes a compile error.

### Chapter 7: Operators in C#
| Category | Operators | Notes |
|---|---|---|
| **Arithmetic** | \`+\`, \`-\`, \`*\`, \`/\`, \`%\` | \`int / int\` truncates to \`int\` (\`10 / 3 == 3\`) |
| **Comparison** | \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\` | Evaluates to \`bool\` (\`True\` / \`False\`) |
| **Logical** | \`&&\` (AND), \`||\` (OR), \`!\` (NOT) | Short-circuit boolean logic |
| **Assignment** | \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\` | Compound updates |
| **Inc / Dec** | \`x++\`, \`x--\` | Step by 1 |
| **Ternary** | \`cond ? trueVal : falseVal\` | \`age >= 18 ? "Adult" : "Minor"\` |`,
    },
    {
      id: B.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Control Flow (if/else-if, switch Statement & switch Expression)',
    },
    {
      id: B.ch8Guide,
      type: 'explanation',
      title: '8.1–8.5 Conditional Branching & Modern Pattern-Based Switch Expressions',
      content: `- **\`if\` / \`if-else\` / \`else-if\`:** Sequential conditional branching (e.g., mapping \`score\` to Grade \`A\`, \`B\`, \`C\`, \`F\`).
- **Traditional \`switch\`:** Matches \`case\` labels with explicit \`break;\` and \`default:\`.
- **Modern \`switch\` Expression:** Compact, expression-bodied mapping using \`=>\` arrows and \`_\` discard default without repetitive \`case\`/\`break\` keywords.`,
    },
    {
      id: B.ch6To8Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapters 6–8 Example: var, Ternary, Grading & Modern Switch Expression',
      content: `var age = 20;
bool hasID = true;
string entry = (age >= 18 && hasID) ? "Adult Access" : "Minor";

int score = 85;
string grade = score >= 90 ? "Grade A"
             : score >= 80 ? "Grade B"
             : score >= 70 ? "Grade C" : "Grade F";

int day = 3;
string dayName = day switch
{
    1 => "Monday",
    2 => "Tuesday",
    3 => "Wednesday",
    4 => "Thursday",
    5 => "Friday",
    _ => "Weekend or Unknown"
};

Console.WriteLine($"{entry} | {grade} | {dayName}");`,
    },
    {
      id: B.ch9And10Heading,
      type: 'heading',
      title: 'Chapters 9 & 10: Loops (for, while, do-while, foreach) & Methods',
    },
    {
      id: B.ch9And10Guide,
      type: 'explanation',
      title: '9.1–10.4 Iteration Constructs, break/continue & Method Overloading',
      content: `### Chapter 9: Loops
- **\`for (init; cond; iter)\`:** Best when iteration count is known.
- **\`while (cond)\`:** Pre-test loop for open-ended conditions.
- **\`do { ... } while (cond);\`:** Post-test loop guaranteed to run **at least once**.
- **\`foreach (string name in names)\`:** Cleanly iterates collections without manual index management.
- **\`break\`** exits the loop immediately; **\`continue\`** skips to the next iteration.

### Chapter 10: Methods & Overloading
- Methods bundle reusable behavior (\`AccessModifier ReturnType MethodName(params)\`), accept **Parameters**, and return values via \`return\`.
- **Method Overloading:** Define multiple methods sharing one name as long as their **parameter counts or types differ** (differing *only* by return type is invalid).`,
    },
    {
      id: B.ch9And10Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapters 9–10 Example: foreach, break/continue & Overloaded Add() Methods',
      content: `static int Add(int a, int b) => a + b;
static double Add(double a, double b) => a + b;
static int Add(int a, int b, int c) => a + b + c;

string[] names = { "Dara", "Sok", "Mey" };
foreach (string name in names)
{
    Console.WriteLine(name);
}

for (int i = 1; i <= 5; i++)
{
    if (i == 3) continue; // prints 1, 2, 4, 5
    if (i == 5) break;
    Console.Write(i + " ");
}

Console.WriteLine($"\\nSums: {Add(10, 20)}, {Add(10.5, 20.5)}, {Add(10, 20, 30)}");`,
    },
    {
      id: B.ch11Heading,
      type: 'heading',
      title: 'Chapter 11: Object-Oriented Programming (OOP) & Interfaces',
    },
    {
      id: B.ch11Part1Guide,
      type: 'explanation',
      title: '11.1–11.4 Class, Object, Constructor & Encapsulation',
      content: `- **Class (Blueprint):** Defines Fields, Properties, Methods, Constructors, and Events for a domain entity (\`Student\`).
- **Object (\`new Student()\`)**: A concrete runtime instance created from a Class.
- **Constructor:** Special method sharing the Class name (with no return type) that initializes valid starting state upon creation.
- **Encapsulation:** Protects internal state using \`private\` fields (e.g., \`private decimal balance;\`) exposed only through validated methods (\`Deposit\`, \`GetBalance\`).`,
    },
    {
      id: B.ch11Part2Guide,
      type: 'explanation',
      title: '11.5–11.8 Inheritance, Polymorphism, Abstraction & Interfaces',
      content: `- **Inheritance (\`class Dog : Animal\`):** Child class inherits reusable members from a parent base class.
- **Polymorphism (\`virtual\` / \`override\`):** Calling \`animal.Sound()\` invokes \`Dog\`'s \`"Woof!"\` or \`Cat\`'s \`"Meow!"\` based on the actual runtime object type.
- **Abstraction (\`abstract class Shape\`):** Cannot be instantiated directly; declares \`abstract\` contracts like \`GetArea()\` for subclasses such as \`Circle\`.
- **Interface (\`interface IPayment\`):** Pure behavioral contract (\`void Pay(decimal amount)\`) enabling decoupled, easily testable architectures.`,
    },
    {
      id: B.ch11Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapter 11 OOP Example: Encapsulation, Polymorphism, Abstract Class & Interface',
      content: `class BankAccount
{
    private decimal balance;
    public void Deposit(decimal amount) { if (amount > 0) balance += amount; }
    public decimal GetBalance() => balance;
}

class Animal { public virtual void Sound() => Console.WriteLine("Animal sound"); }
class Dog : Animal { public override void Sound() => Console.WriteLine("Woof!"); }

abstract class Shape { public abstract double GetArea(); }
class Circle : Shape
{
    public double Radius;
    public Circle(double r) => Radius = r;
    public override double GetArea() => Math.PI * Radius * Radius;
}

interface IPayment { void Pay(decimal amount); }
class CreditCardPayment : IPayment
{
    public void Pay(decimal amount) => Console.WriteLine($"Paid {amount} using Credit Card.");
}`,
    },
    {
      id: B.ch12And13Heading,
      type: 'heading',
      title: 'Chapters 12 & 13: Access Modifiers & Properties (get / set)',
    },
    {
      id: B.ch12And13Guide,
      type: 'explanation',
      title: '12.1–13.4 All 6 Access Modifiers, Validation Properties & Auto-Properties',
      content: `### Chapter 12: C# Access Modifiers
| Modifier | Visibility Scope |
|---|---|
| \`public\` | Accessible from anywhere visible |
| \`private\` | Only inside the declaring type |
| \`protected\` | Inside declaring type and derived subtypes |
| \`internal\` | Anywhere within the same Assembly (\`.dll\` / \`.exe\`) |
| \`protected internal\` | Same Assembly OR derived types in other Assemblies |
| \`private protected\` | Derived types within the same Assembly only |

### Chapter 13: Fields vs Properties
- **Field:** Internal data variable (\`private int age;\`).
- **Property (\`get\` / \`set\`):** Controlled accessor checking \`value\` (e.g., \`if (value >= 0) age = value;\`).
- **Auto-Implemented Properties:** \`public string Name { get; set; }\` or read-only-external \`public int Age { get; private set; }\`.`,
    },
    {
      id: B.ch14Heading,
      type: 'heading',
      title: 'Chapter 14: Arrays & Collections (List, Dictionary, HashSet, Queue, Stack)',
    },
    {
      id: B.ch14Guide,
      type: 'explanation',
      title: '14.1–14.6 Fixed Arrays & Generic Collection Structures',
      content: `| Collection | Key Characteristics |
|---|---|
| **\`Array\` (\`T[]\`)** | Fixed size, 0-based index, \`.Length\` property |
| **\`List<T>\`** | Dynamic resizable sequence supporting \`.Add()\`, \`.Remove()\`, indexing |
| **\`Dictionary<K, V>\`** | Fast Key-Value lookup pairs |
| **\`HashSet<T>\`** | Automatically enforces unique elements (ignores duplicates) |
| **\`Queue<T>\`** | **FIFO** (First In, First Out) processing line |
| **\`Stack<T>\`** | **LIFO** (Last In, First Out) undo/call-stack order |`,
    },
    {
      id: B.ch14Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapter 14 Example: Array, List<string>, Dictionary & HashSet',
      content: `int[] numbers = { 10, 20, 30, 40, 50 };
Console.WriteLine($"First={numbers[0]}, Length={numbers.Length}");

List<string> names = new List<string> { "Dara", "Sok", "Mey" };

Dictionary<string, int> scores = new Dictionary<string, int>
{
    ["Dara"] = 90,
    ["Sok"] = 85,
    ["Mey"] = 95
};

HashSet<int> unique = new HashSet<int> { 10, 20, 10 };
Console.WriteLine($"Dara={scores["Dara"]}, UniqueCount={unique.Count}");`,
    },
    {
      id: B.ch15And16Heading,
      type: 'heading',
      title: 'Chapters 15 & 16: Exception Handling & Memory Management (GC)',
    },
    {
      id: B.ch15And16Guide,
      type: 'explanation',
      title: '15.1–16.4 try/catch/finally/throw, GC Generations & IDisposable/using',
      content: `### Chapter 15: Exception Handling
Handle runtime failures (divide-by-zero, bad index, missing file, bad input, DB errors) via \`try\` / \`catch (SpecificException ex)\` / \`finally\` (cleanup block running on exit), and raise validation failures explicitly with \`throw new ArgumentException(...)\`.

### Chapter 16: Garbage Collection & \`IDisposable\`
- **.NET Garbage Collector (GC):** Automatically reclaims unreachable objects without forcing manual \`free()\` calls (though collection timing is non-deterministic).
- **3 GC Generations:** **Gen 0** (newly allocated short-lived objects—collected most frequently), **Gen 1** (survivors), **Gen 2** (long-lived objects).
- **External Resources (\`IDisposable\` & \`using\`):** Files, DB connections, and network sockets must be closed deterministically using \`using (...)\`, which guarantees automatic \`Dispose()\`.`,
    },
    {
      id: B.ch15And16Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapters 15–16 Example: try/catch/finally, throw & using IDisposable',
      content: `static void CheckAge(int age)
{
    if (age < 18) throw new ArgumentException("Age must be at least 18.");
    Console.WriteLine("Access Granted");
}

try
{
    CheckAge(16);
}
catch (ArgumentException ex)
{
    Console.WriteLine($"Validation error: {ex.Message}");
}
finally
{
    Console.WriteLine("Finally block executed.");
}

using (var writer = new System.IO.StreamWriter("data.txt"))
{
    writer.WriteLine("Hello C#");
} // Dispose() runs automatically here`,
    },
    {
      id: B.ch17And18Heading,
      type: 'heading',
      title: 'Chapters 17 & 18: String Manipulation & Generics',
    },
    {
      id: B.ch17And18Guide,
      type: 'explanation',
      title: '17.1–18.4 String Immutability, Methods, Generic Classes & Constraints',
      content: `### Chapter 17: Strings (\`Immutable\`)
Concatenate with \`+\` or format cleanly via \`$"{name} is {age}"\` Interpolation. Essential members: \`Length\`, \`ToUpper()\`, \`ToLower()\`, \`Contains()\`, \`Replace()\`, \`Substring()\`, \`Trim()\`, \`Split()\`. Because C# strings are **Immutable**, methods like \`Replace()\` return a brand-new string rather than mutating the original.

### Chapter 18: Generics (\`<T>\`)
Generics maximize **Reusability**, **Compile-Time Type Safety**, **Performance** (avoiding boxing), and **Maintainability**:
- Generic Method: \`static void Display<T>(T value)\`
- Generic Class: \`class Box<T> { public T Value { get; set; } }\`
- Generic Constraints: \`class Repository<T> where T : class\` restricts \`T\` to reference types.`,
    },
    {
      id: B.ch17And18Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapters 17–18 Example: Interpolation, Immutable Strings & Generic Box<T>',
      content: `string text = "  Hello CSharp  ";
string cleaned = text.Trim().Replace("CSharp", "C#");
Console.WriteLine($"{cleaned} (Contains C#: {cleaned.Contains("C#")})");

static void Display<T>(T value) => Console.WriteLine(value);
Display<int>(100);
Display<string>("Hello");

class Box<T>
{
    public required T Value { get; set; }
}

var intBox = new Box<int> { Value = 100 };
Console.WriteLine($"Boxed value: {intBox.Value}");`,
    },
    {
      id: B.ch19And20Heading,
      type: 'heading',
      title: 'Chapters 19 & 20: LINQ, Lambda Expressions & Delegates (Func / Action)',
    },
    {
      id: B.ch19And20Guide,
      type: 'explanation',
      title: '19.1–20.3 Declarative Queries (Deferred Execution) & First-Class Functions',
      content: `### Chapter 19: LINQ (Language Integrated Query)
Query Arrays, Lists, Collections, Databases, and XML uniformly in C#:
- **\`Where\`:** Filter elements matching a predicate (\`n => n > 3\`).
- **\`Select\`:** Project/transform elements (\`n => n * 2\`).
- **\`OrderBy\`:** Sort ascending (or \`OrderByDescending\`).
- **\`FirstOrDefault\`:** Retrieve first match or type default if absent.
- **Deferred Execution:** Operators like \`Where\` and \`Select\` build a query pipeline and execute only when enumerated (\`foreach\`, \`.ToList()\`, \`.Count()\`).

### Chapter 20: Lambdas & Delegates
- **Lambda:** Inline anonymous function \`x => x * x\`.
- **Custom \`delegate\`:** Type-safe method pointer (\`delegate void MessageHandler(string msg);\`).
- **Built-in Delegates:** \`Action<T>\` (returns \`void\`) and \`Func<T1, T2, TResult>\` (returns a value).`,
    },
    {
      id: B.ch19And20Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapters 19–20 Example: LINQ Query Chain, Func & Action Lambdas',
      content: `using System.Linq;

int[] numbers = { 5, 2, 8, 1, 3, 6 };
var evensOrdered = numbers
    .Where(n => n > 2)
    .OrderBy(n => n)
    .Select(n => n * 10);

Console.WriteLine(string.Join(", ", evensOrdered));
Console.WriteLine($"First > 5: {numbers.FirstOrDefault(n => n > 5)}");

Action<string> print = msg => Console.WriteLine(msg);
Func<int, int, int> add = (a, b) => a + b;
print($"Func sum = {add(10, 20)}");`,
    },
    {
      id: B.ch21To23Heading,
      type: 'heading',
      title: 'Chapters 21, 22 & 23: Async/Await, Namespaces/Assemblies & Struct/Enum/Record',
    },
    {
      id: B.ch21To23Guide,
      type: 'explanation',
      title: '21.1–23.3 Non-Blocking Tasks, .dll/.exe Assemblies & Value-Equal Records',
      content: `### Chapter 21: Asynchronous Programming (\`async\` / \`await\`)
Allows I/O operations (HTTP APIs, Database calls, Files) to suspend cleanly via \`await Task.Delay(2000)\` **without blocking the worker thread** (unlike synchronous sleep—and without necessarily spawning a new thread every call).

### Chapter 22: Namespaces & Assemblies
- **\`namespace MyApplication.Models\`:** Organizes types and prevents naming collisions.
- **Assembly (\`.dll\` / \`.exe\`):** Compiled deployment unit holding IL code, Metadata, Resources, and an Assembly Manifest.

### Chapter 23: \`struct\`, \`enum\` & \`record\`
- **\`struct Point\`:** Lightweight user-defined value type.
- **\`enum Status { Pending, Approved, Rejected }\`:** Named discrete constants.
- **\`public record Person(string Name, int Age);\`:** Concise immutable-friendly data model with **Value-Based Equality** (\`p1 == p2\` evaluates \`True\`).`,
    },
    {
      id: B.ch21To23Code,
      type: 'code',
      language: 'csharp',
      title: 'Chapters 21–23 Example: async Task, enum Status & record Value Equality',
      content: `enum Status { Pending, Approved, Rejected }
public record Person(string Name, int Age);

static async Task DownloadDataAsync()
{
    Console.WriteLine("Downloading...");
    await Task.Delay(500);
    Console.WriteLine("Download Complete!");
}

var p1 = new Person("Dara", 20);
var p2 = new Person("Dara", 20);
Status orderStatus = Status.Approved;

Console.WriteLine($"Equal records: {p1 == p2} | Status: {orderStatus}");
await DownloadDataAsync();`,
    },
    {
      id: B.ch24To27Heading,
      type: 'heading',
      title: 'Chapters 24, 25, 26 & 27: Nullability, File I/O, NuGet & .NET CLI',
    },
    {
      id: B.ch24To27Guide,
      type: 'explanation',
      title: '24.1–27.6 Null Operators, System.IO, NuGet Packages & dotnet Commands',
      content: `### Chapter 24: Nullable Types & Null Safety
- **\`int? age = null;\`** nullable value type; **\`??\`** Null-Coalescing fallback (\`name ?? "Unknown"\`); **\`?.\`** Null-Conditional safe access (\`name?.Length\`).
- **\`#nullable enable\`:** Compiler distinguishes non-null \`string\` vs nullable \`string?\` to catch potential \`NullReferenceException\` early at compile time.

### Chapter 25: File Handling (\`System.IO\`)
\`File.WriteAllText("data.txt", "Hello C#")\`, \`File.ReadAllText(...)\`, \`File.AppendAllText(...)\`, and \`File.Exists(...)\`.

### Chapter 26: NuGet Package Manager
Add ecosystem libraries (e.g., **Entity Framework Core**, **Newtonsoft.Json**, **Serilog**, **AutoMapper**) via \`dotnet add package Newtonsoft.Json\`.

### Chapter 27: Essential .NET CLI Workflow
- \`dotnet new console -n MyFirstApp\` -> \`cd MyFirstApp\`
- \`dotnet run\` (compile & execute) · \`dotnet build\` (debug build)
- \`dotnet build -c Release\` · \`dotnet publish -c Release\` (deployment artifacts)`,
    },
    {
      id: B.ch28And29Heading,
      type: 'heading',
      title: 'Chapters 28 & 29: Clean Code (DRY, KISS, YAGNI, SOLID) & Error Types',
    },
    {
      id: B.ch28And29Guide,
      type: 'explanation',
      title: '28.1–29.3 Clean Architecture Principles & Syntax vs Runtime vs Logical Bugs',
      content: `### Chapter 28: Software Engineering Quality Principles
- **DRY (Don't Repeat Yourself):** Extract repeated logic into reusable methods (\`Add(a, b)\`).
- **KISS (Keep It Simple, Stupid):** Prefer clarity over unnecessary complexity.
- **YAGNI (You Aren't Gonna Need It):** Implement features only when actually required.
- **SOLID (5 OOP Design Pillars):**
  - **S — Single Responsibility:** One clear reason to change per class.
  - **O — Open/Closed:** Open for extension, closed for modifying proven code.
  - **L — Liskov Substitution:** Derived classes cleanly substitute base types without breaking behavior.
  - **I — Interface Segregation:** Small focused interfaces rather than bloated monolithic ones.
  - **D — Dependency Inversion:** Depend on abstractions (Interfaces), not concrete low-level modules.

### Chapter 29: Three Error Categories
1. **Syntax Error:** Missing \`;\` caught by Roslyn compiler.
2. **Runtime Error:** \`10 / 0\` throwing \`DivideByZeroException\` at execution time.
3. **Logical Error:** \`int area = width + height;\` compiles & runs but computes wrong result instead of \`width * height\`.`,
    },
    {
      id: B.ch30Heading,
      type: 'heading',
      title: 'Chapter 30: Practical Project — Student Management System',
    },
    {
      id: B.ch30ProjectCode,
      type: 'code',
      language: 'csharp',
      title: 'Chapter 30 Project: Complete Console Student Management System (OOP + List + LINQ)',
      content: `using System;
using System.Collections.Generic;
using System.Linq;

class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public double Score { get; set; }
}

class StudentManager
{
    private readonly List<Student> students = new();

    public void AddStudent(Student student)
    {
        students.Add(student);
        Console.WriteLine("Student added successfully.");
    }

    public void ShowStudents()
    {
        if (students.Count == 0) { Console.WriteLine("No students found."); return; }
        foreach (Student student in students)
            Console.WriteLine($"ID: {student.Id}, Name: {student.Name}, Score: {student.Score}");
    }

    public void SearchStudent(int id)
    {
        Student? student = students.FirstOrDefault(s => s.Id == id);
        if (student == null) { Console.WriteLine("Student not found."); return; }
        Console.WriteLine($"Name: {student.Name}, Score: {student.Score}");
    }

    public void DeleteStudent(int id)
    {
        Student? student = students.FirstOrDefault(s => s.Id == id);
        if (student == null) { Console.WriteLine("Student not found."); return; }
        students.Remove(student);
        Console.WriteLine("Student deleted.");
    }

    public void ShowAverageScore()
    {
        if (students.Count == 0) { Console.WriteLine("No students available."); return; }
        Console.WriteLine($"Average Score: {students.Average(s => s.Score):F2}");
    }
}

class Program
{
    static void Main()
    {
        StudentManager manager = new StudentManager();
        manager.AddStudent(new Student { Id = 1, Name = "Dara", Score = 90 });
        manager.AddStudent(new Student { Id = 2, Name = "Sok", Score = 85 });
        manager.AddStudent(new Student { Id = 3, Name = "Mey", Score = 95 });
        manager.ShowStudents();
        manager.SearchStudent(1);
        manager.ShowAverageScore();
        manager.DeleteStudent(2);
        manager.ShowStudents();
    }
}`,
    },
    {
      id: B.ch30And31Practice,
      type: 'explanation',
      title: 'Chapters 30 & 31: Architecture Matrix, 20 Theory Questions & 10 Coding Exercises',
      content: `### Concepts Applied in Chapter 30
| Principle | Application | Principle | Application |
|---|---|---|---|
| **Class / Object** | \`Student\` & \`StudentManager\` | **List & LINQ** | \`List<Student>\`, \`FirstOrDefault\`, \`Average\` |
| **Properties & Encapsulation** | \`Id/Name/Score\`; \`private students\` | **Loops & Nullability** | \`foreach\` display; \`Student?\` checks |

### Chapter 31 Part 1 — 20 Theory Review Prompts
1. What is C#? · 2. Role of .NET? · 3. What is CLR? · 4. What is IL? · 5. Variable? · 6. Constant? · 7. Value vs Reference Type? · 8. Class vs Object? · 9. Four OOP pillars? · 10. Benefit of Encapsulation? · 11. Inheritance? · 12. Polymorphism? · 13. Purpose of Interface? · 14. Garbage Collection? · 15. Benefit of LINQ? · 16. How Generics help? · 17. Benefit of Async/Await? · 18. Exception Handling? · 19. Array vs List? · 20. What are the 5 SOLID principles?

### Chapter 31 Part 2 — 10 Coding Exercises
1. Two-number Sum · 2. Even/Odd Check · 3. Age >= 18 Eligibility · 4. 5-Element Array Average · 5. Array Maximum · 6. \`Student\` Class (\`Id/Name/Age/Score\` + Display) · 7. Encapsulated \`BankAccount\` (\`Deposit/Withdraw/GetBalance\`) · 8. Product Management with \`List\` & LINQ · 9. Switch Calculator (\`+ - * /\`) · 10. Console Login System.`,
    },
    {
      id: B.exercise,
      type: 'exercise',
      title: 'C# & .NET Architecture Lab: Records, LINQ Aggregation & Null Safety',
      language: 'csharp',
      content:
        'Study and customize this modern C# snippet combining `record`, `List<T>`, LINQ `OrderByDescending` / `Average`, and `??`. Run locally with `dotnet run` or inspect in the Playground.',
      starterCode: `using System;
using System.Collections.Generic;
using System.Linq;

public record Learner(string Name, double Score);

class Program
{
    static void Main()
    {
        var learners = new List<Learner>
        {
            new("Dara", 90),
            new("Sok", 85),
            new("Mey", 95)
        };

        double avg = learners.Average(s => s.Score);
        string top = learners.OrderByDescending(s => s.Score).FirstOrDefault()?.Name ?? "None";
        Console.WriteLine($"Average: {avg:F2} | Top: {top}");
    }
}`,
      expectedOutput: 'Average: 90.00 | Top: Mey',
    },
    {
      id: B.quiz,
      type: 'quiz',
      title: 'C# & .NET Clean Architecture Knowledge Check',
      questions: [
        {
          question: 'Which sequence accurately describes how C# source code executes on .NET?',
          options: [
            'C# Source -> Roslyn Compiler -> IL -> CLR & JIT -> Machine Code',
            'C# Source -> Browser DOM -> V8 Engine -> SQL',
            'C# Source -> Direct Assembly -> Bash -> Kernel',
            'C# Source -> Python Bytecode -> CLR -> IL',
          ],
          correctIndex: 0,
          explanation: 'Roslyn compiles C# to Intermediate Language (IL), which the CLR JIT-compiles (or AOT compiles) into machine code.',
        },
        {
          question: 'What is the key difference between const and readonly fields in C#?',
          options: [
            'const is fixed at compile time; readonly can be assigned in a Constructor at runtime',
            'readonly can be modified from any external class method anytime',
            'const only works with Reference Types like List<T>',
            'There is no difference between const and readonly',
          ],
          correctIndex: 0,
          explanation: 'const is a compile-time literal constant, whereas readonly fields can be set during declaration or inside a constructor.',
        },
        {
          question: 'Which SOLID principle states that high-level modules should depend on abstractions rather than concrete low-level classes?',
          options: [
            'Dependency Inversion Principle (D)',
            'Single Responsibility Principle (S)',
            'Liskov Substitution Principle (L)',
            'Interface Segregation Principle (I)',
          ],
          correctIndex: 0,
          explanation: 'Dependency Inversion decouples high-level policy from low-level implementation details via interfaces/abstractions.',
        },
        {
          question: 'Why should StreamWriter or database connections be wrapped in a using block in C#?',
          options: [
            'Garbage Collection timing is non-deterministic, so using invokes Dispose() immediately on exit',
            'using converts classes into Value Types stored in registers',
            'using prevents all syntax errors at compile time',
            'using replaces try/catch blocks across the entire app',
          ],
          correctIndex: 0,
          explanation: 'IDisposable + using guarantees deterministic cleanup of unmanaged OS handles right when exiting scope.',
        },
        {
          question: 'What is true about LINQ operators like Where() and Select()?',
          options: [
            'They use Deferred Execution, running when the query is enumerated',
            'They always run SQL queries on a remote server only',
            'They mutate the original array in place',
            'They require async/await on every collection',
          ],
          correctIndex: 0,
          explanation: 'Standard LINQ query operators defer execution until iteration or materialization (e.g., ToList(), Average(), foreach).',
        },
      ],
    },
    {
      id: B.ch32Conclusion,
      type: 'info',
      title: 'Chapter 32: 18-Topic C# Mastery Map, 8 Takeaways & Microsoft References',
      content: `### 32.1 18-Step C# Knowledge Roadmap
| # | Topic | Goal | # | Topic | Goal |
|---|---|---|---|---|---|
| 1 | C# Fundamentals | Language & .NET runtime | 10 | Memory Mgmt | GC Generations & \`using\` |
| 2 | Variables & Types | Value vs Reference types | 11 | Generics | Reusable type-safe code |
| 3 | Operators | Math, logic & comparison | 12 | LINQ | Declarative data queries |
| 4 | Control Flow | \`if\`, \`switch\` expressions | 13 | Delegates & Lambda | \`Func\`, \`Action\`, \`=>\` |
| 5 | Loops | \`for\`, \`while\`, \`foreach\` | 14 | Async/Await | Non-blocking \`Task\` I/O |
| 6 | Methods | Modularity & overloading | 15 | File Handling | \`System.IO.File\` |
| 7 | OOP | 4 pillars & Interfaces | 16 | NuGet | Package ecosystem |
| 8 | Collections | \`List\`, \`Dictionary\`, \`HashSet\` | 17 | SOLID | Clean maintainable design |
| 9 | Exceptions | \`try/catch/finally/throw\` | 18 | Projects | Real-world applications |

### 32.2 Eight Key Takeaways & References
Remember: C# is **strongly typed**; **OOP** (Encapsulation, Inheritance, Polymorphism, Abstraction) structures domain models; **.NET** supplies CLR & BCL; **GC** automates heap cleanup while \`IDisposable\` handles external resources; **Generics & LINQ** keep queries expressive; **Async/Await** scales I/O cleanly; **SOLID & Clean Code** sustain growth; and real projects cement mastery.
**Official Microsoft Docs:** C# Documentation · .NET Documentation · C# Language Reference · C# Programming Guide · .NET API Browser.`,
    },
  ],
};

export const CSHARP_DOTNET_LESSON_KH = {
  title: 'គោលការណ៍ស្នូលនៃ C# និងមូលដ្ឋានគ្រឹះគំនិត (៣២ ជំពូក)',
  description:
    'កម្មវិធីសិក្សា C# និង .NET ពេញលេញទាំង ៣២ ជំពូក៖ Roslyn/IL/CLR/JIT/AOT, C# vs .NET, Top-Level Statements, Variables/const/readonly, Value vs Reference Types, var, Operators, Control Flow & Switch Expression, Loops, Methods/Overloading, OOP & Interfaces, Access Modifiers, Properties, Collections, Exceptions, GC & IDisposable, Strings, Generics, LINQ, Lambdas/Delegates, Async/Await, Records/Nullability, File I/O, NuGet/CLI, DRY/KISS/YAGNI/SOLID និងគម្រោង Student Management System។',
  objectives: [
    'ពន្យល់ពីដំណើរការ C# តាម Roslyn -> IL -> CLR -> JIT/AOT និងភាពខុសគ្នារវាង C# និង .NET',
    'សរសេររចនាសម្ព័ន្ធ Main() និង Top-Level Statements ដោយប្រើ Variables, const vs readonly និង var',
    'បែងចែក Value Types (int, decimal, struct) និង Reference Types (class, array, string) អោយបានច្បាស់',
    'ប្រើ Operators, switch expression, Loops (for, while, do-while, foreach) និង Method Overloading',
    'រចនាកម្មវិធីតាម OOP (Encapsulation, Inheritance, Polymorphism, Abstraction និង Interfaces)',
    'គ្រប់គ្រង Access Modifiers, Properties មាន Validation, Collections (List, Dictionary, HashSet, Queue, Stack) និង Exceptions',
    'យល់ពី Garbage Collection (Gen 0/1/2), IDisposable/using, String Immutability និង Generics',
    'ប្រើ LINQ, Lambda Expressions, Delegates (Func/Action) និង Async/Await សម្រាប់ការងារអសមកាល',
    'ប្រើ Records, Nullable Safety (??, ?., #nullable enable), System.IO Files, NuGet និង .NET CLI',
    'អនុវត្តគោលការណ៍ DRY, KISS, YAGNI, SOLID និងបង្កើតគម្រោង Student Management System',
  ],
  commonMistakes: [
    'ស្មានថា var អាចផ្លាស់ប្តូរប្រភេទទិន្នន័យបាន—var កំណត់ Type រឹងមាំតាំងពីពេល Compile',
    'ច្រឡំការចម្លងតម្លៃ Value Type ជាមួយការចែករំលែក Object ដូចគ្នារបស់ Reference Type',
    'ភ្លេចដាក់អក្សរ f ក្រោយ float (36.5f) ឬ m ក្រោយ decimal (1500.50m)',
    'ស្មានថា Replace() កែ String ដើមផ្ទាល់ ខណៈ String ក្នុង C# ជា Immutable',
    'សាកល្បងធ្វើ Method Overloading ដោយប្តូរតែ Return Type ដោយមិនប្តូរ Parameters',
    'ទុក File ឬ Database Connection អោយ GC បិទជំនួសអោយការប្រើ IDisposable / using',
  ],
  summary:
    'មេរៀន C# និង .NET ទាំង ៣២ ជំពូកនេះបង្រៀនចាប់ពី Roslyn, IL, CLR និងគ្រឹះវេយ្យាករណ៍ រហូតដល់ OOP, Collections, Garbage Collection, Generics, LINQ, Async/Await, Nullability, NuGet, SOLID និងគម្រោង Student Management System។',
  blocks: {
    [B.overview]: {
      title: 'ផែនទីមេរៀន៖ គោលការណ៍ស្នូលនៃ C# និងមូលដ្ឋានគ្រឹះគំនិត (ជំពូកទី១–៣២)',
      content: `- **ខ្លឹមសារទាំង ៣២ ជំពូក៖** សេចក្តីណែនាំ C# & .NET (Roslyn → IL → CLR → JIT/AOT), រចនាសម្ព័ន្ធ & Top-Level Statements, Variables/\`const\`/\`readonly\`, Value vs Reference Types, \`var\`, Operators, Control Flow & Switch Expression, Loops, Methods/Overloading, OOP & Interfaces, Access Modifiers, Properties, Collections, Exception Handling, GC & \`IDisposable\`, Strings, Generics, LINQ, Lambdas/Delegates, Async/Await, Namespaces/Assemblies, Struct/Enum/Record, Nullability, File Handling, NuGet & CLI, DRY/KISS/YAGNI/SOLID, ប្រភេទកំហុស, គម្រោង Student Management System, សំណួរទ្រឹស្តី ២០ + លំហាត់កូដ ១០ និងផែនទីចំណេះដឹង ១៨ ជំហាន។`,
    },
    [B.ch1And2Heading]: {
      title: 'ជំពូកទី១ និងទី២៖ សេចក្តីណែនាំអំពី C# និងមូលដ្ឋានគ្រឹះនៃ .NET',
    },
    [B.ch1And2Guide]: {
      title: '១.១–២.២ លក្ខណៈ C#, ដំណើរការ Roslyn/IL/CLR/JIT និងភាពខុសគ្នា C# vs .NET',
      content: `### ជំពូកទី១៖ តើ C# ជាអ្វី និងដំណើរការយ៉ាងដូចម្តេច?
**C# (C-Sharp)** បង្កើតដោយ Microsoft ក្នុងឆ្នាំ **2000** ក្រោមការដឹកនាំរបស់ **Anders Hejlsberg** ជាភាសា **OOP**, **Strongly Typed**, **Type-Safe**, **Modern**, **Managed**, **Multi-Paradigm** និង **Cross-Platform** តាមរយៈ .NET សម្រាប់បង្កើត Desktop, Web, Web APIs, Mobile, Cloud, Games, Enterprise, Backend និង IoT។

**លំហូរដំណើរការ៖**
\`C# Source Code → C# Compiler (Roslyn) → Intermediate Language (IL) → .NET Runtime (CLR) → JIT Compiler (ឬ AOT) → Machine Code → Computer Execution\`
- **CLR (Common Language Runtime)៖** គ្រប់គ្រងដំណើរការ Memory, Garbage Collection, Exception, Type Safety និង Thread/Concurrency។
- **JIT / AOT៖** JIT បម្លែង IL ទៅជា Machine Code ពេលដំណើរការ (ចំណែក AOT បកប្រែជាមុនមុនពេលដំណើរការ)។

### ជំពូកទី២៖ មូលដ្ឋានគ្រឹះ .NET និងភាពខុសគ្នារវាង C# និង .NET
**.NET** គឺជាវេទិកាអភិវឌ្ឍន៍ដែលគាំទ្រ **C#**, **F#** និង **Visual Basic** មានសមាសធាតុ ៦៖ **CLR**, **Base Class Library (BCL)**, **SDK**, **Runtime**, **Compiler** និង **NuGet Package Manager**។

| C# | .NET |
|---|---|
| ជាភាសាកម្មវិធី | ជាវេទិកាអភិវឌ្ឍកម្មវិធី |
| ប្រើសរសេរកូដ | ប្រើបង្កើត និងដំណើរការកម្មវិធី |
| មាន Syntax និង Rules | មាន CLR Runtime និង Libraries |
| ជាផ្នែកមួយនៃប្រព័ន្ធ .NET | គាំទ្រភាសាជាច្រើន |`,
    },
    [B.ch3Heading]: {
      title: 'ជំពូកទី៣៖ រចនាសម្ព័ន្ធមូលដ្ឋានរបស់កម្មវិធី C#',
    },
    [B.ch3Guide]: {
      title: '៣.១–៣.២ កម្មវិធីបែបប្រពៃណី Main() និង Top-Level Statements',
      content: `- **រចនាសម្ព័ន្ធប្រពៃណី៖** \`using System;\` នាំចូល Namespace ដែលមាន \`Console\`; \`class Program\` បង្កើត Class; \`static void Main()\` ជា Entry Point ដើម (\`static\` ហៅបានដោយមិនបាច់បង្កើត Object, \`void\` មិនត្រឡប់តម្លៃ); \`Console.WriteLine()\` បង្ហាញលទ្ធផល។
- **Top-Level Statements (C# ទំនើប)៖** អនុញ្ញាតអោយសរសេរកូដប្រតិបត្តិផ្ទាល់ដោយមិនបាច់សរសេរ \`class Program\` និង \`Main()\` ជួយអោយកូដខ្លី និងងាយស្រួលរៀន។`,
    },
    [B.ch3Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៣៖ Main() បែបប្រពៃណី និង Top-Level Statements',
    },
    [B.ch4And5Heading]: {
      title: 'ជំពូកទី៤ និងទី៥៖ Variables, Constants & Data Types (Value vs Reference)',
    },
    [B.ch4And5Guide]: {
      title: '៤.១–៥.៣ const vs readonly, Value Types និង Reference Types',
      content: `### ជំពូកទី៤៖ Variables, \`const\` និង \`readonly\`
- **Variable៖** ប្រអប់ Memory តាមប្រភេទទិន្នន័យ (\`int age = 20;\`, \`string name = "Dara";\`, \`double price = 15.5;\`, \`bool isActive = true;\`) ដែលប្តូរតម្លៃបាន។
- **\`const\` vs \`readonly\`៖**

| \`const\` | \`readonly\` |
|---|---|
| កំណត់តម្លៃពេលសរសេរកូដ | កំណត់ពេលប្រកាស ឬក្នុង **Constructor** |
| Compile-Time Constant | Runtime Readonly Field |

### ជំពូកទី៥៖ Value Types vs Reference Types
- **Value Types** (\`int\`, \`long\`, \`short\`, \`byte\`, \`float\` ដាក់ \`f\`, \`double\`, \`decimal\` ដាក់ \`m\`, \`bool\`, \`char\`, \`struct\`)៖ ផ្ទុកតម្លៃផ្ទាល់—ការចម្លង \`int b = a;\` មិនប៉ះពាល់ \`a\` ឡើយ។
- **Reference Types** (\`string\`, \`object\`, \`class\`, \`array\`, \`interface\`, \`delegate\`)៖ ផ្ទុក Reference ទៅ Object—ការចម្លង \`p2 = p1\` ចែករំលែក Object ដូចគ្នា *(ទីតាំង Stack/Heap ពិតប្រាកដអាស្រ័យលើបរិបទ Runtime)*។`,
    },
    [B.ch4And5Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៤–៥៖ const vs readonly និង Value vs Reference Copy',
    },
    [B.ch6And7Heading]: {
      title: 'ជំពូកទី៦ និងទី៧៖ Type Inference (var) និង Operators',
    },
    [B.ch6And7Guide]: {
      title: '៦.១–៧.៦ ច្បាប់ var, Arithmetic, Comparison, Logical, Assignment & Ternary',
      content: `### ជំពូកទី៦៖ \`var\` (Type Inference)
\`var age = 20;\` អោយ Compiler កំណត់ Type ស្វ័យប្រវត្តិ ប៉ុន្តែ **មិនអាចប្តូរប្រភេទទិន្នន័យជាក្រោយបានទេ** (\`number = "Hello";\` នឹង Error)។

### ជំពូកទី៧៖ Operators ក្នុង C#
| ប្រភេទ | Operators | ចំណាំ |
|---|---|---|
| **Arithmetic** | \`+\`, \`-\`, \`*\`, \`/\`, \`%\` | ចែកចំនួនគត់បានចំនួនគត់ (\`10 / 3 == 3\`) |
| **Comparison** | \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\` | លទ្ធផលជា \`True\` / \`False\` |
| **Logical** | \`&&\` (AND), \`||\` (OR), \`!\` (NOT) | ភ្ជាប់ឬបញ្ច្រាសលក្ខខណ្ឌ |
| **Assignment** | \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\` | កំណត់ និងកែតម្លៃរហ័ស |
| **Inc / Dec** | \`x++\`, \`x--\` | បង្កើន ឬបន្ថយ ១ |
| **Ternary** | \`cond ? trueVal : falseVal\` | \`age >= 18 ? "Adult" : "Minor"\` |`,
    },
    [B.ch8Heading]: {
      title: 'ជំពូកទី៨៖ Control Flow (if/else-if, switch Statement & Switch Expression)',
    },
    [B.ch8Guide]: {
      title: '៨.១–៨.៥ ការត្រួតពិនិត្យលក្ខខណ្ឌ និង Switch Expression ទំនើប',
      content: `- **\`if\` / \`if-else\` / \`else-if\`៖** ជ្រើសរើសផ្លូវប្រតិបត្តិតាមលក្ខខណ្ឌ (ដូចជាវាយតម្លៃពិន្ទុ Grade A–F)។
- **\`switch\` Statement៖** ពិនិត្យ \`case\` នីមួយៗជាមួយ \`break;\` និង \`default:\`។
- **\`switch\` Expression៖** សរសេរខ្លីស្អាតដោយប្រើ \`=>\` និង \`_\` សម្រាប់លំនាំដើម។`,
    },
    [B.ch6To8Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៦–៨៖ var, Ternary, Grading និង Switch Expression',
    },
    [B.ch9And10Heading]: {
      title: 'ជំពូកទី៩ និងទី១០៖ Loops (for, while, do-while, foreach) និង Methods',
    },
    [B.ch9And10Guide]: {
      title: '៩.១–១០.៤ ការធ្វើដដែលៗ break/continue និង Method Overloading',
      content: `### ជំពូកទី៩៖ Loops
- **\`for\`៖** ប្រើពេលដឹងចំនួនដង (មាន Initialization, Condition, Iteration)។
- **\`while\` / \`do-while\`៖** \`while\` ពិនិត្យមុន, \`do-while\` រត់យ៉ាងហោចណាស់ ១ ដងមុនពិនិត្យ។
- **\`foreach\`៖** ដើរកាត់គ្រប់ធាតុក្នុង Collection (\`names\`)។
- **\`break\`** បញ្ឈប់ Loop ទាំងស្រុង; **\`continue\`** រំលងជុំបច្ចុប្បន្ន។

### ជំពូកទី១០៖ Methods និង Overloading
- បំបែកការងារជា Method (\`static int Add(int a, int b)\`) ជួយប្រើឡើងវិញ និងងាយថែទាំ។
- **Method Overloading៖** បង្កើត Method ឈ្មោះដូចគ្នាតែមាន **Parameters ខុសគ្នា** (មិនអាចខុសតែ Return Type មួយមុខបានទេ)។`,
    },
    [B.ch9And10Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៩–១០៖ foreach, break/continue និង Method Overloading',
    },
    [B.ch11Heading]: {
      title: 'ជំពូកទី១១៖ Object-Oriented Programming (OOP) និង Interface',
    },
    [B.ch11Part1Guide]: {
      title: '១១.១–១១.៤ Class, Object, Constructor និង Encapsulation',
      content: `- **Class (គំរូ Blueprint)៖** កំណត់ Fields, Properties, Methods, Constructors និង Events (\`Student\`)។
- **Object (\`new Student()\`)៖** វត្ថុពិតដែលបង្កើតចេញពី Class។
- **Constructor៖** មុខងារពិសេសឈ្មោះដូច Class គ្មាន Return Type សម្រាប់កំណត់តម្លៃដំបូង។
- **Encapsulation៖** ការពារទិន្នន័យសម្ងាត់ដោយ \`private\` (ដូច \`private decimal balance;\`) ហើយអោយចូលប្រើតាម \`Deposit()\` និង \`GetBalance()\`។`,
    },
    [B.ch11Part2Guide]: {
      title: '១១.៥–១១.៨ Inheritance, Polymorphism, Abstraction និង Interface',
      content: `- **Inheritance (\`Dog : Animal\`)៖** ទទួលមរតកសមាជិកពី Base Class។
- **Polymorphism (\`virtual\` / \`override\`)៖** \`animal.Sound()\` បញ្ចេញសម្លេងតាមប្រភេទ Object ពិតប្រាកដ (\`Woof!\` ឬ \`Meow!\`)។
- **Abstraction (\`abstract class Shape\`)៖** មិនអាចបង្កើត Object ផ្ទាល់បានទេ តែជាគំរូអោយ \`Circle\` អនុវត្ត \`GetArea()\`។
- **Interface (\`interface IPayment\`)៖** កិច្ចសន្យា Contract ដែលជួយអោយប្រព័ន្ធបត់បែន និងងាយស្រួល Test។`,
    },
    [B.ch11Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១១៖ OOP ពេញលេញ (Encapsulation, Polymorphism, Abstract & Interface)',
    },
    [B.ch12And13Heading]: {
      title: 'ជំពូកទី១២ និងទី១៣៖ Access Modifiers និង Properties (get / set)',
    },
    [B.ch12And13Guide]: {
      title: '១២.១–១៣.៤ សិទ្ធិចូលប្រើទាំង ៦, Validation Property និង Auto-Properties',
      content: `### ជំពូកទី១២៖ Access Modifiers
| Modifier | អត្ថន័យ |
|---|---|
| \`public\` | ចូលប្រើពីគ្រប់ទីកន្លែងដែលមើលឃើញ |
| \`private\` | ចូលប្រើតែក្នុង Type ដើមប៉ុណ្ណោះ |
| \`protected\` | ក្នុង Type ដើម និង Derived Types |
| \`internal\` | ក្នុង Assembly ដូចគ្នា |
| \`protected internal\` | ក្នុង Assembly ដូចគ្នា ឬ Derived Type ផ្សេង Assembly |
| \`private protected\` | Derived Type ក្នុង Assembly ដូចគ្នាប៉ុណ្ណោះ |

### ជំពូកទី១៣៖ Fields vs Properties
- **Field** រក្សាទិន្នន័យផ្ទៃក្នុង; **Property (\`get/set\`)** ត្រួតពិនិត្យតម្លៃ \`value\` មុនកំណត់ (\`if (value >= 0)\`)។
- **Auto-Implemented Properties៖** \`public string Name { get; set; }\` ឬ \`public int Age { get; private set; }\`។`,
    },
    [B.ch14Heading]: {
      title: 'ជំពូកទី១៤៖ Arrays និង Collections (List, Dictionary, HashSet, Queue, Stack)',
    },
    [B.ch14Guide]: {
      title: '១៤.១–១៤.៦ ការប្រៀបធៀប Collections ក្នុង .NET',
      content: `| Collection | លក្ខណៈពិសេស |
|---|---|
| **\`Array\` (\`T[]\`)** | ទំហំថេរ, Index ចាប់ពី \`0\`, មាន \`.Length\` |
| **\`List<T>\`** | អាចបន្ថែម និងលុបធាតុដោយសេរី |
| **\`Dictionary<K, V>\`** | រក្សាទុកជាគូ Key-Value លឿន |
| **\`HashSet<T>\`** | មិនអនុញ្ញាតអោយមានតម្លៃស្ទួនគ្នា |
| **\`Queue<T>\`** | **FIFO** (ចូលមុន ចេញមុន) |
| **\`Stack<T>\`** | **LIFO** (ចូលក្រោយ ចេញមុន) |`,
    },
    [B.ch14Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៤៖ Array, List<string>, Dictionary និង HashSet',
    },
    [B.ch15And16Heading]: {
      title: 'ជំពូកទី១៥ និងទី១៦៖ Exception Handling និង Memory Management (GC)',
    },
    [B.ch15And16Guide]: {
      title: '១៥.១–១៦.៤ try/catch/finally/throw, GC Generations និង IDisposable/using',
      content: `### ជំពូកទី១៥៖ Exception Handling
គ្រប់គ្រងកំហុសពេលដំណើរការ (ចែកនឹង ០, Index ខុស, គ្មាន File, ទិន្នន័យខុស, បញ្ហា DB) តាម \`try\` / \`catch\` / \`finally\` និងបង្កើត Error ដោយ \`throw new ArgumentException(...)\`។

### ជំពូកទី១៦៖ Garbage Collection & \`IDisposable\`
- **Garbage Collection (GC)៖** សម្អាត Object ដែលគ្មាន Reference ដោយស្វ័យប្រវត្តិ (ប៉ុន្តែពេលវេលាដំណើរការមិនអាចកំណត់ជាក់លាក់ភ្លាមៗទេ)។
- **Generations៖** **Gen 0** (Object ទើបបង្កើត), **Gen 1** (រស់រានពី GC មុន), **Gen 2** (អាយុកាលយូរ)។
- **External Resources (\`IDisposable\` & \`using\`)៖** សម្រាប់ File, Database និង Network គួរប្រើ \`using (...)\` ដើម្បីហៅ \`Dispose()\` បិទភ្លាមពេលចាកចេញពីប្លុក។`,
    },
    [B.ch15And16Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៥–១៦៖ try/catch/finally, throw និង using StreamWriter',
    },
    [B.ch17And18Heading]: {
      title: 'ជំពូកទី១៧ និងទី១៨៖ String Manipulation (Immutable) និង Generics',
    },
    [B.ch17And18Guide]: {
      title: '១៧.១–១៨.៤ លក្ខណៈ Immutable នៃ String និង Generics (<T> Constraints)',
      content: `### ជំពូកទី១៧៖ String & Manipulation
ភ្ជាប់ String ដោយ \`+\` ឬ \`$"{name} is {age}"\` Interpolation។ Methods សំខាន់ៗ៖ \`Length\`, \`ToUpper()\`, \`ToLower()\`, \`Contains()\`, \`Replace()\`, \`Substring()\`, \`Trim()\`, \`Split()\`។ ដោយសារ String ជា **Immutable** ដូច្នេះ \`Replace()\` បង្កើត String ថ្មីត្រឡប់មកវិញ។

### ជំពូកទី១៨៖ Generics (\`<T>\`)
បង្កើន **Code Reusability**, **Type Safety**, **Performance** និង **Maintainability**៖
- Generic Method: \`Display<T>(T value)\`
- Generic Class: \`Box<T>\`
- Generic Constraint: \`class Repository<T> where T : class\` កំណត់អោយ \`T\` ត្រូវតែជា Reference Type។`,
    },
    [B.ch17And18Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៧–១៨៖ String Interpolation, Immutable Replace និង Generic Box<T>',
    },
    [B.ch19And20Heading]: {
      title: 'ជំពូកទី១៩ និងទី២០៖ LINQ, Lambda Expressions និង Delegates (Func/Action)',
    },
    [B.ch19And20Guide]: {
      title: '១៩.១–២០.៣ Where/Select/OrderBy/FirstOrDefault (Deferred Execution) & Action/Func',
      content: `### ជំពូកទី១៩៖ LINQ (Language Integrated Query)
ប្រើ Syntax C# សម្រាប់ Arrays, Lists, Collections, Database និង XML៖ \`Where\` (ច្រោះ), \`Select\` (បម្លែង), \`OrderBy\` (តម្រៀប), \`FirstOrDefault\` (យកធាតុដំបូង ឬ Default)។ **ចំណាំ៖** LINQ ប្រើ **Deferred Execution** ដែលដំណើរការពិតប្រាកដពេល Enumerate ទិន្នន័យ។

### ជំពូកទី២០៖ Lambda Expressions & Delegates
- **Lambda៖** \`(parameters) => expression\` (ឧ. \`x => x * x\`)។
- **Delegates៖** ផ្ទុក Reference ទៅ Method (\`delegate void MessageHandler(string msg)\`), រួមទាំង \`Action<T>\` (មិនត្រឡប់តម្លៃ) និង \`Func<T1, T2, TResult>\` (ត្រឡប់តម្លៃ)។`,
    },
    [B.ch19And20Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៩–២០៖ LINQ Pipeline, Action និង Func Lambdas',
    },
    [B.ch21To23Heading]: {
      title: 'ជំពូកទី២១, ២២ និង២៣៖ Async/Await, Namespaces/Assemblies & Struct/Enum/Record',
    },
    [B.ch21To23Guide]: {
      title: '២១.១–២៣.៣ ការងារអសមកាល (Task), .dll/.exe និង Value Equality នៃ Record',
      content: `### ជំពូកទី២១៖ Asynchronous Programming (\`async\` / \`await\`)
អនុញ្ញាតអោយរង់ចាំការទាញទិន្នន័យ Web API, File ឬ Database តាម \`await Task.Delay(...)\` **ដោយមិន Block Thread** (មិនមែនបង្កើត Thread ថ្មីរាល់ដងឡើយ)។

### ជំពូកទី២២៖ Namespaces & Assemblies
- **\`namespace\`** រៀបចំប្រភេទជាក្រុមការពារការជាន់ឈ្មោះ។
- **Assembly (\`.dll\` / \`.exe\`)** ផ្ទុក IL Code, Metadata, Resources និង Assembly Manifest។

### ជំពូកទី២៣៖ \`struct\`, \`enum\` & \`record\`
- **\`struct\`:** User-Defined Value Type ទំហំតូច; **\`enum\`:** តម្លៃ Constant មានឈ្មោះ; **\`record\`:** Data Model ដែលមាន **Value-Based Equality** (\`p1 == p2\` ចេញ \`True\`)។`,
    },
    [B.ch21To23Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី២១–២៣៖ async Task, enum Status និង record Person',
    },
    [B.ch24To27Heading]: {
      title: 'ជំពូកទី២៤, ២៥, ២៦ និង២៧៖ Nullability, File I/O, NuGet & .NET CLI',
    },
    [B.ch24To27Guide]: {
      title: '២៤.១–២៧.៦ សុវត្ថិភាព Null, System.IO, NuGet និងពាក្យបញ្ជា dotnet CLI',
      content: `### ជំពូកទី២៤៖ Nullable Types & Null Safety
\`int? age = null;\`, \`??\` (Null-Coalescing \`name ?? "Unknown"\`), \`?.\` (Null-Conditional \`name?.Length\`) និង \`#nullable enable\` បែងចែក \`string\` (មិនមែន Null) ទល់នឹង \`string?\` ជួយកាត់បន្ថយ \`NullReferenceException\`។

### ជំពូកទី២៥៖ File Handling (\`System.IO\`)
\`File.WriteAllText()\`, \`File.ReadAllText()\`, \`File.AppendAllText()\`, \`File.Exists()\`។

### ជំពូកទី២៦៖ NuGet Package Manager
បន្ថែម Library (EF Core, Newtonsoft.Json, Serilog, AutoMapper) ដោយ \`dotnet add package Newtonsoft.Json\`។

### ជំពូកទី២៧៖ .NET CLI Workflow
\`dotnet new console -n MyFirstApp\` → \`cd MyFirstApp\` → \`dotnet run\` / \`dotnet build\` / \`dotnet build -c Release\` / \`dotnet publish -c Release\`។`,
    },
    [B.ch28And29Heading]: {
      title: 'ជំពូកទី២៨ និងទី២៩៖ គោលការណ៍កូដស្អាត (DRY, KISS, YAGNI, SOLID) និងប្រភេទកំហុស',
    },
    [B.ch28And29Guide]: {
      title: '២៨.១–២៩.៣ គោលការណ៍ស្ថាបត្យកម្ម SOLID និង Syntax / Runtime / Logical Errors',
      content: `### ជំពូកទី២៨៖ គោលការណ៍សំខាន់ៗសម្រាប់កូដគុណភាព
- **DRY:** កុំសរសេរកូដដដែលៗ; **KISS:** រក្សាភាពសាមញ្ញ; **YAGNI:** កុំបង្កើតអ្វីដែលមិនទាន់ត្រូវការ។
- **SOLID ទាំង ៥៖** **S** Single Responsibility · **O** Open/Closed · **L** Liskov Substitution · **I** Interface Segregation · **D** Dependency Inversion (ពឹងផ្អែកលើ Abstraction)។

### ជំពូកទី២៩៖ ប្រភេទកំហុសទាំង ៣
១. **Syntax Error:** ខ្វះ \`;\` ឬខុសវេយ្យាករណ៍ · ២. **Runtime Error:** ចែកនឹង ០ (\`10 / 0\`) · ៣. **Logical Error:** កូដរត់បានតែគណនាខុស (\`width + height\` ជំនួស \`width * height\`)។`,
    },
    [B.ch30Heading]: {
      title: 'ជំពូកទី៣០៖ គម្រោងអនុវត្តជាក់ស្តែង — Student Management System',
    },
    [B.ch30ProjectCode]: {
      title: 'គម្រោងជំពូកទី៣០៖ កូដពេញលេញ Student Management System (OOP + List + LINQ)',
    },
    [B.ch30And31Practice]: {
      title: 'ជំពូកទី៣០–៣១៖ តារាងគោលការណ៍ក្នុងគម្រោង, សំណួរទ្រឹស្តី ២០ និងលំហាត់ ១០',
      content: `### គោលការណ៍ប្រើក្នុងជំពូកទី៣០
| គោលការណ៍ | ការប្រើប្រាស់ | គោលការណ៍ | ការប្រើប្រាស់ |
|---|---|---|---|
| **Class & Object** | \`Student\` & \`StudentManager\` | **List & LINQ** | \`List<Student>\`, \`FirstOrDefault\`, \`Average\` |
| **Properties & Encapsulation** | \`Id/Name/Score\`; \`private students\` | **Loop & Nullable** | \`foreach\`; \`Student?\` |

### ជំពូកទី៣១ ផ្នែកទី១ — សំណួរទ្រឹស្តីទាំង ២០
១. តើ C# ជាអ្វី? · ២. តួនាទី .NET? · ៣. CLR? · ៤. IL? · ៥. Variable? · ៦. Constant? · ៧. Value vs Reference Type? · ៨. Class vs Object? · ៩. គោលការណ៍ OOP? · ១០. Encapsulation? · ១១. Inheritance? · ១២. Polymorphism? · ១៣. Interface? · ១៤. Garbage Collection? · ១៥. LINQ? · ១៦. Generics? · ១៧. Async/Await? · ១៨. Exception Handling? · ១៩. Array vs List? · ២០. គោលការណ៍ SOLID?

### ជំពូកទី៣១ ផ្នែកទី២ — លំហាត់សរសេរកូដទាំង ១០
១. គណនាផលបូក · ២. លេខគូ/សេស · ៣. ពិនិត្យអាយុ >= 18 · ៤. មធ្យមភាគ Array ៥ ធាតុ · ៥. លេខធំបំផុតក្នុង Array · ៦. Class \`Student\` · ៧. Encapsulated \`BankAccount\` (\`Deposit/Withdraw/GetBalance\`) · ៨. Product Management (List & LINQ) · ៩. Calculator (\`Methods\` + \`switch\`) · ១០. Login System។`,
    },
    [B.exercise]: {
      title: 'លំហាត់ស្ថាបត្យកម្ម C# & .NET៖ Record, LINQ Aggregation & Null Safety',
      content:
        'ពិនិត្យ និងកែសម្រួលកូដ C# ខាងក្រោមដែលរួមបញ្ចូល `record`, `List<T>`, LINQ `OrderByDescending` / `Average` និង `??` (អាចដំណើរការលើម៉ាស៊ីនផ្ទាល់ដោយ `dotnet run`)។',
    },
    [B.quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹងស្ថាបត្យកម្ម C# និង .NET',
      questions: [
        {
          question: 'តើលំដាប់ណាបង្ហាញពីការដំណើរការកូដ C# នៅលើ .NET បានត្រឹមត្រូវ?',
          options: [
            'C# Source -> Roslyn Compiler -> IL -> CLR & JIT -> Machine Code',
            'C# Source -> Browser DOM -> V8 Engine -> SQL',
            'C# Source -> Direct Assembly -> Bash -> Kernel',
            'C# Source -> Python Bytecode -> CLR -> IL',
          ],
          correctIndex: 0,
          explanation: 'Roslyn បកប្រែ C# ទៅជា IL រួច CLR JIT (ឬ AOT) បម្លែងជា Machine Code។',
        },
        {
          question: 'តើ const និង readonly ខុសគ្នាដូចម្តេចក្នុង C#?',
          options: [
            'const កំណត់តម្លៃនៅ Compile-Time; readonly អាចកំណត់ក្នុង Constructor នៅ Runtime',
            'readonly អាចកែប្រែពីគ្រប់ Method ខាងក្រៅបានគ្រប់ពេល',
            'const ប្រើបានតែជាមួយ Reference Types ដូច List<T>',
            'គ្មានភាពខុសគ្នារវាង const និង readonly ទេ',
          ],
          correctIndex: 0,
          explanation: 'const ជា Compile-Time Constant រីឯ readonly អាចកំណត់តម្លៃពេលប្រកាស ឬក្នុង Constructor។',
        },
        {
          question: 'តើគោលការណ៍ SOLID ណាដែលតម្រូវអោយ Module កម្រិតខ្ពស់ពឹងផ្អែកលើ Abstraction ជាជាង Module កម្រិតទាបផ្ទាល់?',
          options: [
            'Dependency Inversion Principle (D)',
            'Single Responsibility Principle (S)',
            'Liskov Substitution Principle (L)',
            'Interface Segregation Principle (I)',
          ],
          correctIndex: 0,
          explanation: 'Dependency Inversion ប្រើ Interfaces/Abstractions ដើម្បីផ្តាច់ការពឹងផ្អែកផ្ទាល់លើថ្នាក់ Concrete។',
        },
        {
          question: 'ហេតុអ្វីយើងគួរប្រើប្លុក using ជាមួយ StreamWriter ឬ Database Connection?',
          options: [
            'ដោយសារ GC មិនធានាពេលវេលាបិទភ្លាមៗ ដូច្នេះ using ហៅ Dispose() ស្វ័យប្រវត្តិពេលចាកចេញ',
            'using បម្លែង Class ទៅជា Value Type',
            'using ការពារ Syntax Error ទាំងអស់',
            'using ជំនួស try/catch ទាំងស្រុង',
          ],
          correctIndex: 0,
          explanation: 'IDisposable និង using ធានាការបិទ Resource ខាងក្រៅភ្លាមៗដោយសុវត្ថិភាព។',
        },
        {
          question: 'តើលក្ខណៈអ្វីពិតចំពោះ LINQ ដូចជា Where() និង Select()?',
          options: [
            'ប្រើ Deferred Execution ដែលគណនានៅពេល Enumerate ទិន្នន័យ',
            'រត់តែលើ Remote SQL Server ប៉ុណ្ណោះ',
            'កែប្រែ Array ដើមដោយផ្ទាល់',
            'តម្រូវអោយដាក់ async/await គ្រប់ពេល',
          ],
          correctIndex: 0,
          explanation: 'LINQ Operators ដូច Where និង Select ប្រើ Deferred Execution រហូតដល់ពេល Enumerate (foreach, ToList, Average)។',
        },
      ],
    },
    [B.ch32Conclusion]: {
      title: 'ជំពូកទី៣២៖ ផែនទីចំណេះដឹង ១៨ ជំហាន គន្លឹះទាំង ៨ និងឯកសារ Microsoft',
      content: `### ៣២.១ ផែនទីចំណេះដឹង C# ទាំង ១៨ លំដាប់
| ល.រ | ប្រធានបទ | គោលដៅ | ល.រ | ប្រធានបទ | គោលដៅ |
|---|---|---|---|---|---|
| ១ | C# Fundamentals | មូលដ្ឋានភាសា & .NET | ១០ | Memory Mgmt | GC & \`using\` |
| ២ | Variables & Types | Value vs Reference | ១១ | Generics | កូដប្រើឡើងវិញមាន Type-Safe |
| ៣ | Operators | គណនា & ប្រៀបធៀប | ១២ | LINQ | ស្វែងរក & គ្រប់គ្រងទិន្នន័យ |
| ៤ | Control Flow | \`if\`, \`switch\` expressions | ១៣ | Delegates & Lambda | \`Func\`, \`Action\`, \`=>\` |
| ៥ | Loops | \`for\`, \`while\`, \`foreach\` | ១៤ | Async/Await | ការងារអសមកាល \`Task\` |
| ៦ | Methods | របៀបរៀបរយ & Overloading | ១៥ | File Handling | \`System.IO.File\` |
| ៧ | OOP | គោលការណ៍ ៤ & Interfaces | ១៦ | NuGet | គ្រប់គ្រង Libraries |
| ៨ | Collections | \`List\`, \`Dictionary\`, \`HashSet\` | ១៧ | SOLID | រចនាកម្មវិធីគុណភាពខ្ពស់ |
| ៩ | Exceptions | \`try/catch/finally/throw\` | ១៨ | Practical Projects | អនុវត្តគម្រោងជាក់ស្តែង |

### ៣២.២ គន្លឹះទាំង ៨ និងឯកសារយោង Microsoft
ចងចាំ៖ C# ជា **Strongly Typed Language**; **OOP** ជាឆ្អឹងខ្នងរចនាសម្ព័ន្ធ; **.NET** ផ្តល់ CLR/BCL; **GC** សម្អាត Memory ខណៈ \`IDisposable\` បិទ Resource; **Generics & LINQ** បង្កើនភាពបត់បែន; **Async/Await** មិន Block Thread; **SOLID & Clean Code** រក្សាគុណភាព; និងការអនុវត្តគម្រោងពិតប្រាកដពង្រឹងជំនាញ។
**ឯកសារផ្លូវការ Microsoft៖** C# Documentation · .NET Documentation · C# Language Reference · C# Programming Guide · .NET API Browser។`,
    },
  },
};
