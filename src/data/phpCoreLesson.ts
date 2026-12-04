import type { Lesson } from '../types/academy';

const BLOCK_IDS = {
  overview: 'lesson-course-php-backend-1-b01',
  ch1Intro: 'lesson-course-php-backend-1-b02',
  ch2Setup: 'lesson-course-php-backend-1-b03',
  ch2And3Code: 'lesson-course-php-backend-1-b04',
  ch4To6VarsTypes: 'lesson-course-php-backend-1-b05',
  ch4To6Code: 'lesson-course-php-backend-1-b06',
  part2Heading: 'lesson-course-php-backend-1-b07',
  ch7Operators: 'lesson-course-php-backend-1-b08',
  ch7Code: 'lesson-course-php-backend-1-b09',
  ch8Conditionals: 'lesson-course-php-backend-1-b10',
  ch8And9Code: 'lesson-course-php-backend-1-b11',
  part3Heading: 'lesson-course-php-backend-1-b12',
  ch10Arrays: 'lesson-course-php-backend-1-b13',
  ch10Code: 'lesson-course-php-backend-1-b14',
  ch11Functions: 'lesson-course-php-backend-1-b15',
  ch11Code: 'lesson-course-php-backend-1-b16',
  ch12Strings: 'lesson-course-php-backend-1-b17',
  ch12Code: 'lesson-course-php-backend-1-b18',
  part4Heading: 'lesson-course-php-backend-1-b19',
  ch13And14FormsSuperglobals: 'lesson-course-php-backend-1-b20',
  ch13To15Code: 'lesson-course-php-backend-1-b21',
  ch16SessionsCookies: 'lesson-course-php-backend-1-b22',
  ch16Code: 'lesson-course-php-backend-1-b23',
  part5Heading: 'lesson-course-php-backend-1-b24',
  ch17DatabasePdo: 'lesson-course-php-backend-1-b25',
  ch17SqlCode: 'lesson-course-php-backend-1-b26',
  ch17PhpCrudCode: 'lesson-course-php-backend-1-b27',
  ch18Oop: 'lesson-course-php-backend-1-b28',
  ch18Code: 'lesson-course-php-backend-1-b29',
  ch19Errors: 'lesson-course-php-backend-1-b30',
  ch19Code: 'lesson-course-php-backend-1-b31',
  ch20And21Files: 'lesson-course-php-backend-1-b32',
  ch20And21Code: 'lesson-course-php-backend-1-b33',
  part6Heading: 'lesson-course-php-backend-1-b34',
  ch22And23JsonApi: 'lesson-course-php-backend-1-b35',
  ch22And23Code: 'lesson-course-php-backend-1-b36',
  ch24Security: 'lesson-course-php-backend-1-b37',
  ch24Code: 'lesson-course-php-backend-1-b38',
  ch25To28Ecosystem: 'lesson-course-php-backend-1-b39',
  ch25To28Code: 'lesson-course-php-backend-1-b40',
  ch29BestPractices: 'lesson-course-php-backend-1-b41',
  part7Heading: 'lesson-course-php-backend-1-b42',
  ch30CapstoneGuide: 'lesson-course-php-backend-1-b43',
  ch30CapstoneCode: 'lesson-course-php-backend-1-b44',
  ch31ExercisesResources: 'lesson-course-php-backend-1-b45',
  practiceExercise: 'lesson-course-php-backend-1-b46',
  practiceQuiz: 'lesson-course-php-backend-1-b47',
  ch33Conclusion: 'lesson-course-php-backend-1-b48',
} as const;

export const PHP_CORE_LESSON: Lesson = {
  id: 'lesson-course-php-backend-1',
  courseId: 'course-php-backend',
  orderIndex: 1,
  title: 'Core PHP Fundamentals',
  description:
    'Complete Beginner-to-Advanced PHP 8.x syllabus covering syntax, variables, types, operators, control flow, arrays, functions, strings, forms & superglobals, sessions/cookies, MySQL & PDO CRUD, OOP, error & file handling, REST APIs, security (PDO, XSS, password_hash, CSRF), Composer, best practices, and a Student Management System capstone.',
  durationMinutes: 120,
  published: true,
  objectives: [
    'Understand how PHP executes on the server and configure a clean project layout using php -S localhost:8000',
    'Apply PHP 8.x syntax, variables, strict types, operators (===, ??, match), loops, arrays, functions, and Unicode string helpers',
    'Process GET/POST HTML forms, validate input cleanly, and manage state securely with Sessions and HttpOnly/Secure Cookies',
    'Build parameterized MySQL CRUD workflows with PDO, design modular OOP classes, and handle exceptions and file uploads safely',
    'Produce JSON REST API endpoints and defend against SQL Injection, XSS, weak passwords, and CSRF attacks',
    'Organize modern PHP projects with Namespaces, Composer PSR-4 autoloading, environment variables, DateTime, and PSR standards',
  ],
  expectedOutput:
    'Average Score: 91.67\n{"success":true,"user":"Dara","verified":true}',
  commonMistakes: [
    'Interpolating user input directly into SQL queries instead of using PDO prepared statements',
    'Echoing unescaped user input into HTML without htmlspecialchars($value, ENT_QUOTES, "UTF-8")',
    'Using loose equality (==) instead of strict comparison (===) where type juggling causes bugs',
    'Storing plaintext passwords or weak hashes like md5() instead of password_hash() / password_verify()',
    'Trusting client-supplied file extensions on uploads instead of checking MIME types with finfo and generating random filenames',
  ],
  summary:
    'Core PHP engineering combines strict types, modular OOP, PDO prepared statements, context-aware output escaping, secure session/CSRF handling, JSON REST APIs, and Composer PSR-4 architecture.',
  blocks: [
    {
      id: BLOCK_IDS.overview,
      type: 'info',
      title: 'Core PHP Fundamentals — Full 33-Chapter Roadmap',
      content: `- **Level:** Beginner to Advanced | **Category:** Software Development / Backend
- **Stack:** PHP 8.x, MySQL, PDO, Composer, Apache/Nginx, VS Code
- **Recommended Study Time:** 8–12 hours across Chapters 1–33
- **Goal:** Understand server-side PHP execution, database CRUD, OOP, REST APIs, and production security to build complete dynamic web applications.`,
    },
    {
      id: BLOCK_IDS.ch1Intro,
      type: 'explanation',
      title: 'Chapter 1: Introduction to PHP',
      content: `### 1.1 What is PHP?
**PHP** (*Hypertext Preprocessor*) is a server-side programming language designed for web development and dynamic websites. PHP code runs on the Web Server before the resulting HTML or JSON is sent to the user's browser.

**Typical Registration Flow:**
1. User enters name and password.
2. Browser sends the HTTP request to the server.
3. PHP receives, validates, and processes the data.
4. PHP connects to the database to persist the user record.
5. Server sends the response back to the browser.

### 1.2 Where PHP Excels
- Websites, blogs, and CMS platforms (such as **WordPress**)
- User & Authentication systems, Inventory, E-commerce, School/HR management
- **REST APIs** for Web & Mobile apps and modern frameworks like **Laravel**

### 1.3 PHP vs JavaScript
| Feature | PHP | JavaScript |
|---|---|---|
| Execution | Primarily Server-side | Browser & Server (Node.js) |
| Primary Role | Backend processing | Frontend interactivity & Backend |
| Database | Direct drivers (PDO/MySQLi) | Via backend runtime or API |
| Forms & APIs | Processes form data & serves APIs | Manages UI forms & consumes APIs |

### 1.4 Request Lifecycle
\`User -> Web Browser -> HTTP Request -> Web Server (Apache/Nginx) -> PHP Interpreter <-> Database -> HTML / JSON Response -> Browser\``,
    },
    {
      id: BLOCK_IDS.ch2Setup,
      type: 'explanation',
      title: 'Chapter 2: Environment Setup & Folder Structure',
      content: `### 2.1 Essential Tools
1. **Visual Studio Code** (editor)
2. **PHP 8.x** runtime
3. **XAMPP** or **Laragon** (Apache/Nginx + MySQL)
4. Modern browser (Chrome or Firefox)

### 2.2 Clean PHP Project Layout
\`\`\`text
my-php-project/
├── index.php
├── about.php
├── contact.php
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
├── includes/
│   ├── header.php
│   └── footer.php
└── config/
    └── database.php
\`\`\`

### 2.4 Built-in Development Server
Run \`php -S localhost:8000\` inside your project folder and open \`http://localhost:8000\`.
*(Note: The built-in server is strictly for local development and testing, never for production.)*`,
    },
    {
      id: BLOCK_IDS.ch2And3Code,
      type: 'code',
      title: 'Chapters 2–3: PHP Tags, HTML Embedding, Comments & Case Sensitivity',
      language: 'php',
      content: `<?php
// Single-line comment
# Alternative single-line comment
/*
  Multi-line comment explaining logic.
  In pure PHP files, omit the closing tag to prevent accidental whitespace.
*/

$name = "Dara";
$Name = "Sok"; // Variable names ARE case-sensitive

echo "Hello PHP!\\n";
echo $name . " & " . $Name . "\\n";
?>
<!DOCTYPE html>
<html>
<head><title>PHP Lesson</title></head>
<body>
  <h1><?= "Hello Student"; ?></h1>
</body>
</html>`,
    },
    {
      id: BLOCK_IDS.ch4To6VarsTypes,
      type: 'explanation',
      title: 'Chapters 4–6: Variables, Data Types & Type Casting',
      content: `### Chapter 4: Variables
- Always start with \`$\`, followed by a letter or underscore (\`_\`), never a digit (e.g., \`$userName\`, \`$age20\`, \`$_email\`). Invalid: \`$20age\`, \`$user name\`.
- Variable names are case-sensitive; reassigning replaces the previous value.
- **Variable variables** (\`$$name\`) exist in PHP, but use sparingly because they reduce readability.

### Chapter 5: Data Types & Inspection
- **Scalar & Compound Types:** \`string\`, \`int\`, \`float\`, \`bool\` (\`true\`/\`false\`), \`array\`, \`object\`, and \`null\`.
- **Double quotes (\`"..."\`)** interpolate variables (\`"Hello $name"\`), whereas **Single quotes (\`'..."'\`)** print literal characters (\`'Hello $name'\`).
- Inspection helpers: \`var_dump()\`, \`gettype()\`, \`is_string()\`, \`is_int()\`, \`is_float()\`, \`is_bool()\`, \`is_array()\`, \`is_null()\`.

### Chapter 6: Type Casting
Cast explicitly using \`(int)\`, \`(float)\`, \`(string)\`, \`(bool)\` or \`intval()\`, \`floatval()\`, \`strval()\`, \`boolval()\`. Always validate external inputs before casting.`,
    },
    {
      id: BLOCK_IDS.ch4To6Code,
      type: 'code',
      title: 'Chapters 4–6: Quotes, Types, var_dump & Type Casting',
      language: 'php',
      content: `<?php
$name = "Dara";
$age = 20;
$price = 10.50;
$isLogin = true;
$colors = ["Red", "Green", "Blue"];

echo "Hello $name\\n"; // Hello Dara
echo 'Hello $name\n'; // Hello $name

$rawNumber = "100";
$typedNumber = (int) $rawNumber;
var_dump($typedNumber); // int(100)
var_dump(is_string($name), is_array($colors), is_null(null));`,
    },
    {
      id: BLOCK_IDS.part2Heading,
      type: 'heading',
      title: 'Part II: Operators, Control Flow & Loops (Chapters 7–9)',
    },
    {
      id: BLOCK_IDS.ch7Operators,
      type: 'explanation',
      title: 'Chapter 7: PHP Operators & Strict Comparison',
      content: `- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\` (modulo), \`**\` (exponentiation)
- **Assignment:** \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\`
- **Comparison:** \`==\` (loose value), \`===\` (strict value + type), \`!=\`, \`!==\`, \`<\`, \`>\`, \`<=\`, \`>=\`, \`<=>\` (spaceship). **Always prefer \`===\` and \`!==\`** to prevent subtle Type Juggling bugs.
- **Logical:** \`&&\`, \`||\`, \`!\`, \`and\`, \`or\`, \`xor\`
- **String Concatenation:** \`.\` and \`.=\`
- **Null Coalescing (\`??\`):** \`$_GET['username'] ?? 'Guest'\` safely provides defaults without missing-key warnings.
- **Ternary (\`?:\`):** \`($age >= 18) ? "Adult" : "Minor"\``,
    },
    {
      id: BLOCK_IDS.ch7Code,
      type: 'code',
      title: 'Chapter 7: Strict Comparison, Concatenation & Null Coalescing',
      language: 'php',
      content: `<?php
$a = 10;
$b = "10";
var_dump($a == $b);  // bool(true) — type juggling
var_dump($a === $b); // bool(false) — strict type + value

$fullName = "Dara" . " " . "Hout";
$greeting = "Hello";
$greeting .= " PHP";

$username = $_GET['username'] ?? 'Guest';
$status = (20 >= 18) ? "Adult" : "Minor";
echo "$fullName | $greeting | $username | $status\\n";`,
    },
    {
      id: BLOCK_IDS.ch8Conditionals,
      type: 'explanation',
      title: 'Chapter 8: Conditional Statements & PHP 8 match()',
      content: `- **\`if / elseif / else\`:** Evaluates boolean conditions in sequence.
- **\`switch\`:** Compares loosely; requires \`break;\` to stop fall-through.
- **\`match\` (PHP 8.0+):** Performs **strict** (\`===\`) comparison, needs no \`break\`, and directly returns a value as an expression!`,
    },
    {
      id: BLOCK_IDS.ch8And9Code,
      type: 'code',
      title: 'Chapters 8–9: if/elseif, match Expression & Loops (for/while/foreach)',
      language: 'php',
      content: `<?php
$score = 85;
if ($score >= 90) {
    echo "Grade A\\n";
} elseif ($score >= 80) {
    echo "Grade B\\n";
} else {
    echo "Grade C or below\\n";
}

$role = "admin";
$label = match ($role) {
    "admin" => "Administrator",
    "user" => "Normal User",
    default => "Guest",
};
echo $label . "\\n";

// Loops: for, while, do...while, foreach, break & continue
for ($i = 1; $i <= 5; $i++) {
    if ($i === 3) continue; // skip 3
    if ($i === 5) break;    // stop at 5
    echo "Item $i\\n";
}

$student = ["name" => "Dara", "age" => 20, "grade" => "A"];
foreach ($student as $key => $value) {
    echo "$key: $value\\n";
}`,
    },
    {
      id: BLOCK_IDS.part3Heading,
      type: 'heading',
      title: 'Part III: Arrays, Functions & Strings (Chapters 10–12)',
    },
    {
      id: BLOCK_IDS.ch10Arrays,
      type: 'explanation',
      title: 'Chapter 10: Arrays & Functional Array Helpers',
      content: `PHP arrays support three core shapes:
1. **Indexed Array:** Zero-based numeric keys (\`["Apple", "Banana"]\`).
2. **Associative Array:** Named key-value pairs (\`["name" => "Dara", "age" => 20]\`).
3. **Multidimensional Array:** Nested arrays for tables and collections.

**Essential Functions:** \`count()\`, \`array_push()\`, \`array_pop()\`, \`array_unshift()\`, \`array_shift()\`, \`array_merge()\`, \`array_keys()\`, \`array_values()\`, \`in_array()\`, \`sort()\`, \`rsort()\`, \`array_map()\`, \`array_filter()\`, \`array_reduce()\`.
*(Note: \`array_filter()\` preserves original keys; wrap with \`array_values()\` if you need contiguous 0-based indices.)*`,
    },
    {
      id: BLOCK_IDS.ch10Code,
      type: 'code',
      title: 'Chapter 10: Multidimensional Arrays & array_filter / array_values',
      language: 'php',
      content: `<?php
$students = [
    ["name" => "Dara", "age" => 20],
    ["name" => "Sok", "age" => 21],
];
echo $students[0]["name"] . "\\n";

$numbers = [1, 2, 3, 4, 5];
$even = array_values(array_filter($numbers, fn($n) => $n % 2 === 0));
print_r($even); // [0 => 2, 1 => 4]`,
    },
    {
      id: BLOCK_IDS.ch11Functions,
      type: 'explanation',
      title: 'Chapter 11: Functions, Type Declarations, Arrow Functions & Scope',
      content: `- **Reusable Units:** Functions eliminate duplication and isolate testable logic.
- **Type Declarations & Defaults:** \`function calculate(int $a, int $b = 0): int\` enforces input and return contracts.
- **Anonymous & Arrow Functions:** Closures assign functions to variables; PHP arrow functions (\`fn($n) => $n * $n\`) automatically capture outer variables by value.
- **Variable Scope:** **Local** (inside function), **Global** (accessed via \`global\` or \`$GLOBALS\`), and **Static** (\`static $count = 0;\` preserves state across calls).`,
    },
    {
      id: BLOCK_IDS.ch11Code,
      type: 'code',
      title: 'Chapter 11: Typed Functions, Arrow fn() & Static Counter',
      language: 'php',
      content: `<?php
function calculate(int $a, int $b = 10): int {
    return $a + $b;
}

$numbers = [1, 2, 3, 4];
$squares = array_map(fn($n) => $n * $n, $numbers);

function counter(): int {
    static $count = 0;
    return ++$count;
}

echo calculate(10, 20) . "\\n"; // 30
echo counter() . ", " . counter() . "\\n"; // 1, 2`,
    },
    {
      id: BLOCK_IDS.ch12Strings,
      type: 'explanation',
      title: 'Chapter 12: String Functions & Unicode Safety',
      content: `- **\`strlen()\` vs \`mb_strlen()\`:** \`strlen()\` counts raw **bytes**, not characters! For **Khmer and Unicode text**, always use \`mb_strlen($text, "UTF-8")\`.
- **Case & Trimming:** \`strtoupper()\`, \`strtolower()\`, \`trim()\`.
- **Replace & Slice:** \`str_replace()\`, \`substr()\`.
- **Split & Join:** \`explode(",", $csv)\` converts strings to arrays; \`implode(", ", $arr)\` joins arrays into strings.`,
    },
    {
      id: BLOCK_IDS.ch12Code,
      type: 'code',
      title: 'Chapter 12: String Processing & Khmer UTF-8 Length',
      language: 'php',
      content: `<?php
$khmer = "សួស្តី";
echo "Bytes: " . strlen($khmer) . " | UTF-8 chars: " . mb_strlen($khmer, "UTF-8") . "\\n";

$clean = trim("  Dara  ");
$updated = str_replace("World", "PHP", "Hello World");
$skills = explode(",", "HTML,CSS,PHP");
echo $clean . " | " . $updated . " | " . implode(" / ", $skills) . "\\n";`,
    },
    {
      id: BLOCK_IDS.part4Heading,
      type: 'heading',
      title: 'Part IV: Forms, Superglobals, Includes & State (Chapters 13–16)',
    },
    {
      id: BLOCK_IDS.ch13And14FormsSuperglobals,
      type: 'explanation',
      title: 'Chapters 13–14: HTML Forms (GET vs POST) & Superglobals',
      content: `### Chapter 13: Forms & Validation
- **\`GET\`:** Appends data to the URL query string (\`search.php?keyword=PHP\`). Best for search, filters, and pagination—never for passwords or secrets.
- **\`POST\`:** Sends form fields inside the HTTP request body. Check \`$_SERVER['REQUEST_METHOD'] === 'POST'\`, \`trim()\` values, validate emails with \`filter_var($email, FILTER_VALIDATE_EMAIL)\`, and always serve over HTTPS.

### Chapter 14: PHP Superglobals
| Superglobal | Purpose |
|---|---|
| \`$_GET\` / \`$_POST\` / \`$_REQUEST\` | Query string & body inputs |
| \`$_SERVER\` | Request method, host, script path |
| \`$_SESSION\` / \`$_COOKIE\` | Server session & browser cookies |
| \`$_FILES\` / \`$_ENV\` / \`$GLOBALS\` | Uploaded files, env vars, global state |`,
    },
    {
      id: BLOCK_IDS.ch13To15Code,
      type: 'code',
      title: 'Chapters 13–15: POST Validation & Modular require_once Partials',
      language: 'php',
      content: `<?php
// Chapter 15: Fail-fast modular includes
// require_once 'includes/header.php';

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
        echo "Validated: " . htmlspecialchars($username, ENT_QUOTES, 'UTF-8');
    }
}
// require_once 'includes/footer.php';`,
    },
    {
      id: BLOCK_IDS.ch16SessionsCookies,
      type: 'explanation',
      title: 'Chapter 16: Sessions vs Cookies',
      content: `| Aspect | Session (\`$_SESSION\`) | Cookie (\`$_COOKIE\`) |
|---|---|---|
| Storage | Server-side | Browser-side |
| Security | Better for auth/sensitive state | Never store secrets |
| Capacity | Server-dependent | Small (~4KB) |
| Typical Use | Logged-in user state | UI preferences / theme |

- Call \`session_start();\` **before** sending any HTML output. Destroy sessions cleanly on logout with \`$_SESSION = []; session_destroy();\`.
- For cookies, enable **\`Secure\`** (HTTPS) and **\`HttpOnly\`** (blocks JS \`document.cookie\` theft) plus appropriate **\`SameSite\`**.`,
    },
    {
      id: BLOCK_IDS.ch16Code,
      type: 'code',
      title: 'Chapter 16: Sessions & HttpOnly Secure Cookies',
      language: 'php',
      content: `<?php
session_start();
$_SESSION['username'] = 'Dara';
echo $_SESSION['username'] ?? 'Guest';

// Clear session cleanly on logout:
// $_SESSION = [];
// session_destroy();

// Set Secure + HttpOnly cookie (1 hour)
setcookie("theme", "dark", [
    "expires" => time() + 3600,
    "path" => "/",
    "secure" => true,
    "httponly" => true,
    "samesite" => "Lax",
]);`,
    },
    {
      id: BLOCK_IDS.part5Heading,
      type: 'heading',
      title: 'Part V: MySQL & PDO, OOP, Errors & Files (Chapters 17–21)',
    },
    {
      id: BLOCK_IDS.ch17DatabasePdo,
      type: 'explanation',
      title: 'Chapter 17: MySQL & PDO CRUD Fundamentals',
      content: `**PDO (PHP Data Objects)** provides a unified, secure database abstraction layer supporting MySQL, PostgreSQL, and SQLite.

| CRUD Operation | SQL Statement | Meaning |
|---|---|---|
| **C**reate | \`INSERT\` | Add new record |
| **R**ead | \`SELECT\` | Query records |
| **U**pdate | \`UPDATE\` | Modify existing record |
| **D**elete | \`DELETE\` | Remove record |

Always set \`PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION\` and use \`$pdo->prepare()\` with named placeholders (\`:email\`) to prevent SQL Injection.`,
    },
    {
      id: BLOCK_IDS.ch17SqlCode,
      type: 'code',
      title: 'Chapter 17: MySQL Database & Users Table Schema',
      language: 'sql',
      content: `CREATE DATABASE IF NOT EXISTS study_code;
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
      id: BLOCK_IDS.ch17PhpCrudCode,
      type: 'code',
      title: 'Chapter 17: PDO Connection & Prepared CRUD Operations',
      language: 'php',
      content: `<?php
try {
    $pdo = new PDO(
        "mysql:host=localhost;dbname=study_code;charset=utf8mb4",
        "root",
        "",
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // CREATE
    $stmt = $pdo->prepare(
        "INSERT INTO users (username, email, password) VALUES (:username, :email, :password)"
    );
    $stmt->execute([
        ':username' => 'Dara',
        ':email' => 'dara@example.com',
        ':password' => password_hash('12345678', PASSWORD_DEFAULT),
    ]);

    // READ
    $users = $pdo->query("SELECT id, username, email FROM users")->fetchAll(PDO::FETCH_ASSOC);

    // UPDATE & DELETE
    $pdo->prepare("UPDATE users SET username = :username WHERE id = :id")
        ->execute([':username' => 'Dara Hout', ':id' => 1]);
    $pdo->prepare("DELETE FROM users WHERE id = :id")->execute([':id' => 99]);
} catch (PDOException $e) {
    error_log($e->getMessage());
    exit("Database operation failed.");
}`,
    },
    {
      id: BLOCK_IDS.ch18Oop,
      type: 'explanation',
      title: 'Chapter 18: Object-Oriented Programming (OOP)',
      content: `Core pillars of PHP OOP:
1. **Class & Object:** Blueprint (\`class\`) and instance (\`new ClassName()\`), accessing members via \`->\` and \`$this\`.
2. **Constructor (\`__construct\`):** Initializes required properties at instantiation.
3. **Access Modifiers:** \`public\` (everywhere), \`protected\` (class + subclasses), \`private\` (owning class only).
4. **Encapsulation:** Guard internal state (e.g., \`BankAccount::$balance\`) behind validated methods.
5. **Inheritance & Polymorphism:** \`extends\` shares base behavior; \`interface\` enforces shared contracts across distinct implementations.
6. **Abstract Class & Static Members:** \`abstract class\` cannot be instantiated directly; \`static\` members belong to the class via \`::\`.`,
    },
    {
      id: BLOCK_IDS.ch18Code,
      type: 'code',
      title: 'Chapter 18: Encapsulation, Interfaces, Abstract Classes & Static',
      language: 'php',
      content: `<?php
interface Payment {
    public function pay(float $amount): string;
}

class CardPayment implements Payment {
    public function pay(float $amount): string {
        return "Paid $amount by Card";
    }
}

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

abstract class Shape {
    abstract public function calculateArea(): float;
}

class Circle extends Shape {
    public function __construct(private float $radius) {}
    public function calculateArea(): float {
        return pi() * ($this->radius ** 2);
    }
}

class Calculator {
    public static function add(int $a, int $b): int { return $a + $b; }
}

$acc = new BankAccount();
$acc->deposit(100);
echo $acc->getBalance() . " | " . Calculator::add(10, 20) . "\\n";`,
    },
    {
      id: BLOCK_IDS.ch19Errors,
      type: 'explanation',
      title: 'Chapter 19: Error & Exception Handling',
      content: `- **Categories:** Syntax Errors, Runtime Errors, Logic Errors, Type Errors, and Exceptions.
- **\`try / catch / finally\`:** Handle exceptional states gracefully while ensuring cleanup runs inside \`finally\`.
- **Custom Exceptions:** Subclass \`Exception\` (e.g., \`AgeException\`) for domain-specific failures.
- **Development vs Production:** In production, **never expose stack traces or DB credentials**—disable \`display_errors\` (\`'0'\`) and enable \`log_errors\` (\`'1'\`).`,
    },
    {
      id: BLOCK_IDS.ch19Code,
      type: 'code',
      title: 'Chapter 19: Custom Exceptions, finally & Production Error Logging',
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
    echo checkAge(15) . "\\n";
} catch (AgeException $e) {
    echo "Caught: " . $e->getMessage() . "\\n";
} finally {
    echo "Check completed\\n";
}`,
    },
    {
      id: BLOCK_IDS.ch20And21Files,
      type: 'explanation',
      title: 'Chapters 20–21: File Handling & Secure File Uploads',
      content: `### Chapter 20: File Operations
Use \`file_get_contents()\`, \`file_put_contents(..., FILE_APPEND)\`, \`file_exists()\`, and \`unlink()\`. **Never** pass unvalidated user file paths directly to file functions (prevents Path Traversal).

### Chapter 21: Six Rules for Safe File Uploads
1. Enforce strict file size limits (e.g., \`<= 2MB\`) and check \`UPLOAD_ERR_OK\`.
2. Inspect actual file bytes with \`new finfo(FILEINFO_MIME_TYPE)\`.
3. Never trust the client-supplied filename extension.
4. Generate a random server filename via \`bin2hex(random_bytes(16))\`.
5. Store uploads outside public script-execution directories.
6. Set appropriate directory permissions (\`0755\`).`,
    },
    {
      id: BLOCK_IDS.ch20And21Code,
      type: 'code',
      title: 'Chapters 20–21: File Append & Secure MIME-Checked Upload',
      language: 'php',
      content: `<?php
// Chapter 20: Safe file write & check
file_put_contents("data.txt", "Hello PHP");
file_put_contents("data.txt", "\\nNew Data", FILE_APPEND);
if (file_exists("data.txt")) {
    echo file_get_contents("data.txt");
}

// Chapter 21: Secure Upload Handler
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && isset($_FILES['image'])) {
    $file = $_FILES['image'];
    if ($file['error'] !== UPLOAD_ERR_OK || $file['size'] > 2 * 1024 * 1024) {
        exit("Invalid upload");
    }
    $mimeType = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    $allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
    if (!isset($allowed[$mimeType])) {
        exit("Invalid file type");
    }
    $safeName = bin2hex(random_bytes(16)) . '.' . $allowed[$mimeType];
    move_uploaded_file($file['tmp_name'], __DIR__ . '/uploads/' . $safeName);
}`,
    },
    {
      id: BLOCK_IDS.part6Heading,
      type: 'heading',
      title: 'Part VI: JSON, REST APIs, Security & Modern PHP (Chapters 22–29)',
    },
    {
      id: BLOCK_IDS.ch22And23JsonApi,
      type: 'explanation',
      title: 'Chapters 22–23: JSON & REST API Fundamentals',
      content: `- **JSON:** Convert PHP arrays with \`json_encode($data, JSON_UNESCAPED_UNICODE)\` (preserves readable Khmer script!) and parse JSON payloads with \`json_decode($json, true)\`.
- **HTTP Methods:** \`GET\` (read), \`POST\` (create), \`PUT\` (replace), \`PATCH\` (partial update), \`DELETE\` (remove).
- **HTTP Status Codes:** \`200\` OK, \`201\` Created, \`204\` No Content, \`400\` Bad Request, \`401\` Unauthorized, \`403\` Forbidden, \`404\` Not Found, \`405\` Method Not Allowed, \`422\` Unprocessable Content, \`500\` Internal Server Error.`,
    },
    {
      id: BLOCK_IDS.ch22And23Code,
      type: 'code',
      title: 'Chapters 22–23: JSON API Endpoint with Status Codes',
      language: 'php',
      content: `<?php
header('Content-Type: application/json; charset=utf-8');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $response = ["success" => true, "message" => "ទាញទិន្នន័យជោគជ័យ"];
} elseif ($method === 'POST') {
    http_response_code(201);
    $response = ["success" => true, "message" => "Create Data Successfully"];
} else {
    http_response_code(405);
    $response = ["success" => false, "message" => "Method Not Allowed"];
}

echo json_encode($response, JSON_UNESCAPED_UNICODE);`,
    },
    {
      id: BLOCK_IDS.ch24Security,
      type: 'explanation',
      title: 'Chapter 24: PHP Security Fundamentals',
      content: `1. **SQL Injection Defense:** Never concatenate input into SQL—always use \`$pdo->prepare()\` + bound parameters.
2. **XSS Defense:** Always escape output rendered in HTML with \`htmlspecialchars($val, ENT_QUOTES, 'UTF-8')\`.
3. **Password Hashing:** Never store plaintext or \`md5()\`. Hash with \`password_hash($pw, PASSWORD_DEFAULT)\` and verify with \`password_verify()\`.
4. **CSRF Protection:** Generate a cryptographically random token (\`bin2hex(random_bytes(32))\`) in \`$_SESSION\` and verify with \`hash_equals()\`.
5. **Session Security:** Enforce HTTPS, \`HttpOnly\`, \`Secure\`, \`SameSite\`, call \`session_regenerate_id(true)\` after login, and verify authorization server-side.`,
    },
    {
      id: BLOCK_IDS.ch24Code,
      type: 'code',
      title: 'Chapter 24: Password Hashing, XSS Escaping & CSRF Verification',
      language: 'php',
      content: `<?php
session_start();
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

// Hash & verify passwords safely
$hash = password_hash("12345678", PASSWORD_DEFAULT);
$ok = password_verify("12345678", $hash);

// Verify CSRF token on POST
$token = $_POST['csrf_token'] ?? '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!is_string($token) || !hash_equals($_SESSION['csrf_token'], $token)) {
        http_response_code(403);
        exit("Invalid CSRF Token");
    }
}
echo $ok ? "Password & Security Ready\\n" : "Invalid\\n";`,
    },
    {
      id: BLOCK_IDS.ch25To28Ecosystem,
      type: 'explanation',
      title: 'Chapters 25–28: Namespaces, Composer, Env Vars & DateTime',
      content: `- **Namespaces & Autoloading (Ch. 25):** Isolate class names with \`namespace App\\Models;\` and import with \`use App\\Models\\User;\`. Modern apps replace manual \`spl_autoload_register\` with **Composer PSR-4** autoloading.
- **Composer (Ch. 26):** PHP's dependency manager (\`composer init\`, \`composer require monolog/monolog\`, \`composer dump-autoload\`, \`require 'vendor/autoload.php'\`).
- **Environment Variables (Ch. 27):** Keep secrets and environment settings (\`APP_ENV\`, \`DB_HOST\`, \`DB_PASSWORD\`) outside source code via \`getenv()\`; never push secrets to public GitHub repos.
- **Date & Time (Ch. 28):** Configure timezone with \`date_default_timezone_set("Asia/Phnom_Penh")\`, format with \`DateTime\`, and prefer \`DateTimeImmutable\` when dates must not mutate in place.`,
    },
    {
      id: BLOCK_IDS.ch25To28Code,
      type: 'code',
      title: 'Chapters 25–28: Namespaces, getenv() & DateTimeImmutable',
      language: 'php',
      content: `<?php
namespace App\\Services;

use DateTimeImmutable;
use DateTimeZone;

$appEnv = getenv('APP_ENV') ?: 'production';
$tz = new DateTimeZone('Asia/Phnom_Penh');
$now = new DateTimeImmutable('2026-12-03', $tz);
$nextWeek = $now->modify('+7 days');

echo "Env: $appEnv | Today: " . $now->format('Y-m-d')
   . " | +7d: " . $nextWeek->format('Y-m-d') . "\\n";`,
    },
    {
      id: BLOCK_IDS.ch29BestPractices,
      type: 'explanation',
      title: 'Chapter 29: PHP Engineering Best Practices',
      content: `1. **Descriptive Variable Names:** Use \`$productPrice\` and \`$shippingCost\`, never \`$a\` and \`$b\`.
2. **Don't Repeat Yourself (DRY):** Extract repeated logic into focused functions and classes.
3. **Strict Types:** Add \`declare(strict_types=1);\` at the top of PHP files.
4. **PDO Prepared Statements:** Never concatenate user input into SQL.
5. **Separate Logic & Presentation:** Keep queries/business logic separate from HTML templates.
6. **Version Control:** Track changes cleanly with Git & GitHub.
7. **PSR Standards:** Follow **PSR-1** (Basic), **PSR-4** (Autoloading), and **PSR-12** (Extended Coding Style).`,
    },
    {
      id: BLOCK_IDS.part7Heading,
      type: 'heading',
      title: 'Part VII: Capstone Project, Practice & Assessment (Chapters 30–33)',
    },
    {
      id: BLOCK_IDS.ch30CapstoneGuide,
      type: 'explanation',
      title: 'Chapter 30: Capstone — Simple Student Management System',
      content: `**Core Features:** Add, list, edit, delete, and search students backed by MySQL.
\`\`\`text
student-management/
├── config/database.php
├── includes/ (header.php, footer.php)
├── students/ (index.php, create.php, edit.php, delete.php)
└── index.php
\`\`\`
Always pair \`create.php\` and \`index.php\` with server-side validation (\`filter_var\`), prepared PDO statements, \`htmlspecialchars()\` escaping on output, and CSRF + role authorization before production deployment.`,
    },
    {
      id: BLOCK_IDS.ch30CapstoneCode,
      type: 'code',
      title: 'Chapter 30: Student Management System (config + create + list)',
      language: 'php',
      content: `<?php
declare(strict_types=1);

// config/database.php
$pdo = new PDO(
    "mysql:host=localhost;dbname=student_management;charset=utf8mb4",
    "root",
    "",
    [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]
);

// students/create.php validation + insert
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $age = filter_var($_POST['age'] ?? '', FILTER_VALIDATE_INT);

    if ($name !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) && $age >= 1 && $age <= 120) {
        $stmt = $pdo->prepare("INSERT INTO students (name, email, age) VALUES (:name, :email, :age)");
        $stmt->execute([':name' => $name, ':email' => $email, ':age' => $age]);
        header("Location: index.php");
        exit;
    }
}

// students/index.php escaped render
$students = $pdo->query("SELECT id, name, email, age FROM students ORDER BY id DESC")->fetchAll();
foreach ($students as $s) {
    echo (int) $s['id'] . ": " . htmlspecialchars($s['name'], ENT_QUOTES, 'UTF-8') . "\\n";
}`,
    },
    {
      id: BLOCK_IDS.ch31ExercisesResources,
      type: 'explanation',
      title: 'Chapters 31–32 & Learning Resources',
      content: `### Chapter 31: Graded Practice Exercises
- **Beginner (1–3):** Personal profile output, Calculator (\`+ - * / %\`), Age classifier (Child / Teenager / Adult)
- **Intermediate (4–6):** Student Grade Calculator, To-do List CRUD, Login System (Register/Login/Logout + Session + \`password_hash\`)
- **Advanced (7–9):** Product Management CRUD + Upload, Full JSON REST API, Complete Student Management System with Search & Pagination

### Official PHP Resources
- PHP Docs: https://www.php.net/docs.php
- OOP & PDO Manuals: https://www.php.net/manual/en/book.pdo.php
- PHP Security: https://www.php.net/manual/en/security.php
- Composer & PHP-FIG PSR: https://getcomposer.org/doc/ | https://www.php-fig.org/psr/
- Laravel Docs: https://laravel.com/docs`,
    },
    {
      id: BLOCK_IDS.practiceExercise,
      type: 'exercise',
      title: 'Interactive Exercise: Safe Score Average & JSON Response',
      language: 'php',
      content: `Complete or run the PHP snippet to compute the rounded average of \`$scores\` and print \`Average Score: 91.67\` followed by a valid UTF-8 JSON summary using \`JSON_UNESCAPED_UNICODE\`.

\`\`\`php
<?php
$scores = [85, 92, 98];
$avg = array_sum($scores) / count($scores);
echo "Average Score: " . round($avg, 2) . "\\n";

$payload = [
    "success" => true,
    "user" => "Dara",
    "verified" => password_verify("12345678", password_hash("12345678", PASSWORD_DEFAULT)),
];
echo json_encode($payload, JSON_UNESCAPED_UNICODE);
\`\`\``,
    },
    {
      id: BLOCK_IDS.practiceQuiz,
      type: 'quiz',
      title: 'Chapter 32 Knowledge Assessment (10 Questions)',
      questions: [
        {
          question: '1. What type of language is PHP?',
          options: [
            'Markup Language',
            'Server-side Programming Language',
            'Styling Language',
            'Database Language',
          ],
          correctIndex: 1,
          explanation: 'PHP executes on the web server to process requests, query databases, and return HTML or JSON.',
        },
        {
          question: '2. Which symbol prefixes a variable name in PHP?',
          options: ['#', '@', '$', '&'],
          correctIndex: 2,
          explanation: 'Every PHP variable starts with the $ sigil followed by a letter or underscore.',
        },
        {
          question: '3. What is `echo` used for in PHP?',
          options: [
            'Deleting records',
            'Outputting results',
            'Connecting to a database',
            'Declaring a function',
          ],
          correctIndex: 1,
          explanation: 'echo outputs strings or rendered values into the HTTP or CLI response stream.',
        },
        {
          question: '4. Which array type stores named Key => Value pairs?',
          options: [
            'Indexed Array',
            'Associative Array',
            'String Array',
            'Boolean Array',
          ],
          correctIndex: 1,
          explanation: 'Associative arrays map custom string keys (like "name" => "Dara") to values.',
        },
        {
          question: '5. Which built-in PHP function should be used to securely hash passwords?',
          options: [
            'md5()',
            'password_hash()',
            'base64_encode()',
            'htmlspecialchars()',
          ],
          correctIndex: 1,
          explanation: 'password_hash() uses strong salted algorithms (bcrypt/Argon2) designed specifically for passwords.',
        },
        {
          question: '6. What is PDO used for?',
          options: [
            'Generating CSS',
            'Connecting to and querying databases',
            'Rendering HTML tags',
            'Processing images',
          ],
          correctIndex: 1,
          explanation: 'PDO (PHP Data Objects) is PHP’s database abstraction layer supporting prepared statements.',
        },
        {
          question: '7. Which operator checks that both value AND data type are identical?',
          options: ['==', '=', '===', '!='],
          correctIndex: 2,
          explanation: '=== performs strict comparison without automatic type juggling.',
        },
        {
          question: '8. Which function converts a PHP array into a JSON string?',
          options: [
            'json_decode()',
            'json_encode()',
            'json_array()',
            'json_parse()',
          ],
          correctIndex: 1,
          explanation: 'json_encode() serializes PHP arrays/objects into JSON (use JSON_UNESCAPED_UNICODE for Khmer).',
        },
        {
          question: '9. What does `session_start()` do?',
          options: [
            'Creates a MySQL database',
            'Starts or resumes a PHP session',
            'Deletes browser cookies',
            'Shuts down the web server',
          ],
          correctIndex: 1,
          explanation: 'session_start() initializes or resumes the server-side $_SESSION store before output is sent.',
        },
        {
          question: '10. What is a primary defense against SQL Injection in PHP?',
          options: [
            'echo()',
            'print_r()',
            'PDO Prepared Statements',
            'strlen()',
          ],
          correctIndex: 2,
          explanation: 'Prepared statements separate SQL structure from bound user parameters so input cannot alter queries.',
        },
      ],
    },
    {
      id: BLOCK_IDS.ch33Conclusion,
      type: 'info',
      title: 'Chapter 33: Conclusion & 15-Point PHP Mastery Checklist',
      content: `To become a capable PHP backend engineer, master all 15 pillars:
1. Syntax & Variables | 2. Data Types & Operators | 3. Conditionals & Loops | 4. Arrays & Functions | 5. String & UTF-8 Manipulation | 6. HTML Forms & Superglobals | 7. Sessions & Cookies | 8. Database & PDO | 9. Object-Oriented Programming | 10. Error & Exception Handling | 11. File Handling & Uploads | 12. JSON & REST APIs | 13. Security Fundamentals | 14. Namespaces & Composer | 15. PSR Standards & Best Practices.

*(PHP Version Note: Examples in this lesson target **PHP 8.x**. Always run a security-supported PHP release in production.)*`,
    },
  ],
};

export const PHP_CORE_LESSON_KH = {
  title: 'គោលការណ៍ស្នូលនៃ PHP (Core PHP Fundamentals)',
  description:
    'មេរៀនពេញលេញពី Beginner ដល់ Advanced សម្រាប់ PHP 8.x៖ វាក្យសម្ព័ន្ធ អថេរ ប្រភេទទិន្នន័យ Operators លក្ខខណ្ឌ Loops Arrays Functions Strings HTML Forms Sessions/Cookies MySQL & PDO CRUD OOP Error & File Handling REST API សុវត្ថិភាព Composer និងគម្រោង Student Management System។',
  objectives: [
    'យល់ដឹងពីរបៀបដំណើរការ PHP នៅ Server និងការរៀបចំគម្រោងជាមួយ php -S localhost:8000',
    'ប្រើប្រាស់វាក្យសម្ព័ន្ធ PHP 8.x អថេរ Strict Types Operators (===, ??, match) Loops Arrays Functions និង String UTF-8',
    'គ្រប់គ្រង HTML Form (GET/POST), Validation និងស្ថានភាពអ្នកប្រើប្រាស់តាម Sessions និង HttpOnly/Secure Cookies',
    'បង្កើតប្រតិបត្តិការ MySQL CRUD តាម PDO Prepared Statements, OOP Classes, Exception និង File Upload សុវត្ថិភាព',
    'សរសេរ JSON REST API និងការពារ SQL Injection, XSS, Password Hashing និង CSRF',
    'រៀបចំកូដទំនើបដោយ Namespaces, Composer PSR-4, Environment Variables, DateTime និងស្តង់ដារ PSR',
  ],
  commonMistakes: [
    'ភ្ជាប់ User Input ទៅក្នុង SQL Query ដោយផ្ទាល់ជំនួសឱ្យការប្រើ PDO Prepared Statements',
    'បង្ហាញ User Input ទៅ HTML ដោយមិន Escape តាម htmlspecialchars($val, ENT_QUOTES, "UTF-8")',
    'ប្រើ == ជំនួស === ដែលអាចបង្កកំហុសដោយសារ Type Juggling',
    'រក្សាទុក Password ជាអក្សរធម្មតា ឬប្រើ md5() ជំនួសឱ្យ password_hash() និង password_verify()',
    'ទុកចិត្ត Extension ឯកសារ Upload ពីអ្នកប្រើប្រាស់ដោយមិនពិនិត្យ MIME Type តាម finfo',
  ],
  summary:
    'វិស្វកម្ម PHP ទំនើបរួមបញ្ចូល Strict Types, OOP, PDO Prepared Statements, XSS Escaping, Sessions/CSRF សុវត្ថិភាព, JSON REST APIs និងរចនាសម្ព័ន្ធ Composer PSR-4។',
  blocks: {
    [BLOCK_IDS.overview]: {
      title: 'មាតិកាមេរៀនលម្អិត (Syllabus) — គោលការណ៍ស្នូលនៃ PHP',
      content: `- **កម្រិតសិក្សា៖** Beginner to Advanced | **ប្រភេទ៖** Software Development / Version & Backend
- **បច្ចេកវិទ្យា៖** PHP 8.x, MySQL, PDO, Composer, Apache/Nginx, VS Code
- **រយៈពេលសិក្សាណែនាំ៖** 8–12 ម៉ោង (ជំពូកទី១ ដល់ ទី៣៣)
- **គោលបំណង៖** យល់ដឹងអំពីដំណើរការ Server-side PHP ការភ្ជាប់ Database CRUD OOP API និងសុវត្ថិភាព ដើម្បីបង្កើត Web Application ពេញលេញ។`,
    },
    [BLOCK_IDS.ch1Intro]: {
      title: 'ជំពូកទី១៖ សេចក្ដីផ្ដើមអំពី PHP (Introduction to PHP)',
      content: `### ១.១ តើ PHP ជាអ្វី?
**PHP** (*Hypertext Preprocessor*) គឺជាភាសាសរសេរកម្មវិធីផ្នែក **Server-side** ដែលត្រូវបានប្រតិបត្តិនៅលើ Web Server មុនពេលបញ្ជូន HTML ឬ JSON ទៅកាន់ Browser។

**លំហូរការងារពេលចុះឈ្មោះ៖**
1. អ្នកប្រើប្រាស់បញ្ចូលឈ្មោះ និងពាក្យសម្ងាត់។
2. Browser បញ្ជូន HTTP Request ទៅ Server។
3. PHP ទទួល ពិនិត្យ និងដំណើរការទិន្នន័យ។
4. PHP ភ្ជាប់ទៅ Database ដើម្បីរក្សាទុកព័ត៌មាន។
5. Server បញ្ជូនលទ្ធផលត្រឡប់ទៅ Browser។

### ១.២ អ្វីដែល PHP អាចបង្កើតបាន
- Website, Blog និង CMS (ដូចជា **WordPress**)
- ប្រព័ន្ធ Authentication, Inventory, E-commerce, School និង HR Management
- **REST API** សម្រាប់ Mobile/Web Apps និង Framework ល្បីៗដូចជា **Laravel**

### ១.៣ ភាពខុសគ្នារវាង PHP និង JavaScript
| លក្ខណៈ | PHP | JavaScript |
|---|---|---|
| ការដំណើរការ | Server-side ជាចម្បង | Browser និង Server (Node.js) |
| ការប្រើប្រាស់ | Backend | Frontend និង Backend |
| Database | ភ្ជាប់ផ្ទាល់តាម PDO/MySQLi | តាម Backend ឬ API |
| Form និង API | ដំណើរការ Form និងបង្កើត API | អន្តរកម្ម UI និងប្រើប្រាស់ API |

### ១.៤ លំហូរប្រតិបត្តិ PHP
\`User -> Web Browser -> HTTP Request -> Web Server -> PHP Interpreter <-> Database -> HTML / JSON Response -> Browser\``,
    },
    [BLOCK_IDS.ch2Setup]: {
      title: 'ជំពូកទី២៖ ការដំឡើង និងរៀបចំបរិស្ថាន PHP',
      content: `### ២.១ ឧបករណ៍ដែលត្រូវការ
1. Visual Studio Code
2. PHP 8.x Runtime
3. XAMPP ឬ Laragon (Web Server + MySQL)
4. Browser (Chrome ឬ Firefox)

### ២.២ រចនាសម្ព័ន្ធ Folder PHP
\`\`\`text
my-php-project/
├── index.php
├── about.php
├── contact.php
├── assets/ (css/, js/, images/)
├── includes/ (header.php, footer.php)
└── config/database.php
\`\`\`

### ២.៤ Built-in Development Server
វាយ \`php -S localhost:8000\` ក្នុង Terminal ហើយបើក \`http://localhost:8000\`។
*(ចំណាំ៖ Built-in Server សម្រាប់តែការអភិវឌ្ឍ និងសាកល្បង មិនមែនសម្រាប់ Production ទេ។)*`,
    },
    [BLOCK_IDS.ch2And3Code]: {
      title: 'ជំពូកទី២–៣៖ PHP Tags, HTML Embedding, Comments និង Case Sensitivity',
    },
    [BLOCK_IDS.ch4To6VarsTypes]: {
      title: 'ជំពូកទី៤–៦៖ អថេរ (Variables), ប្រភេទទិន្នន័យ និង Type Casting',
      content: `### ជំពូកទី៤៖ អថេរ (Variables)
- ត្រូវចាប់ផ្ដើមដោយ \`$\` បន្តដោយអក្សរ ឬ \`_\` មិនអាចចាប់ផ្ដើមដោយលេខ (ត្រឹមត្រូវ៖ \`$userName\`, \`$age20\`, \`$_email\` | មិនត្រឹមត្រូវ៖ \`$20age\`, \`$user name\`)។
- Variable ប្រកាន់អក្សរតូចធំ ហើយការផ្ដល់តម្លៃថ្មីនឹងជំនួសតម្លៃចាស់។ Variable Variables (\`$$name\`) គួរប្រើដោយប្រុងប្រយ័ត្ន។

### ជំពូកទី៥៖ ប្រភេទទិន្នន័យ (Data Types)
- \`string\`, \`int\`, \`float\`, \`bool\` (\`true\`/\`false\`), \`array\`, \`object\`, និង \`null\`។
- **Double Quotes (\`"..."\`)** បកស្រាយ Variable ខាងក្នុង ចំណែក **Single Quotes (\`'..."'\`)** បង្ហាញអត្ថបទដើម។
- ការពិនិត្យ Type៖ \`var_dump()\`, \`gettype()\`, \`is_string()\`, \`is_int()\`, \`is_float()\`, \`is_bool()\`, \`is_array()\`, \`is_null()\`។

### ជំពូកទី៦៖ Type Casting
បម្លែងតាម \`(int)\`, \`(float)\`, \`(string)\`, \`(bool)\` ឬ \`intval()\`, \`floatval()\`, \`strval()\`, \`boolval()\`។ ត្រូវ Validate ទិន្នន័យមុនពេលប្រើប្រាស់។`,
    },
    [BLOCK_IDS.ch4To6Code]: {
      title: 'ជំពូកទី៤–៦៖ ឧទាហរណ៍ Quotes, Data Types, var_dump និង Casting',
    },
    [BLOCK_IDS.part2Heading]: {
      title: 'ផ្នែកទី២៖ Operators, លក្ខខណ្ឌ និងរង្វិលជុំ (ជំពូកទី៧–៩)',
    },
    [BLOCK_IDS.ch7Operators]: {
      title: 'ជំពូកទី៧៖ Operators និងការប្រៀបធៀបតឹងរ៉ឹង (Strict Comparison)',
      content: `- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\`, \`%\` (សំណល់), \`**\` (ស្វ័យគុណ)
- **Assignment:** \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\`
- **Comparison:** \`==\` (តម្លៃ), \`===\` (តម្លៃ + ប្រភេទ), \`!=\`, \`!==\`, \`<\`, \`>\`, \`<=\`, \`>=\`, \`<=>\` (Spaceship)។ **គួរប្រើ \`===\` និង \`!==\` ជានិច្ច** ដើម្បីជៀសវាង Type Juggling។
- **Logical:** \`&&\`, \`||\`, \`!\`, \`and\`, \`or\`, \`xor\`
- **String Operators:** \`.\` និង \`.=\`
- **Null Coalescing (\`??\`):** \`$_GET['username'] ?? 'Guest'\` ផ្ដល់តម្លៃលំនាំដើមពេល Key គ្មាន ឬ NULL។
- **Ternary (\`?:\`):** \`($age >= 18) ? "Adult" : "Minor"\``,
    },
    [BLOCK_IDS.ch7Code]: {
      title: 'ជំពូកទី៧៖ ការប្រៀបធៀប ===, ភ្ជាប់ String និង Null Coalescing ??',
    },
    [BLOCK_IDS.ch8Conditionals]: {
      title: 'ជំពូកទី៨៖ លក្ខខណ្ឌ (if/elseif, switch និង PHP 8 match)',
      content: `- **\`if / elseif / else\`:** ត្រួតពិនិត្យលក្ខខណ្ឌតាមលំដាប់។
- **\`switch\`:** ប្រើ \`break;\` ដើម្បីបញ្ឈប់ការធ្លាក់ទៅ Case បន្ទាប់។
- **\`match\` (PHP 8.0+):** ប្រៀបធៀបតម្លៃ និងប្រភេទដោយតឹងរ៉ឹង (\`===\`) និងបញ្ជូនតម្លៃត្រឡប់មកវិញដោយផ្ទាល់។`,
    },
    [BLOCK_IDS.ch8And9Code]: {
      title: 'ជំពូកទី៨–៩៖ ឧទាហរណ៍ if/elseif, match និង Loops (for, while, foreach)',
    },
    [BLOCK_IDS.part3Heading]: {
      title: 'ផ្នែកទី៣៖ Arrays, Functions និង String Functions (ជំពូកទី១០–១២)',
    },
    [BLOCK_IDS.ch10Arrays]: {
      title: 'ជំពូកទី១០៖ Arrays និង Array Functions សំខាន់ៗ',
      content: `Array មាន ៣ ប្រភេទសំខាន់ៗ៖
1. **Indexed Array:** ប្រើលេខ Index ចាប់ពី 0។
2. **Associative Array:** ប្រើ Key និង Value (\`["name" => "Dara"]\`)។
3. **Multidimensional Array:** Array នៅក្នុង Array។

**Functions សំខាន់ៗ៖** \`count()\`, \`array_push()\`, \`array_pop()\`, \`array_unshift()\`, \`array_shift()\`, \`array_merge()\`, \`array_keys()\`, \`array_values()\`, \`in_array()\`, \`sort()\`, \`rsort()\`, \`array_map()\`, \`array_filter()\`, \`array_reduce()\`។
*(ចំណាំ៖ \`array_filter()\` រក្សា Key ដើម ដូច្នេះប្រើ \`array_values()\` បើចង់រៀប Index ឡើងវិញ។)*`,
    },
    [BLOCK_IDS.ch10Code]: {
      title: 'ជំពូកទី១០៖ Multidimensional Array និង array_filter / array_values',
    },
    [BLOCK_IDS.ch11Functions]: {
      title: 'ជំពូកទី១១៖ Functions, Type Declaration, Arrow Functions និង Scope',
      content: `- **អត្ថប្រយោជន៍ Function៖** កាត់បន្ថយកូដស្ទួន ងាយថែទាំ និងងាយធ្វើតេស្ត។
- **Type Declaration & Default:** \`function calculate(int $a, int $b = 10): int\`។
- **Anonymous & Arrow Functions:** \`fn($n) => $n * $n\` ខ្លីស្អាត និងទទួល Variable ពី Scope ខាងក្រៅតាម Value។
- **Variable Scope:** Local, Global (\`global\` / \`$GLOBALS\`), និង Static (\`static $count = 0;\` រក្សាតម្លៃរវាងការហៅម្ដងៗ)។`,
    },
    [BLOCK_IDS.ch11Code]: {
      title: 'ជំពូកទី១១៖ Typed Functions, Arrow fn() និង Static Variable',
    },
    [BLOCK_IDS.ch12Strings]: {
      title: 'ជំពូកទី១២៖ String Functions និងការរាប់អក្សរខ្មែរ UTF-8',
      content: `- **\`strlen()\` ទល់នឹង \`mb_strlen()\`:** \`strlen()\` រាប់ **Bytes**។ សម្រាប់ **អក្សរខ្មែរ និង Unicode** ត្រូវប្រើ \`mb_strlen($text, "UTF-8")\`!
- **ការបំលែង & កាត់ត៖** \`strtoupper()\`, \`strtolower()\`, \`trim()\`, \`str_replace()\`, \`substr()\`។
- **បំបែក & បញ្ចូល៖** \`explode(",", $text)\` បំបែកទៅ Array; \`implode(", ", $arr)\` បញ្ចូលទៅ String។`,
    },
    [BLOCK_IDS.ch12Code]: {
      title: 'ជំពូកទី១២៖ ឧទាហរណ៍ String Manipulation និង mb_strlen',
    },
    [BLOCK_IDS.part4Heading]: {
      title: 'ផ្នែកទី៤៖ HTML Forms, Superglobals, Includes និង State (ជំពូកទី១៣–១៦)',
    },
    [BLOCK_IDS.ch13And14FormsSuperglobals]: {
      title: 'ជំពូកទី១៣–១៤៖ HTML Form (GET vs POST) និង Superglobals',
      content: `### ជំពូកទី១៣៖ GET និង POST
- **\`GET\`:** បញ្ជូនតាម URL Query String (សម្រាប់ Search, Filter, Pagination — មិនគួរផ្ញើ Password តាម GET ទេ)។
- **\`POST\`:** បញ្ជូនក្នុង HTTP Body។ ពិនិត្យ \`$_SERVER['REQUEST_METHOD'] === 'POST'\`, \`trim()\`, Validate តាម \`filter_var\` និងប្រើ HTTPS។

### ជំពូកទី១៤៖ Superglobals សំខាន់ៗ
| Superglobal | មុខងារ |
|---|---|
| \`$_GET\` / \`$_POST\` / \`$_REQUEST\` | ទទួលទិន្នន័យ Request |
| \`$_SERVER\` | ព័ត៌មាន Server និង Request |
| \`$_SESSION\` / \`$_COOKIE\` | រក្សាទុក Session និង Cookie |
| \`$_FILES\` / \`$_ENV\` / \`$GLOBALS\` | File Upload, Env Vars និង Global Scope |`,
    },
    [BLOCK_IDS.ch13To15Code]: {
      title: 'ជំពូកទី១៣–១៥៖ POST Validation និងការបែងចែកកូដដោយ require_once',
    },
    [BLOCK_IDS.ch16SessionsCookies]: {
      title: 'ជំពូកទី១៦៖ Sessions និង Cookies',
      content: `| លក្ខណៈ | Session (\`$_SESSION\`) | Cookie (\`$_COOKIE\`) |
|---|---|---|
| រក្សាទុកនៅ | Server ជាទូទៅ | Browser |
| សុវត្ថិភាព | ល្អជាងសម្រាប់ទិន្នន័យសម្ងាត់ | មិនគួរផ្ទុកទិន្នន័យសម្ងាត់ |
| ទំហំ & ប្រើប្រាស់ | អាស្រ័យ Server (Login State) | តូច (Preferences) |

- ហៅ \`session_start();\` មុនពេលបញ្ចេញ Output ទៅ Browser។ បញ្ចប់ Session ដោយ \`$_SESSION = []; session_destroy();\`។
- កំណត់ **\`Secure\`** (HTTPS) និង **\`HttpOnly\`** (ការពារ JS) ព្រមទាំង **\`SameSite\`** លើ Cookie។`,
    },
    [BLOCK_IDS.ch16Code]: {
      title: 'ជំពូកទី១៦៖ ឧទាហរណ៍ Session និង Secure HttpOnly Cookie',
    },
    [BLOCK_IDS.part5Heading]: {
      title: 'ផ្នែកទី៥៖ MySQL & PDO, OOP, Error និង File Handling (ជំពូកទី១៧–២១)',
    },
    [BLOCK_IDS.ch17DatabasePdo]: {
      title: 'ជំពូកទី១៧៖ ការភ្ជាប់ Database ដោយ MySQL និង PDO (CRUD)',
      content: `**PDO (PHP Data Objects)** គឺជា Interface សម្រាប់ភ្ជាប់ Database ដោយសុវត្ថិភាព។

| ប្រតិបត្តិការ | SQL | អត្ថន័យ |
|---|---|---|
| Create | \`INSERT\` | បង្កើតទិន្នន័យ |
| Read | \`SELECT\` | អានទិន្នន័យ |
| Update | \`UPDATE\` | កែប្រែទិន្នន័យ |
| Delete | \`DELETE\` | លុបទិន្នន័យ |

ប្រើ \`PDO::ERRMODE_EXCEPTION\` និង \`$pdo->prepare()\` + Parameter Binding ដើម្បីការពារ SQL Injection។`,
    },
    [BLOCK_IDS.ch17SqlCode]: {
      title: 'ជំពូកទី១៧៖ ការបង្កើត Database និង Table (study_code.users)',
    },
    [BLOCK_IDS.ch17PhpCrudCode]: {
      title: 'ជំពូកទី១៧៖ ការភ្ជាប់ PDO និង CRUD (INSERT, SELECT, UPDATE, DELETE)',
    },
    [BLOCK_IDS.ch18Oop]: {
      title: 'ជំពូកទី១៨៖ PHP Object-Oriented Programming (OOP)',
      content: `គោលការណ៍សំខាន់ៗនៃ OOP៖
1. **Class & Object:** គំរូ (\`class\`) និងវត្ថុ (\`new\`) ប្រើ \`->\` និង \`$this\`។
2. **Constructor (\`__construct\`):** ត្រូវបានហៅស្វ័យប្រវត្តិពេលបង្កើត Object។
3. **Access Modifiers:** \`public\`, \`protected\`, និង \`private\`។
4. **Encapsulation:** កំណត់ការចូលប្រើទិន្នន័យខាងក្នុង Class តាម Method ដែលមាន Validation។
5. **Inheritance & Polymorphism:** \`extends\` និង \`interface\`។
6. **Abstract Class & Static:** \`abstract class\` និង Static Member ប្រើ \`::\`។`,
    },
    [BLOCK_IDS.ch18Code]: {
      title: 'ជំពូកទី១៨៖ OOP Encapsulation, Interface, Abstract Class និង Static',
    },
    [BLOCK_IDS.ch19Errors]: {
      title: 'ជំពូកទី១៩៖ Error Handling និង Exception Handling',
      content: `- **ប្រភេទបញ្ហា៖** Syntax Error, Runtime Error, Logical Error, Type Error, និង Exception។
- **\`try / catch / finally\`:** ចាប់ Exception និងដំណើរការកូដសម្អាតក្នុង \`finally\`។
- **Custom Exception:** បង្កើត Class បន្តពី \`Exception\` (ឧ. \`AgeException\`)។
- **Development vs Production:** នៅ Production ត្រូវបិទ \`display_errors = '0'\` និងបើក \`log_errors = '1'\` កុំបង្ហាញព័ត៌មាន Server ឬ Password ទៅអ្នកប្រើប្រាស់។`,
    },
    [BLOCK_IDS.ch19Code]: {
      title: 'ជំពូកទី១៩៖ Custom Exception, finally និង Production Error Config',
    },
    [BLOCK_IDS.ch20And21Files]: {
      title: 'ជំពូកទី២០–២១៖ File Handling និង File Upload ដោយសុវត្ថិភាព',
      content: `### ជំពូកទី២០៖ File Handling
ប្រើ \`file_get_contents()\`, \`file_put_contents(..., FILE_APPEND)\`, \`file_exists()\`, \`unlink()\`។ កុំយក File Path ពីអ្នកប្រើប្រាស់ដោយគ្មានការត្រួតពិនិត្យ។

### ជំពូកទី២១៖ គោលការណ៍សុវត្ថិភាព ៦ ចំណុចសម្រាប់ File Upload
1. កំណត់ទំហំ File និងពិនិត្យ \`UPLOAD_ERR_OK\`។
2. ពិនិត្យ MIME Type ដោយ \`new finfo(FILEINFO_MIME_TYPE)\`។
3. កុំទុកចិត្ត Extension ដែលអ្នកប្រើប្រាស់ផ្ដល់។
4. បង្កើតឈ្មោះ File ថ្មីដោយ \`bin2hex(random_bytes(16))\`។
5. រក្សាទុកនៅទីតាំងមិនអាចដំណើរការ Script បាន។
6. កំណត់សិទ្ធិ Folder (\`0755\`) ឱ្យសមស្រប។`,
    },
    [BLOCK_IDS.ch20And21Code]: {
      title: 'ជំពូកទី២០–២១៖ ឧទាហរណ៍ File Read/Write និង Secure MIME File Upload',
    },
    [BLOCK_IDS.part6Heading]: {
      title: 'ផ្នែកទី៦៖ JSON, REST API, សុវត្ថិភាព និង PHP ទំនើប (ជំពូកទី២២–២៩)',
    },
    [BLOCK_IDS.ch22And23JsonApi]: {
      title: 'ជំពូកទី២២–២៣៖ PHP JSON និង REST API Fundamentals',
      content: `- **JSON:** បម្លែង Array ទៅ JSON ដោយ \`json_encode($data, JSON_UNESCAPED_UNICODE)\` (ជួយឱ្យអក្សរខ្មែរងាយអាន!) និងបម្លែងមកវិញដោយ \`json_decode($json, true)\`។
- **HTTP Methods:** \`GET\` (ទាញទិន្នន័យ), \`POST\` (បង្កើត), \`PUT\` (ជំនួស), \`PATCH\` (កែផ្នែកខ្លះ), \`DELETE\` (លុប)។
- **HTTP Status Codes:** \`200\` OK, \`201\` Created, \`204\` No Content, \`400\` Bad Request, \`401\` Unauthorized, \`403\` Forbidden, \`404\` Not Found, \`405\` Method Not Allowed, \`422\` Unprocessable Content, \`500\` Internal Server Error។`,
    },
    [BLOCK_IDS.ch22And23Code]: {
      title: 'ជំពូកទី២២–២៣៖ JSON Response និង REST API Method Router',
    },
    [BLOCK_IDS.ch24Security]: {
      title: 'ជំពូកទី២៤៖ គោលការណ៍សុវត្ថិភាព PHP (Security Fundamentals)',
      content: `1. **ការពារ SQL Injection:** ប្រើ \`$pdo->prepare()\` និង Parameter Binding ជានិច្ច។
2. **ការពារ XSS:** Escape ទិន្នន័យមុនបង្ហាញក្នុង HTML ដោយ \`htmlspecialchars($val, ENT_QUOTES, 'UTF-8')\`។
3. **Password Hashing:** ប្រើ \`password_hash($password, PASSWORD_DEFAULT)\` និង \`password_verify()\`។
4. **ការពារ CSRF:** បង្កើត Token ដោយ \`bin2hex(random_bytes(32))\` និងផ្ទៀងផ្ទាត់ដោយ \`hash_equals()\`។
5. **Session Security:** HTTPS, HttpOnly, Secure, SameSite, \`session_regenerate_id(true)\` ក្រោយ Login និងពិនិត្យសិទ្ធិនៅ Server។`,
    },
    [BLOCK_IDS.ch24Code]: {
      title: 'ជំពូកទី២៤៖ Password Hashing, XSS Escaping និង CSRF Verification',
    },
    [BLOCK_IDS.ch25To28Ecosystem]: {
      title: 'ជំពូកទី២៥–២៨៖ Namespaces, Composer, Env Vars និង Date & Time',
      content: `- **Namespaces & Autoloading (ជំពូក ២៥):** \`namespace App\\Models;\`, \`use\`, និង \`spl_autoload_register\` ឬ Composer PSR-4។
- **Composer (ជំពូក ២៦):** \`composer init\`, \`composer require monolog/monolog\`, \`composer dump-autoload\`, \`require 'vendor/autoload.php'\`។
- **Environment Variables (ជំពូក ២៧):** ទាញ \`APP_ENV\`, \`DB_HOST\`, \`DB_PASSWORD\` តាម \`getenv()\` និងកុំ Upload Secret ទៅ GitHub សាធារណៈ។
- **Date & Time (ជំពូក ២៨):** \`date_default_timezone_set("Asia/Phnom_Penh")\`, \`DateTime\`, និង \`DateTimeImmutable\`។`,
    },
    [BLOCK_IDS.ch25To28Code]: {
      title: 'ជំពូកទី២៥–២៨៖ Namespaces, getenv() និង DateTimeImmutable',
    },
    [BLOCK_IDS.ch29BestPractices]: {
      title: 'ជំពូកទី២៩៖ PHP Best Practices',
      content: `1. ប្រើឈ្មោះ Variable ឱ្យមានន័យ (\`$productPrice\`, \`$shippingCost\`)។
2. កុំសរសេរកូដស្ទួន (DRY)។
3. ប្រើ \`declare(strict_types=1);\` នៅដើមឯកសារ។
4. ប្រើ PDO Prepared Statements ជានិច្ច។
5. បែងចែក Logic និង Presentation (HTML)។
6. ប្រើ Git និង GitHub សម្រាប់ Version Control។
7. សរសេរកូដតាមស្តង់ដារ **PSR-1**, **PSR-4**, និង **PSR-12**។`,
    },
    [BLOCK_IDS.part7Heading]: {
      title: 'ផ្នែកទី៧៖ គម្រោងអនុវត្ត លំហាត់ តេស្តចំណេះដឹង និងសន្និដ្ឋាន (ជំពូកទី៣០–៣៣)',
    },
    [BLOCK_IDS.ch30CapstoneGuide]: {
      title: 'ជំពូកទី៣០៖ គម្រោងអនុវត្ត — Simple Student Management System',
      content: `មុខងារ៖ បន្ថែម បង្ហាញ កែប្រែ លុប ស្វែងរកសិស្ស និងរក្សាទុកក្នុង MySQL។
\`\`\`text
student-management/
├── config/database.php
├── includes/ (header.php, footer.php)
├── students/ (index.php, create.php, edit.php, delete.php)
└── index.php
\`\`\`
សម្រាប់ប្រព័ន្ធពេញលេញ ត្រូវបន្ថែម Edit, Delete, Search, Pagination, CSRF Protection និងការគ្រប់គ្រងសិទ្ធិអ្នកប្រើប្រាស់។`,
    },
    [BLOCK_IDS.ch30CapstoneCode]: {
      title: 'ជំពូកទី៣០៖ កូដគម្រោង Student Management System (Database + Create + List)',
    },
    [BLOCK_IDS.ch31ExercisesResources]: {
      title: 'ជំពូកទី៣១–៣២ និងឯកសារយោងសម្រាប់សិក្សាបន្ថែម',
      content: `### ជំពូកទី៣១៖ លំហាត់អនុវត្ត ៩ កម្រិត
- **Beginner (១–៣):** បង្ហាញព័ត៌មានផ្ទាល់ខ្លួន, គណនាលេខ (\`+ - * / %\`), ពិនិត្យអាយុ (Child / Teenager / Adult)
- **Intermediate (៤–៦):** Student Grade Calculator, To-do List CRUD, Login System (Session + Password Hashing + Database)
- **Advanced (៧–៩):** Product Management CRUD + Upload, REST API ពេញលេញ, Student Management System (Admin Login, Dashboard, Search, Pagination, Security)

### ឯកសារយោងផ្លូវការ
- PHP Documentation: https://www.php.net/docs.php
- PHP PDO & Security: https://www.php.net/manual/en/book.pdo.php | https://www.php.net/manual/en/security.php
- Composer & PHP-FIG PSR: https://getcomposer.org/doc/ | https://www.php-fig.org/psr/
- Laravel Docs: https://laravel.com/docs`,
    },
    [BLOCK_IDS.practiceExercise]: {
      title: 'លំហាត់អនុវត្តផ្ទាល់៖ គណនាមធ្យមភាគពិន្ទុ និងបញ្ជូន JSON UTF-8',
      content: `សូមដំណើរការ ឬកែប្រែកូដ PHP ខាងក្រោមដើម្បីគណនាមធ្យមភាគ \`$scores\` បង្ហាញ \`Average Score: 91.67\` និងបង្ហាញ JSON ដោយប្រើ \`JSON_UNESCAPED_UNICODE\`។

\`\`\`php
<?php
$scores = [85, 92, 98];
$avg = array_sum($scores) / count($scores);
echo "Average Score: " . round($avg, 2) . "\\n";

$payload = [
    "success" => true,
    "user" => "Dara",
    "verified" => password_verify("12345678", password_hash("12345678", PASSWORD_DEFAULT)),
];
echo json_encode($payload, JSON_UNESCAPED_UNICODE);
\`\`\``,
    },
    [BLOCK_IDS.practiceQuiz]: {
      title: 'ជំពូកទី៣២៖ សំណួរតេស្តចំណេះដឹង (១០ សំណួរ)',
      questions: [
        {
          question: '១. PHP ជាភាសាប្រភេទអ្វី?',
          options: [
            'Markup Language',
            'Server-side Programming Language',
            'Styling Language',
            'Database Language',
          ],
          explanation: 'PHP ជាភាសាកម្មវិធីផ្នែក Server-side ដែលដំណើរការលើ Web Server មុនពេលបញ្ជូនលទ្ធផលទៅ Browser។',
        },
        {
          question: '២. តើនិមិត្តសញ្ញាណាមួយត្រូវប្រើសម្រាប់ Variable ក្នុង PHP?',
          options: ['#', '@', '$', '&'],
          explanation: 'អថេរទាំងអស់ក្នុង PHP ត្រូវចាប់ផ្ដើមដោយសញ្ញា $ ជានិច្ច។',
        },
        {
          question: '៣. តើ `echo` ប្រើសម្រាប់អ្វី?',
          options: [
            'លុបទិន្នន័យ',
            'បង្ហាញលទ្ធផល',
            'ភ្ជាប់ Database',
            'បង្កើត Function',
          ],
          explanation: 'echo ប្រើសម្រាប់បង្ហាញអត្ថបទ ឬលទ្ធផលចេញទៅ Browser ឬ Terminal។',
        },
        {
          question: '៤. តើ Array ប្រភេទណាប្រើ Key និង Value?',
          options: [
            'Indexed Array',
            'Associative Array',
            'String Array',
            'Boolean Array',
          ],
          explanation: 'Associative Array ប្រើឈ្មោះ Key និង Value ដូចជា ["name" => "Dara"]។',
        },
        {
          question: '៥. តើ Function ណាប្រើសម្រាប់ Hash Password?',
          options: [
            'md5()',
            'password_hash()',
            'base64_encode()',
            'htmlspecialchars()',
          ],
          explanation: 'password_hash() បង្កើត Hash សុវត្ថិភាពខ្ពស់សម្រាប់រក្សាទុកពាក្យសម្ងាត់។',
        },
        {
          question: '៦. តើ PDO ប្រើសម្រាប់អ្វី?',
          options: [
            'បង្កើត CSS',
            'ភ្ជាប់ និងធ្វើការជាមួយ Database',
            'បង្កើត HTML',
            'បង្កើត Image',
          ],
          explanation: 'PDO (PHP Data Objects) ជា Interface សម្រាប់ភ្ជាប់ និងដំណើរការ Database ដោយសុវត្ថិភាព។',
        },
        {
          question: '៧. តើ Operator ណាពិនិត្យតម្លៃ និងប្រភេទទិន្នន័យដូចគ្នា?',
          options: ['==', '=', '===', '!='],
          explanation: '=== ពិនិត្យទាំងតម្លៃ និងប្រភេទទិន្នន័យដោយមិនធ្វើ Type Juggling ទេ។',
        },
        {
          question: '៨. តើ Function ណាប្រើសម្រាប់បម្លែង PHP Array ទៅ JSON?',
          options: [
            'json_decode()',
            'json_encode()',
            'json_array()',
            'json_parse()',
          ],
          explanation: 'json_encode() បម្លែង PHP Array/Object ទៅជា JSON String។',
        },
        {
          question: '៩. តើ `session_start()` ប្រើសម្រាប់អ្វី?',
          options: [
            'បង្កើត Database',
            'ចាប់ផ្ដើម Session',
            'លុប Cookie',
            'បិទ Server',
          ],
          explanation: 'session_start() ចាប់ផ្ដើម ឬភ្ជាប់ Session នៅលើ Server មុនពេលបញ្ចេញ Output។',
        },
        {
          question: '១០. តើអ្វីជាវិធីសំខាន់មួយក្នុងការការពារ SQL Injection?',
          options: [
            'echo()',
            'print_r()',
            'PDO Prepared Statements',
            'strlen()',
          ],
          explanation: 'PDO Prepared Statements បំបែក SQL Query ចេញពី User Input ដើម្បីការពារ SQL Injection។',
        },
      ],
    },
    [BLOCK_IDS.ch33Conclusion]: {
      title: 'ជំពូកទី៣៣៖ សេចក្ដីសន្និដ្ឋាន និងបញ្ជីជំនាញ ១៥ ចំណុច',
      content: `ដើម្បីក្លាយជាអ្នកអភិវឌ្ឍ PHP ដែលមានសមត្ថភាព ត្រូវស្ទាត់ជំនាញ ១៥ ចំណុច៖
១. PHP Syntax និង Variables | ២. Data Types និង Operators | ៣. Conditionals និង Loops | ៤. Arrays និង Functions | ៥. String Manipulation | ៦. HTML Forms និង Superglobals | ៧. Sessions និង Cookies | ៨. Database និង PDO | ៩. OOP | ១០. Error & Exception Handling | ១១. File Handling & Upload | ១២. JSON & REST API | ១៣. Security Fundamentals | ១៤. Namespaces & Composer | ១៥. Code Organization & Best Practices។

**ចំណាំកំណែ PHP៖** ឧទាហរណ៍កូដក្នុងមេរៀននេះផ្ដោតលើ **PHP 8.x**។ សម្រាប់គម្រោងថ្មី គួរប្រើ PHP Version ដែលនៅមានការគាំទ្រសុវត្ថិភាព។`,
    },
  },
};
