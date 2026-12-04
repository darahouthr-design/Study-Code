import type { Lesson } from '../types/academy';

const B2 = {
  ch7Heading: 'lesson-course-php-backend-2-b01',
  ch7ArithAssignTable: 'lesson-course-php-backend-2-b02',
  ch7ArithAssignCode: 'lesson-course-php-backend-2-b03',
  ch7CompLogicTable: 'lesson-course-php-backend-2-b04',
  ch7CompStringNullTernaryCode: 'lesson-course-php-backend-2-b05',
  ch8Heading: 'lesson-course-php-backend-2-b06',
  ch8Guide: 'lesson-course-php-backend-2-b07',
  ch8IfSwitchMatchCode: 'lesson-course-php-backend-2-b08',
  ch9Heading: 'lesson-course-php-backend-2-b09',
  ch9Guide: 'lesson-course-php-backend-2-b10',
  ch9LoopsCode: 'lesson-course-php-backend-2-b11',
  ch10Heading: 'lesson-course-php-backend-2-b12',
  ch10TypesGuide: 'lesson-course-php-backend-2-b13',
  ch10TypesCode: 'lesson-course-php-backend-2-b14',
  ch10FunctionsTable: 'lesson-course-php-backend-2-b15',
  ch10FilterCode: 'lesson-course-php-backend-2-b16',
  exercise: 'lesson-course-php-backend-2-b17',
  quiz: 'lesson-course-php-backend-2-b18',
} as const;

const B3 = {
  ch11Heading: 'lesson-course-php-backend-3-b01',
  ch11Guide: 'lesson-course-php-backend-3-b02',
  ch11BasicsTypedCode: 'lesson-course-php-backend-3-b03',
  ch11ClosuresArrowScopeCode: 'lesson-course-php-backend-3-b04',
  ch12Heading: 'lesson-course-php-backend-3-b05',
  ch12StringsGuide: 'lesson-course-php-backend-3-b06',
  ch12StringsCode: 'lesson-course-php-backend-3-b07',
  ch13Heading: 'lesson-course-php-backend-3-b08',
  ch13GetPostGuide: 'lesson-course-php-backend-3-b09',
  ch13GetPostHtmlCode: 'lesson-course-php-backend-3-b10',
  ch13ValidationCode: 'lesson-course-php-backend-3-b11',
  ch14Heading: 'lesson-course-php-backend-3-b12',
  ch14SuperglobalsTable: 'lesson-course-php-backend-3-b13',
  ch14SuperglobalsCode: 'lesson-course-php-backend-3-b14',
  ch15Heading: 'lesson-course-php-backend-3-b15',
  ch15IncludeRequireGuide: 'lesson-course-php-backend-3-b16',
  ch15IncludeRequireCode: 'lesson-course-php-backend-3-b17',
  ch16Heading: 'lesson-course-php-backend-3-b18',
  ch16SessionCookieGuide: 'lesson-course-php-backend-3-b19',
  ch16SessionCode: 'lesson-course-php-backend-3-b20',
  ch16CookieCode: 'lesson-course-php-backend-3-b21',
  exercise: 'lesson-course-php-backend-3-b22',
  quiz: 'lesson-course-php-backend-3-b23',
} as const;

const B4 = {
  ch17Heading: 'lesson-course-php-backend-4-b01',
  ch17IntroCrudTable: 'lesson-course-php-backend-4-b02',
  ch17SqlCode: 'lesson-course-php-backend-4-b03',
  ch17PdoConnectCode: 'lesson-course-php-backend-4-b04',
  ch17PdoCrudCode: 'lesson-course-php-backend-4-b05',
  ch18Heading: 'lesson-course-php-backend-4-b06',
  ch18OopIntroModifiers: 'lesson-course-php-backend-4-b07',
  ch18ClassConstructorCode: 'lesson-course-php-backend-4-b08',
  ch18EncapsulationInheritCode: 'lesson-course-php-backend-4-b09',
  ch18PolyAbstractStaticCode: 'lesson-course-php-backend-4-b10',
  ch19Heading: 'lesson-course-php-backend-4-b11',
  ch19ErrorsGuide: 'lesson-course-php-backend-4-b12',
  ch19TryCatchFinallyCode: 'lesson-course-php-backend-4-b13',
  ch19CustomProdCode: 'lesson-course-php-backend-4-b14',
  exercise: 'lesson-course-php-backend-4-b15',
  quiz: 'lesson-course-php-backend-4-b16',
} as const;

export const LESSON_2_PHP_CONTROL_ARRAYS: Lesson = {
  id: 'lesson-course-php-backend-2',
  courseId: 'course-php-backend',
  orderIndex: 2,
  title: 'Ch. 7–10: Operators, Conditionals, Loops & Arrays',
  description:
    'Master PHP Arithmetic, Assignment, Strict Comparison (===, <=>), Logical, String, Null Coalescing (??) & Ternary operators, if/elseif/switch/PHP 8 match(), for/while/do-while/foreach loops, and Indexed, Associative & Multidimensional Arrays with 14 essential helpers.',
  durationMinutes: 85,
  published: true,
  objectives: [
    'Use Arithmetic, Assignment, Logical, String (. / .=), Null Coalescing (??), and Ternary (?:) operators',
    'Prefer strict comparison (===, !==) over loose equality (==) to eliminate automatic type-juggling bugs',
    'Write conditional logic with if/elseif/else, switch (with break), and PHP 8.0 match() expressions',
    'Iterate cleanly with for, while, do...while, foreach ($key => $value), break, and continue',
    'Model Indexed, Associative, and Multidimensional arrays and apply 14 array functions including array_filter + array_values',
  ],
  expectedOutput: 'Grade B | Administrator | [2, 4]',
  commonMistakes: [
    'Using == instead of === when comparing user inputs like "10" and 10 or "0" and false',
    'Forgetting break; inside switch statements causing unintended fall-through',
    'Assuming array_filter() resets numeric indices (use array_values() if 0-based keys are required)',
  ],
  summary:
    'Strict comparisons (===), Null Coalescing (??), PHP 8 match(), foreach iteration, and functional array helpers (array_map, array_filter, array_reduce) make PHP control flow concise and predictable.',
  blocks: [
    {
      id: B2.ch7Heading,
      type: 'heading',
      title: 'Chapter 7: PHP Operators',
    },
    {
      id: B2.ch7ArithAssignTable,
      type: 'explanation',
      title: '7.1–7.2 Arithmetic & Assignment Operators',
      content: `### 7.1 Arithmetic Operators
| Operator | Meaning | Example |
|---|---|---|
| \`+\` | Addition | \`$a + $b\` |
| \`-\` | Subtraction | \`$a - $b\` |
| \`*\` | Multiplication | \`$a * $b\` |
| \`/\` | Division | \`$a / $b\` |
| \`%\` | Modulo (remainder) | \`$a % $b\` |
| \`**\` | Exponentiation | \`$a ** $b\` |

### 7.2 Assignment Operators
| Operator | Example | Meaning |
|---|---|---|
| \`=\` | \`$a = 10\` | Assign value |
| \`+=\` | \`$a += 5\` | Add and assign |
| \`-=\` | \`$a -= 5\` | Subtract and assign |
| \`*=\` | \`$a *= 5\` | Multiply and assign |
| \`/=\` | \`$a /= 5\` | Divide and assign |
| \`%=\` | \`$a %= 5\` | Modulo and assign |`,
    },
    {
      id: B2.ch7ArithAssignCode,
      type: 'code',
      title: '7.1–7.2 Arithmetic & Assignment Examples',
      language: 'php',
      content: `<?php

$a = 10;
$b = 3;

echo ($a + $b) . " | " . ($a - $b) . " | " . ($a * $b) . "\\n";
echo ($a / $b) . " | " . ($a % $b) . " | " . ($a ** $b) . "\\n";

$score = 50;
$score += 20;
echo $score . "\\n"; // 70`,
    },
    {
      id: B2.ch7CompLogicTable,
      type: 'explanation',
      title: '7.3–7.7 Comparison (Strict vs Loose), Logical, String, ?? & Ternary',
      content: `### 7.3 Comparison Operators
| Operator | Meaning |
|---|---|
| \`==\` | Equal by value (Type Juggling) |
| \`===\` | Identical (value AND type) |
| \`!=\` | Not equal |
| \`!==\` | Not identical (value OR type) |
| \`>\`, \`<\`, \`>=\`, \`<=\` | Greater / Less comparisons |
| \`<=>\` | Spaceship operator (\`-1\`, \`0\`, \`1\`) |

**Always prefer \`===\` and \`!==\`** to prevent subtle automatic type conversion bugs!

### 7.4 Logical Operators
\`&&\` (AND), \`||\` (OR), \`!\` (NOT), \`and\`, \`or\`, \`xor\`.

### 7.5 String (\`.\`, \`.=\`), 7.6 Null Coalescing (\`??\`) & 7.7 Ternary (\`?:\`)
- Concatenate strings with \`.\` or append with \`.=\`.
- \`$username = $_GET['username'] ?? 'Guest';\` returns a fallback when missing or \`NULL\` without triggering warnings.
- \`$status = ($age >= 18) ? "Adult" : "Minor";\` writes compact conditional expressions.`,
    },
    {
      id: B2.ch7CompStringNullTernaryCode,
      type: 'code',
      title: '7.3–7.7 Strict ===, Logical, String .=, ?? & Ternary Examples',
      language: 'php',
      content: `<?php

$a = 10;
$b = "10";
var_dump($a == $b);  // bool(true)  — loose comparison
var_dump($a === $b); // bool(false) — strict comparison

$age = 20;
$hasCard = true;
if ($age >= 18 && $hasCard) {
    echo "Access Granted\\n";
}

$fullName = "Dara" . " " . "Hout";
$text = "Hello";
$text .= " PHP";

$username = $_GET['username'] ?? 'Guest';
$status = ($age >= 18) ? "Adult" : "Minor";
echo "$fullName | $text | $username | $status\\n";`,
    },
    {
      id: B2.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Conditional Statements',
    },
    {
      id: B2.ch8Guide,
      type: 'explanation',
      title: '8.1–8.5 If/Elseif/Else, Switch & PHP 8.0 Match Expression',
      content: `- **\`if / elseif / else\`:** Executes branches sequentially based on boolean conditions.
- **\`switch\`:** Compares a value against \`case\` clauses; remember \`break;\` to stop fall-through.
- **\`match\` (Introduced in PHP 8.0):** Uses **strict comparison (\`===\`)**, requires no \`break\`, and returns a value directly as an expression!`,
    },
    {
      id: B2.ch8IfSwitchMatchCode,
      type: 'code',
      title: '8.1–8.5 If/Elseif, Switch & PHP 8 Match Expression',
      language: 'php',
      content: `<?php

$score = 85;
if ($score >= 90) {
    echo "Grade A\\n";
} elseif ($score >= 80) {
    echo "Grade B\\n";
} elseif ($score >= 70) {
    echo "Grade C\\n";
} else {
    echo "Grade F\\n";
}

$day = 2;
switch ($day) {
    case 1: echo "Monday\\n"; break;
    case 2: echo "Tuesday\\n"; break;
    case 3: echo "Wednesday\\n"; break;
    default: echo "Unknown Day\\n";
}

// PHP 8.0+ Match Expression (strict === + returns value)
$role = "admin";
$result = match ($role) {
    "admin" => "Administrator",
    "user" => "Normal User",
    "guest" => "Guest User",
    default => "Unknown Role",
};
echo $result . "\\n";`,
    },
    {
      id: B2.ch9Heading,
      type: 'heading',
      title: 'Chapter 9: Loops',
    },
    {
      id: B2.ch9Guide,
      type: 'explanation',
      title: '9.1–9.5 For, While, Do...While, Foreach, Break & Continue',
      content: `- **\`for\`:** 1) Initialize (\`$i = 1\`), 2) Check condition (\`$i <= 5\`), 3) Run body, 4) Increment (\`$i++\`), 5) Repeat while true.
- **\`while\`:** Evaluates condition *before* each iteration.
- **\`do...while\`:** Executes the loop body **at least once** before evaluating the condition.
- **\`foreach\`:** Most idiomatic loop for Indexed and Associative arrays (\`foreach ($student as $key => $value)\`).
- **\`break\`** exits the loop immediately; **\`continue\`** skips the current iteration and moves to the next one.`,
    },
    {
      id: B2.ch9LoopsCode,
      type: 'code',
      title: '9.1–9.5 All Loop Constructs & Break / Continue',
      language: 'php',
      content: `<?php

for ($i = 1; $i <= 5; $i++) {
    echo "for: $i\\n";
}

$w = 1;
while ($w <= 3) {
    echo "while: $w\\n";
    $w++;
}

$d = 1;
do {
    echo "do-while: $d\\n";
    $d++;
} while ($d <= 2);

$student = ["name" => "Dara", "age" => 20, "grade" => "A"];
foreach ($student as $key => $value) {
    echo "$key: $value\\n";
}

for ($i = 1; $i <= 10; $i++) {
    if ($i === 3) continue; // skip 3
    if ($i === 5) break;    // stop at 5
    echo "step: $i\\n";
}`,
    },
    {
      id: B2.ch10Heading,
      type: 'heading',
      title: 'Chapter 10: Arrays in PHP',
    },
    {
      id: B2.ch10TypesGuide,
      type: 'explanation',
      title: '10.1–10.4 Indexed, Associative & Multidimensional Arrays',
      content: `An **Array** stores multiple values inside a single variable in 3 primary forms:
1. **Indexed Array:** Zero-based numeric indices starting at \`0\`.
2. **Associative Array:** Named key-value pairs (\`["name" => "Dara", "city" => "Phnom Penh"]\`).
3. **Multidimensional Array:** Arrays nested inside other arrays for lists of records.`,
    },
    {
      id: B2.ch10TypesCode,
      type: 'code',
      title: '10.2–10.4 Indexed, Associative & Multidimensional Array Examples',
      language: 'php',
      content: `<?php

// Indexed
$fruits = ["Apple", "Banana", "Orange"];
echo $fruits[0] . " & " . $fruits[1] . "\\n";

// Associative
$student = ["name" => "Dara", "age" => 20, "city" => "Phnom Penh"];
echo $student["name"] . "\\n";

// Multidimensional
$students = [
    ["name" => "Dara", "age" => 20],
    ["name" => "Sok", "age" => 21],
];
echo $students[0]["name"] . "\\n";`,
    },
    {
      id: B2.ch10FunctionsTable,
      type: 'explanation',
      title: '10.5 Essential PHP Array Functions (14 Helpers)',
      content: `| Function | Role |
|---|---|
| \`count()\` | Count number of elements |
| \`array_push()\` | Append element(s) to end |
| \`array_pop()\` | Remove last element |
| \`array_unshift()\` | Prepend element(s) to start |
| \`array_shift()\` | Remove first element |
| \`array_merge()\` | Combine arrays |
| \`array_keys()\` | Get all keys |
| \`array_values()\` | Get all values (re-indexes numerically) |
| \`in_array()\` | Check if a value exists in array |
| \`sort()\` / \`rsort()\` | Sort ascending / descending |
| \`array_map()\` | Transform each element with a callback |
| \`array_filter()\` | Filter elements matching a predicate |
| \`array_reduce()\` | Reduce array to a single value |

*(Note: \`array_filter()\` preserves original keys. Wrap with \`array_values()\` when you want sequential 0-based keys!)*`,
    },
    {
      id: B2.ch10FilterCode,
      type: 'code',
      title: '10.5 array_filter() Preserving Keys & Re-indexing with array_values()',
      language: 'php',
      content: `<?php

$numbers = [1, 2, 3, 4, 5];
$evenNumbers = array_filter($numbers, function ($number) {
    return $number % 2 === 0;
});

print_r($evenNumbers);              // [1 => 2, 3 => 4]
print_r(array_values($evenNumbers)); // [0 => 2, 1 => 4]`,
    },
    {
      id: B2.exercise,
      type: 'exercise',
      title: 'Module 2 Practice: Match Expression & Array Filtering',
      language: 'php',
      content: `Run or edit the code below to print \`Grade B | Administrator | [2,4]\`.`,
      starterCode: `<?php
$score = 85;
$grade = ($score >= 90) ? "Grade A" : (($score >= 80) ? "Grade B" : "Grade C");
$role = "admin";
$label = match ($role) {
    "admin" => "Administrator",
    default => "Guest",
};
$evens = array_values(array_filter([1, 2, 3, 4, 5], fn($n) => $n % 2 === 0));
echo "$grade | $label | " . json_encode($evens);`,
      expectedOutput: 'Grade B | Administrator | [2,4]',
    },
    {
      id: B2.quiz,
      type: 'quiz',
      title: 'Module 2 Knowledge Check (Chapters 7–10)',
      questions: [
        {
          question: '1. Which operator checks that both value AND data type are equal?',
          options: ['==', '=', '===', '!='],
          correctIndex: 2,
          explanation: '=== compares both value and type strictly without type juggling.',
        },
        {
          question: '2. Which PHP array type uses named Key => Value pairs?',
          options: ['Indexed Array', 'Associative Array', 'String Array', 'Boolean Array'],
          correctIndex: 1,
          explanation: 'Associative arrays store named keys such as ["name" => "Dara"].',
        },
      ],
    },
  ],
};

export const LESSON_3_PHP_FUNCTIONS_STATE: Lesson = {
  id: 'lesson-course-php-backend-3',
  courseId: 'course-php-backend',
  orderIndex: 3,
  title: 'Ch. 11–16: Functions, Strings, HTML Forms, Superglobals, Includes & State',
  description:
    'Build typed, default, anonymous, and arrow functions (fn()), master Variable Scope (local/global/static), process Khmer UTF-8 strings safely with mb_strlen, validate GET/POST HTML forms, use Superglobals, modularize code with require_once, and manage Sessions & Secure/HttpOnly Cookies.',
  durationMinutes: 95,
  published: true,
  objectives: [
    'Write reusable PHP functions with parameter/return type declarations, defaults, closures, and arrow functions (fn())',
    'Understand Local, Global, and Static variable scope in PHP',
    'Manipulate strings safely—using mb_strlen($text, "UTF-8") for Khmer & Unicode characters instead of byte-counting strlen()',
    'Process HTML GET and POST forms, inspect $_SERVER[\'REQUEST_METHOD\'], and validate inputs with trim() and filter_var()',
    'Use PHP Superglobals ($_SERVER, $_GET, $_POST, $_FILES, $GLOBALS) and separate partials using include / require_once',
    'Start, read, unset, and destroy Server Sessions and configure Secure, HttpOnly, SameSite browser Cookies',
  ],
  expectedOutput: '30 | Khmer chars: 6 | HTML / CSS / PHP',
  commonMistakes: [
    'Using strlen() on Khmer text and getting byte count instead of character count with mb_strlen($text, "UTF-8")',
    'Sending passwords or sensitive fields over GET forms instead of POST over HTTPS',
    'Calling session_start() after HTML output has already been sent to the browser',
    'Relying on include instead of require_once for critical configuration/database files',
  ],
  summary:
    'Typed functions, Unicode-aware string utilities, validated POST handling, modular require_once templates, server-side $_SESSION management, and HttpOnly/Secure cookies form the core request-handling toolkit in PHP.',
  blocks: [
    {
      id: B3.ch11Heading,
      type: 'heading',
      title: 'Chapter 11: Functions in PHP',
    },
    {
      id: B3.ch11Guide,
      type: 'explanation',
      title: '11.1–11.9 Benefits, Types, Closures, Arrow Functions & Scope',
      content: `### 11.1–11.6 Why Functions Matter
Functions bundle reusable logic to reduce code duplication, simplify maintenance, break programs into small units, and make testing straightforward. PHP supports **Type Declarations** (\`function calculate(int $a, int $b): int\`) and **Default Parameters** (\`$name = "Guest"\`).

### 11.7 Anonymous & 11.8 Arrow Functions
Anonymous functions store closures in variables, while PHP **Arrow Functions** (\`fn($n) => $n * $n\`) offer a concise one-line syntax that automatically captures outer variables by value.

### 11.9 Variable Scope
- **Local Scope:** Variables declared inside a function exist only within that function.
- **Global Scope:** Outer variables accessed via \`global $var;\` or \`$GLOBALS['var']\`.
- **Static Variable Scope:** \`static $count = 0;\` preserves its value across repeated function calls.`,
    },
    {
      id: B3.ch11BasicsTypedCode,
      type: 'code',
      title: '11.2–11.6 Function Declaration, Parameters, Return, Types & Defaults',
      language: 'php',
      content: `<?php

function sayHello(): void {
    echo "Hello PHP\\n";
}

function greet(string $name): void {
    echo "Hello " . $name . "\\n";
}

function calculate(int $a, int $b): int {
    return $a + $b;
}

function welcome(string $name = "Guest"): string {
    return "Welcome " . $name;
}

sayHello();
greet("Dara");
echo calculate(10, 20) . "\\n"; // 30
echo welcome() . " | " . welcome("Dara") . "\\n";`,
    },
    {
      id: B3.ch11ClosuresArrowScopeCode,
      type: 'code',
      title: '11.7–11.9 Anonymous, Arrow Functions (fn()) & Local/Global/Static Scope',
      language: 'php',
      content: `<?php

$greet = function (string $name): string {
    return "Hello " . $name;
};
echo $greet("Dara") . "\\n";

$numbers = [1, 2, 3, 4];
$squares = array_map(fn($number) => $number * $number, $numbers);
print_r($squares);

$globalName = "Dara";
function showGlobal(): void {
    global $globalName;
    echo $globalName . "\\n";
}

function counter(): void {
    static $count = 0;
    $count++;
    echo $count . "\\n";
}

showGlobal();
counter(); // 1
counter(); // 2
counter(); // 3`,
    },
    {
      id: B3.ch12Heading,
      type: 'heading',
      title: 'Chapter 12: String Functions & UTF-8 Unicode',
    },
    {
      id: B3.ch12StringsGuide,
      type: 'explanation',
      title: '12.1–12.8 String Functions & Khmer Unicode Caution',
      content: `- **\`strlen()\` vs \`mb_strlen()\`:** \`strlen()\` counts raw **bytes**, not characters! Always use \`mb_strlen($text, "UTF-8")\` for **Khmer and Unicode text**.
- **Case & Whitespace:** \`strtoupper()\`, \`strtolower()\`, \`trim()\` (strips leading/trailing whitespace).
- **Replace & Extract:** \`str_replace()\`, \`substr()\`.
- **Split & Join:** \`explode(",", $text)\` splits a string into an array; \`implode(", ", $skills)\` joins an array back into a string.`,
    },
    {
      id: B3.ch12StringsCode,
      type: 'code',
      title: '12.1–12.8 Complete String Functions Examples',
      language: 'php',
      content: `<?php

echo strlen("Hello") . "\\n";                 // 5 bytes
echo mb_strlen("សួស្តី", "UTF-8") . "\\n";   // 6 Khmer characters

echo strtoupper("hello") . "\\n";           // HELLO
echo strtolower("HELLO") . "\\n";           // hello
echo trim("  Dara  ") . "\\n";              // Dara
echo str_replace("World", "PHP", "Hello World") . "\\n";
echo substr("Programming", 0, 7) . "\\n";   // Program

$result = explode(",", "HTML,CSS,PHP");
print_r($result);
echo implode(" / ", $result) . "\\n";`,
    },
    {
      id: B3.ch13Heading,
      type: 'heading',
      title: 'Chapter 13: Creating & Processing HTML Forms',
    },
    {
      id: B3.ch13GetPostGuide,
      type: 'explanation',
      title: '13.1–13.4 GET vs POST, Request Method & Form Validation',
      content: `- **\`GET\` Method (13.1):** Appends parameters to the URL query string (\`search.php?keyword=PHP\`). Ideal for Search, Filters, Pagination, and read-only queries. **Never** send passwords or secrets via \`GET\`.
- **\`POST\` Method (13.2):** Sends fields in the HTTP request body. Note that \`POST\` alone does not encrypt data—always pair with **HTTPS** and security controls.
- **Request Method & Validation (13.3–13.4):** Check \`$_SERVER['REQUEST_METHOD'] === 'POST'\`, clean whitespace with \`trim()\`, validate email format with \`filter_var($email, FILTER_VALIDATE_EMAIL)\`, and escape output with \`htmlspecialchars(..., ENT_QUOTES, 'UTF-8')\`.`,
    },
    {
      id: B3.ch13GetPostHtmlCode,
      type: 'code',
      title: '13.1–13.2 HTML GET & POST Forms + PHP Handlers',
      language: 'php',
      content: `<!-- search.html (GET) -->
<form method="GET" action="search.php">
    <input type="text" name="keyword">
    <button type="submit">Search</button>
</form>

<?php
// search.php
$keyword = $_GET['keyword'] ?? '';
echo htmlspecialchars($keyword, ENT_QUOTES, 'UTF-8');
?>

<!-- register.html (POST) -->
<form method="POST" action="register.php">
    <input type="text" name="username" placeholder="Username">
    <input type="email" name="email" placeholder="Email">
    <button type="submit">Register</button>
</form>`,
    },
    {
      id: B3.ch13ValidationCode,
      type: 'code',
      title: '13.3–13.4 POST Request Check & Server-Side Form Validation',
      language: 'php',
      content: `<?php

$errors = [];

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $email = trim($_POST['email'] ?? '');

    if ($username === '') {
        $errors[] = "Username is required";
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Invalid email address";
    }

    if (empty($errors)) {
        echo "Validation Successful: " . htmlspecialchars($username, ENT_QUOTES, 'UTF-8');
    }
}`,
    },
    {
      id: B3.ch14Heading,
      type: 'heading',
      title: 'Chapter 14: Superglobals in PHP',
    },
    {
      id: B3.ch14SuperglobalsTable,
      type: 'explanation',
      title: '14.1–14.5 All 9 PHP Superglobals',
      content: `Superglobals are built-in arrays accessible from any scope:

| Superglobal | Role |
|---|---|
| \`$_GET\` | GET query string inputs |
| \`$_POST\` | POST request body inputs |
| \`$_REQUEST\` | Combined GET/POST request data |
| \`$_SERVER\` | Server & HTTP request headers/metadata |
| \`$_SESSION\` | Server-side session variables |
| \`$_COOKIE\` | Browser cookie values |
| \`$_FILES\` | Uploaded file metadata |
| \`$_ENV\` | Environment variables |
| \`$GLOBALS\` | Access global variables inside functions |`,
    },
    {
      id: B3.ch14SuperglobalsCode,
      type: 'code',
      title: '14.1–14.5 Using $_SERVER, $_GET, $_POST, $_FILES & $GLOBALS',
      language: 'php',
      content: `<?php

echo ($_SERVER['REQUEST_METHOD'] ?? 'CLI') . "\\n";
echo ($_SERVER['PHP_SELF'] ?? '') . "\\n";
echo ($_SERVER['SERVER_NAME'] ?? 'localhost') . "\\n";

$id = $_GET['id'] ?? null;
$username = $_POST['username'] ?? '';
if (isset($_FILES['image'])) {
    print_r($_FILES['image']);
}

$name = "Dara";
function showGlobalViaArray(): void {
    echo $GLOBALS['name'] . "\\n";
}
showGlobalViaArray();`,
    },
    {
      id: B3.ch15Heading,
      type: 'heading',
      title: 'Chapter 15: Modular Code with Include & Require',
    },
    {
      id: B3.ch15IncludeRequireGuide,
      type: 'explanation',
      title: '15.1–15.3 include, require, include_once & require_once',
      content: `- **\`include\`:** Emits a warning if missing, allowing execution to continue.
- **\`require\`:** Triggers a fatal error if missing—use for essential files like \`config/database.php\`.
- **\`include_once\` / \`require_once\`:** Ensures a file is included only once to prevent duplicate class/function declarations.

\`\`\`text
project/
├── index.php
├── includes/ (header.php, navbar.php, footer.php)
└── config/database.php
\`\`\``,
    },
    {
      id: B3.ch15IncludeRequireCode,
      type: 'code',
      title: '15.3 Modular Page Layout with require_once',
      language: 'php',
      content: `<?php
require_once 'includes/header.php';
require_once 'includes/navbar.php';
?>
<main>
    <h1>Welcome to PHP Website</h1>
</main>
<?php
require_once 'includes/footer.php';
?>`,
    },
    {
      id: B3.ch16Heading,
      type: 'heading',
      title: 'Chapter 16: Sessions & Cookies',
    },
    {
      id: B3.ch16SessionCookieGuide,
      type: 'explanation',
      title: '16.1–16.3 Sessions vs Cookies Comparison',
      content: `| Aspect | Session (\`$_SESSION\`) | Cookie (\`$_COOKIE\`) |
|---|---|---|
| Stored On | Server-side | User's Browser |
| Security | Safer for sensitive/auth data | Never store sensitive secrets |
| Size Limit | Depends on server resources | Small (~4KB) |
| Lifetime | Configurable on server | Configurable expiration |
| Typical Use | Login State | UI Preferences |

Call \`session_start()\` **before any output** is sent to the browser. Secure Cookies require HTTPS and should configure \`HttpOnly\`, \`Secure\`, and \`SameSite\`.`,
    },
    {
      id: B3.ch16SessionCode,
      type: 'code',
      title: '16.1 Starting, Reading, Unsetting & Destroying a Session',
      language: 'php',
      content: `<?php
session_start();

// Set & read
$_SESSION['username'] = 'Dara';
echo $_SESSION['username'] ?? 'Guest';

// Remove one key
unset($_SESSION['username']);

// Destroy full session on logout
$_SESSION = [];
session_destroy();`,
    },
    {
      id: B3.ch16CookieCode,
      type: 'code',
      title: '16.2 Setting, Reading & Deleting Secure HttpOnly Cookies',
      language: 'php',
      content: `<?php

// Set Secure + HttpOnly cookie (expires in 1 hour)
setcookie("username", "Dara", [
    "expires" => time() + 3600,
    "path" => "/",
    "secure" => true,
    "httponly" => true,
    "samesite" => "Lax",
]);

// Read cookie
$username = $_COOKIE['username'] ?? 'Guest';
echo $username;

// Delete cookie by setting past expiration
setcookie("username", "", time() - 3600, "/");`,
    },
    {
      id: B3.exercise,
      type: 'exercise',
      title: 'Module 3 Practice: Typed Functions & Khmer UTF-8 Strings',
      language: 'php',
      content: `Run or edit the PHP script to print \`30 | 6 | HTML / CSS / PHP\`.`,
      starterCode: `<?php
function add(int $a, int $b): int { return $a + $b; }
$len = mb_strlen("សួស្តី", "UTF-8");
$skills = implode(" / ", explode(",", "HTML,CSS,PHP"));
echo add(10, 20) . " | $len | $skills";`,
      expectedOutput: '30 | 6 | HTML / CSS / PHP',
    },
    {
      id: B3.quiz,
      type: 'quiz',
      title: 'Module 3 Knowledge Check (Chapters 11–16)',
      questions: [
        {
          question: '1. What does `session_start()` do?',
          options: [
            'Creates a MySQL database',
            'Starts or resumes a PHP session',
            'Deletes browser cookies',
            'Shuts down the web server',
          ],
          correctIndex: 1,
          explanation: 'session_start() initializes or resumes server-side session storage before any output is emitted.',
        },
        {
          question: '2. Why should you use `mb_strlen($text, "UTF-8")` instead of `strlen($text)` for Khmer text?',
          options: [
            'strlen() counts raw bytes rather than multi-byte Unicode characters',
            'strlen() converts text to uppercase',
            'mb_strlen() automatically saves to a database',
            'strlen() only accepts arrays',
          ],
          correctIndex: 0,
          explanation: 'Khmer characters take multiple UTF-8 bytes each, so strlen() overcounts compared to mb_strlen().',
        },
      ],
    },
  ],
};

export const LESSON_4_PHP_PDO_OOP_ERRORS: Lesson = {
  id: 'lesson-course-php-backend-4',
  courseId: 'course-php-backend',
  orderIndex: 4,
  title: 'Ch. 17–19: MySQL & PDO CRUD, Object-Oriented PHP & Error Handling',
  description:
    'Create MySQL databases and tables, connect via PDO with exceptions enabled, execute prepared INSERT/SELECT/UPDATE/DELETE CRUD queries, build clean OOP classes (Constructors, Access Modifiers, Encapsulation, Inheritance, Interfaces/Polymorphism, Abstract Classes, Static), and manage runtime errors & custom Exceptions in dev vs production.',
  durationMinutes: 95,
  published: true,
  objectives: [
    'Design a MySQL users table and connect securely with PDO and PDO::ERRMODE_EXCEPTION',
    'Perform full CRUD (INSERT, SELECT, UPDATE, DELETE) with prepared statements and parameter binding',
    'Model real-world entities using OOP: Classes, Objects, $this, Constructors, public/protected/private, Encapsulation, Inheritance, Interfaces, Abstract Classes, and Static members',
    'Handle exceptions cleanly with try/catch/finally and define domain-specific Custom Exception classes',
    'Configure production error settings (display_errors = 0, log_errors = 1) so secrets are never leaked',
  ],
  expectedOutput: 'Balance: 100 | Paid 100 by Card | Access Granted',
  commonMistakes: [
    'Using local root/empty-password credentials verbatim in production environments',
    'Concatenating variables directly inside SQL strings instead of $pdo->prepare()',
    'Leaving display_errors enabled in production and exposing stack traces or DB credentials',
  ],
  summary:
    'PDO prepared CRUD, well-encapsulated OOP classes & interfaces, and production-safe try/catch/finally error logging form the backbone of maintainable PHP backend architecture.',
  blocks: [
    {
      id: B4.ch17Heading,
      type: 'heading',
      title: 'Chapter 17: Connecting to MySQL with PDO (CRUD)',
    },
    {
      id: B4.ch17IntroCrudTable,
      type: 'explanation',
      title: '17.1–17.7 Database Overview & CRUD Summary',
      content: `A **Database** persistently stores structured entities (User Accounts, Products, Orders, Students, Payments). **PDO (PHP Data Objects)** provides a consistent, secure PHP interface for MySQL and other relational databases.

| Operation | SQL | Meaning |
|---|---|---|
| **C**reate | \`INSERT\` | Insert new record |
| **R**ead | \`SELECT\` | Query records |
| **U**pdate | \`UPDATE\` | Modify existing record |
| **D**elete | \`DELETE\` | Remove record |

*(Note: Local \`root\` / empty-password examples below are strictly for local development—never deploy default credentials to production.)*`,
    },
    {
      id: B4.ch17SqlCode,
      type: 'code',
      title: '17.2 Creating Database study_code & Table users',
      language: 'sql',
      content: `CREATE DATABASE study_code;
USE study_code;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`,
    },
    {
      id: B4.ch17PdoConnectCode,
      type: 'code',
      title: '17.3 Connecting to MySQL Using PDO (database.php)',
      language: 'php',
      content: `<?php

$host = "localhost";
$dbname = "study_code";
$username = "root";
$password = "";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "Database Connected Successfully";
} catch (PDOException $e) {
    error_log($e->getMessage());
    exit("Database connection failed.");
}`,
    },
    {
      id: B4.ch17PdoCrudCode,
      type: 'code',
      title: '17.4–17.7 Prepared INSERT, SELECT, UPDATE & DELETE CRUD Operations',
      language: 'php',
      content: `<?php
require_once 'database.php';

// 17.4 INSERT Data (Prepared Statement prevents SQL Injection)
$insert = $pdo->prepare(
    "INSERT INTO users (username, email, password) VALUES (:username, :email, :password)"
);
$insert->execute([
    ':username' => 'Dara',
    ':email' => 'dara@example.com',
    ':password' => password_hash('12345678', PASSWORD_DEFAULT),
]);

// 17.5 SELECT Data
$users = $pdo->query("SELECT * FROM users")->fetchAll(PDO::FETCH_ASSOC);
foreach ($users as $user) {
    echo htmlspecialchars($user['username'], ENT_QUOTES, 'UTF-8') . "<br>";
}

// 17.6 UPDATE Data
$update = $pdo->prepare("UPDATE users SET username = :username WHERE id = :id");
$update->execute([':username' => 'Dara Hout', ':id' => 1]);

// 17.7 DELETE Data
$delete = $pdo->prepare("DELETE FROM users WHERE id = :id");
$delete->execute([':id' => 1]);`,
    },
    {
      id: B4.ch18Heading,
      type: 'heading',
      title: 'Chapter 18: PHP Object-Oriented Programming (OOP)',
    },
    {
      id: B4.ch18OopIntroModifiers,
      type: 'explanation',
      title: '18.1–18.4 OOP Pillars, Keywords & Access Modifiers',
      content: `**OOP** organizes code around **Classes** (blueprints) and **Objects** (instances):
- **Core Concepts:** Class, Object, Encapsulation, Inheritance, Polymorphism, Abstraction.
- **Keywords:** \`class\`, \`new\`, \`$this\` (current object), \`->\` (member access), \`__construct\` (auto-invoked on \`new\`), \`::\` (static member access).

| Modifier | Visibility |
|---|---|
| \`public\` | Accessible everywhere |
| \`protected\` | Accessible inside the class and child subclasses |
| \`private\` | Accessible only inside the defining class |`,
    },
    {
      id: B4.ch18ClassConstructorCode,
      type: 'code',
      title: '18.2–18.4 Class, Object, Constructor & Access Modifiers',
      language: 'php',
      content: `<?php

class Student {
    public string $name;

    public function __construct(string $name) {
        $this->name = $name;
    }

    public function introduce(): void {
        echo "My name is " . $this->name . "\\n";
    }
}

class User {
    public string $name = "Dara";
    protected string $role = "Student";
    private string $password = "secret";

    public function showRole(): string {
        return $this->role;
    }
}

$student = new Student("Dara");
$student->introduce();

$user = new User();
echo $user->name . " (" . $user->showRole() . ")\\n";`,
    },
    {
      id: B4.ch18EncapsulationInheritCode,
      type: 'code',
      title: '18.5–18.6 Encapsulation (BankAccount) & Inheritance (Animal / Dog)',
      language: 'php',
      content: `<?php

// 18.5 Encapsulation
class BankAccount {
    private float $balance = 0;

    public function deposit(float $amount): void {
        if ($amount <= 0) {
            throw new InvalidArgumentException("Amount must be positive");
        }
        $this->balance += $amount;
    }

    public function getBalance(): float {
        return $this->balance;
    }
}

$account = new BankAccount();
$account->deposit(100);
echo "Balance: " . $account->getBalance() . "\\n";

// 18.6 Inheritance
class Animal {
    public function eat(): void { echo "Animal is eating\\n"; }
}
class Dog extends Animal {
    public function bark(): void { echo "Dog is barking\\n"; }
}

$dog = new Dog();
$dog->eat();
$dog->bark();`,
    },
    {
      id: B4.ch18PolyAbstractStaticCode,
      type: 'code',
      title: '18.7–18.9 Polymorphism (Interfaces), Abstract Classes & Static Methods',
      language: 'php',
      content: `<?php

// 18.7 Polymorphism
interface Payment {
    public function pay(float $amount): void;
}
class CashPayment implements Payment {
    public function pay(float $amount): void { echo "Paid $amount by Cash\\n"; }
}
class CardPayment implements Payment {
    public function pay(float $amount): void { echo "Paid $amount by Card\\n"; }
}

$payment = new CardPayment();
$payment->pay(100);

// 18.8 Abstract Class
abstract class Shape {
    abstract public function calculateArea(): float;
}
class Circle extends Shape {
    public function __construct(private float $radius) {}
    public function calculateArea(): float {
        return pi() * ($this->radius ** 2);
    }
}
echo round((new Circle(5))->calculateArea(), 2) . "\\n";

// 18.9 Static Methods & Properties (::)
class Calculator {
    public static function add(int $a, int $b): int {
        return $a + $b;
    }
}
echo Calculator::add(10, 20) . "\\n";`,
    },
    {
      id: B4.ch19Heading,
      type: 'heading',
      title: 'Chapter 19: Error & Exception Handling',
    },
    {
      id: B4.ch19ErrorsGuide,
      type: 'explanation',
      title: '19.1–19.5 Error Types, Try/Catch/Finally & Development vs Production',
      content: `- **Error Categories:** Syntax Error, Runtime Error, Logical Error, Type Error, and Exception.
- **\`try / catch / finally\`:** \`try\` wraps risky code, \`catch\` intercepts thrown exceptions, and \`finally\` always executes afterward.
- **Development vs Production:**
  - *Development:* Enable error reporting and display detailed debug diagnostics while logging issues.
  - *Production:* **Never display detailed errors, DB passwords, or server paths to users.** Disable \`display_errors\` (\`'0'\`) and log errors safely with \`log_errors = '1'\`.`,
    },
    {
      id: B4.ch19TryCatchFinallyCode,
      type: 'code',
      title: '19.2–19.3 Try, Catch & Finally',
      language: 'php',
      content: `<?php

try {
    $number = 10;
    if ($number > 5) {
        throw new Exception("Number is too large");
    }
} catch (Exception $e) {
    echo $e->getMessage() . "\\n";
} finally {
    echo "Finished\\n";
}`,
    },
    {
      id: B4.ch19CustomProdCode,
      type: 'code',
      title: '19.4–19.5 Custom Exception & Production Error Configuration',
      language: 'php',
      content: `<?php

ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

class AgeException extends Exception {}

function checkAge(int $age): string {
    if ($age < 18) {
        throw new AgeException("Age is not allowed");
    }
    return "Access Granted";
}

try {
    echo checkAge(20) . "\\n";
    echo checkAge(15) . "\\n";
} catch (AgeException $e) {
    echo $e->getMessage() . "\\n";
}`,
    },
    {
      id: B4.exercise,
      type: 'exercise',
      title: 'Module 4 Practice: OOP Encapsulation, Interface & Exceptions',
      language: 'php',
      content: `Run or edit the PHP snippet to print \`Balance: 100 | Paid 100 by Card | Access Granted\`.`,
      starterCode: `<?php
interface Payment { public function pay(float $amount): string; }
class CardPayment implements Payment {
    public function pay(float $amount): string { return "Paid $amount by Card"; }
}
class BankAccount {
    private float $balance = 0;
    public function deposit(float $amount): void {
        if ($amount <= 0) throw new InvalidArgumentException("Positive only");
        $this->balance += $amount;
    }
    public function getBalance(): float { return $this->balance; }
}
$acc = new BankAccount();
$acc->deposit(100);
$pay = (new CardPayment())->pay(100);
echo "Balance: " . $acc->getBalance() . " | $pay | Access Granted";`,
      expectedOutput: 'Balance: 100 | Paid 100 by Card | Access Granted',
    },
    {
      id: B4.quiz,
      type: 'quiz',
      title: 'Module 4 Knowledge Check (Chapters 17–19)',
      questions: [
        {
          question: '1. What is PDO used for in PHP?',
          options: ['Generating CSS', 'Connecting to and querying databases', 'Rendering HTML tags', 'Processing images'],
          correctIndex: 1,
          explanation: 'PDO (PHP Data Objects) connects securely to databases and supports prepared statements.',
        },
        {
          question: '2. Which Access Modifier restricts access exclusively to the declaring class?',
          options: ['public', 'protected', 'private', 'static'],
          correctIndex: 2,
          explanation: 'private members can only be accessed inside the exact class where they are defined.',
        },
      ],
    },
  ],
};

export const PHP_MODULES_PART_A: Lesson[] = [
  LESSON_2_PHP_CONTROL_ARRAYS,
  LESSON_3_PHP_FUNCTIONS_STATE,
  LESSON_4_PHP_PDO_OOP_ERRORS,
];

export const PHP_MODULES_PART_A_KH = {
  [LESSON_2_PHP_CONTROL_ARRAYS.id]: {
    title: 'ជំពូកទី៧–១០៖ Operators, លក្ខខណ្ឌ, រង្វិលជុំ (Loops) និង Arrays',
    description:
      'សិក្សាលម្អិតពី Arithmetic, Assignment, Comparison (===, <=>), Logical, String (. / .=), Null Coalescing (??), Ternary, លក្ខខណ្ឌ if/switch/PHP 8 match, Loops (for, while, do-while, foreach, break/continue) និង Arrays ទាំង ៣ ប្រភេទព្រមទាំង Array Functions ១៤ មុខ។',
    objectives: [
      'ប្រើប្រាស់ Arithmetic, Assignment, Logical, String, Null Coalescing (??) និង Ternary Operators',
      'ប្រើ === និង !== ជំនួស == ដើម្បីការពារកំហុស Type Juggling',
      'សរសេរលក្ខខណ្ឌ if/elseif/else, switch (មាន break) និង PHP 8.0 match expression',
      'អនុវត្ត Loops (for, while, do...while, foreach ជាមួយ key => value, break និង continue)',
      'បង្កើត Indexed, Associative, Multidimensional Arrays និងប្រើ array_filter + array_values',
    ],
    commonMistakes: [
      'ប្រើ == ជំនួស === ពេលប្រៀបធៀបតម្លៃនិងប្រភេទទិន្នន័យ',
      'ភ្លេច break; ក្នុង switch statement',
      'ភ្លេចប្រើ array_values() បន្ទាប់ពី array_filter() ពេលត្រូវការ Index ចាប់ពី 0 ឡើងវិញ',
    ],
    summary:
      'ការប្រើ ===, ??, match(), foreach និង array_map/array_filter/array_reduce ជួយឱ្យលំហូរកូដ PHP មានភាពច្បាស់លាស់ និងងាយថែទាំ។',
    blocks: {
      [B2.ch7Heading]: { title: 'ជំពូកទី៧៖ Operators ក្នុង PHP' },
      [B2.ch7ArithAssignTable]: {
        title: '៧.១–៧.២ Arithmetic និង Assignment Operators',
        content: `### ៧.១ Arithmetic Operators
| Operator | អត្ថន័យ | ឧទាហរណ៍ |
|---|---|---|
| \`+\` | បូក | \`$a + $b\` |
| \`-\` | ដក | \`$a - $b\` |
| \`*\` | គុណ | \`$a * $b\` |
| \`/\` | ចែក | \`$a / $b\` |
| \`%\` | ចែកយកសំណល់ | \`$a % $b\` |
| \`**\` | លើកជាស្វ័យគុណ | \`$a ** $b\` |

### ៧.២ Assignment Operators
| Operator | ឧទាហរណ៍ | អត្ថន័យ |
|---|---|---|
| \`=\` | \`$a = 10\` | ផ្ដល់តម្លៃ |
| \`+=\` | \`$a += 5\` | បូកបន្ថែម |
| \`-=\` | \`$a -= 5\` | ដកចេញ |
| \`*=\` | \`$a *= 5\` | គុណ |
| \`/=\` | \`$a /= 5\` | ចែក |
| \`%=\` | \`$a %= 5\` | យកសំណល់ |`,
      },
      [B2.ch7ArithAssignCode]: { title: '៧.១–៧.២ ឧទាហរណ៍ Arithmetic និង Assignment' },
      [B2.ch7CompLogicTable]: {
        title: '៧.៣–៧.៧ Comparison (=== ទល់នឹង ==), Logical, String, ?? និង Ternary',
        content: `### ៧.៣ Comparison Operators
| Operator | អត្ថន័យ |
|---|---|
| \`==\` | ស្មើគ្នាតាមតម្លៃ (Type Juggling) |
| \`===\` | ស្មើគ្នាទាំងតម្លៃ និងប្រភេទ |
| \`!=\` / \`!==\` | មិនស្មើ / មិនស្មើតាមតម្លៃ ឬប្រភេទ |
| \`>\`, \`<\`, \`>=\`, \`<=\` | ប្រៀបធៀបធំ/តូច |
| \`<=>\` | ប្រៀបធៀបបែប Spaceship |

**គួរប្រើ \`===\` និង \`!==\` ជានិច្ច** ដើម្បីជៀសវាងកំហុស Type Juggling។

### ៧.៤–៧.៧ Logical, String, ?? និង Ternary
- **Logical:** \`&&\`, \`||\`, \`!\`, \`and\`, \`or\`, \`xor\`។
- **String:** \`.\` (ភ្ជាប់ String) និង \`.=\` (ភ្ជាប់ និងរក្សាទុក)។
- **Null Coalescing (\`??\`):** \`$_GET['username'] ?? 'Guest'\` ផ្ដល់តម្លៃលំនាំដើមពេល Key គ្មាន ឬ NULL។
- **Ternary (\`?:\`):** \`($age >= 18) ? "Adult" : "Minor"\`។`,
      },
      [B2.ch7CompStringNullTernaryCode]: { title: '៧.៣–៧.៧ ឧទាហរណ៍ Strict ===, Logical, String .=, ?? និង Ternary' },
      [B2.ch8Heading]: { title: 'ជំពូកទី៨៖ លក្ខខណ្ឌ (Conditional Statements)' },
      [B2.ch8Guide]: {
        title: '៨.១–៨.៥ If/Elseif/Else, Switch និង Match Expression (PHP 8.0)',
        content: `- **\`if / elseif / else\`:** ត្រួតពិនិត្យលក្ខខណ្ឌតាមលំដាប់។
- **\`switch\`:** ប្រើ \`break;\` ដើម្បីបញ្ឈប់ការបន្តទៅ Case បន្ទាប់។
- **\`match\` (PHP 8.0+):** ប្រើការប្រៀបធៀបតឹងរ៉ឹង (\`===\`) ទាំងតម្លៃ និងប្រភេទ ហើយបញ្ជូនតម្លៃត្រឡប់មកវិញដោយផ្ទាល់។`,
      },
      [B2.ch8IfSwitchMatchCode]: { title: '៨.១–៨.៥ ឧទាហរណ៍ If/Elseif, Switch និង Match' },
      [B2.ch9Heading]: { title: 'ជំពូកទី៩៖ រង្វិលជុំ (Loops)' },
      [B2.ch9Guide]: {
        title: '៩.១–៩.៥ For, While, Do...While, Foreach, Break និង Continue',
        content: `- **\`for\`:** ១) កំណត់ \`$i = 1\` ២) ពិនិត្យ \`$i <= 5\` ៣) ប្រតិបត្តិកូដ ៤) បង្កើន \`$i++\` ៥) បន្តរហូតលក្ខខណ្ឌមិនពិត។
- **\`while\`:** ពិនិត្យលក្ខខណ្ឌមុនពេលដំណើរការ។
- **\`do...while\`:** ដំណើរការកូដយ៉ាងហោចណាស់មួយដង មុនពេលពិនិត្យលក្ខខណ្ឌ។
- **\`foreach\`:** ប្រើសម្រាប់ Array (រួមទាំង \`$key => $value\`)។
- **\`break\`** បញ្ឈប់ Loop និង **\`continue\`** រំលងជុំបច្ចុប្បន្ន។`,
      },
      [B2.ch9LoopsCode]: { title: '៩.១–៩.៥ ឧទាហរណ៍ Loops ទាំងអស់ និង Break / Continue' },
      [B2.ch10Heading]: { title: 'ជំពូកទី១០៖ Arrays ក្នុង PHP' },
      [B2.ch10TypesGuide]: {
        title: '១០.១–១០.៤ Indexed, Associative និង Multidimensional Arrays',
        content: `Array មាន ៣ ប្រភេទសំខាន់ៗ៖
1. **Indexed Array:** ប្រើលេខ Index ចាប់ពី 0។
2. **Associative Array:** ប្រើ Key និង Value (\`["name" => "Dara"]\`)។
3. **Multidimensional Array:** Array នៅក្នុង Array។`,
      },
      [B2.ch10TypesCode]: { title: '១០.២–១០.៤ ឧទាហរណ៍ Array ទាំង ៣ ប្រភេទ' },
      [B2.ch10FunctionsTable]: {
        title: '១០.៥ Array Functions សំខាន់ៗ (១៤ Functions)',
        content: `| Function | តួនាទី |
|---|---|
| \`count()\` | រាប់ចំនួនធាតុ |
| \`array_push()\` | បន្ថែមធាតុទៅចុង Array |
| \`array_pop()\` | ដកធាតុចុងក្រោយ |
| \`array_unshift()\` | បន្ថែមធាតុខាងដើម |
| \`array_shift()\` | ដកធាតុខាងដើម |
| \`array_merge()\` | បញ្ចូល Array |
| \`array_keys()\` / \`array_values()\` | ទទួលយក Keys / Values |
| \`in_array()\` | ពិនិត្យថាមានតម្លៃក្នុង Array ឬអត់ |
| \`sort()\` / \`rsort()\` | តម្រៀបតូចទៅធំ / ធំទៅតូច |
| \`array_map()\` | អនុវត្ត Function លើធាតុ |
| \`array_filter()\` | ចម្រោះធាតុ |
| \`array_reduce()\` | បង្រួម Array ទៅជាតម្លៃតែមួយ |

*(ចំណាំ៖ \`array_filter()\` រក្សា Key ដើម។ ប្រសិនបើចង់រៀបចំ Index ឡើងវិញ អាចប្រើ \`array_values()\`។)*`,
      },
      [B2.ch10FilterCode]: { title: '១០.៥ ឧទាហរណ៍ array_filter() និង array_values()' },
      [B2.exercise]: {
        title: 'លំហាត់អនុវត្តមេរៀនទី២៖ Match Expression និង Array Filtering',
        content: `ដំណើរការកូដដើម្បីបង្ហាញ \`Grade B | Administrator | [2,4]\`។`,
      },
      [B2.quiz]: {
        title: 'សំណួរវាស់ស្ទង់ចំណេះដឹងមេរៀនទី២ (ជំពូកទី៧–១០)',
        questions: [
          {
            question: '១. តើ Operator ណាពិនិត្យតម្លៃ និងប្រភេទទិន្នន័យដូចគ្នា?',
            options: ['==', '=', '===', '!='],
            explanation: '=== ពិនិត្យទាំងតម្លៃ និងប្រភេទទិន្នន័យដោយមិនធ្វើ Type Juggling។',
          },
          {
            question: '២. តើ Array ប្រភេទណាប្រើ Key និង Value?',
            options: ['Indexed Array', 'Associative Array', 'String Array', 'Boolean Array'],
            explanation: 'Associative Array ប្រើឈ្មោះ Key និង Value ដូចជា ["name" => "Dara"]។',
          },
        ],
      },
    },
  },
  [LESSON_3_PHP_FUNCTIONS_STATE.id]: {
    title: 'ជំពូកទី១១–១៦៖ Functions, Strings, HTML Forms, Superglobals, Include និង Sessions/Cookies',
    description:
      'សរសេរ Functions (Type Declaration, Default, Anonymous, Arrow fn()), Variable Scope (Local/Global/Static), String Functions (mb_strlen សម្រាប់អក្សរខ្មែរ), HTML Forms (GET vs POST & Validation), Superglobals, Include/Require និង Sessions/Cookies។',
    objectives: [
      'បង្កើត Function មាន Type Declaration, Default Params, Anonymous និង Arrow Functions fn()',
      'បែងចែក Local, Global និង Static Variable Scope',
      'ប្រើ String Functions និងប្រើ mb_strlen($text, "UTF-8") សម្រាប់អក្សរខ្មែរ និង Unicode',
      'បង្កើត HTML Form (GET vs POST) ពិនិត្យ REQUEST_METHOD និងធ្វើ Form Validation',
      'ប្រើ Superglobals ($_SERVER, $_GET, $_POST, $_FILES, $GLOBALS) និង require_once',
      'គ្រប់គ្រង Sessions (start/get/unset/destroy) និង Cookies (Secure + HttpOnly + SameSite)',
    ],
    commonMistakes: [
      'ប្រើ strlen() ជំនួស mb_strlen($text, "UTF-8") សម្រាប់រាប់តួអក្សរខ្មែរ',
      'ផ្ញើ Password តាម GET Method ជំនួស POST + HTTPS',
      'ហៅ session_start() បន្ទាប់ពីបញ្ចេញ Output ទៅ Browser រួចហើយ',
      'ប្រើ include ជំនួស require_once សម្រាប់ឯកសារ Database ឬ Config សំខាន់ៗ',
    ],
    summary:
      'Typed Functions, Unicode String Functions, POST Form Validation, require_once, Server Sessions និង HttpOnly Secure Cookies គឺជាស្នូលនៃការគ្រប់គ្រង Request និង State ក្នុង PHP។',
    blocks: {
      [B3.ch11Heading]: { title: 'ជំពូកទី១១៖ Functions ក្នុង PHP' },
      [B3.ch11Guide]: {
        title: '១១.១–១១.៩ អត្ថប្រយោជន៍, Type Declaration, Arrow Functions និង Scope',
        content: `### ១១.១–១១.៦ Functions & Types
Function កាត់បន្ថយកូដស្ទួន ងាយថែទាំ និងងាយធ្វើតេស្ត។ អាចកំណត់ **Type Declaration** (\`function calculate(int $a, int $b): int\`) និង **Default Parameters**។

### ១១.៧–១១.៨ Anonymous & Arrow Functions
Arrow Function ប្រើ Syntax \`fn()\` ហើយទទួល Variable ពី Scope ខាងក្រៅដោយស្វ័យប្រវត្តិតាម Value។

### ១១.៩ Variable Scope
- **Local Scope:** ប្រើបានតែក្នុង Function។
- **Global Scope:** ប្រើ \`global $name;\` ឬ \`$GLOBALS['name']\`។
- **Static Variable:** \`static $count = 0;\` រក្សាតម្លៃរវាងការហៅ Function ម្ដងៗ។`,
      },
      [B3.ch11BasicsTypedCode]: { title: '១១.២–១១.៦ Function Parameters, Return, Type Declaration និង Defaults' },
      [B3.ch11ClosuresArrowScopeCode]: { title: '១១.៧–១១.៩ Anonymous, Arrow Functions និង Local/Global/Static Scope' },
      [B3.ch12Heading]: { title: 'ជំពូកទី១២៖ String Functions និងអក្សរខ្មែរ UTF-8' },
      [B3.ch12StringsGuide]: {
        title: '១២.១–១២.៨ String Functions សំខាន់ៗ',
        content: `- **\`strlen()\` ទល់នឹង \`mb_strlen()\`:** \`strlen()\` រាប់ Bytes មិនមែនចំនួនតួអក្សរដោយផ្ទាល់ទេ។ សម្រាប់ **អក្សរខ្មែរ និង Unicode** ត្រូវប្រើ \`mb_strlen($text, "UTF-8")\`!
- **ការបំលែង & កាត់ត៖** \`strtoupper()\`, \`strtolower()\`, \`trim()\`, \`str_replace()\`, \`substr()\`។
- **បំបែក & បញ្ចូល៖** \`explode(",", $text)\` បំបែកទៅ Array; \`implode(", ", $skills)\` បញ្ចូលទៅ String។`,
      },
      [B3.ch12StringsCode]: { title: '១២.១–១២.៨ ឧទាហរណ៍ String Functions និង mb_strlen' },
      [B3.ch13Heading]: { title: 'ជំពូកទី១៣៖ ការបង្កើត និងប្រើប្រាស់ HTML Form' },
      [B3.ch13GetPostGuide]: {
        title: '១៣.១–១៣.៤ GET Method, POST Method, Request Method និង Form Validation',
        content: `- **GET Method (១៣.១):** បញ្ជូនទិន្នន័យតាម URL (\`search.php?keyword=PHP\`) សាកសមសម្រាប់ Search, Filter, Pagination — **មិនគួរផ្ញើ Password តាម GET ទេ**។
- **POST Method (១៣.២):** បញ្ជូនក្នុង HTTP Body។ ចំណាំ៖ POST មិនធ្វើឱ្យមានសុវត្ថិភាពដោយខ្លួនឯងទេ ត្រូវប្រើ HTTPS។
- **Request Method & Validation (១៣.៣–១៣.៤):** ពិនិត្យ \`$_SERVER['REQUEST_METHOD'] === 'POST'\`, \`trim()\`, \`filter_var($email, FILTER_VALIDATE_EMAIL)\` និង Escape ដោយ \`htmlspecialchars()\`។`,
      },
      [B3.ch13GetPostHtmlCode]: { title: '១៣.១–១៣.២ ឧទាហរណ៍ HTML GET/POST Form និង search.php' },
      [B3.ch13ValidationCode]: { title: '១៣.៣–១៣.៤ ការពិនិត្យ POST Request និង Form Validation' },
      [B3.ch14Heading]: { title: 'ជំពូកទី១៤៖ Superglobals ក្នុង PHP' },
      [B3.ch14SuperglobalsTable]: {
        title: '១៤.១–១៤.៥ តារាង Superglobals ទាំង ៩',
        content: `| Superglobal | មុខងារ |
|---|---|
| \`$_GET\` / \`$_POST\` / \`$_REQUEST\` | ទទួលទិន្នន័យ Request |
| \`$_SERVER\` | ព័ត៌មាន Server និង Request |
| \`$_SESSION\` / \`$_COOKIE\` | រក្សាទុក Session និង Cookie |
| \`$_FILES\` / \`$_ENV\` / \`$GLOBALS\` | File Upload, Env Vars និង Global Variables |`,
      },
      [B3.ch14SuperglobalsCode]: { title: '១៤.១–១៤.៥ ឧទាហរណ៍ $_SERVER, $_GET, $_POST, $_FILES និង $GLOBALS' },
      [B3.ch15Heading]: { title: 'ជំពូកទី១៥៖ ការបែងចែកកូដដោយ Include និង Require' },
      [B3.ch15IncludeRequireGuide]: {
        title: '១៥.១–១៥.៣ include, require, include_once និង require_once',
        content: `- **\`include\`:** បង្ហាញ Warning បើគ្មានឯកសារ ហើយបន្តដំណើរការ។
- **\`require\`:** បង្កើត Error បញ្ឈប់ការប្រតិបត្តិបើគ្មានឯកសារ។
- **\`include_once\` / \`require_once\`:** បញ្ចូលឯកសារតែមួយដង ជៀសវាងការបញ្ចូលស្ទួន។`,
      },
      [B3.ch15IncludeRequireCode]: { title: '១៥.៣ ការរៀបចំ index.php ដោយ require_once' },
      [B3.ch16Heading]: { title: 'ជំពូកទី១៦៖ Sessions និង Cookies' },
      [B3.ch16SessionCookieGuide]: {
        title: '១៦.១–១៦.៣ ភាពខុសគ្នារវាង Session និង Cookie',
        content: `| លក្ខណៈ | Session | Cookie |
|---|---|---|
| រក្សាទុកនៅ | Server ជាទូទៅ | Browser |
| សុវត្ថិភាព | ល្អជាងសម្រាប់ទិន្នន័យសម្ងាត់ | មិនគួរផ្ទុកទិន្នន័យសម្ងាត់ |
| ទំហំ | អាស្រ័យលើ Server | មានកម្រិតតូច |
| ការប្រើប្រាស់ | Login State | Preferences |

\`session_start()\` ត្រូវហៅមុនពេលបញ្ចេញ Output ទៅ Browser។ Secure Cookie ត្រូវការ HTTPS និងគួរកំណត់ HttpOnly និង SameSite។`,
      },
      [B3.ch16SessionCode]: { title: '១៦.១ ចាប់ផ្ដើម ទទួល លុប Variable និងបញ្ចប់ Session' },
      [B3.ch16CookieCode]: { title: '១៦.២ កំណត់ ទទួល និងលុប Secure HttpOnly Cookie' },
      [B3.exercise]: {
        title: 'លំហាត់អនុវត្តមេរៀនទី៣៖ Typed Functions និង mb_strlen UTF-8',
        content: `ដំណើរការកូដដើម្បីបង្ហាញ \`30 | 6 | HTML / CSS / PHP\`។`,
      },
      [B3.quiz]: {
        title: 'សំណួរវាស់ស្ទង់ចំណេះដឹងមេរៀនទី៣ (ជំពូកទី១១–១៦)',
        questions: [
          {
            question: '១. តើ `session_start()` ប្រើសម្រាប់អ្វី?',
            options: ['បង្កើត Database', 'ចាប់ផ្ដើម Session', 'លុប Cookie', 'បិទ Server'],
            explanation: 'session_start() ចាប់ផ្ដើម ឬភ្ជាប់ Session នៅលើ Server មុនពេលបញ្ចេញ Output។',
          },
          {
            question: '២. ហេតុអ្វីត្រូវប្រើ `mb_strlen($text, "UTF-8")` ជំនួស `strlen($text)` សម្រាប់អក្សរខ្មែរ?',
            options: [
              'strlen() រាប់ Bytes មិនមែនចំនួនតួអក្សរ Unicode ដោយផ្ទាល់ទេ',
              'strlen() បំលែងទៅជាអក្សរធំ',
              'mb_strlen() រក្សាទុកក្នុង Database',
              'strlen() ប្រើបានតែជាមួយ Array',
            ],
            explanation: 'តួអក្សរខ្មែរ UTF-8 ប្រើច្រើន Bytes ដូច្នេះត្រូវប្រើ mb_strlen() ដើម្បីរាប់ចំនួនតួអក្សរពិតប្រាកដ។',
          },
        ],
      },
    },
  },
  [LESSON_4_PHP_PDO_OOP_ERRORS.id]: {
    title: 'ជំពូកទី១៧–១៩៖ MySQL & PDO (CRUD), OOP និង Error/Exception Handling',
    description:
      'បង្កើត Database & Table MySQL ភ្ជាប់តាម PDO ធ្វើ CRUD (INSERT, SELECT, UPDATE, DELETE) ដោយ Prepared Statements, សិក្សា OOP (Class, Object, Constructor, Access Modifiers, Encapsulation, Inheritance, Polymorphism, Abstract Class, Static) និង Error/Exception Handling។',
    objectives: [
      'បង្កើត Database/Table និងភ្ជាប់ MySQL ដោយ PDO ជាមួយ PDO::ERRMODE_EXCEPTION',
      'អនុវត្ត CRUD (INSERT, SELECT, UPDATE, DELETE) ដោយ Prepared Statements ការពារ SQL Injection',
      'សរសេរ OOP Classes (Constructor, Access Modifiers, Encapsulation, Inheritance, Interface, Abstract Class, Static ::)',
      'ប្រើ try/catch/finally និងបង្កើត Custom Exception Class (AgeException)',
      'កំណត់ Error Reporting នៅ Development និង Production (display_errors = 0, log_errors = 1)',
    ],
    commonMistakes: [
      'ប្រើ Credential Local (root / empty password) ដោយផ្ទាល់នៅ Production',
      'ភ្ជាប់ User Input ក្នុង SQL Query ដោយផ្ទាល់ជំនួស $pdo->prepare()',
      'បើក display_errors នៅ Production ដែលអាចបង្ហាញ Password ឬ Server Path ទៅអ្នកប្រើប្រាស់',
    ],
    summary:
      'PDO Prepared CRUD, OOP Encapsulation/Interfaces និងការគ្រប់គ្រង Exception + Error Log នៅ Production គឺជាជំនាញស្នូលសម្រាប់ Backend PHP ទំនើប។',
    blocks: {
      [B4.ch17Heading]: { title: 'ជំពូកទី១៧៖ ការភ្ជាប់ Database ដោយ MySQL និង PDO' },
      [B4.ch17IntroCrudTable]: {
        title: '១៧.១–១៧.៧ Database និងតារាង CRUD',
        content: `**PDO (PHP Data Objects)** គឺជា Interface សម្រាប់ភ្ជាប់ និងធ្វើការជាមួយ Database ដោយសុវត្ថិភាព។

| ប្រតិបត្តិការ | SQL | អត្ថន័យ |
|---|---|---|
| Create | \`INSERT\` | បង្កើតទិន្នន័យ |
| Read | \`SELECT\` | អានទិន្នន័យ |
| Update | \`UPDATE\` | កែប្រែទិន្នន័យ |
| Delete | \`DELETE\` | លុបទិន្នន័យ |

*(ចំណាំ៖ Username/Password ក្នុងឧទាហរណ៍ខាងក្រោមសម្រាប់តែ Local Development ប៉ុណ្ណោះ កុំប្រើនៅ Production។)*`,
      },
      [B4.ch17SqlCode]: { title: '១៧.២ បង្កើត Database study_code និង Table users' },
      [B4.ch17PdoConnectCode]: { title: '១៧.៣ ភ្ជាប់ Database ដោយ PDO (database.php)' },
      [B4.ch17PdoCrudCode]: { title: '១៧.៤–១៧.៧ ប្រតិបត្តិការ CRUD (INSERT, SELECT, UPDATE, DELETE)' },
      [B4.ch18Heading]: { title: 'ជំពូកទី១៨៖ PHP Object-Oriented Programming (OOP)' },
      [B4.ch18OopIntroModifiers]: {
        title: '១៨.១–១៨.៤ គោលការណ៍ OOP និង Access Modifiers',
        content: `OOP ប្រើ **Class** (គំរូ) និង **Object** (វត្ថុ) ជាមួយ \`__construct\`, \`$this\`, \`->\`, និង \`::\` (Static)។

| Modifier | អត្ថន័យ |
|---|---|
| \`public\` | អាចចូលប្រើពីគ្រប់ទីកន្លែង |
| \`protected\` | អាចចូលប្រើក្នុង Class និង Class កូន |
| \`private\` | អាចចូលប្រើតែក្នុង Class ដដែល |`,
      },
      [B4.ch18ClassConstructorCode]: { title: '១៨.២–១៨.៤ Class, Object, Constructor និង Access Modifiers' },
      [B4.ch18EncapsulationInheritCode]: { title: '១៨.៥–១៨.៦ Encapsulation (BankAccount) និង Inheritance (Animal/Dog)' },
      [B4.ch18PolyAbstractStaticCode]: { title: '១៨.៧–១៨.៩ Polymorphism (Interface), Abstract Class និង Static ::' },
      [B4.ch19Heading]: { title: 'ជំពូកទី១៩៖ Error Handling និង Exception Handling' },
      [B4.ch19ErrorsGuide]: {
        title: '១៩.១–១៩.៥ ប្រភេទ Error, Try/Catch/Finally និង Development vs Production',
        content: `- **ប្រភេទបញ្ហា៖** Syntax Error, Runtime Error, Logical Error, Type Error, និង Exception។
- **Development:** បើក Error Reporting និង Log ដើម្បី Debug។
- **Production:** មិនបង្ហាញ Error លម្អិត ឬ Database Password ទៅអ្នកប្រើប្រាស់ទេ — បិទ \`display_errors = '0'\` និងបើក \`log_errors = '1'\`។`,
      },
      [B4.ch19TryCatchFinallyCode]: { title: '១៩.២–១៩.៣ Try, Catch និង Finally' },
      [B4.ch19CustomProdCode]: { title: '១៩.៤–១៩.៥ Custom Exception (AgeException) និង Production Config' },
      [B4.exercise]: {
        title: 'លំហាត់អនុវត្តមេរៀនទី៤៖ OOP Encapsulation និង Payment Interface',
        content: `ដំណើរការកូដដើម្បីបង្ហាញ \`Balance: 100 | Paid 100 by Card | Access Granted\`។`,
      },
      [B4.quiz]: {
        title: 'សំណួរវាស់ស្ទង់ចំណេះដឹងមេរៀនទី៤ (ជំពូកទី១៧–១៩)',
        questions: [
          {
            question: '១. តើ PDO ប្រើសម្រាប់អ្វី?',
            options: ['បង្កើត CSS', 'ភ្ជាប់ និងធ្វើការជាមួយ Database', 'បង្កើត HTML', 'បង្កើត Image'],
            explanation: 'PDO (PHP Data Objects) ជា Interface សម្រាប់ភ្ជាប់ និងដំណើរការ Database ដោយសុវត្ថិភាព។',
          },
          {
            question: '២. តើ Access Modifier ណាមួយអាចចូលប្រើបានតែក្នុង Class ដដែលប៉ុណ្ណោះ?',
            options: ['public', 'protected', 'private', 'static'],
            explanation: 'private អនុញ្ញាតឱ្យចូលប្រើតែនៅក្នុង Class ដែលបានប្រកាសវាប៉ុណ្ណោះ។',
          },
        ],
      },
    },
  },
};
