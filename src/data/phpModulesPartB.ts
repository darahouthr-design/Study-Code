import type { Lesson } from '../types/academy';

const B5 = {
  ch20Heading: 'lesson-course-php-backend-5-b01',
  ch20FilesCode: 'lesson-course-php-backend-5-b02',
  ch20PathWarn: 'lesson-course-php-backend-5-b03',
  ch21Heading: 'lesson-course-php-backend-5-b04',
  ch21FormHtmlCode: 'lesson-course-php-backend-5-b05',
  ch21UploadPhpCode: 'lesson-course-php-backend-5-b06',
  ch21SecurityRules: 'lesson-course-php-backend-5-b07',
  ch22Heading: 'lesson-course-php-backend-5-b08',
  ch22JsonEncodeDecodeCode: 'lesson-course-php-backend-5-b09',
  ch22JsonResponseCode: 'lesson-course-php-backend-5-b10',
  ch23Heading: 'lesson-course-php-backend-5-b11',
  ch23RestMethodsStatusTable: 'lesson-course-php-backend-5-b12',
  ch23ApiPhpCode: 'lesson-course-php-backend-5-b13',
  exercise: 'lesson-course-php-backend-5-b14',
  quiz: 'lesson-course-php-backend-5-b15',
} as const;

const B6 = {
  ch24Heading: 'lesson-course-php-backend-6-b01',
  ch24SqliXssCode: 'lesson-course-php-backend-6-b02',
  ch24PasswordHashCode: 'lesson-course-php-backend-6-b03',
  ch24CsrfCode: 'lesson-course-php-backend-6-b04',
  ch24SessionSecurityGuide: 'lesson-course-php-backend-6-b05',
  ch25Heading: 'lesson-course-php-backend-6-b06',
  ch25NamespaceAutoloadCode: 'lesson-course-php-backend-6-b07',
  ch26Heading: 'lesson-course-php-backend-6-b08',
  ch26ComposerGuide: 'lesson-course-php-backend-6-b09',
  ch26ComposerJsonCode: 'lesson-course-php-backend-6-b10',
  ch27Heading: 'lesson-course-php-backend-6-b11',
  ch27EnvGuideCode: 'lesson-course-php-backend-6-b12',
  ch28Heading: 'lesson-course-php-backend-6-b13',
  ch28DateTimeCode: 'lesson-course-php-backend-6-b14',
  ch29Heading: 'lesson-course-php-backend-6-b15',
  ch29BestPracticesGuide: 'lesson-course-php-backend-6-b16',
  ch29StrictTypesCode: 'lesson-course-php-backend-6-b17',
  exercise: 'lesson-course-php-backend-6-b18',
  quiz: 'lesson-course-php-backend-6-b19',
} as const;

const B7 = {
  ch30Heading: 'lesson-course-php-backend-7-b01',
  ch30StructureGuide: 'lesson-course-php-backend-7-b02',
  ch30SqlSchemaCode: 'lesson-course-php-backend-7-b03',
  ch30DatabasePhpCode: 'lesson-course-php-backend-7-b04',
  ch30CreatePhpCode: 'lesson-course-php-backend-7-b05',
  ch30IndexPhpCode: 'lesson-course-php-backend-7-b06',
  ch31Heading: 'lesson-course-php-backend-7-b07',
  ch31ExercisesGuide: 'lesson-course-php-backend-7-b08',
  practiceExercise: 'lesson-course-php-backend-7-b09',
  ch32Heading: 'lesson-course-php-backend-7-b10',
  ch32McqQuiz: 'lesson-course-php-backend-7-b11',
  ch32Part2ExplainQuestions: 'lesson-course-php-backend-7-b12',
  ch32Part3CodingExercises: 'lesson-course-php-backend-7-b13',
  ch33Heading: 'lesson-course-php-backend-7-b14',
  ch33ConclusionChecklist: 'lesson-course-php-backend-7-b15',
  learningResources: 'lesson-course-php-backend-7-b16',
} as const;

export const LESSON_5_PHP_FILES_JSON_API: Lesson = {
  id: 'lesson-course-php-backend-5',
  courseId: 'course-php-backend',
  orderIndex: 5,
  title: 'Ch. 20–23: File Handling, Secure Uploads, JSON & REST API Fundamentals',
  description:
    'Read, write, append, check, and delete files safely, process multipart/form-data file uploads using finfo MIME verification and random filenames, encode/decode Unicode JSON with JSON_UNESCAPED_UNICODE, and build REST API endpoints returning accurate HTTP status codes.',
  durationMinutes: 80,
  published: true,
  objectives: [
    'Perform file operations with file_get_contents, file_put_contents (FILE_APPEND), file_exists, and unlink while preventing Path Traversal',
    'Implement all 6 file upload security rules (size check, UPLOAD_ERR_OK, finfo MIME inspection, random filenames, safe directory, 0755 permissions)',
    'Convert PHP arrays to readable UTF-8 JSON with json_encode(..., JSON_UNESCAPED_UNICODE) and parse payloads with json_decode($json, true)',
    'Design REST API endpoints routing GET, POST, PUT, PATCH, and DELETE with standard HTTP Status Codes (200..500)',
  ],
  expectedOutput: '{"success":true,"message":"ទាញទិន្នន័យជោគជ័យ","user":{"id":1,"name":"Dara"}}',
  commonMistakes: [
    'Accepting unvalidated file paths from users in file_get_contents() or unlink() (Path Traversal)',
    'Trusting the user-submitted file extension instead of verifying actual MIME bytes via finfo',
    'Forgetting JSON_UNESCAPED_UNICODE when serializing Khmer script in JSON responses',
  ],
  summary:
    'Safe filesystem handling, MIME-verified random-named file uploads, UTF-8 JSON serialization, and status-code-accurate REST API routing prepare PHP backends for web and mobile clients.',
  blocks: [
    {
      id: B5.ch20Heading,
      type: 'heading',
      title: 'Chapter 20: File Handling',
    },
    {
      id: B5.ch20FilesCode,
      type: 'code',
      title: '20.1–20.5 Read, Write, Append, Check & Delete Files',
      language: 'php',
      content: `<?php

// 20.2 Write File
file_put_contents("data.txt", "Hello PHP");

// 20.3 Append Data
file_put_contents("data.txt", "\\nNew Data", FILE_APPEND);

// 20.4 Check & 20.1 Read File
if (file_exists("data.txt")) {
    $content = file_get_contents("data.txt");
    echo $content . "\\n";
} else {
    echo "File Not Found\\n";
}

// 20.5 Delete File
if (file_exists("data.txt")) {
    unlink("data.txt");
}`,
    },
    {
      id: B5.ch20PathWarn,
      type: 'warning',
      title: 'File Path Security Warning',
      content: `Never pass a raw file path from user input directly into \`file_get_contents()\`, \`file_put_contents()\`, or \`unlink()\`. Always sanitize/whitelist paths to prevent directory traversal and accidental deletion of critical files.`,
    },
    {
      id: B5.ch21Heading,
      type: 'heading',
      title: 'Chapter 21: Secure File Uploads',
    },
    {
      id: B5.ch21FormHtmlCode,
      type: 'code',
      title: '21.1 HTML File Upload Form (multipart/form-data)',
      language: 'html',
      content: `<form action="upload.php" method="POST" enctype="multipart/form-data">
    <input type="file" name="image">
    <button type="submit">Upload</button>
</form>`,
    },
    {
      id: B5.ch21UploadPhpCode,
      type: 'code',
      title: '21.2 PHP Upload Processing with Size & finfo MIME Validation',
      language: 'php',
      content: `<?php

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    if (!isset($_FILES['image'])) {
        exit("No file uploaded");
    }

    $file = $_FILES['image'];
    if ($file['error'] !== UPLOAD_ERR_OK) {
        exit("Upload failed");
    }
    if ($file['size'] > 2 * 1024 * 1024) {
        exit("File is too large");
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mimeType = $finfo->file($file['tmp_name']);
    $allowedTypes = [
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp',
    ];
    if (!isset($allowedTypes[$mimeType])) {
        exit("Invalid file type");
    }

    $extension = $allowedTypes[$mimeType];
    $fileName = bin2hex(random_bytes(16)) . "." . $extension;
    $uploadDir = __DIR__ . "/uploads/";
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }

    if (move_uploaded_file($file['tmp_name'], $uploadDir . $fileName)) {
        echo "Upload Successful";
    } else {
        echo "Upload Failed";
    }
}`,
    },
    {
      id: B5.ch21SecurityRules,
      type: 'info',
      title: 'Six Mandatory File Upload Security Rules',
      content: `1. Enforce strict file size limits.
2. Inspect the true MIME type using \`finfo\`.
3. Never trust the extension provided by the user.
4. Generate a fresh random filename (\`random_bytes\`).
5. Store uploads in a location where scripts cannot be executed.
6. Set appropriate directory permissions (\`0755\`).`,
    },
    {
      id: B5.ch22Heading,
      type: 'heading',
      title: 'Chapter 22: PHP & JSON',
    },
    {
      id: B5.ch22JsonEncodeDecodeCode,
      type: 'code',
      title: '22.1–22.3 json_encode() and json_decode()',
      language: 'php',
      content: `<?php

$user = [
    "name" => "Dara",
    "age" => 20,
    "skills" => ["HTML", "CSS", "PHP"],
];

$json = json_encode($user);
echo $json . "\\n";

$decoded = json_decode('{"name":"Dara","age":20}', true);
echo $decoded['name'] . "\\n";`,
    },
    {
      id: B5.ch22JsonResponseCode,
      type: 'code',
      title: '22.4 JSON API Response with JSON_UNESCAPED_UNICODE',
      language: 'php',
      content: `<?php

header('Content-Type: application/json; charset=utf-8');

$data = [
    "success" => true,
    "message" => "Data Retrieved Successfully (ជោគជ័យ)",
    "user" => [
        "id" => 1,
        "name" => "Dara",
    ],
];

// JSON_UNESCAPED_UNICODE preserves readable Khmer & Unicode characters
echo json_encode($data, JSON_UNESCAPED_UNICODE);`,
    },
    {
      id: B5.ch23Heading,
      type: 'heading',
      title: 'Chapter 23: PHP REST API Fundamentals',
    },
    {
      id: B5.ch23RestMethodsStatusTable,
      type: 'explanation',
      title: '23.1–23.4 APIs, HTTP Methods & HTTP Status Codes',
      content: `An **API** lets applications exchange structured data (Website <-> Backend, Mobile App <-> Server, Store <-> Payment Service).

### 23.2 HTTP Methods
| Method | Role |
|---|---|
| \`GET\` | Retrieve data |
| \`POST\` | Create data |
| \`PUT\` | Replace full resource |
| \`PATCH\` | Partial update |
| \`DELETE\` | Remove resource |

### 23.4 HTTP Status Codes
| Code | Meaning | Code | Meaning |
|---|---|---|---|
| \`200\` | OK | \`403\` | Forbidden |
| \`201\` | Created | \`404\` | Not Found |
| \`204\` | No Content | \`405\` | Method Not Allowed |
| \`400\` | Bad Request | \`422\` | Unprocessable Content |
| \`401\` | Unauthorized | \`500\` | Internal Server Error |`,
    },
    {
      id: B5.ch23ApiPhpCode,
      type: 'code',
      title: '23.3 First REST API Endpoint (api.php)',
      language: 'php',
      content: `<?php

header('Content-Type: application/json; charset=utf-8');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $response = ["success" => true, "message" => "Get Data Successfully"];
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
      id: B5.exercise,
      type: 'exercise',
      title: 'Module 5 Practice: JSON Encoding Khmer Text & Decoding',
      language: 'php',
      content: `Run or edit the code to serialize the Khmer message cleanly using \`JSON_UNESCAPED_UNICODE\`.`,
      starterCode: `<?php
$payload = [
    "success" => true,
    "message" => "ទាញទិន្នន័យជោគជ័យ",
    "user" => ["id" => 1, "name" => "Dara"],
];
echo json_encode($payload, JSON_UNESCAPED_UNICODE);`,
      expectedOutput: '{"success":true,"message":"ទាញទិន្នន័យជោគជ័យ","user":{"id":1,"name":"Dara"}}',
    },
    {
      id: B5.quiz,
      type: 'quiz',
      title: 'Module 5 Knowledge Check (Chapters 20–23)',
      questions: [
        {
          question: '1. Which PHP function serializes a PHP array into a JSON string?',
          options: ['json_decode()', 'json_encode()', 'json_array()', 'json_parse()'],
          correctIndex: 1,
          explanation: 'json_encode() converts PHP arrays/objects to JSON, and JSON_UNESCAPED_UNICODE keeps Khmer text readable.',
        },
        {
          question: '2. Why should uploads inspect MIME types with `finfo` instead of trusting filename extensions?',
          options: [
            'Attackers can rename malicious scripts to .jpg, whereas finfo inspects actual file contents',
            'finfo compresses images automatically',
            'PHP forbids extensions in $_FILES',
            'finfo increases upload size limits',
          ],
          correctIndex: 0,
          explanation: 'Client extensions can be spoofed easily; finfo verifies the true file MIME signature.',
        },
      ],
    },
  ],
};

export const LESSON_6_PHP_SECURITY_ECOSYSTEM: Lesson = {
  id: 'lesson-course-php-backend-6',
  courseId: 'course-php-backend',
  orderIndex: 6,
  title: 'Ch. 24–29: PHP Security, Namespaces, Composer, Env, Date & Best Practices',
  description:
    'Defend applications against SQL Injection, XSS, weak passwords, CSRF, and session hijacking; structure modern code with Namespaces, spl_autoload_register, Composer PSR-4, Environment Variables, Asia/Phnom_Penh DateTime/DateTimeImmutable, declare(strict_types=1), and PSR-1/4/12 standards.',
  durationMinutes: 90,
  published: true,
  objectives: [
    'Prevent SQL Injection (PDO prepare), XSS (htmlspecialchars ENT_QUOTES UTF-8), weak passwords (password_hash/verify), and CSRF (random_bytes + hash_equals)',
    'Apply all 8 Session Security principles including HTTPS, HttpOnly, Secure, SameSite, and session_regenerate_id(true)',
    'Organize classes with Namespaces, use statements, spl_autoload_register, and Composer PSR-4 autoloading',
    'Keep credentials outside source code using Environment Variables and getenv()',
    'Format and shift dates in Asia/Phnom_Penh timezone with date(), DateTime, and DateTimeImmutable',
    'Follow all 7 PHP Best Practices including declare(strict_types=1), DRY, Git, and PSR-1 / PSR-4 / PSR-12',
  ],
  expectedOutput: 'Verified: 1 | Env: production | 2026-12-10',
  commonMistakes: [
    'Concatenating SQL variables or storing plaintext/md5() passwords instead of password_hash()',
    'Comparing CSRF tokens with == instead of constant-time hash_equals()',
    'Committing .env files or database secrets to public GitHub repositories',
    'Mutating a DateTime object in place when an immutable DateTimeImmutable instance was needed',
  ],
  summary:
    'Modern PHP security and engineering rely on PDO prepared statements, context-aware XSS escaping, password_hash, CSRF tokens, Composer PSR-4 autoloading, environment variables, DateTimeImmutable, strict types, and PSR coding standards.',
  blocks: [
    {
      id: B6.ch24Heading,
      type: 'heading',
      title: 'Chapter 24: PHP Security Fundamentals',
    },
    {
      id: B6.ch24SqliXssCode,
      type: 'code',
      title: '24.1–24.2 Defending Against SQL Injection & XSS',
      language: 'php',
      content: `<?php
// 24.1 SQL Injection Defense
// UNSAFE: $sql = "SELECT * FROM users WHERE email = '$email'";
$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");
$stmt->execute([':email' => $email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

// 24.2 XSS (Cross-Site Scripting) Defense
$name = $_GET['name'] ?? '';
echo htmlspecialchars($name, ENT_QUOTES, 'UTF-8');`,
    },
    {
      id: B6.ch24PasswordHashCode,
      type: 'code',
      title: '24.3 Secure Password Hashing & Verification',
      language: 'php',
      content: `<?php

$password = "12345678";
$hash = password_hash($password, PASSWORD_DEFAULT);

if (password_verify($password, $hash)) {
    echo "Login Successful";
} else {
    echo "Invalid Password";
}`,
    },
    {
      id: B6.ch24CsrfCode,
      type: 'code',
      title: '24.4 CSRF Token Generation, Hidden Input & hash_equals() Check',
      language: 'php',
      content: `<?php
session_start();
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
?>
<input type="hidden" name="csrf_token"
       value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
<?php
$token = $_POST['csrf_token'] ?? '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!is_string($token) || !hash_equals($_SESSION['csrf_token'] ?? '', $token)) {
        http_response_code(403);
        exit("Invalid CSRF Token");
    }
}`,
    },
    {
      id: B6.ch24SessionSecurityGuide,
      type: 'info',
      title: '24.5 Eight Rules of Session Security',
      content: `1. Enforce **HTTPS** across authenticated routes.
2. Enable **HttpOnly** cookies to block JS access.
3. Enable **Secure** cookies over HTTPS.
4. Configure **SameSite** cookie attribute (\`Lax\` / \`Strict\`).
5. Rotate session ID after login with \`session_regenerate_id(true)\`.
6. Never pass Session IDs in URL query parameters.
7. Enforce appropriate Session Timeouts.
8. Verify user authorization on the Server for every sensitive request.`,
    },
    {
      id: B6.ch25Heading,
      type: 'heading',
      title: 'Chapter 25: Namespaces & Autoloading',
    },
    {
      id: B6.ch25NamespaceAutoloadCode,
      type: 'code',
      title: '25.1–25.3 Namespaces, use Statements & spl_autoload_register',
      language: 'php',
      content: `<?php
namespace App\\Models;

class User {
    public function getName(): string {
        return "Dara";
    }
}

// Usage in another file with use:
// use App\\Models\\User;
// $user = new User();

// Manual Autoloader (modern projects replace this with Composer PSR-4):
spl_autoload_register(function (string $class): void {
    $file = __DIR__ . '/classes/' . str_replace('\\\\', '/', $class) . '.php';
    if (file_exists($file)) {
        require_once $file;
    }
});`,
    },
    {
      id: B6.ch26Heading,
      type: 'heading',
      title: 'Chapter 26: Composer & PHP Packages',
    },
    {
      id: B6.ch26ComposerGuide,
      type: 'explanation',
      title: '26.1–26.4 Dependency Management & Composer Workflow',
      content: `**Composer** is PHP's official dependency manager for installing libraries, pinning versions, and generating PSR-4 autoloaders:
- Initialize project: \`composer init\`
- Install a package: \`composer require monolog/monolog\`
- Load packages in PHP: \`require_once __DIR__ . '/vendor/autoload.php';\`
- Regenerate autoloader map: \`composer dump-autoload\``,
    },
    {
      id: B6.ch26ComposerJsonCode,
      type: 'code',
      title: '26.5 Example composer.json with PSR-4 Autoloading',
      language: 'json',
      content: `{
    "name": "study-code/php-project",
    "description": "PHP Learning Project",
    "type": "project",
    "require": {
        "php": "^8.2"
    },
    "autoload": {
        "psr-4": {
            "App\\\\": "src/"
        }
    }
}`,
    },
    {
      id: B6.ch27Heading,
      type: 'heading',
      title: 'Chapter 27: PHP & Environment Variables',
    },
    {
      id: B6.ch27EnvGuideCode,
      type: 'code',
      title: '27. Reading Environment Config via getenv()',
      language: 'php',
      content: `<?php
// Example .env values (NEVER commit real secrets to public GitHub repos!):
// APP_ENV=development
// DB_HOST=localhost
// DB_NAME=study_code
// DB_USER=root
// DB_PASSWORD=

$environment = getenv('APP_ENV') ?: 'production';
$dbHost = getenv('DB_HOST') ?: 'localhost';
$dbName = getenv('DB_NAME') ?: 'study_code';

echo "Env: $environment ($dbHost / $dbName)\\n";`,
    },
    {
      id: B6.ch28Heading,
      type: 'heading',
      title: 'Chapter 28: PHP & Date / Time',
    },
    {
      id: B6.ch28DateTimeCode,
      type: 'code',
      title: '28.1–28.4 date(), Asia/Phnom_Penh Timezone, DateTime & DateTimeImmutable',
      language: 'php',
      content: `<?php

date_default_timezone_set("Asia/Phnom_Penh");
echo date("Y-m-d") . " " . date("H:i:s") . "\\n";

$now = new DateTime();
echo $now->format("Y-m-d H:i:s") . "\\n";

// Adding 7 days using DateTimeImmutable so the original object stays unchanged:
$baseDate = new DateTimeImmutable("2026-12-03", new DateTimeZone("Asia/Phnom_Penh"));
$nextWeek = $baseDate->modify("+7 days");
echo $baseDate->format("Y-m-d") . " -> " . $nextWeek->format("Y-m-d") . "\\n";`,
    },
    {
      id: B6.ch29Heading,
      type: 'heading',
      title: 'Chapter 29: PHP Best Practices',
    },
    {
      id: B6.ch29BestPracticesGuide,
      type: 'explanation',
      title: '29.1–29.7 Seven Pillars of Clean PHP Engineering',
      content: `1. **Use Meaningful Variable Names:** Prefer \`$productPrice\` & \`$shippingCost\` over \`$a\` & \`$b\`.
2. **Don't Repeat Yourself (DRY):** Extract repeated workflows into reusable functions/classes.
3. **Enable Strict Types:** Put \`declare(strict_types=1);\` at the top of files.
4. **Use PDO Prepared Statements:** Never interpolate user input into SQL.
5. **Separate Logic & Presentation:** Keep queries/business rules distinct from HTML templates.
6. **Use Version Control:** Track every change with Git & GitHub.
7. **Follow PSR Standards:** Adopt **PSR-1** (Basic Coding Standard), **PSR-4** (Autoloading), and **PSR-12** (Extended Coding Style).`,
    },
    {
      id: B6.ch29StrictTypesCode,
      type: 'code',
      title: '29.3 Enforcing Strict Types with declare(strict_types=1)',
      language: 'php',
      content: `<?php
declare(strict_types=1);

function add(int $a, int $b): int {
    return $a + $b;
}

echo add(15, 25) . "\\n";`,
    },
    {
      id: B6.exercise,
      type: 'exercise',
      title: 'Module 6 Practice: Password Verify, Env Fallback & DateTimeImmutable',
      language: 'php',
      content: `Run or edit the snippet to print \`Verified: 1 | Env: production | 2026-12-10\`.`,
      starterCode: `<?php
declare(strict_types=1);
$ok = password_verify("12345678", password_hash("12345678", PASSWORD_DEFAULT));
$env = getenv('APP_ENV') ?: 'production';
$date = (new DateTimeImmutable("2026-12-03"))->modify("+7 days")->format("Y-m-d");
echo "Verified: " . ($ok ? "1" : "0") . " | Env: $env | $date";`,
      expectedOutput: 'Verified: 1 | Env: production | 2026-12-10',
    },
    {
      id: B6.quiz,
      type: 'quiz',
      title: 'Module 6 Knowledge Check (Chapters 24–29)',
      questions: [
        {
          question: '1. Which PHP function securely hashes passwords?',
          options: ['md5()', 'password_hash()', 'base64_encode()', 'htmlspecialchars()'],
          correctIndex: 1,
          explanation: 'password_hash() produces strong salted hashes (bcrypt/Argon2) verified via password_verify().',
        },
        {
          question: '2. Which is a primary defense against SQL Injection?',
          options: ['echo()', 'print_r()', 'PDO Prepared Statements', 'strlen()'],
          correctIndex: 2,
          explanation: 'Prepared statements bind parameters separately from SQL syntax so malicious input cannot alter the query.',
        },
      ],
    },
  ],
};

export const LESSON_7_PHP_CAPSTONE_ASSESSMENT: Lesson = {
  id: 'lesson-course-php-backend-7',
  courseId: 'course-php-backend',
  orderIndex: 7,
  title: 'Ch. 30–33: Student Management System Capstone, Exercises, Assessment & Resources',
  description:
    'Build the complete Simple Student Management System (MySQL schema, PDO config/database.php, students/create.php with validation & prepared insert, students/index.php with XSS-escaped listing), practice 9 graded exercises, complete the 10-question quiz, 10 explanation prompts & 8 coding challenges, and explore 10 official PHP 8 resources.',
  durationMinutes: 120,
  published: true,
  objectives: [
    'Architect and build the Simple Student Management System across config/, includes/, and students/',
    'Validate POST form inputs with filter_var(), insert securely via PDO prepare(), and render rows safely with htmlspecialchars()',
    'Practice all 9 progressive PHP exercises from Beginner through Intermediate/Advanced REST API & Full CRUD',
    'Pass the 10-question Knowledge Assessment and review all 10 conceptual & 8 coding assessment prompts',
    'Consolidate the 15 Core PHP pillars and continue growing with 10 official PHP, MySQL, Composer, PSR & Laravel resources',
  ],
  expectedOutput: 'Average Score: 91.67\n{"success":true,"user":"Dara"}',
  commonMistakes: [
    'Rendering $student[\'name\'] or $student[\'email\'] in HTML tables without htmlspecialchars(..., ENT_QUOTES, \'UTF-8\')',
    'Exposing raw PDOException error messages directly to users instead of calling error_log($e->getMessage())',
    'Deploying a CRUD prototype without adding Edit, Delete, Search, Pagination, CSRF Protection, and Role Authorization',
  ],
  summary:
    'Completing the Student Management System capstone, 9 progressive exercises, and the 3-part assessment equips you to build full-stack PHP 8 web apps featuring frontend, backend, database, authentication, CRUD, REST APIs, and security.',
  blocks: [
    {
      id: B7.ch30Heading,
      type: 'heading',
      title: 'Chapter 30: Capstone — Simple Student Management System',
    },
    {
      id: B7.ch30StructureGuide,
      type: 'explanation',
      title: '30.1 Features & Project Folder Structure',
      content: `This capstone combines PHP, HTML, and MySQL to build a Student Management System supporting:
1. Add student · 2. List students · 3. Edit student · 4. Delete student · 5. Search students · 6. Persist data in MySQL.

\`\`\`text
student-management/
│
├── config/
│   └── database.php
│
├── includes/
│   ├── header.php
│   └── footer.php
│
├── students/
│   ├── index.php
│   ├── create.php
│   ├── edit.php
│   └── delete.php
│
└── index.php
\`\`\`
*(For a full production system, expand this starter with Edit, Delete, Search, Pagination, CSRF Protection, and User Role Authorization.)*`,
    },
    {
      id: B7.ch30SqlSchemaCode,
      type: 'code',
      title: '30.2 MySQL Database & Students Table Schema',
      language: 'sql',
      content: `CREATE DATABASE student_management;
USE student_management;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    age INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`,
    },
    {
      id: B7.ch30DatabasePhpCode,
      type: 'code',
      title: '30.3 Database Connection (config/database.php)',
      language: 'php',
      content: `<?php
declare(strict_types=1);

$host = "localhost";
$dbname = "student_management";
$username = "root";
$password = "";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    error_log($e->getMessage());
    exit("Database connection error.");
}`,
    },
    {
      id: B7.ch30CreatePhpCode,
      type: 'code',
      title: '30.4 Add Student Page (students/create.php)',
      language: 'php',
      content: `<?php
require_once '../config/database.php';

$errors = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $ageInput = $_POST['age'] ?? '';

    if ($name === '') $errors[] = "Name is required";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Invalid email";
    $age = filter_var($ageInput, FILTER_VALIDATE_INT);
    if ($age === false || $age < 1 || $age > 120) $errors[] = "Invalid age";

    if (empty($errors)) {
        try {
            $stmt = $pdo->prepare(
                "INSERT INTO students (name, email, age) VALUES (:name, :email, :age)"
            );
            $stmt->execute([':name' => $name, ':email' => $email, ':age' => $age]);
            header("Location: index.php");
            exit;
        } catch (PDOException $e) {
            error_log($e->getMessage());
            $errors[] = "Unable to save student.";
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Add Student</title></head>
<body>
    <h1>Add Student</h1>
    <?php foreach ($errors as $error): ?>
        <p><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></p>
    <?php endforeach; ?>
    <form method="POST">
        <input type="text" name="name" placeholder="Student Name" required>
        <input type="email" name="email" placeholder="Email" required>
        <input type="number" name="age" placeholder="Age" min="1" max="120" required>
        <button type="submit">Save Student</button>
    </form>
</body>
</html>`,
    },
    {
      id: B7.ch30IndexPhpCode,
      type: 'code',
      title: '30.5 Student List Page (students/index.php)',
      language: 'php',
      content: `<?php
require_once '../config/database.php';
$stmt = $pdo->query("SELECT * FROM students ORDER BY id DESC");
$students = $stmt->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Student Management</title></head>
<body>
    <h1>Student Management System</h1>
    <a href="create.php">Add Student</a>
    <table border="1" cellpadding="10">
        <thead>
            <tr><th>ID</th><th>Name</th><th>Email</th><th>Age</th></tr>
        </thead>
        <tbody>
            <?php foreach ($students as $student): ?>
                <tr>
                    <td><?= (int) $student['id'] ?></td>
                    <td><?= htmlspecialchars($student['name'], ENT_QUOTES, 'UTF-8') ?></td>
                    <td><?= htmlspecialchars($student['email'], ENT_QUOTES, 'UTF-8') ?></td>
                    <td><?= (int) $student['age'] ?></td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</body>
</html>`,
    },
    {
      id: B7.ch31Heading,
      type: 'heading',
      title: 'Chapter 31: Practical Exercises (Levels 1–3)',
    },
    {
      id: B7.ch31ExercisesGuide,
      type: 'explanation',
      title: 'All 9 Progressive Hands-On Projects',
      content: `### Level 1: Beginner
- **Ex 1 (Personal Profile):** Display Name, Age, Gender, Country, and Skills.
- **Ex 2 (Calculator):** Compute \`+\`, \`-\`, \`*\`, \`/\`, and \`%\`.
- **Ex 3 (Age Checker):** Under 13 = Child, 13–17 = Teenager, 18+ = Adult.

### Level 2: Intermediate
- **Ex 4 (Student Grade Calculator):** Accept scores, calculate average, print letter grade, determine pass/fail.
- **Ex 5 (To-do List):** Add, list, edit, delete, and mark tasks completed.
- **Ex 6 (Login System):** Register, Login, Logout, Session, Password Hashing, and Database.

### Level 3: Advanced Beginner to Intermediate
- **Ex 7 (Product Management System):** Add, Edit, Delete, Search, Product Image Upload, and Database CRUD.
- **Ex 8 (REST API):** \`GET\`, \`POST\`, \`PUT\`, \`PATCH\`, \`DELETE\`, JSON Response, and HTTP Status Codes.
- **Ex 9 (Complete Student Management System):** Admin Login, Dashboard, Student CRUD, Search, Pagination, Validation, Database, and Security.`,
    },
    {
      id: B7.practiceExercise,
      type: 'exercise',
      title: 'Interactive PHP Lab: Score Average & JSON Output',
      language: 'php',
      content: `Run or modify the code to output \`Average Score: 91.67\` followed by \`{"success":true,"user":"Dara"}\`.`,
      starterCode: `<?php
$scores = [85, 92, 98];
$avg = array_sum($scores) / count($scores);
echo "Average Score: " . round($avg, 2) . "\\n";
echo json_encode(["success" => true, "user" => "Dara"], JSON_UNESCAPED_UNICODE);`,
      expectedOutput: 'Average Score: 91.67\n{"success":true,"user":"Dara"}',
    },
    {
      id: B7.ch32Heading,
      type: 'heading',
      title: 'Chapter 32: Knowledge Assessment',
    },
    {
      id: B7.ch32McqQuiz,
      type: 'quiz',
      title: 'Part 1: 10 Multiple-Choice Questions',
      questions: [
        {
          question: '1. What type of language is PHP?',
          options: ['Markup Language', 'Server-side Programming Language', 'Styling Language', 'Database Language'],
          correctIndex: 1,
          explanation: 'PHP runs on the server before returning responses to the browser.',
        },
        {
          question: '2. Which symbol prefixes a PHP variable?',
          options: ['#', '@', '$', '&'],
          correctIndex: 2,
          explanation: 'All variables in PHP begin with the $ symbol.',
        },
        {
          question: '3. What is `echo` used for?',
          options: ['Deleting data', 'Displaying output', 'Connecting to database', 'Declaring a function'],
          correctIndex: 1,
          explanation: 'echo outputs text or evaluated expressions.',
        },
        {
          question: '4. Which array type uses Key and Value?',
          options: ['Indexed Array', 'Associative Array', 'String Array', 'Boolean Array'],
          correctIndex: 1,
          explanation: 'Associative arrays store named Key => Value entries.',
        },
        {
          question: '5. Which function is used to hash passwords securely?',
          options: ['md5()', 'password_hash()', 'base64_encode()', 'htmlspecialchars()'],
          correctIndex: 1,
          explanation: 'password_hash() creates strong salted hashes suitable for authentication.',
        },
        {
          question: '6. What is PDO used for?',
          options: ['Creating CSS', 'Connecting and working with Databases', 'Creating HTML', 'Creating Images'],
          correctIndex: 1,
          explanation: 'PDO is PHP’s secure database interface supporting prepared statements.',
        },
        {
          question: '7. Which operator checks both equal value AND equal data type?',
          options: ['==', '=', '===', '!='],
          correctIndex: 2,
          explanation: '=== performs strict comparison without automatic type juggling.',
        },
        {
          question: '8. Which function converts a PHP Array to JSON?',
          options: ['json_decode()', 'json_encode()', 'json_array()', 'json_parse()'],
          correctIndex: 1,
          explanation: 'json_encode() converts arrays/objects into JSON strings.',
        },
        {
          question: '9. What does `session_start()` do?',
          options: ['Creates a Database', 'Starts a Session', 'Deletes Cookies', 'Stops Server'],
          correctIndex: 1,
          explanation: 'session_start() starts or resumes the user session on the server.',
        },
        {
          question: '10. What is a primary method to prevent SQL Injection?',
          options: ['echo()', 'print_r()', 'PDO Prepared Statements', 'strlen()'],
          correctIndex: 2,
          explanation: 'PDO Prepared Statements separate SQL syntax from user inputs.',
        },
      ],
    },
    {
      id: B7.ch32Part2ExplainQuestions,
      type: 'explanation',
      title: 'Part 2: 10 Conceptual Explanation Questions',
      content: `Review and answer these 10 core interview & exam questions in your own words:
1. What is PHP, and how does its server-side execution lifecycle work?
2. What is the difference between \`GET\` and \`POST\`?
3. How does a Variable differ from a Constant?
4. How does an Indexed Array differ from an Associative Array?
5. What benefits do Functions provide?
6. What are the key differences between Session and Cookie?
7. What does CRUD stand for?
8. What are the core principles of OOP?
9. What are SQL Injection and XSS (Cross-Site Scripting)?
10. Why must we use Password Hashing instead of storing plaintext passwords?`,
    },
    {
      id: B7.ch32Part3CodingExercises,
      type: 'explanation',
      title: 'Part 3: 8 Coding Assessment Prompts',
      content: `Practice implementing these 8 challenges in the Workspace or Playground:
1. Write a Function to compute the sum of two numbers.
2. Write a program checking Even vs Odd numbers.
3. Write a Loop printing numbers from 1 to 100.
4. Write a program finding the largest number inside an Array.
5. Build a registration Form using \`POST\`.
6. Connect PHP to MySQL using \`PDO\`.
7. Build a Login script using Session and \`password_hash()\` / \`password_verify()\`.
8. Build an API endpoint returning structured \`JSON\` (\`JSON_UNESCAPED_UNICODE\`).`,
    },
    {
      id: B7.ch33Heading,
      type: 'heading',
      title: 'Chapter 33: Conclusion & Official Learning Resources',
    },
    {
      id: B7.ch33ConclusionChecklist,
      type: 'info',
      title: '15 Essential PHP Mastery Pillars & Final Goal',
      content: `To become a capable PHP developer, master these 15 core areas:
1. PHP Syntax & Variables · 2. Data Types & Operators · 3. Conditional Statements & Loops · 4. Arrays & Functions · 5. String Manipulation · 6. HTML Forms & Superglobals · 7. Sessions & Cookies · 8. Database & PDO · 9. Object-Oriented Programming · 10. Error & Exception Handling · 11. File Handling & Upload · 12. JSON & REST API · 13. Security Fundamentals · 14. Namespaces & Composer · 15. Code Organization & Best Practices.

**Final Goal:** Independently design and build complete Web Applications combining Frontend, Backend, Database, Authentication, CRUD, REST APIs, and Security.`,
    },
    {
      id: B7.learningResources,
      type: 'explanation',
      title: '10 Official Learning Resources & PHP Version Note',
      content: `1. **PHP Official Documentation:** https://www.php.net/docs.php
2. **PHP Language Reference:** https://www.php.net/manual/en/langref.php
3. **PHP Functions Reference:** https://www.php.net/manual/en/funcref.php
4. **PHP OOP Documentation:** https://www.php.net/manual/en/language.oop5.php
5. **PHP PDO Documentation:** https://www.php.net/manual/en/book.pdo.php
6. **PHP Security Documentation:** https://www.php.net/manual/en/security.php
7. **MySQL Official Documentation:** https://dev.mysql.com/doc/
8. **Composer Official Documentation:** https://getcomposer.org/doc/
9. **PHP-FIG Standards (PSR):** https://www.php-fig.org/psr/
10. **Laravel Documentation:** https://laravel.com/docs

*(PHP Version Note: Examples in this curriculum target **PHP 8.x**. For new projects, always use an actively security-supported PHP release and verify library compatibility.)*`,
    },
  ],
};

export const PHP_MODULES_PART_B: Lesson[] = [
  LESSON_5_PHP_FILES_JSON_API,
  LESSON_6_PHP_SECURITY_ECOSYSTEM,
  LESSON_7_PHP_CAPSTONE_ASSESSMENT,
];

export const PHP_MODULES_PART_B_KH = {
  [LESSON_5_PHP_FILES_JSON_API.id]: {
    title: 'ជំពូកទី២០–២៣៖ File Handling, File Upload សុវត្ថិភាព, JSON និង REST API',
    description:
      'សិក្សាការអាន/សរសេរ/បន្ថែម/ពិនិត្យ/លុបឯកសារ ការ Upload File ដោយពិនិត្យ MIME Type តាម finfo និងបង្កើតឈ្មោះចៃដន្យ ការបម្លែង JSON (JSON_UNESCAPED_UNICODE) និងការបង្កើត REST API ជាមួយ HTTP Methods & Status Codes។',
    objectives: [
      'ប្រើ file_get_contents, file_put_contents (FILE_APPEND), file_exists និង unlink ដោយប្រុងប្រយ័ត្ន Path Security',
      'អនុវត្តគោលការណ៍សុវត្ថិភាពទាំង ៦ សម្រាប់ File Upload (Size, UPLOAD_ERR_OK, finfo MIME, random_bytes, Safe Dir, 0755)',
      'បម្លែង PHP Array ទៅ JSON ងាយអានសម្រាប់អក្សរខ្មែរដោយ JSON_UNESCAPED_UNICODE និង json_decode($json, true)',
      'បង្កើត REST API គាំទ្រ GET, POST, PUT, PATCH, DELETE និងបញ្ជូន HTTP Status Codes ត្រឹមត្រូវ (200..500)',
    ],
    commonMistakes: [
      'យក File Path ពីអ្នកប្រើប្រាស់មកប្រើផ្ទាល់ក្នុង file_get_contents() ឬ unlink()',
      'ទុកចិត្ត Extension ពីអ្នកប្រើប្រាស់ដោយមិនពិនិត្យ MIME Type តាម finfo',
      'ភ្លេចប្រើ JSON_UNESCAPED_UNICODE ពេលបញ្ជូនទិន្នន័យអក្សរខ្មែរជា JSON',
    ],
    summary:
      'ការគ្រប់គ្រងឯកសារដោយសុវត្ថិភាព File Upload តាម finfo JSON_UNESCAPED_UNICODE និង REST API Status Codes ជាគ្រឹះសម្រាប់ Backend API ទំនើប។',
    blocks: {
      [B5.ch20Heading]: { title: 'ជំពូកទី២០៖ File Handling' },
      [B5.ch20FilesCode]: { title: '២០.១–២០.៥ អាន សរសេរ បន្ថែម ពិនិត្យ និងលុបឯកសារ' },
      [B5.ch20PathWarn]: {
        title: 'ចំណាំសុវត្ថិភាព File Path',
        content: `កុំយក File Path ពីអ្នកប្រើប្រាស់មកប្រើដោយផ្ទាល់ដោយគ្មានការត្រួតពិនិត្យ។ ត្រូវការពារការចូលទៅកាន់ឯកសារខុសទីតាំង និងការលុបឯកសារសំខាន់ៗ។`,
      },
      [B5.ch21Heading]: { title: 'ជំពូកទី២១៖ File Upload ដោយសុវត្ថិភាព' },
      [B5.ch21FormHtmlCode]: { title: '២១.១ HTML Form សម្រាប់ Upload (multipart/form-data)' },
      [B5.ch21UploadPhpCode]: { title: '២១.២ PHP Upload Processing (finfo + random_bytes)' },
      [B5.ch21SecurityRules]: {
        title: 'គោលការណ៍សុវត្ថិភាព File Upload ទាំង ៦ ចំណុច',
        content: `1. កំណត់ទំហំ File។
2. ពិនិត្យ MIME Type ដោយ \`finfo\`។
3. កុំទុកចិត្ត Extension ដែលអ្នកប្រើប្រាស់ផ្ដល់។
4. បង្កើតឈ្មោះ File ថ្មី (\`random_bytes\`)។
5. រក្សាទុក File នៅទីតាំងដែលមិនអាចដំណើរការ Script បាន។
6. កំណត់សិទ្ធិ Folder (\`0755\`) ឱ្យសមស្រប។`,
      },
      [B5.ch22Heading]: { title: 'ជំពូកទី២២៖ PHP និង JSON' },
      [B5.ch22JsonEncodeDecodeCode]: { title: '២២.១–២២.៣ json_encode() និង json_decode()' },
      [B5.ch22JsonResponseCode]: { title: '២២.៤ JSON API Response ជាមួយ JSON_UNESCAPED_UNICODE' },
      [B5.ch23Heading]: { title: 'ជំពូកទី២៣៖ PHP REST API Fundamentals' },
      [B5.ch23RestMethodsStatusTable]: {
        title: '២៣.១–២៣.៤ HTTP Methods និង HTTP Status Codes',
        content: `API អនុញ្ញាតឱ្យ Website, Mobile App និងសេវាកម្មផ្សេងៗទំនាក់ទំនង និងផ្លាស់ប្ដូរទិន្នន័យគ្នា។

### ២៣.២ HTTP Methods
| Method | តួនាទី |
|---|---|
| \`GET\` | ទាញយកទិន្នន័យ |
| \`POST\` | បង្កើតទិន្នន័យ |
| \`PUT\` | ជំនួសទិន្នន័យ |
| \`PATCH\` | កែប្រែផ្នែកខ្លះ |
| \`DELETE\` | លុបទិន្នន័យ |

### ២៣.៤ HTTP Status Codes
| Code | អត្ថន័យ | Code | អត្ថន័យ |
|---|---|---|---|
| \`200\` | OK | \`403\` | Forbidden |
| \`201\` | Created | \`404\` | Not Found |
| \`204\` | No Content | \`405\` | Method Not Allowed |
| \`400\` | Bad Request | \`422\` | Unprocessable Content |
| \`401\` | Unauthorized | \`500\` | Internal Server Error |`,
      },
      [B5.ch23ApiPhpCode]: { title: '២៣.៣ បង្កើត API ដំបូង (api.php)' },
      [B5.exercise]: {
        title: 'លំហាត់អនុវត្តមេរៀនទី៥៖ បម្លែងអក្សរខ្មែរទៅ JSON (JSON_UNESCAPED_UNICODE)',
        content: `ដំណើរការកូដដើម្បីបង្ហាញ JSON ដែលអាចអានអក្សរខ្មែរបានត្រឹមត្រូវ។`,
      },
      [B5.quiz]: {
        title: 'សំណួរវាស់ស្ទង់ចំណេះដឹងមេរៀនទី៥ (ជំពូកទី២០–២៣)',
        questions: [
          {
            question: '១. តើ Function ណាប្រើសម្រាប់បម្លែង PHP Array ទៅ JSON?',
            options: ['json_decode()', 'json_encode()', 'json_array()', 'json_parse()'],
            explanation: 'json_encode() បម្លែង PHP Array/Object ទៅជា JSON String។',
          },
          {
            question: '២. ហេតុអ្វីត្រូវពិនិត្យ MIME Type ដោយ finfo ពេល Upload File?',
            options: [
              'អ្នកវាយប្រហារអាចប្ដូរឈ្មោះ File ក្លែងក្លាយ ប៉ុន្តែ finfo ពិនិត្យខ្លឹមសារពិតនៃឯកសារ',
              'finfo បង្រួមទំហំរូបភាព',
              'PHP មិនគាំទ្រ Extension ទេ',
              'finfo បង្កើនទំហំ Upload',
            ],
            explanation: 'កុំទុកចិត្ត Extension ពីអ្នកប្រើប្រាស់ ព្រោះអាចក្លែងបន្លំបានងាយ។',
          },
        ],
      },
    },
  },
  [LESSON_6_PHP_SECURITY_ECOSYSTEM.id]: {
    title: 'ជំពូកទី២៤–២៩៖ សុវត្ថិភាព PHP, Namespaces, Composer, Env Vars, Date & Best Practices',
    description:
      'ការពារប្រព័ន្ធពី SQL Injection, XSS, Password Hashing (password_hash/verify), CSRF និង Session Security ព្រមទាំងប្រើ Namespaces, Composer PSR-4, Environment Variables, DateTime (Asia/Phnom_Penh) & DateTimeImmutable និង Best Practices (strict_types, PSR-1/4/12)។',
    objectives: [
      'ការពារ SQL Injection (PDO prepare), XSS (htmlspecialchars), Password Hashing (password_hash/verify) និង CSRF (random_bytes + hash_equals)',
      'អនុវត្ត Session Security ទាំង ៨ ចំណុច (HTTPS, HttpOnly, Secure, SameSite, session_regenerate_id)',
      'រៀបចំកូដតាម Namespaces, use, spl_autoload_register និង Composer PSR-4',
      'រក្សាទុក Secret ក្នុង Environment Variables តាម getenv()',
      'ប្រើ date(), DateTime, Asia/Phnom_Penh និង DateTimeImmutable',
      'អនុវត្ត Best Practices ៧ ចំណុច (declare(strict_types=1), DRY, Git, PSR-1/4/12)',
    ],
    commonMistakes: [
      'រក្សាទុក Password ជាអក្សរធម្មតា ឬ md5() ជំនួស password_hash()',
      'ប្រើ == ជំនួស hash_equals() ពេលផ្ទៀងផ្ទាត់ CSRF Token',
      'Upload ឯកសារ .env ឬ Secret ទៅ GitHub ជាសាធារណៈ',
      'ប្រើ DateTime ធម្មតាពេលត្រូវការ DateTimeImmutable ដែលមិនផ្លាស់ប្ដូរតម្លៃដើម',
    ],
    summary:
      'សុវត្ថិភាព PHP ទំនើប និងស្តង់ដារវិស្វកម្មរួមមាន PDO Prepare, XSS Escape, password_hash, CSRF, Composer PSR-4, Env Vars, DateTimeImmutable និង PSR-1/4/12។',
    blocks: {
      [B6.ch24Heading]: { title: 'ជំពូកទី២៤៖ PHP Security Fundamentals' },
      [B6.ch24SqliXssCode]: { title: '២៤.១–២៤.២ ការពារ SQL Injection (PDO) និង XSS (htmlspecialchars)' },
      [B6.ch24PasswordHashCode]: { title: '២៤.៣ Password Hashing (password_hash & password_verify)' },
      [B6.ch24CsrfCode]: { title: '២៤.៤ ការពារ CSRF (random_bytes & hash_equals)' },
      [B6.ch24SessionSecurityGuide]: {
        title: '២៤.៥ គោលការណ៍ Session Security ទាំង ៨ ចំណុច',
        content: `1. ប្រើ HTTPS។
2. បើក HttpOnly Cookie។
3. បើក Secure Cookie នៅ HTTPS។
4. ប្រើ SameSite Cookie Attribute។
5. បង្កើត Session ID ថ្មីក្រោយ Login ដោយ \`session_regenerate_id(true)\`។
6. កុំផ្ញើ Session ID តាម URL។
7. កំណត់ Session Timeout។
8. ត្រួតពិនិត្យសិទ្ធិអ្នកប្រើប្រាស់នៅ Server។`,
      },
      [B6.ch25Heading]: { title: 'ជំពូកទី២៥៖ Namespaces និង Autoloading' },
      [B6.ch25NamespaceAutoloadCode]: { title: '២៥.១–២៥.៣ Namespace, Use និង spl_autoload_register' },
      [B6.ch26Heading]: { title: 'ជំពូកទី២៦៖ Composer និង PHP Packages' },
      [B6.ch26ComposerGuide]: {
        title: '២៦.១–២៦.៤ ដំណើរការ Composer & Packages',
        content: `**Composer** គឺជា Dependency Manager សម្រាប់ PHP៖
- \`composer init\` បង្កើត Project
- \`composer require monolog/monolog\` ដំឡើង Package
- \`require_once __DIR__ . '/vendor/autoload.php';\`
- \`composer dump-autoload\``,
      },
      [B6.ch26ComposerJsonCode]: { title: '២៦.៥ ឧទាហរណ៍ composer.json (PSR-4 Autoload)' },
      [B6.ch27Heading]: { title: 'ជំពូកទី២៧៖ PHP និង Environment Variables' },
      [B6.ch27EnvGuideCode]: { title: 'ជំពូកទី២៧៖ ការប្រើ getenv() និងការពារ Secret' },
      [B6.ch28Heading]: { title: 'ជំពូកទី២៨៖ PHP និង Date & Time' },
      [B6.ch28DateTimeCode]: { title: '២៨.១–២៨.៤ date(), Asia/Phnom_Penh, DateTime និង DateTimeImmutable' },
      [B6.ch29Heading]: { title: 'ជំពូកទី២៩៖ PHP Best Practices' },
      [B6.ch29BestPracticesGuide]: {
        title: '២៩.១–២៩.៧ គោលការណ៍ល្អបំផុត ៧ ចំណុច',
        content: `1. **ប្រើឈ្មោះ Variable ឱ្យមានន័យ** (\`$productPrice\`, \`$shippingCost\`)។
2. **កុំសរសេរកូដស្ទួន (DRY)**។
3. **ប្រើ Strict Types** (\`declare(strict_types=1);\`)។
4. **ប្រើ PDO Prepared Statements**។
5. **បែងចែក Logic និង Presentation (HTML)**។
6. **ប្រើ Version Control (Git & GitHub)**។
7. **សរសេរ Code ឱ្យស្របតាម PSR-1, PSR-4 និង PSR-12**។`,
      },
      [B6.ch29StrictTypesCode]: { title: '២៩.៣ Strict Types Example' },
      [B6.exercise]: {
        title: 'លំហាត់អនុវត្តមេរៀនទី៦៖ Password Verify, getenv() និង DateTimeImmutable',
        content: `ដំណើរការកូដដើម្បីបង្ហាញ \`Verified: 1 | Env: production | 2026-12-10\`។`,
      },
      [B6.quiz]: {
        title: 'សំណួរវាស់ស្ទង់ចំណេះដឹងមេរៀនទី៦ (ជំពូកទី២៤–២៩)',
        questions: [
          {
            question: '១. តើ Function ណាប្រើសម្រាប់ Hash Password?',
            options: ['md5()', 'password_hash()', 'base64_encode()', 'htmlspecialchars()'],
            explanation: 'password_hash() បង្កើត Hash សុវត្ថិភាពខ្ពស់សម្រាប់ពាក្យសម្ងាត់។',
          },
          {
            question: '២. តើអ្វីជាវិធីសំខាន់មួយក្នុងការការពារ SQL Injection?',
            options: ['echo()', 'print_r()', 'PDO Prepared Statements', 'strlen()'],
            explanation: 'PDO Prepared Statements បំបែក SQL Query ចេញពី User Input ដើម្បីការពារ SQL Injection។',
          },
        ],
      },
    },
  },
  [LESSON_7_PHP_CAPSTONE_ASSESSMENT.id]: {
    title: 'ជំពូកទី៣០–៣៣៖ គម្រោង Student Management System, លំហាត់, តេស្តចំណេះដឹង និងឯកសារយោង',
    description:
      'បង្កើតគម្រោងជាក់ស្ដែង Simple Student Management System (Database SQL, config/database.php, students/create.php, students/index.php) អនុវត្តលំហាត់ ៩ កម្រិត ធ្វើតេស្តជ្រើសរើស ១០ សំណួរ សំណួរពន្យល់ ១០ លំហាត់សរសេរកូដ ៨ និងឯកសារយោងផ្លូវការទាំង ១០។',
    objectives: [
      'បង្កើតគម្រោង Simple Student Management System តាមរចនាសម្ព័ន្ធ config/, includes/, students/',
      'ផ្ទៀងផ្ទាត់ Input ដោយ filter_var(), បញ្ចូលដោយ PDO prepare() និងបង្ហាញដោយ htmlspecialchars()',
      'អនុវត្តលំហាត់ ៩ កម្រិត (Beginner 1–3, Intermediate 4–6, Advanced 7–9)',
      'បញ្ចប់តេស្តចំណេះដឹងទាំង ៣ ផ្នែក (ជ្រើសរើស ១០, ពន្យល់ ១០, សរសេរកូដ ៨)',
      'ស្ទាត់ជំនាញ ១៥ ចំណុចស្នូល និងបន្តសិក្សាតាមឯកសារយោងផ្លូវការទាំង ១០',
    ],
    commonMistakes: [
      'បង្ហាញឈ្មោះ/អ៊ីមែលសិស្សក្នុង Table HTML ដោយមិន Escape តាម htmlspecialchars()',
      'បង្ហាញ Error PDO ទៅអ្នកប្រើប្រាស់ជំនួសការប្រើ error_log()',
      'បញ្ចប់ត្រឹម CRUD មូលដ្ឋានដោយភ្លេចបន្ថែម Edit, Delete, Search, Pagination, CSRF និង Role Check',
    ],
    summary:
      'ការបញ្ចប់គម្រោង Student Management System លំហាត់ ៩ កម្រិត និងតេស្តទាំង ៣ ផ្នែក ជួយឱ្យអ្នកអាចបង្កើត Web Application ដែលមាន Frontend, Backend, Database, Authentication, CRUD, API និង Security បានដោយខ្លួនឯង។',
    blocks: {
      [B7.ch30Heading]: { title: 'ជំពូកទី៣០៖ ការបង្កើតកម្មវិធី PHP ជាក់ស្ដែង (Simple Student Management System)' },
      [B7.ch30StructureGuide]: {
        title: '៣០.១ មុខងារ និងរចនាសម្ព័ន្ធគម្រោង',
        content: `មុខងារសំខាន់ៗ៖ ១. បន្ថែមសិស្ស · ២. បង្ហាញបញ្ជីសិស្ស · ៣. កែប្រែព័ត៌មាន · ៤. លុប · ៥. ស្វែងរក · ៦. រក្សាទុកក្នុង MySQL។

\`\`\`text
student-management/
│
├── config/
│   └── database.php
│
├── includes/
│   ├── header.php
│   └── footer.php
│
├── students/
│   ├── index.php
│   ├── create.php
│   ├── edit.php
│   └── delete.php
│
└── index.php
\`\`\`
*(សម្រាប់ប្រព័ន្ធពេញលេញ ត្រូវបន្ថែម Edit, Delete, Search, Pagination, CSRF Protection និងការគ្រប់គ្រងសិទ្ធិអ្នកប្រើប្រាស់។)*`,
      },
      [B7.ch30SqlSchemaCode]: { title: '៣០.២ បង្កើត Database student_management និង Table students' },
      [B7.ch30DatabasePhpCode]: { title: '៣០.៣ ភ្ជាប់ Database (config/database.php)' },
      [B7.ch30CreatePhpCode]: { title: '៣០.៤ បង្កើតទំព័របន្ថែមសិស្ស (students/create.php)' },
      [B7.ch30IndexPhpCode]: { title: '៣០.៥ បង្ហាញបញ្ជីសិស្ស (students/index.php)' },
      [B7.ch31Heading]: { title: 'ជំពូកទី៣១៖ លំហាត់អនុវត្ត (Practical Exercises)' },
      [B7.ch31ExercisesGuide]: {
        title: 'លំហាត់អនុវត្តទាំង ៩ ពី Beginner ដល់ Advanced',
        content: `### កម្រិតទី១៖ Beginner
- **លំហាត់ទី១៖** បង្ហាញព័ត៌មានផ្ទាល់ខ្លួន (ឈ្មោះ, អាយុ, ភេទ, ប្រទេស, ជំនាញ)។
- **លំហាត់ទី២៖** គណនាលេខ (បូក, ដក, គុណ, ចែក, ចែកយកសំណល់)។
- **លំហាត់ទី៣៖** ពិនិត្យអាយុ (<13 Child, 13–17 Teenager, >=18 Adult)។

### កម្រិតទី២៖ Intermediate
- **លំហាត់ទី៤ (Student Grade Calculator)៖** ទទួលពិន្ទុ គណនាមធ្យមភាគ បង្ហាញនិទ្ទេស ពិនិត្យជាប់ ឬធ្លាក់។
- **លំហាត់ទី៥ (To-do List)៖** បន្ថែម បង្ហាញ កែប្រែ លុប និងសម្គាល់ Task ដែលបានបញ្ចប់។
- **លំហាត់ទី៦ (Login System)៖** Register, Login, Logout, Session, Password Hashing, Database។

### កម្រិតទី៣៖ Advanced Beginner to Intermediate
- **លំហាត់ទី៧ (Product Management System)៖** Add/Edit/Delete/Search Product, Image Upload, Database CRUD។
- **លំហាត់ទី៨ (REST API)៖** GET, POST, PUT, PATCH, DELETE, JSON Response, HTTP Status Codes។
- **លំហាត់ទី៩ (Full Student Management System)៖** Admin Login, Dashboard, Student CRUD, Search, Pagination, Validation, Database, Security។`,
      },
      [B7.practiceExercise]: {
        title: 'លំហាត់អនុវត្តផ្ទាល់៖ គណនាមធ្យមភាគពិន្ទុ និងបញ្ជូន JSON',
        content: `ដំណើរការ ឬកែប្រែកូដ PHP ខាងក្រោមដើម្បីបង្ហាញ \`Average Score: 91.67\` និង \`{"success":true,"user":"Dara"}\`។`,
      },
      [B7.ch32Heading]: { title: 'ជំពូកទី៣២៖ សំណួរតេស្តចំណេះដឹង (Knowledge Assessment)' },
      [B7.ch32McqQuiz]: {
        title: 'ផ្នែកទី១៖ សំណួរជ្រើសរើសចម្លើយ (១០ សំណួរ)',
        questions: [
          {
            question: '១. PHP ជាភាសាប្រភេទអ្វី?',
            options: ['Markup Language', 'Server-side Programming Language', 'Styling Language', 'Database Language'],
            explanation: 'PHP ជាភាសាកម្មវិធីផ្នែក Server-side ដែលដំណើរការលើ Web Server។',
          },
          {
            question: '២. តើនិមិត្តសញ្ញាណាមួយត្រូវប្រើសម្រាប់ Variable ក្នុង PHP?',
            options: ['#', '@', '$', '&'],
            explanation: 'អថេរទាំងអស់ក្នុង PHP ត្រូវចាប់ផ្ដើមដោយសញ្ញា $ ជានិច្ច។',
          },
          {
            question: '៣. តើ `echo` ប្រើសម្រាប់អ្វី?',
            options: ['លុបទិន្នន័យ', 'បង្ហាញលទ្ធផល', 'ភ្ជាប់ Database', 'បង្កើត Function'],
            explanation: 'echo ប្រើសម្រាប់បង្ហាញលទ្ធផលចេញទៅ Browser ឬ Terminal។',
          },
          {
            question: '៤. តើ Array ប្រភេទណាប្រើ Key និង Value?',
            options: ['Indexed Array', 'Associative Array', 'String Array', 'Boolean Array'],
            explanation: 'Associative Array ប្រើឈ្មោះ Key និង Value។',
          },
          {
            question: '៥. តើ Function ណាប្រើសម្រាប់ Hash Password?',
            options: ['md5()', 'password_hash()', 'base64_encode()', 'htmlspecialchars()'],
            explanation: 'password_hash() បង្កើត Hash សុវត្ថិភាពខ្ពស់សម្រាប់ពាក្យសម្ងាត់។',
          },
          {
            question: '៦. តើ PDO ប្រើសម្រាប់អ្វី?',
            options: ['បង្កើត CSS', 'ភ្ជាប់ និងធ្វើការជាមួយ Database', 'បង្កើត HTML', 'បង្កើត Image'],
            explanation: 'PDO ជា Interface សម្រាប់ភ្ជាប់ និងដំណើរការ Database ដោយសុវត្ថិភាព។',
          },
          {
            question: '៧. តើ Operator ណាពិនិត្យតម្លៃ និងប្រភេទទិន្នន័យដូចគ្នា?',
            options: ['==', '=', '===', '!='],
            explanation: '=== ពិនិត្យទាំងតម្លៃ និងប្រភេទទិន្នន័យ។',
          },
          {
            question: '៨. តើ Function ណាប្រើសម្រាប់បម្លែង PHP Array ទៅ JSON?',
            options: ['json_decode()', 'json_encode()', 'json_array()', 'json_parse()'],
            explanation: 'json_encode() បម្លែង PHP Array ទៅជា JSON String។',
          },
          {
            question: '៩. តើ `session_start()` ប្រើសម្រាប់អ្វី?',
            options: ['បង្កើត Database', 'ចាប់ផ្ដើម Session', 'លុប Cookie', 'បិទ Server'],
            explanation: 'session_start() ចាប់ផ្ដើម ឬភ្ជាប់ Session នៅលើ Server។',
          },
          {
            question: '១០. តើអ្វីជាវិធីសំខាន់មួយក្នុងការការពារ SQL Injection?',
            options: ['echo()', 'print_r()', 'PDO Prepared Statements', 'strlen()'],
            explanation: 'PDO Prepared Statements បំបែក SQL Query ចេញពី User Input។',
          },
        ],
      },
      [B7.ch32Part2ExplainQuestions]: {
        title: 'ផ្នែកទី២៖ សំណួរពន្យល់ (១០ សំណួរ)',
        content: `សូមពិនិត្យ និងឆ្លើយសំណួរពន្យល់ទាំង ១០ ខាងក្រោម៖
១. តើ PHP ជាអ្វី? ហើយវាដំណើរការដោយរបៀបណា?
២. តើភាពខុសគ្នារវាង GET និង POST ជាអ្វី?
៣. តើ Variable និង Constant មានភាពខុសគ្នាដូចម្ដេច?
៤. តើ Indexed Array និង Associative Array ខុសគ្នាដូចម្ដេច?
៥. តើ Function មានអត្ថប្រយោជន៍អ្វីខ្លះ?
៦. តើ Session និង Cookie មានភាពខុសគ្នាដូចម្ដេច?
៧. តើ CRUD មានន័យដូចម្ដេច?
៨. តើ OOP មានគោលការណ៍សំខាន់ៗអ្វីខ្លះ?
៩. តើ SQL Injection និង XSS ជាអ្វី?
១០. ហេតុអ្វីបានជាយើងត្រូវប្រើ Password Hashing?`,
      },
      [B7.ch32Part3CodingExercises]: {
        title: 'ផ្នែកទី៣៖ លំហាត់សរសេរកូដ (៨ លំហាត់)',
        content: `អនុវត្តសរសេរកូដទាំង ៨ ក្នុង Workspace ឬ Playground៖
១. សរសេរ Function សម្រាប់គណនាផលបូកលេខពីរ។
២. សរសេរកម្មវិធីពិនិត្យលេខគូ និងលេខសេស។
៣. សរសេរ Loop សម្រាប់បង្ហាញលេខពី 1 ដល់ 100។
៤. សរសេរកម្មវិធីរកលេខធំបំផុតក្នុង Array។
៥. សរសេរកម្មវិធីបង្កើត Form ចុះឈ្មោះដោយប្រើ POST។
៦. សរសេរកម្មវិធីភ្ជាប់ PHP ទៅ MySQL ដោយប្រើ PDO។
៧. សរសេរកម្មវិធី Login ដោយប្រើ Session និង Password Hashing។
៨. សរសេរ API ដែលបញ្ជូនទិន្នន័យជា JSON។`,
      },
      [B7.ch33Heading]: { title: 'ជំពូកទី៣៣៖ សេចក្ដីសន្និដ្ឋាន និងឯកសារយោង' },
      [B7.ch33ConclusionChecklist]: {
        title: 'ចំណុចសំខាន់ៗ ១៥ យ៉ាង និងគោលដៅចុងក្រោយ',
        content: `ដើម្បីក្លាយជាអ្នកអភិវឌ្ឍ PHP ដែលមានសមត្ថភាព ត្រូវស្ទាត់ជំនាញ ១៥ ចំណុច៖
១. PHP Syntax និង Variables · ២. Data Types និង Operators · ៣. Conditional Statements និង Loops · ៤. Arrays និង Functions · ៥. String Manipulation · ៦. HTML Forms និង Superglobals · ៧. Sessions និង Cookies · ៨. Database និង PDO · ៩. Object-Oriented Programming · ១០. Error និង Exception Handling · ១១. File Handling និង File Upload · ១២. JSON និង REST API · ១៣. Security Fundamentals · ១៤. Namespaces និង Composer · ១៥. Code Organization និង Best Practices។

**គោលដៅចុងក្រោយ៖** អ្នកគួរតែអាចបង្កើត Web Application ដែលមាន Frontend, Backend, Database, Authentication, CRUD, API និង Security បានដោយខ្លួនឯង។`,
      },
      [B7.learningResources]: {
        title: 'ឯកសារយោងសម្រាប់សិក្សាបន្ថែមទាំង ១០ និងចំណាំកំណែ PHP',
        content: `១. **PHP Official Documentation:** https://www.php.net/docs.php
២. **PHP Language Reference:** https://www.php.net/manual/en/langref.php
៣. **PHP Functions Reference:** https://www.php.net/manual/en/funcref.php
៤. **PHP OOP Documentation:** https://www.php.net/manual/en/language.oop5.php
៥. **PHP PDO Documentation:** https://www.php.net/manual/en/book.pdo.php
៦. **PHP Security Documentation:** https://www.php.net/manual/en/security.php
៧. **MySQL Official Documentation:** https://dev.mysql.com/doc/
៨. **Composer Official Documentation:** https://getcomposer.org/doc/
៩. **PHP-FIG Standards:** https://www.php-fig.org/psr/
១០. **Laravel Documentation:** https://laravel.com/docs

*(**ចំណាំអំពីកំណែ PHP៖** ឧទាហរណ៍កូដក្នុងមេរៀននេះផ្ដោតលើ **PHP 8.x**។ សម្រាប់គម្រោងថ្មី គួរប្រើ PHP Version ដែលនៅមានការគាំទ្រផ្នែកសុវត្ថិភាព និងពិនិត្យ Compatibility របស់ Library ដែលអ្នកប្រើប្រាស់។)*`,
      },
    },
  },
};
