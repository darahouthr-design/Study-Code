import type { Lesson } from '../types/academy';

const B = {
  overview: 'lesson-course-dart-mastery-1-b01',
  ch1To3Heading: 'lesson-course-dart-mastery-1-b02',
  ch1To3Guide: 'lesson-course-dart-mastery-1-b03',
  ch1To3Code: 'lesson-course-dart-mastery-1-b04',
  ch4And5Heading: 'lesson-course-dart-mastery-1-b05',
  ch4And5Guide: 'lesson-course-dart-mastery-1-b06',
  ch4And5Code: 'lesson-course-dart-mastery-1-b07',
  ch6And7Heading: 'lesson-course-dart-mastery-1-b08',
  ch6And7Guide: 'lesson-course-dart-mastery-1-b09',
  ch6And7Code: 'lesson-course-dart-mastery-1-b10',
  ch8Heading: 'lesson-course-dart-mastery-1-b11',
  ch8Guide: 'lesson-course-dart-mastery-1-b12',
  ch8Code: 'lesson-course-dart-mastery-1-b13',
  ch9And10Heading: 'lesson-course-dart-mastery-1-b14',
  ch9And10Guide: 'lesson-course-dart-mastery-1-b15',
  ch9And10Code: 'lesson-course-dart-mastery-1-b16',
  ch11And12Heading: 'lesson-course-dart-mastery-1-b17',
  ch11And12Guide: 'lesson-course-dart-mastery-1-b18',
  ch11And12Code: 'lesson-course-dart-mastery-1-b19',
  ch13To15Heading: 'lesson-course-dart-mastery-1-b20',
  ch13To15Guide: 'lesson-course-dart-mastery-1-b21',
  ch13To15Code: 'lesson-course-dart-mastery-1-b22',
  ch16To19Heading: 'lesson-course-dart-mastery-1-b23',
  ch16To19Guide: 'lesson-course-dart-mastery-1-b24',
  ch16To19Code: 'lesson-course-dart-mastery-1-b25',
  ch20To22Heading: 'lesson-course-dart-mastery-1-b26',
  ch20To22Guide: 'lesson-course-dart-mastery-1-b27',
  ch20To22Code: 'lesson-course-dart-mastery-1-b28',
  ch23To26Heading: 'lesson-course-dart-mastery-1-b29',
  ch23To26Guide: 'lesson-course-dart-mastery-1-b30',
  ch23To26Code: 'lesson-course-dart-mastery-1-b31',
  ch27Heading: 'lesson-course-dart-mastery-1-b32',
  ch27ProjectCode: 'lesson-course-dart-mastery-1-b33',
  ch28To30Practice: 'lesson-course-dart-mastery-1-b34',
  exercise: 'lesson-course-dart-mastery-1-b35',
  quiz: 'lesson-course-dart-mastery-1-b36',
} as const;

export const DART_CORE_LESSON: Lesson = {
  id: 'lesson-course-dart-mastery-1',
  courseId: 'course-dart-mastery',
  orderIndex: 1,
  title: 'Dart 3 Complete Curriculum: Foundations to Clean Architecture (30 Chapters)',
  description:
    'Complete 30-chapter Dart 3 guide: Dart SDK & CLI, Syntax, Variables (var/dynamic/final/const), Data Types & String Interpolation, Operators, Control Flow, Functions, Full OOP (Encapsulation/Inheritance/Polymorphism/Abstraction/Mixins), Sound Null Safety, Collections & Functional Pipelines, Exceptions, Async/Await & Streams, Generics, Records & Pattern Matching, Enhanced Enums & Sealed Classes, Libraries & pubspec.yaml, dart:io & dart:convert JSON, Dart VM JIT/AOT & Isolates, Extensions/Typedef/Cascades, package:test & SOLID, Flutter & Clean Architecture, StudentManager Project, 20 Theory Qs + 10 Exercises.',
  durationMinutes: 180,
  published: true,
  objectives: [
    'Understand Dart 3 execution (Dart VM JIT vs AOT native compilation), Dart SDK CLI commands, and Flutter relationship',
    'Master variables (var, dynamic, final, const), strong type inference, string interpolation, and null-aware operators',
    'Design scalable systems using OOP (classes, named constructors, _ encapsulation, abstract/implements, mixins) and Sound Null Safety',
    'Build asynchronous pipelines with Future, async/await, Future.wait, Stream, async*, yield, and Isolates',
    'Apply Dart 3 modern features: Generics, Records & destructuring, Pattern Matching, Enhanced Enums, Sealed Classes, and Extensions',
    'Implement JSON serialization, file I/O, unit testing (package:test), Clean Architecture, and the StudentManager capstone project',
  ],
  expectedOutput: 'ID: 1 | Dara | Avg: 90.00 | Grade: A',
  commonMistakes: [
    'Confusing var (type fixed at first assignment) with dynamic (type can change dynamically at runtime)',
    'Mutating a List or Object referenced by final—final freezes the variable reference, whereas const creates a compile-time deeply immutable object',
    'Overusing the null assertion operator (!) before validating with != null or ?? fallback, causing runtime null check errors',
    'Neglecting await when calling Future<T> functions, printing "Instance of Future<...>" instead of the resolved value',
    'Forgetting base/sealed/exhaustive switch handling when modeling finite application state transitions',
    'Returning false on delete operations without verifying whether the collection length actually changed',
  ],
  summary:
    'Across all 30 chapters you mastered Dart 3 from SDK fundamentals and null safety through OOP, functional collections, Future/Stream concurrency, Records/Pattern Matching/Sealed classes, JSON/File handling, Isolates, SOLID testing architecture, and the full StudentManager CLI system.',
  blocks: [
    {
      id: B.overview,
      type: 'info',
      title: 'Dart 3 Complete Roadmap (Chapters 1–30) & Live Execution',
      content: `- **30-Chapter Scope:** Covers Chapters 1–30 in complete depth—Dart history & SDK CLI, Syntax & Variables (\`var\`/\`dynamic\`/\`final\`/\`const\`), Data Types & String Interpolation, Operators (\`~/\`, \`?.\`, \`??\`, \`??=\`), Control Flow & Functions, Full OOP (Constructors, \`_\` Encapsulation, \`abstract\`, \`implements\`, \`mixin\`, \`static\`), Sound Null Safety, Collections & Functional Pipelines, Exceptions, Async/Await & Streams, Generics, Records & Pattern Matching, Enhanced Enums & Sealed Classes, Libraries & \`pubspec.yaml\`, \`dart:io\` & \`dart:convert\` JSON, Dart VM JIT/AOT & Isolates, Advanced Extensions/Cascades/Callable classes, Testing & SOLID, Flutter & Clean Architecture, plus the **StudentManager** capstone project, 20 Theory Qs, and 10 Coding Exercises.
- **Live Sandbox & VS Code Workspace:** Every Dart code sample and exercise runs live via **Dart 3 Sandbox VM**, and the **VS Code Workspace** supports multi-file \`.dart\` imports plus terminal commands (\`dart --version\`, \`dart run\`, \`dart analyze\`, \`dart format\`, \`dart pub get\`).`,
    },
    {
      id: B.ch1To3Heading,
      type: 'heading',
      title: 'Chapters 1–3: Introduction, Dart SDK/CLI, Syntax & Variables',
    },
    {
      id: B.ch1To3Guide,
      type: 'paragraph',
      title: '1.1–3.4 Dart History, Dart vs Flutter, SDK CLI & Variable Modifiers',
      content: `### Chapter 1: What Is Dart?
- **Origin:** Created by Google (first unveiled 2011 by Lars Bak & Kasper Lund; Dart 2.0 added strong static typing in 2018; **Dart 3.0** in 2023 brought 100% Sound Null Safety, Records, Patterns, and Sealed Classes).
- **Platforms:** Mobile (Flutter iOS/Android), Web (dart2js / Wasm), Desktop (Windows/macOS/Linux), and Backend CLI/Servers.
- **Dart vs Flutter:** **Dart** is the programming language; **Flutter** is the UI Framework built with Dart.

### Chapter 2: Dart SDK & Essential CLI Commands
- \`dart --version\`: Inspect installed Dart SDK version
- \`dart create my_app\`: Scaffold a standard multi-folder Dart project (\`bin/\`, \`lib/\`, \`test/\`, \`pubspec.yaml\`)
- \`dart run\`: Execute the entry point (\`bin/my_app.dart\`)
- \`dart analyze\` / \`dart format .\`: Run static checks and format code cleanly
- \`dart test\` & \`dart compile exe bin/main.dart\`: Run unit tests or compile native machine executables

### Chapter 3: Program Entry, Comments & Variable Keywords
Every Dart program starts at \`void main()\`. Comments support \`// single-line\`, \`/* multi-line */\`, and \`/// doc comment\`.

| Keyword | Type Fixed? | Reassignable? | Typical Use |
|---|---|---|---|
| \`var\` | Yes (inferred once) | Yes | Local variables where type is clear |
| \`dynamic\` | No (can change) | Yes | Dynamic JSON maps or flexible inputs |
| \`final\` | Optional / Inferred | No (set once at runtime) | API timestamps, \`DateTime.now()\`, config |
| \`const\` | Compile-time constant | No (deeply immutable) | Tax rates, \`pi\`, fixed UI constants |`,
    },
    {
      id: B.ch1To3Code,
      type: 'code',
      title: 'Chapters 1–3 Live Example: Syntax, var vs dynamic, final vs const',
      language: 'dart',
      content: `void main() {
  var language = 'Dart'; // Inferred as String
  int version = 3;
  dynamic payload = 'Initial Text';
  print('$language $version | payload=$payload');

  payload = 2026; // Allowed because payload is dynamic
  final runtimeStamp = DateTime.now().year;
  const double piConst = 3.14159;

  final List<String> modules = ['SDK', 'OOP'];
  modules.add('Null Safety'); // final keeps reference constant, list contents can mutate
  const List<int> fixedIds = [101, 102]; // Deeply immutable

  print('Dynamic reassigned: $payload | Year: $runtimeStamp | Pi: $piConst');
  print('Modules: $modules | Fixed: $fixedIds');
}`,
    },
    {
      id: B.ch4And5Heading,
      type: 'heading',
      title: 'Chapters 4–5: Built-in Data Types, String Interpolation & Operators',
    },
    {
      id: B.ch4And5Guide,
      type: 'paragraph',
      title: '4.1–5.7 Data Types Hierarchy & Dart-Specific Operators',
      content: `### Chapter 4: Core Data Types
- **Numbers:** \`int\` (64-bit integer), \`double\` (64-bit float), and \`num\` (supertype accepting both).
- **Text & Logic:** \`String\` (single \`' '\`, double \`" "\`, or multiline \`''' '''\` with \`$var\` and \`\${expr}\` interpolation) and \`bool\` (\`true\`/\`false\`).
- **Collections:** \`List<T>\` (ordered, duplicates allowed), \`Set<T>\` (unique items), \`Map<K, V>\` (key-value dictionary).
- **Special Types:** \`Runes\` (UTF-32 Unicode code points), \`Symbol\` (\`#mySymbol\`), \`Object\` (root of non-nullable types), and \`Null\`.

### Chapter 5: Important Dart Operators
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\` (returns \`double\`), **\`~/\`** (integer division e.g. \`10 ~/ 3 == 3\`), \`%\` (modulo).
- **Type Test & Cast:** \`is\`, \`is!\`, \`as\`.
- **Null-Aware Operators:** \`?.\` (safe member access), \`??\` (default fallback), \`??=\` (assign only if currently \`null\`), \`!\` (null assertion).
- **Cascade (\`..\`) & Ternary (\`cond ? a : b\`):** Call multiple operations cleanly on the same object.`,
    },
    {
      id: B.ch4And5Code,
      type: 'code',
      title: 'Chapters 4–5 Live Example: Interpolation, Types, ~/ & Null-Aware Operators',
      language: 'dart',
      content: `void main() {
  int a = 17;
  int b = 5;
  print('Division: \${a / b} | Integer Division (~/) = \${a ~/ b} | Rem = \${a % b}');

  Set<String> uniqueTags = {'dart', 'flutter', 'dart'};
  Map<String, int> scores = {'Dara': 92, 'Sokha': 85};
  print('Unique Tags: $uniqueTags | Dara Score: \${scores["Dara"]}');

  String? nickname;
  print('Upper length: \${nickname?.length ?? 0}');
  nickname ??= 'DartCoder';
  print('Resolved nickname: $nickname | is String: \${nickname is String}');
}`,
    },
    {
      id: B.ch6And7Heading,
      type: 'heading',
      title: 'Chapters 6–7: Control Flow, Loops & Dart Functions',
    },
    {
      id: B.ch6And7Guide,
      type: 'paragraph',
      title: '6.1–7.8 Branching, Iteration & Named/Optional/Higher-Order Functions',
      content: `### Chapter 6: Control Flow & Loops
- **Conditionals:** \`if / else if / else\`, ternary \`score >= 50 ? 'Pass' : 'Fail'\`, and \`switch\` statements/expressions (Dart 3 does not require \`break\` on non-empty cases).
- **Loops:** \`for\`, \`for-in\`, \`while\`, \`do-while\`, plus \`break\` and \`continue\`.

### Chapter 7: Functions in Dart
- **Required Positional:** \`int add(int a, int b) => a + b;\`
- **Optional Positional (\`[...]\`):** \`String greet(String name, [String prefix = 'Hello']) => '$prefix, $name';\`
- **Named Parameters (\`{...}\`):** Supports default values and \`required\` enforcement (\`void createUser({required String name, int age = 18})\`).
- **Arrow Syntax (\`=>\`), Anonymous Lambdas, and Higher-Order Functions:** Pass callbacks into \`forEach\`, \`map\`, or custom processors.`,
    },
    {
      id: B.ch6And7Code,
      type: 'code',
      title: 'Chapters 6–7 Live Example: Named Params, Arrow, Loops & Higher-Order Functions',
      language: 'dart',
      content: `int multiply(int x, int y) => x * y;

void createProfile({required String name, int level = 1, String role = 'Student'}) {
  print('Profile: $name | Role: $role | Level: $level');
}

void applyAction(List<int> items, int Function(int) transform) {
  for (var item in items) {
    print('Transformed $item -> \${transform(item)}');
  }
}

void main() {
  createProfile(name: 'Dara', level: 3);
  var day = 3;
  var label = switch (day) {
    1 => 'Monday',
    2 => 'Tuesday',
    3 => 'Wednesday',
    _ => 'Other'
  };
  print('Day label: $label | Product: \${multiply(6, 7)}');
  applyAction([2, 4, 6], (n) => n * n);
}`,
    },
    {
      id: B.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Object-Oriented Programming (OOP) Mastery',
    },
    {
      id: B.ch8Guide,
      type: 'paragraph',
      title: '8.1–8.10 Classes, Constructors, _ Encapsulation, Inheritance, Abstract & Mixins',
      content: `### Core OOP Pillars in Dart
- **Class & Constructors:** Dart omits \`new\` when creating instances (\`Student('Dara', 20)\`), supports \`this.field\` constructor shorthand, **Named Constructors** (\`User.guest()\`), and **Initializer Lists** (\`: assert(...)\`).
- **Encapsulation (\`_\`):** Prefixing a field or method with an underscore (\`_balance\`) makes it **library-private**, paired with \`get balance\` and \`set balance(double v)\` validation.
- **Inheritance & Polymorphism:** Single inheritance via \`extends\`, calling \`super(...)\`, and overriding behavior with \`@override\`.
- **Abstraction & Interfaces:** \`abstract class Shape { double area(); }\` cannot be instantiated directly. Every class also acts as an implicit interface via \`implements\` (single inheritance, multiple interfaces!).
- **Mixins (\`mixin ... with\`):** Share reusable behaviors cleanly without deep inheritance chains (\`class LoggerService with TimestampMixin, AuditMixin\`).
- **\`static\` Members:** Shared class-level constants and utility methods accessed directly via \`ClassName.member\`.`,
    },
    {
      id: B.ch8Code,
      type: 'code',
      title: 'Chapter 8 Live Example: Named Constructor, Encapsulation, Abstract & Mixin',
      language: 'dart',
      content: `mixin LoggerMixin {
  void log(String msg) => print('[LOG] $msg');
}

abstract class Account {
  String get owner;
  double get balance;
  void deposit(double amount);
}

class BankAccount extends Account with LoggerMixin {
  final String owner;
  double _balance;

  BankAccount(this.owner, this._balance);
  BankAccount.empty(this.owner) : _balance = 0;

  @override
  double get balance => _balance;

  @override
  void deposit(double amount) {
    if (amount <= 0) return;
    _balance += amount;
    log('$owner deposited \$$amount -> New Balance: \$$_balance');
  }
}

void main() {
  var acc = BankAccount.empty('Dara')
    ..deposit(150)
    ..deposit(50);
  print('Final balance for \${acc.owner}: \$\${acc.balance}');
}`,
    },
    {
      id: B.ch9And10Heading,
      type: 'heading',
      title: 'Chapters 9–10: Sound Null Safety & Functional Collections',
    },
    {
      id: B.ch9And10Guide,
      type: 'paragraph',
      title: '9.1–10.4 Nullable Types (?, ??, !, late) & map/where/reduce/Collection-if',
      content: `### Chapter 9: Sound Null Safety
In Dart 3, variables are **Non-Nullable by default** (\`String name = 'Dara';\` cannot be \`null\`). Append \`?\` (\`String? email\`) to allow \`null\`. Handle safely via \`??\` default fallback, \`?.\` safe property access, or \`late\` for non-null variables initialized after construction. Avoid unsafe \`!\` unless nullability is guaranteed.

### Chapter 10: Collections & Functional Operations
- **Higher-Order Transformations:** \`map()\` (transform each element), \`where()\` (filter elements), \`reduce()\` / \`fold()\` (aggregate into a single result), \`any()\` / \`every()\`.
- **Collection \`if\` & Collection \`for\`:** Build conditional or looped list/map literals declaratively inside \`[ ... ]\`.
- **Spread Operators:** \`...list\` inserts elements inline; \`...?nullableList\` safely spreads only if non-null.`,
    },
    {
      id: B.ch9And10Code,
      type: 'code',
      title: 'Chapters 9–10 Live Example: Null Safety, Pipelines, Collection-if & Spread',
      language: 'dart',
      content: `void main() {
  String? promoCode;
  List<String>? extraItems;

  var cart = [
    'Dart Handbook',
    'Flutter Kit',
    if (promoCode != null) 'Bonus Sticker',
    ...?extraItems,
  ];
  print('Cart: $cart');

  List<int> prices = [12, 25, 8, 40, 15];
  var highPrices = prices.where((p) => p >= 15).map((p) => p * 2).toList();
  var total = prices.fold(0, (acc, p) => acc + p);
  print('Doubled >=15: $highPrices | Total: \$$total');
}`,
    },
    {
      id: B.ch11And12Heading,
      type: 'heading',
      title: 'Chapters 11–12: Exception Handling & Asynchronous Dart (Future & Stream)',
    },
    {
      id: B.ch11And12Guide,
      type: 'paragraph',
      title: '11.1–12.6 try/on/catch/finally, Custom Exceptions, Future.wait & async* Streams',
      content: `### Chapter 11: Exception Handling
- Use \`on SpecificException catch (e)\` when matching specific error types (\`FormatException\`, \`RangeError\`, or custom \`implements Exception\`), general \`catch (e, stackTrace)\` for unexpected faults, and \`finally\` for guaranteed cleanup.

### Chapter 12: Asynchronous Programming
- **\`Future<T>\`:** Represents a single asynchronous value resolving later (Uncompleted -> Completed with data or error). Read with \`await\` inside \`async\` functions, or run multiple tasks concurrently via \`await Future.wait([...])\`.
- **\`Stream<T>\`:** Delivers a continuous sequence of asynchronous events over time using \`async*\`, \`yield\`, and \`await for (var item in stream)\`.`,
    },
    {
      id: B.ch11And12Code,
      type: 'code',
      title: 'Chapters 11–12 Live Example: on FormatException, Future.wait & Stream async*',
      language: 'dart',
      content: `class ValidationException implements Exception {
  final String message;
  ValidationException(this.message);
  @override
  String toString() => 'ValidationException: $message';
}

Future<String> fetchService(String name) async {
  await Future.delayed(Duration(milliseconds: 20));
  return '$name OK';
}

Stream<int> countdown(int from) async* {
  for (var i = from; i >= 1; i--) {
    await Future.delayed(Duration(milliseconds: 10));
    yield i;
  }
}

Future<void> main() async {
  try {
    int.parse('not-a-number');
  } on FormatException catch (e) {
    print('Caught format error safely');
  } finally {
    print('Cleanup complete');
  }

  var results = await Future.wait([fetchService('Auth'), fetchService('Courses')]);
  print('Services: $results');

  var ticks = <int>[];
  await for (var t in countdown(3)) {
    ticks.add(t);
  }
  print('Countdown ticks: $ticks');
}`,
    },
    {
      id: B.ch13To15Heading,
      type: 'heading',
      title: 'Chapters 13–15: Generics, Records, Pattern Matching & Sealed Classes',
    },
    {
      id: B.ch13To15Guide,
      type: 'paragraph',
      title: '13.1–15.4 Type Bounds <T extends num>, Records Destructuring & Exhaustive Switches',
      content: `### Chapter 13: Generics
Write reusable, compile-time type-safe classes and functions (\`class Box<T>\`, \`T firstOrNull<T>(List<T> items)\`) and constrain accepted types with \`<T extends num>\`.

### Chapter 14: Dart 3 Records & Pattern Matching
- **Records:** Lightweight anonymous fixed-size value tuples with positional (\`(int, String)\`) or named fields (\`({String name, int score})\`) supporting clean destructuring (\`var (lat, lng) = location;\`).
- **Pattern Matching:** Concise \`switch\` expressions supporting relational patterns (\`>= 90 => 'A'\`) and object/record matching.

### Chapter 15: Enhanced Enums & Sealed Classes
- **Enhanced Enums:** Enums can declare \`final\` fields, \`const\` constructors, and methods (\`enum UserRole { admin('Full Access'), student('Learner') ... }\`).
- **\`sealed class\`:** Restricts subtypes to the same library so the compiler guarantees **exhaustive** \`switch\` coverage with zero missing states.`,
    },
    {
      id: B.ch13To15Code,
      type: 'code',
      title: 'Chapters 13–15 Live Example: Generics, Records, Enhanced Enum & Sealed Class',
      language: 'dart',
      content: `class MetricBox<T extends num> {
  final T value;
  MetricBox(this.value);
  double doubled() => value.toDouble() * 2;
}

enum UserRole {
  admin('Full Access'),
  student('Read & Practice');

  final String label;
  const UserRole(this.label);
}

sealed class ApiState {}
class Loaded extends ApiState {
  final String data;
  Loaded(this.data);
}
class Failed extends ApiState {
  final String reason;
  Failed(this.reason);
}

(String, int) topLearner() => ('Dara', 96);

void main() {
  var box = MetricBox<int>(21);
  var (student, score) = topLearner();
  print('Metric doubled: \${box.doubled()} | Top: $student ($score)');
  print('Role label: \${UserRole.admin.label}');

  ApiState state = Loaded('30 Dart Chapters Ready');
  var statusText = switch (state) {
    Loaded s => 'Success: \${s.data}',
    Failed f => 'Error: \${f.reason}',
  };
  print(statusText);
}`,
    },
    {
      id: B.ch16To19Heading,
      type: 'heading',
      title: 'Chapters 16–19: Libraries, Packages, File I/O & JSON Serialization',
    },
    {
      id: B.ch16To19Guide,
      type: 'paragraph',
      title: '16.1–19.4 Imports (as/show/hide), pubspec.yaml, dart:io & dart:convert',
      content: `### Chapter 16: Libraries & Visibility
Import core libraries (\`import 'dart:math' as math;\`), third-party packages (\`package:http/http.dart\`), or relative files using \`show\` / \`hide\` to control namespace exposure and \`export\` for barrel files.

### Chapter 17: Package Management (\`pubspec.yaml\`)
Configure SDK constraints and dependencies (\`http\`, \`intl\`, \`provider\`, \`bloc\`) in \`pubspec.yaml\`, and resolve them via \`dart pub get\` or \`dart pub upgrade\`.

### Chapters 18 & 19: File I/O (\`dart:io\`) & JSON (\`dart:convert\`)
Persist files with \`File('notes.txt').writeAsStringSync(...)\` / \`readAsStringSync()\`, and parse REST API payloads cleanly with \`jsonDecode()\` / \`jsonEncode()\` mapped through typed \`fromJson()\` & \`toJson()\` model methods.`,
    },
    {
      id: B.ch16To19Code,
      type: 'code',
      title: 'Chapters 16–19 Live Example: dart:math, dart:convert JSON Model & dart:io File',
      language: 'dart',
      content: `import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;

class CourseDto {
  final int id;
  final String title;

  CourseDto({required this.id, required this.title});

  factory CourseDto.fromJson(Map<String, dynamic> json) {
    return CourseDto(id: json['id'] as int, title: json['title'] as String);
  }

  Map<String, dynamic> toJson() => {'id': id, 'title': title};
}

void main() {
  var raw = '{"id": 30, "title": "Dart 3 Clean Architecture"}';
  var dto = CourseDto.fromJson(jsonDecode(raw));
  print('Parsed: \${dto.id} - \${dto.title}');
  print('Encoded: \${jsonEncode(dto.toJson())}');

  var file = File('summary.txt');
  file.writeAsStringSync('Radius area: \${(math.pi * math.pow(3, 2)).toStringAsFixed(2)}');
  print('Saved file content: \${file.readAsStringSync()}');
}`,
    },
    {
      id: B.ch20To22Heading,
      type: 'heading',
      title: 'Chapters 20–22: Dart VM (JIT/AOT), Isolates & Advanced Language Features',
    },
    {
      id: B.ch20To22Guide,
      type: 'paragraph',
      title: '20.1–22.6 Compilation Modes, Memory-Isolated Concurrency, Extensions & Cascades',
      content: `### Chapter 20: How Dart Runs (Dart VM, JIT & AOT)
- **JIT (Just-In-Time):** Compiles dynamically during development, powering Flutter's famous sub-second **Hot Reload**.
- **AOT (Ahead-Of-Time):** Compiles straight to native ARM/x64 machine code for fast startup and predictable 60/120fps production performance.
- **Web:** Compiles via \`dart2js\` or **WebAssembly (Wasm)**.

### Chapter 21: Event Loop & Isolates
Unlike shared-memory threads, Dart runs each task inside an **Isolate** with private memory and its own Event Loop, communicating asynchronously via \`ReceivePort\` and \`SendPort\` without race-condition locks.

### Chapter 22: Advanced Features
Extend existing types using \`extension StringX on String\`, alias function signatures via \`typedef\`, enforce inheritance boundaries with class modifiers (\`base\`, \`interface\`, \`final\`, \`sealed\`), chain builders with cascade (\`..\`), and create **callable objects** by defining \`call()\`.`,
    },
    {
      id: B.ch20To22Code,
      type: 'code',
      title: 'Chapters 20–22 Live Example: Extension, Typedef, Isolate.spawn & Callable Class',
      language: 'dart',
      content: `import 'dart:isolate';

typedef ScoreFormatter = String Function(String name, double avg);

extension StringCapX on String {
  String capitalizeFirst() => isEmpty ? this : this[0].toUpperCase() + substring(1);
}

class Greeter {
  final String prefix;
  Greeter(this.prefix);
  String call(String target) => '$prefix, \${target.capitalizeFirst()}!';
}

void computeWorker(SendPort sendPort) {
  var sum = 0;
  for (var i = 1; i <= 10; i++) sum += i;
  sendPort.send('Isolate sum(1..10) = $sum');
}

Future<void> main() async {
  ScoreFormatter fmt = (name, avg) => '$name => \${avg.toStringAsFixed(1)}%';
  var greet = Greeter('Welcome');
  print(greet('dart developer'));
  print(fmt('Dara', 94.5));

  var receivePort = ReceivePort();
  await Isolate.spawn(computeWorker, receivePort.sendPort);
  print(await receivePort.first);
}`,
    },
    {
      id: B.ch23To26Heading,
      type: 'heading',
      title: 'Chapters 23–26: Testing, SOLID Clean Code, Flutter & Clean Architecture',
    },
    {
      id: B.ch23To26Guide,
      type: 'paragraph',
      title: '23.1–26.3 package:test, SOLID Principles, Flutter Widgets & Layered Project Layout',
      content: `### Chapters 23 & 24: Testing & Clean Code / SOLID
- **Testing & Quality:** Write unit tests with \`package:test\` (\`test()\`, \`expect(actual, equals(...))\`), check development invariants with \`assert()\`, and keep code spotless with \`dart analyze\` and \`dart format .\`.
- **Clean Architecture Rules:** Apply **DRY**, **KISS**, **YAGNI**, and **SOLID**: **S**ingle Responsibility, **O**pen/Closed, **L**iskov Substitution, **I**nterface Segregation, and **D**ependency Inversion.

### Chapters 25 & 26: Dart with Flutter & Clean Folder Structure
In Flutter, every UI element is a Dart class extending \`StatelessWidget\` (immutable UI) or \`StatefulWidget\` (interactive UI). Organize scalable Dart applications into clean layers:
\`bin/main.dart\` (entry) · \`lib/models/\` · \`lib/repositories/\` · \`lib/services/\` · \`lib/controllers/\` · \`lib/utils/\` · \`test/\` · \`pubspec.yaml\`.`,
    },
    {
      id: B.ch23To26Code,
      type: 'code',
      title: 'Chapters 23–26 Live Example: Repository Abstraction & Unit Tests (package:test)',
      language: 'dart',
      content: `import 'package:test/test.dart';

abstract class GradeCalculator {
  String classify(double avg);
}

class StandardGradeCalculator implements GradeCalculator {
  @override
  String classify(double avg) => switch (avg) {
        >= 90 => 'A',
        >= 80 => 'B',
        >= 70 => 'C',
        _ => 'F',
      };
}

void main() {
  var calc = StandardGradeCalculator();

  test('classifies 90+ as grade A', () {
    expect(calc.classify(92.5), equals('A'));
  });

  test('classifies 75 as grade C', () {
    expect(calc.classify(75), equals('C'));
  });
}`,
    },
    {
      id: B.ch27Heading,
      type: 'heading',
      title: 'Chapter 27: Capstone Project — Student Management CLI System',
    },
    {
      id: B.ch27ProjectCode,
      type: 'code',
      title: 'Chapter 27 Full Project: Student Model & StudentManager Service',
      language: 'dart',
      content: `class Student {
  final int id;
  final String name;
  List<double> scores;

  Student({required this.id, required this.name, required this.scores});

  double get average {
    if (scores.isEmpty) return 0;
    return scores.reduce((a, b) => a + b) / scores.length;
  }

  String get grade {
    var avg = average;
    if (avg >= 90) return 'A';
    if (avg >= 80) return 'B';
    if (avg >= 70) return 'C';
    if (avg >= 60) return 'D';
    return 'F';
  }

  @override
  String toString() {
    return 'ID: $id | $name | Avg: \${average.toStringAsFixed(2)} | Grade: $grade';
  }
}

class StudentManager {
  final List<Student> _students = [];

  void addStudent(Student s) => _students.add(s);

  Student? findById(int id) {
    for (var s in _students) {
      if (s.id == id) return s;
    }
    return null;
  }

  bool updateScore(int id, List<double> newScores) {
    var s = findById(id);
    if (s == null) return false;
    s.scores = newScores;
    return true;
  }

  bool deleteStudent(int id) {
    var oldLength = _students.length;
    _students.removeWhere((s) => s.id == id);
    return _students.length < oldLength;
  }

  void showAll() {
    if (_students.isEmpty) {
      print('No students found');
      return;
    }
    for (var s in _students) {
      print(s);
    }
  }
}

void main() {
  var manager = StudentManager();
  manager.addStudent(Student(id: 1, name: 'Dara', scores: [90, 85, 95]));
  manager.addStudent(Student(id: 2, name: 'Sokha', scores: [70, 75, 80]));
  manager.showAll();

  print('Found: \${manager.findById(1)?.name ?? "None"}');
  print('Deleted ID 2: \${manager.deleteStudent(2)}');
  manager.showAll();
}`,
    },
    {
      id: B.ch28To30Practice,
      type: 'paragraph',
      title: 'Chapters 28–30: 20 Theory Questions, 10 Practice Exercises & 4-Level Study Plan',
      content: `### Chapter 28 Part 1 — 20 Core Theory Review Questions
1. What is Dart? · 2. Relationship between Dart & Flutter? · 3. \`var\` vs \`dynamic\`? · 4. \`final\` vs \`const\`? · 5. What is Sound Null Safety? · 6. \`?\`, \`??\`, \`?.\`, \`!\`? · 7. \`List\` vs \`Set\` vs \`Map\`? · 8. Positional vs Named Parameters? · 9. What is \`required\`? · 10. Class vs Object? · 11. Encapsulation (\`_\`)? · 12. Inheritance vs Mixin? · 13. \`abstract class\` vs \`implements\`? · 14. What is \`Future\`? · 15. How do \`async\` & \`await\` work? · 16. \`Future\` vs \`Stream\`? · 17. What are Generics? · 18. Dart 3 Records & Sealed Classes? · 19. JIT vs AOT? · 20. What are Isolates?

### Chapter 28 Part 2 — 10 Coding Practice Challenges
1. Sum of 1..N · 2. Even/Odd & Prime Checker · 3. Multiplication Table · 4. Reverse String & Palindrome Check · 5. Min/Max/Average in a \`List<int>\` · 6. \`BankAccount\` (\`deposit\`, \`withdraw\`, \`balance\`) · 7. \`Product\` + Shopping Cart Total · 8. Async \`fetchUser()\` Simulation with \`try/catch\` · 9. JSON List Decode into Typed \`Model\` List · 10. Full CLI Contact Manager App.

### Chapters 29–30 — 4-Level Study Plan & Best Practices
- **Level 1 (Foundations):** Syntax, variables, types, operators, loops, functions.
- **Level 2 (Core Engineering):** OOP, null safety, collections, exceptions, JSON.
- **Level 3 (Advanced Dart 3):** Async/Streams, Generics, Records, Pattern Matching, Isolates, Unit Testing.
- **Level 4 (Production):** Clean Architecture, SOLID principles, and real-world Dart/Flutter apps.`,
    },
    {
      id: B.exercise,
      type: 'exercise',
      title: 'Live Dart Lab: Student Grade Classifier (Switch Pattern & Null Safety)',
      language: 'dart',
      starterCode: `class StudentRecord {
  final int id;
  final String name;
  final List<double> scores;

  StudentRecord({required this.id, required this.name, required this.scores});

  double get average => scores.reduce((a, b) => a + b) / scores.length;

  String get grade => switch (average) {
        >= 90 => 'A',
        >= 80 => 'B',
        >= 70 => 'C',
        _ => 'F',
      };

  String formatSummary() =>
      'ID: $id | $name | Avg: \${average.toStringAsFixed(2)} | Grade: $grade';
}

void main() {
  var student = StudentRecord(id: 1, name: 'Dara', scores: [90, 85, 95]);
  print(student.formatSummary());
}`,
      expectedOutput: 'ID: 1 | Dara | Avg: 90.00 | Grade: A',
      content:
        'Run the Dart 3 code below (or customize scores while keeping Dara\'s average at 90.00) using Dart 3 pattern-matching switch expressions and string interpolation to produce the exact expected summary line.',
    },
    {
      id: B.quiz,
      type: 'quiz',
      title: 'Dart 3 Comprehensive Knowledge Check (6 Questions)',
      questions: [
        {
          question: 'What is the key difference between var and dynamic in Dart 3?',
          options: [
            'var locks the inferred static type at initialization; dynamic allows the variable type to change at runtime',
            'dynamic is compile-time constant while var is always null',
            'var can only hold numbers while dynamic holds only Strings',
            'There is no difference between var and dynamic',
          ],
          correctIndex: 0,
          explanation: 'var uses type inference once and enforces that static type afterward, whereas dynamic opts out of static type checks.',
        },
        {
          question: 'Which statement accurately contrasts final and const in Dart?',
          options: [
            'final is assigned once at runtime; const must be known at compile time and makes objects deeply immutable',
            'const can store DateTime.now() while final cannot',
            'final prevents mutating elements inside a List while const allows it',
            'Both keywords allow unlimited reassignment',
          ],
          correctIndex: 0,
          explanation: 'final accepts runtime values like DateTime.now() (single assignment), while const evaluates deeply immutable values at compile time.',
        },
        {
          question: 'How does Dart achieve code reuse across unrelated classes without multiple class inheritance?',
          options: [
            'Using mixins (mixin Name ... class Target with Name)',
            'Extending multiple concrete classes with extends A, B',
            'Using global goto labels',
            'Using C-style header macros',
          ],
          correctIndex: 0,
          explanation: 'Dart uses single inheritance (extends) combined with mixins (with) and implicit interfaces (implements).',
        },
        {
          question: 'What is the difference between a Future<T> and a Stream<T>?',
          options: [
            'Future<T> completes with a single async result (or error); Stream<T> emits zero or more async events over time',
            'Future runs on a separate OS process while Stream blocks the UI thread',
            'Stream can only yield int values',
            'Future requires Dart 2 while Stream was removed in Dart 3',
          ],
          correctIndex: 0,
          explanation: 'Use Future/async/await for one-off async results and Stream/async*/yield/await for continuous async event sequences.',
        },
        {
          question: 'Why are sealed classes paired with switch expressions in Dart 3?',
          options: [
            'Subtypes are restricted to the same library, allowing the compiler to verify exhaustive switch coverage',
            'sealed classes disable null safety checks automatically',
            'sealed classes compile only to JavaScript and never to AOT machine code',
            'sealed classes prevent constructors from taking parameters',
          ],
          correctIndex: 0,
          explanation: 'Sealed hierarchies enable exhaustive pattern matching so forgotten states are caught statically.',
        },
        {
          question: 'How do Dart Isolates prevent traditional multi-threading race conditions?',
          options: [
            'Each Isolate has private isolated memory and communicates asynchronously via SendPort / ReceivePort messages',
            'All Isolates share a single global mutable heap protected by garbage collection',
            'Isolates execute synchronously one line per second',
            'Isolates automatically convert all code into SQL queries',
          ],
          correctIndex: 0,
          explanation: 'Because Isolates do not share mutable memory, concurrent workers communicate safely by passing messages through ports.',
        },
      ],
    },
  ],
};

export const DART_CORE_LESSON_KH = {
  title: 'កម្មវិធីសិក្សា Dart 3 ពេញលេញ៖ គ្រឹះដំបូងរហូតដល់ស្ថាបត្យកម្មស្អាត (៣០ ជំពូក)',
  description:
    'មេរៀន Dart 3 ពេញលេញ ៣០ ជំពូក៖ Dart SDK & CLI, វាក្យសម្ព័ន្ធ និងអថេរ (var/dynamic/final/const), ប្រភេទទិន្នន័យ និង String Interpolation, Operators, Control Flow, Functions, OOP ពេញលេញ (Encapsulation _ / Inheritance / Polymorphism / Abstraction / Mixins), Sound Null Safety, Collections & Functional Operations, Exceptions, Async/Await & Streams, Generics, Records & Pattern Matching, Enhanced Enums & Sealed Classes, Libraries & pubspec.yaml, dart:io & dart:convert JSON, Dart VM JIT/AOT & Isolates, Extensions/Cascades, package:test & SOLID, Flutter & Clean Architecture, គម្រោង StudentManager, សំណួរទ្រឹស្តី ២០ និងលំហាត់ ១០។',
  objectives: [
    'យល់ពីដំណើរការ Dart 3 (Dart VM JIT ទល់នឹង AOT), ពាក្យបញ្ជា Dart SDK CLI និងទំនាក់ទំនងជាមួយ Flutter',
    'ស្ទាត់ជំនាញអថេរ (var, dynamic, final, const), String Interpolation និង Null-Aware Operators',
    'រចនាកម្មវិធីដោយ OOP (Constructors, Encapsulation _, abstract/implements, mixins) និង Sound Null Safety',
    'សរសេរកម្មវិធី Async ដោយប្រើ Future, async/await, Future.wait, Stream, async*, yield និង Isolates',
    'ប្រើមុខងារ Dart 3 ទំនើប៖ Generics, Records & Destructuring, Pattern Matching, Enhanced Enums, Sealed Classes និង Extensions',
    'អនុវត្ត JSON Serialization, File I/O, Unit Testing (package:test), Clean Architecture និងគម្រោង StudentManager',
  ],
  commonMistakes: [
    'ច្រឡំ var (កំណត់ Type ថេរពេលផ្តល់តម្លៃដំបូង) ជាមួយ dynamic (អាចប្តូរ Type បានពេល Runtime)',
    'គិតថា final List មិនអាច add ធាតុថ្មីបាន — final ចាក់សោ Reference រីឯ const ធ្វើអោយ Object ទាំងមូលមិនអាចកែប្រែបាន',
    'ប្រើសញ្ញា ! (Null Assertion) ច្រើនពេកដោយមិនបានពិនិត្យ != null ឬប្រើ ?? ជាមុន',
    'ភ្លេចដាក់ await ពេលហៅ Function ដែលត្រឡប់ Future<T> បណ្តាលអោយបោះពុម្ព Instance of Future',
    'ភ្លេចប្រើ sealed class ឬ exhaustive switch ពេលគ្រប់គ្រង State សំខាន់ៗនៃកម្មវិធី',
    'លុបធាតុក្នុង List ហើយត្រឡប់ true ដោយមិនបានពិនិត្យថាចំនួនធាតុពិតជាថយចុះឬអត់',
  ],
  summary:
    'ឆ្លងកាត់ទាំង ៣០ ជំពូកនេះ អ្នកបានសិក្សា Dart 3 ចាប់ពីគ្រឹះ SDK និង Null Safety រហូតដល់ OOP, Functional Collections, Future/Stream, Records/Pattern Matching/Sealed Classes, JSON/File I/O, Isolates, SOLID & Testing និងគម្រោង StudentManager ពេញលេញ។',
  blocks: {
    [B.overview]: {
      title: 'ផែនទីសិក្សា Dart 3 ពេញលេញ (ជំពូកទី១–៣០) និងការដំណើរការ Live Run',
      content: `- **វិសាលភាពមេរៀនទាំង ៣០ ជំពូក៖** គ្របដណ្តប់ Dart SDK & CLI, វាក្យសម្ព័ន្ធ & អថេរ (\`var\`/\`dynamic\`/\`final\`/\`const\`), ប្រភេទទិន្នន័យ & String Interpolation, Operators (\`~/\`, \`?.\`, \`??\`, \`??=\`), Control Flow & Functions, OOP ពេញលេញ, Sound Null Safety, Collections & Functional Pipelines, Exceptions, Async/Await & Streams, Generics, Records & Pattern Matching, Enhanced Enums & Sealed Classes, Libraries & \`pubspec.yaml\`, \`dart:io\` & \`dart:convert\` JSON, Dart VM JIT/AOT & Isolates, Extensions/Typedef/Cascades, Testing & SOLID, Flutter & Clean Architecture, គម្រោង **StudentManager**, សំណួរទ្រឹស្តី ២០ និងលំហាត់ ១០។
- **Live Sandbox និង VS Code Workspace៖** គ្រប់ឧទាហរណ៍កូដ និងលំហាត់អាចចុច Live Run ផ្ទាល់នៅទីនេះ និងក្នុង VS Code Workspace (\`dart --version\`, \`dart run\`, \`dart analyze\`, \`dart format\`, \`dart pub get\`)។`,
    },
    [B.ch1To3Heading]: {
      title: 'ជំពូកទី១–៣៖ សេចក្តីផ្តើម Dart, Dart SDK/CLI, វាក្យសម្ព័ន្ធ និងអថេរ',
    },
    [B.ch1To3Guide]: {
      title: '១.១–៣.៤ ប្រវត្តិ Dart, Dart ទល់នឹង Flutter, SDK CLI និង var/dynamic/final/const',
      content: `### ជំពូកទី១៖ តើ Dart ជាអ្វី?
- **ប្រវត្តិ៖** បង្កើតដោយ Google (២០១១ ដោយ Lars Bak & Kasper Lund; Dart 2.0 នៅ ២០១៨ នាំមកនូវ Strong Static Typing; **Dart 3.0** នៅ ២០២៣ នាំមកនូវ 100% Sound Null Safety, Records, Patterns និង Sealed Classes)។
- **ការប្រើប្រាស់៖** Mobile (Flutter), Web, Desktop និង Backend CLI/Server។ **Dart** គឺជាភាសាកម្មវិធី រីឯ **Flutter** គឺជា UI Framework ដែលសរសេរដោយ Dart។

### ជំពូកទី២៖ Dart SDK & ពាក្យបញ្ជា CLI សំខាន់ៗ
- \`dart --version\`, \`dart create my_app\`, \`dart run\`, \`dart analyze\`, \`dart format .\`, \`dart test\`, \`dart compile exe bin/main.dart\`។

### ជំពូកទី៣៖ រចនាសម្ព័ន្ធ និងភាពខុសគ្នារវាង var / dynamic / final / const
កម្មវិធី Dart ចាប់ផ្តើមពី \`void main()\`។

| Keyword | Type ប្តូរបាន? | កែតម្លៃថ្មីបាន? | ការប្រើប្រាស់ |
|---|---|---|---|
| \`var\` | ទេ (កំណត់ថេរពេលផ្តល់ដំបូង) | បាន | អថេរធម្មតាដែលស្គាល់ Type |
| \`dynamic\` | បាន | បាន | ទិន្នន័យបត់បែនដូច JSON |
| \`final\` | កំណត់ម្តង | ទេ (នៅ Runtime) | \`DateTime.now()\`, API values |
| \`const\` | ថេរពេល Compile | ទេ (Deeply Immutable) | \`pi\`, តម្លៃថេរជារៀងរហូត |`,
    },
    [B.ch1To3Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១–៣៖ វាក្យសម្ព័ន្ធ, var ទល់នឹង dynamic, final ទល់នឹង const',
    },
    [B.ch4And5Heading]: {
      title: 'ជំពូកទី៤–៥៖ ប្រភេទទិន្នន័យ (Data Types), Interpolation និង Operators',
    },
    [B.ch4And5Guide]: {
      title: '៤.១–៥.៧ ប្រភេទទិន្នន័យទាំងអស់ និង Operators ពិសេសរបស់ Dart',
      content: `### ជំពូកទី៤៖ ប្រភេទទិន្នន័យសំខាន់ៗ
- **លេខ៖** \`int\`, \`double\`, និង \`num\` (ទទួលទាំងពីរ)។
- **អក្សរ & តក្កវិជ្ជា៖** \`String\` (ប្រើ \`$var\` និង \`\${expr}\` សម្រាប់ Interpolation) និង \`bool\`។
- **Collections៖** \`List<T>\` (មានលំដាប់), \`Set<T>\` (មិនស្ទួន), \`Map<K, V>\` (Key-Value)។
- **ពិសេស៖** \`Runes\` (Unicode), \`Symbol\`, \`Object\`, និង \`Null\`។

### ជំពូកទី៥៖ Operators ពិសេស
- **គណិតវិទ្យា៖** \`/\` (ចែកចេញទសភាគ) និង **\`~/\`** (ចែកយកផលគត់ ឧ. \`10 ~/ 3 == 3\`)។
- **Type Test:** \`is\`, \`is!\`, \`as\` · **Null-Aware:** \`?.\`, \`??\`, \`??=\`, \`!\` · **Cascade:** \`..\`។`,
    },
    [B.ch4And5Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៤–៥៖ String Interpolation, Set/Map, ~/ និង Null-Aware',
    },
    [B.ch6And7Heading]: {
      title: 'ជំពូកទី៦–៧៖ Control Flow, Loops និង Functions ក្នុង Dart',
    },
    [B.ch6And7Guide]: {
      title: '៦.១–៧.៨ លក្ខខណ្ឌ switch, Loops និង Named/Optional/Higher-Order Functions',
      content: `### ជំពូកទី៦៖ Control Flow & Loops
- \`if / else if / else\`, Ternary \`? :\`, និង \`switch\` (ក្នុង Dart 3 មិនចាំបាច់ដាក់ \`break\` លើ Case ដែលមានកូដទេ)។
- Loops៖ \`for\`, \`for-in\`, \`while\`, \`do-while\`, រួមទាំង \`break\` និង \`continue\`។

### ជំពូកទី៧៖ Functions
- **Positional:** \`add(int a, int b) => a + b;\` · **Optional Positional \`[...]\`**
- **Named Parameters \`{...}\`:** អាចដាក់ \`required\` ឬតម្លៃលំនាំដើម (ឧ. \`{required String name, int age = 18}\`)។
- **Arrow \`=>\`, Anonymous Functions & Higher-Order Functions** សម្រាប់បញ្ជូន Callback ដូច \`map\` / \`transform\`។`,
    },
    [B.ch6And7Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៦–៧៖ Named Params, Switch Expression និង Higher-Order Function',
    },
    [B.ch8Heading]: {
      title: 'ជំពូកទី៨៖ Object-Oriented Programming (OOP) ពេញលេញក្នុង Dart',
    },
    [B.ch8Guide]: {
      title: '៨.១–៨.១០ Class, Constructor, Encapsulation (_), Abstract, Implements & Mixins',
      content: `### សសរស្ដម្ភ OOP ក្នុង Dart
- **Class & Constructors:** បង្កើត Object ដោយមិនបាច់ \`new\`, ប្រើ \`this.field\`, **Named Constructor** (\`BankAccount.empty(...)\`) និង Initializer List (\`: _balance = 0\`)។
- **Encapsulation (\`_\`):** ដាក់ \`_\` ពីមុខឈ្មោះ (\`_balance\`) ដើម្បីការពារ Private និងប្រើ Getter/Setter (\`get\`, \`set\`) ត្រួតពិនិត្យតម្លៃ។
- **Inheritance & Polymorphism:** ប្រើ \`extends\`, \`super\`, និង \`@override\`។
- **Abstract & Implements:** \`abstract class\` កំណត់ទម្រង់រួម ហើយ \`implements\` អនុញ្ញាតអោយអនុវត្តច្រើន Interfaces។
- **Mixins (\`mixin ... with\`):** ចែករំលែកមុខងារប្រើឡើងវិញដោយស្អាត និង \`static\` សម្រាប់ទិន្នន័យថ្នាក់រួម។`,
    },
    [B.ch8Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៨៖ Named Constructor, Encapsulation (_), Abstract & Mixin',
    },
    [B.ch9And10Heading]: {
      title: 'ជំពូកទី៩–១០៖ Sound Null Safety និង Collections + Functional Pipelines',
    },
    [B.ch9And10Guide]: {
      title: '៩.១–១០.៤ ប្រភេទ Nullable (?, ??, !, late) និង map/where/fold/Collection-if',
      content: `### ជំពូកទី៩៖ Sound Null Safety
ជាលំនាំដើមអថេរក្នុង Dart 3 **មិនអាចទទួល null** បានទេ (\`String name\`)។ ដាក់ \`?\` (\`String? email\`) ដើម្បីអនុញ្ញាត \`null\`, ប្រើ \`??\` ផ្តល់តម្លៃជំនួស, \`?.\` ហៅដោយសុវត្ថិភាព និង \`late\` សម្រាប់កំណត់តម្លៃពេលក្រោយ។

### ជំពូកទី១០៖ Collections & Functional Operations
- \`where()\` (ច្រោះ), \`map()\` (បំលែង), \`reduce()\` / \`fold()\` (បូកសរុប), \`any()\` / \`every()\`។
- **Collection \`if\` / \`for\`** និង **Spread \`...\` / \`...? \`** ជួយបង្កើត List/Map យ៉ាងខ្លី និងស្អាត។`,
    },
    [B.ch9And10Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៩–១០៖ Null Safety, Collection-if, Spread និង where/map/fold',
    },
    [B.ch11And12Heading]: {
      title: 'ជំពូកទី១១–១២៖ Exception Handling និង Asynchronous Dart (Future & Stream)',
    },
    [B.ch11And12Guide]: {
      title: '១១.១–១២.៦ try/on/catch/finally, Custom Exception, Future.wait & async* Stream',
      content: `### ជំពូកទី១១៖ Exception Handling
ប្រើ \`on SpecificException catch (e)\` ដើម្បីចាប់កំហុសជាក់លាក់ (ឧ. \`FormatException\`), \`catch (e, st)\` ចាប់កំហុសទូទៅ និង \`finally\` សម្រាប់កិច្ចការបញ្ចប់។

### ជំពូកទី១២៖ Asynchronous Programming
- **\`Future<T>\`:** តំណាងលទ្ធផលអសមកាលតែមួយ (ប្រើ \`async\` / \`await\` ឬ \`await Future.wait([...])\` រត់ព្រមគ្នា)។
- **\`Stream<T>\`:** ផ្ញើទិន្នន័យបន្តបន្ទាប់តាមពេលវេលា ដោយប្រើ \`async*\`, \`yield\`, និង \`await for\`។`,
    },
    [B.ch11And12Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១១–១២៖ on FormatException, Future.wait និង Stream async*',
    },
    [B.ch13To15Heading]: {
      title: 'ជំពូកទី១៣–១៥៖ Generics, Records, Pattern Matching & Sealed Classes',
    },
    [B.ch13To15Guide]: {
      title: '១៣.១–១៥.៤ Generic Bounds <T extends num>, Records Destructuring & Exhaustive Switch',
      content: `### ជំពូកទី១៣៖ Generics
សរសេរកូដប្រើឡើងវិញមាន Type-Safe (\`class MetricBox<T extends num>\`)។

### ជំពូកទី១៤៖ Records & Pattern Matching
- **Records:** បង្រួមតម្លៃច្រើនចូលគ្នា \`(String, int)\` ហើយបំបែកយកមកប្រើវិញ \`var (student, score) = topLearner();\`។
- **Pattern Matching:** ប្រើ \`switch\` expression ត្រួតពិនិត្យតម្លៃ និងប្រភេទទិន្នន័យយ៉ាងឆ្លាតវៃ។

### ជំពូកទី១៥៖ Enhanced Enums & Sealed Classes
- **Enhanced Enums** មាន Fields និង Constructors។
- **\`sealed class\`** បង្ខំអោយ \`switch\` គ្របដណ្តប់គ្រប់ State ទាំងអស់ដោយស្វ័យប្រវត្តិ (Exhaustive Check)។`,
    },
    [B.ch13To15Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៣–១៥៖ Generics, Records, Enhanced Enum និង Sealed Class',
    },
    [B.ch16To19Heading]: {
      title: 'ជំពូកទី១៦–១៩៖ Libraries, pubspec.yaml, File Handling & JSON',
    },
    [B.ch16To19Guide]: {
      title: '១៦.១–១៩.៤ import (as/show/hide), pubspec.yaml, dart:io និង dart:convert JSON',
      content: `### ជំពូកទី១៦–១៧៖ Libraries & Package Management
ប្រើ \`import 'dart:math' as math;\`, \`show\`/\`hide\`, \`export\`, និងគ្រប់គ្រង Packages (\`http\`, \`intl\`, \`provider\`, \`bloc\`) ក្នុង \`pubspec.yaml\` តាម \`dart pub get\`។

### ជំពូកទី១៨–១៩៖ File I/O (\`dart:io\`) & JSON (\`dart:convert\`)
អាន/សរសេរឯកសារដោយ \`File(...)\` និងបំលែង JSON តាម \`jsonDecode()\` / \`jsonEncode()\` ភ្ជាប់ជាមួយ \`fromJson()\` & \`toJson()\` Model។`,
    },
    [B.ch16To19Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៦–១៩៖ dart:math, JSON Model (fromJson/toJson) & dart:io File',
    },
    [B.ch20To22Heading]: {
      title: 'ជំពូកទី២០–២២៖ Dart VM (JIT/AOT), Isolates & មុខងារកម្រិតខ្ពស់',
    },
    [B.ch20To22Guide]: {
      title: '២០.១–២២.៦ ការ Compile, ការងារស្របគ្នាតាម Isolate, Extension, Typedef & Callable',
      content: `### ជំពូកទី២០៖ Dart VM, JIT និង AOT
- **JIT:** ប្រើពេលអភិវឌ្ឍន៍ ផ្តល់ល្បឿន Hot Reload ភ្លាមៗក្នុង Flutter។
- **AOT:** បំលែងជា Native Machine Code សម្រាប់ Production ល្បឿនលឿនបំផុត។

### ជំពូកទី២១–២២៖ Isolates & មុខងារកម្រិតខ្ពស់
**Isolate** ដំណើរការលើ Memory ដាច់ដោយឡែក ហើយទាក់ទងគ្នាតាម \`ReceivePort\` / \`SendPort\`។ បន្ថែមមុខងារដោយ \`extension\`, \`typedef\`, Class Modifiers (\`base\`, \`interface\`, \`final\`, \`sealed\`), Cascade \`..\` និង Callable \`call()\`។`,
    },
    [B.ch20To22Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី២០–២២៖ Extension, Typedef, Isolate.spawn & Callable Class',
    },
    [B.ch23To26Heading]: {
      title: 'ជំពូកទី២៣–២៦៖ Testing, SOLID, Flutter និង Clean Architecture',
    },
    [B.ch23To26Guide]: {
      title: '២៣.១–២៦.៣ package:test, គោលការណ៍ SOLID, Flutter Widgets & រចនាសម្ព័ន្ធ Project',
      content: `### ជំពូកទី២៣–២៤៖ Testing & Clean Code / SOLID
សរសេរ Unit Test ដោយ \`package:test\` (\`test()\`, \`expect()\`), ប្រើ \`assert()\`, និងអនុវត្ត DRY, KISS, YAGNI រួមទាំង **SOLID** ទាំង ៥។

### ជំពូកទី២៥–២៦៖ Flutter & Clean Dart Architecture
ក្នុង Flutter អ្វីៗគ្រប់យ៉ាងគឺជា Widget (\`StatelessWidget\` / \`StatefulWidget\`)។ បែងចែក Project ស្អាតជា៖ \`bin/\`, \`lib/models/\`, \`lib/repositories/\`, \`lib/services/\`, \`lib/controllers/\`, \`lib/utils/\`, \`test/\`, \`pubspec.yaml\`។`,
    },
    [B.ch23To26Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី២៣–២៦៖ SOLID Abstraction & Unit Tests (package:test)',
    },
    [B.ch27Heading]: {
      title: 'ជំពូកទី២៧៖ គម្រោងអនុវត្តជាក់ស្តែងពេញលេញ — Student Management System',
    },
    [B.ch27ProjectCode]: {
      title: 'គម្រោងជំពូកទី២៧៖ កូដពេញលេញ Student & StudentManager CLI System',
    },
    [B.ch28To30Practice]: {
      title: 'ជំពូកទី២៨–៣០៖ សំណួរទ្រឹស្តី ២០, លំហាត់សរសេរកូដ ១០ និងផែនទីសិក្សា ៤ កម្រិត',
      content: `### ជំពូកទី២៨ ផ្នែកទី១ — សំណួរទ្រឹស្តីទាំង ២០
១. Dart ជាអ្វី? · ២. Dart & Flutter? · ៣. \`var\` vs \`dynamic\`? · ៤. \`final\` vs \`const\`? · ៥. Sound Null Safety? · ៦. \`?\`, \`??\`, \`?.\`, \`!\`? · ៧. \`List\` vs \`Set\` vs \`Map\`? · ៨. Positional vs Named? · ៩. \`required\`? · ១០. Class vs Object? · ១១. Encapsulation \`_\`? · ១២. Inheritance vs Mixin? · ១៣. \`abstract\` vs \`implements\`? · ១៤. \`Future\`? · ១៥. \`async\`/\`await\`? · ១៦. \`Future\` vs \`Stream\`? · ១៧. Generics? · ១៨. Records & Sealed? · ១៩. JIT vs AOT? · ២០. Isolates?

### ជំពូកទី២៨ ផ្នែកទី២ — លំហាត់សរសេរកូដទាំង ១០
១. បូក 1..N · ២. លេខគូ/សេស & លេខបឋម · ៣. តារាងគុណ · ៤. ត្រឡប់អក្សរ & Palindrome · ៥. Min/Max/Avg ក្នុង \`List\` · ៦. \`BankAccount\` · ៧. \`Product\` & Cart · ៨. Async \`fetchUser()\` · ៩. JSON Decode ទៅជា Model List · ១០. CLI Contact Manager។

### ជំពូកទី២៩–៣០ — ផែនទីសិក្សា ៤ កម្រិត
- **កម្រិតទី១ (គ្រឹះ)៖** Syntax, Variables, Data Types, Operators, Loops, Functions
- **កម្រិតទី២ (មូលដ្ឋានកម្មវិធី)៖** OOP, Null Safety, Collections, Exceptions, JSON
- **កម្រិតទី៣ (Dart 3 កម្រិតខ្ពស់)៖** Future/Stream, Generics, Records, Pattern Matching, Isolates, Unit Test
- **កម្រិតទី៤ (Production)៖** Clean Architecture, SOLID និងការកសាងកម្មវិធីពិតប្រាកដ។`,
    },
    [B.exercise]: {
      title: 'លំហាត់ Dart Live៖ វាយតម្លៃនិទ្ទេសសិស្សដោយ Pattern Matching Switch',
      content:
        'ដំណើរការ ឬកែសម្រួលកូដ Dart 3 ខាងក្រោម (រក្សាមធ្យមភាគរបស់ Dara នៅ 90.00) ដោយប្រើ switch pattern matching និង String interpolation ដើម្បីបោះពុម្ពលទ្ធផលត្រឹមត្រូវ។',
    },
    [B.quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង Dart 3 ទាំង ៦ សំណួរ',
      questions: [
        {
          question: 'តើ var និង dynamic ខុសគ្នាដូចម្តេចក្នុង Dart 3?',
          options: [
            'var កំណត់ Type ថេរពេលផ្តល់តម្លៃដំបូង; dynamic អនុញ្ញាតអោយផ្លាស់ប្តូរ Type បានពេល Runtime',
            'dynamic ជា Compile-time constant រីឯ var តែងតែ null',
            'var ប្រើបានតែជាមួយលេខប៉ុណ្ណោះ',
            'គ្មានភាពខុសគ្នារវាង var និង dynamic ទេ',
          ],
          explanation: 'var កំណត់ Type ដោយស្វ័យប្រវត្តិហើយចាក់សោ Type នោះ ចំណែក dynamic អាចប្តូរ Type ពេល Runtime។',
        },
        {
          question: 'តើការប្រៀបធៀបណាត្រឹមត្រូវរវាង final និង const?',
          options: [
            'final កំណត់តម្លៃម្តងពេល Runtime; const កំណត់តាំងពីពេល Compile ហើយមិនអាចកែប្រែធាតុខាងក្នុងបានទេ',
            'const អាចទទួល DateTime.now() បាន រីឯ final មិនបានទេ',
            'final និង const អាចប្តូរតម្លៃបានដូច var',
            'const ប្រើបានតែជាមួយ String ប៉ុណ្ណោះ',
          ],
          explanation: 'final ប្រើសម្រាប់តម្លៃ Runtime ដូច DateTime.now() រីឯ const ប្រើសម្រាប់តម្លៃថេរជារៀងរហូតតាំងពី Compile Time។',
        },
        {
          question: 'តើ Dart ប្រើមធ្យោបាយណាដើម្បីចែករំលែកមុខងាររវាង Class ដោយមិនប្រើ Multiple Inheritance?',
          options: [
            'ប្រើ Mixins (mixin Name ... class Target with Name)',
            'ប្រើ extends ច្រើន Class ព្រមគ្នា',
            'ប្រើ goto ជាសកល',
            'ប្រើ Macro ភាសា C',
          ],
          explanation: 'Dart ប្រើ Single Inheritance (extends) រួមជាមួយ Mixins (with) និង Interfaces (implements)។',
        },
        {
          question: 'តើ Future<T> និង Stream<T> ខុសគ្នាដូចម្តេច?',
          options: [
            'Future<T> ផ្តល់លទ្ធផល Async តែម្តង; Stream<T> បញ្ជូនទិន្នន័យ Async ជាបន្តបន្ទាប់តាមពេលវេលា',
            'Stream បិទ UI Thread រហូត',
            'Future ប្រើបានតែលេខ int',
            'Stream ត្រូវបានលុបចោលក្នុង Dart 3',
          ],
          explanation: 'Future សម្រាប់លទ្ធផលតែមួយ (ឧ. HTTP request) ចំណែក Stream សម្រាប់លំហូរ Event បន្តបន្ទាប់ (async*/yield)។',
        },
        {
          question: 'ហេតុអ្វី sealed class មានប្រយោជន៍ខ្លាំងជាមួយ switch ក្នុង Dart 3?',
          options: [
            'កំណត់ Subtypes ក្នុង Library តែមួយ ជួយអោយ Compiler ផ្ទៀងផ្ទាត់ថា switch គ្របដណ្តប់គ្រប់ករណី',
            'sealed class បិទ Null Safety ទាំងស្រុង',
            'sealed class ដំណើរការតែលើ Web ប៉ុណ្ណោះ',
            'sealed class ហាមប្រើ Constructor',
          ],
          explanation: 'sealed class អនុញ្ញាតអោយ Dart ពិនិត្យ Exhaustive Matching លើគ្រប់ State ទាំងអស់តាំងពីពេល Compile។',
        },
        {
          question: 'តើ Isolates ក្នុង Dart ការពារបញ្ហា Race Condition ដូចម្តេច?',
          options: [
            'Isolate នីមួយៗមាន Memory ដាច់ដោយឡែក និងទាក់ទងគ្នាតាម SendPort / ReceivePort',
            'គ្រប់ Isolates ចែករំលែក Memory រួមគ្នាដោយគ្មានការការពារ',
            'Isolates បម្លែងកូដទាំងអស់ទៅជា SQL',
            'Isolates ដំណើរការតែ ១ បន្ទាត់ក្នុង ១ វិនាទី',
          ],
          explanation: 'ដោយសារ Isolates មិនចែករំលែក Memory រួមគ្នា ទិន្នន័យត្រូវបញ្ជូនតាម Message Passing ដោយសុវត្ថិភាព។',
        },
      ],
    },
  },
};
