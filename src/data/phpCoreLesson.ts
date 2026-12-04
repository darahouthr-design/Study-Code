import type { Lesson } from '../types/academy';
import { PHP_MODULES_PART_A, PHP_MODULES_PART_A_KH } from './phpModulesPartA';
import { PHP_MODULES_PART_B, PHP_MODULES_PART_B_KH } from './phpModulesPartB';

const B1 = {
  overview: 'lesson-course-php-backend-1-b01',
  ch1Heading: 'lesson-course-php-backend-1-b02',
  ch1WhatIsPhp: 'lesson-course-php-backend-1-b03',
  ch1Lifecycle: 'lesson-course-php-backend-1-b04',
  ch2Heading: 'lesson-course-php-backend-1-b05',
  ch2ToolsAndStructure: 'lesson-course-php-backend-1-b06',
  ch2FirstFileCode: 'lesson-course-php-backend-1-b07',
  ch2BuiltInServerInfo: 'lesson-course-php-backend-1-b08',
  ch3Heading: 'lesson-course-php-backend-1-b09',
  ch3TagsHtmlCode: 'lesson-course-php-backend-1-b10',
  ch3CommentsCode: 'lesson-course-php-backend-1-b11',
  ch3CaseSemicolonCode: 'lesson-course-php-backend-1-b12',
  ch4Heading: 'lesson-course-php-backend-1-b13',
  ch4VariablesGuide: 'lesson-course-php-backend-1-b14',
  ch4VariablesCode: 'lesson-course-php-backend-1-b15',
  ch5Heading: 'lesson-course-php-backend-1-b16',
  ch5StringsQuotesCode: 'lesson-course-php-backend-1-b17',
  ch5ScalarCompoundCode: 'lesson-course-php-backend-1-b18',
  ch5InspectTypesGuide: 'lesson-course-php-backend-1-b19',
  ch6Heading: 'lesson-course-php-backend-1-b20',
  ch6TypeCastingCode: 'lesson-course-php-backend-1-b21',
  ch6ValidationWarn: 'lesson-course-php-backend-1-b22',
  exercise: 'lesson-course-php-backend-1-b23',
  quiz: 'lesson-course-php-backend-1-b24',
} as const;

export const PHP_CORE_LESSON: Lesson = {
  id: 'lesson-course-php-backend-1',
  courseId: 'course-php-backend',
  orderIndex: 1,
  title: 'Ch. 1–6: PHP Introduction, Setup, Syntax, Variables & Data Types',
  description:
    'Learn how server-side PHP executes, configure VS Code + XAMPP/Laragon + php -S localhost:8000, master PHP tags, HTML embedding, comments, case sensitivity, variables, all 7 data types, and explicit type casting.',
  durationMinutes: 90,
  published: true,
  objectives: [
    'Explain what PHP is, list real-world applications (WordPress, Laravel, REST APIs), and compare PHP with JavaScript',
    'Trace the full HTTP Request -> PHP Interpreter <-> Database -> HTML/JSON Response lifecycle',
    'Organize clean project folders and launch PHP’s built-in development server with php -S localhost:8000',
    'Write valid PHP tags, embed PHP in HTML, use all 3 comment styles, and follow variable naming rules',
    'Distinguish String (single vs double quotes), Integer, Float, Boolean, Array, Object, and NULL, and inspect them with var_dump()/is_*',
    'Apply explicit type casting ((int), (float), (string), (bool), intval) safely after validation',
  ],
  expectedOutput: 'Dara | PHP 8.x | int(100)',
  commonMistakes: [
    'Using the built-in PHP development server (php -S) in production instead of Apache or Nginx',
    'Starting variable names with a number ($20age) or including spaces ($user name)',
    'Expecting single quotes (\'Hello $name\') to interpolate variables like double quotes ("Hello $name")',
    'Forgetting semicolons (;) at the end of statements or omitting validation before type casting',
  ],
  summary:
    'PHP executes on the server before sending HTML or JSON to the browser. Clean folder structure, strict variable naming, understanding quotes and data types, and validating input before casting form the foundation of PHP 8 backend engineering.',
  blocks: [
    {
      id: B1.overview,
      type: 'info',
      title: 'Core PHP Fundamentals — Complete Curriculum Roadmap',
      content: `- **Level:** Beginner to Advanced | **Category:** Software Development / Backend
- **Technologies:** PHP 8.x, MySQL, PDO, Composer, Apache/Nginx, VS Code
- **Recommended Study Time:** 8–12 Hours across Chapters 1–33 (7 Syllabus Modules)
- **Goal:** Understand how server-side PHP works, interact with databases, build REST APIs, enforce security, and ship complete dynamic web applications.`,
    },
    {
      id: B1.ch1Heading,
      type: 'heading',
      title: 'Chapter 1: Introduction to PHP',
    },
    {
      id: B1.ch1WhatIsPhp,
      type: 'explanation',
      title: '1.1–1.3 What is PHP, Use Cases & PHP vs JavaScript',
      content: `### 1.1 What is PHP?
**PHP** (*Hypertext Preprocessor*) is a server-side programming language built for web development and dynamic websites. PHP executes on the Web Server before the final result is sent to the user's browser.

**Registration Example Flow:**
1. User enters a name and password.
2. Browser sends the data to the server.
3. PHP receives the data.
4. PHP validates and processes the data.
5. PHP connects to the database to store the information.
6. The server sends the result back to the browser.

### 1.2 What Can PHP Build?
- Websites and blogs
- User Management Systems & Authentication Systems
- Inventory Management, E-commerce, School Management & HR Management Systems
- REST APIs for Mobile Apps and Web Apps
- Content Management Systems (e.g., **WordPress**) and modern frameworks like **Laravel**

### 1.3 Differences Between PHP and JavaScript
| Feature | PHP | JavaScript |
|---|---|---|
| Execution | Primarily Server-side | Browser and Server |
| Usage | Backend | Frontend and Backend |
| Database | Direct database connections | Via backend or runtime |
| HTML | Generates HTML | Manipulates the DOM |
| Forms | Receives & processes form data | Manages UI form interactions |
| APIs | Builds APIs | Consumes (and builds) APIs |

*(Note: JavaScript can also run on servers via Node.js.)*`,
    },
    {
      id: B1.ch1Lifecycle,
      type: 'explanation',
      title: '1.4 How PHP Executes (Request Lifecycle)',
      content: `\`\`\`text
User
  |
  v
Web Browser
  |
  | HTTP Request
  v
Web Server (Apache / Nginx)
  |
  v
PHP Interpreter  <--->  Database (MySQL / PostgreSQL)
  |
  v
PHP Processing
  |
  v
HTML / JSON Response
  |
  v
Web Browser
\`\`\`

PHP requires a runtime environment including the **PHP Runtime**, a **Web Server** (Apache or Nginx), and a **Database** (MySQL or PostgreSQL) when persisting data. For initial local testing, you can use the PHP Built-in Development Server.`,
    },
    {
      id: B1.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: Setting Up the PHP Environment',
    },
    {
      id: B1.ch2ToolsAndStructure,
      type: 'explanation',
      title: '2.1–2.2 Required Tools & PHP Project Folder Structure',
      content: `### 2.1 Essential Tools
1. **Visual Studio Code** for writing code.
2. **PHP** runtime for executing PHP scripts.
3. **XAMPP** or **Laragon** for local Web Server + Database environment.
4. A modern **Browser** such as Chrome or Firefox.

### 2.2 PHP Folder Structure
\`\`\`text
my-php-project/
│
├── index.php
├── about.php
├── contact.php
│
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
│
├── includes/
│   ├── header.php
│   └── footer.php
│
└── config/
    └── database.php
\`\`\`
Organizing files into clear directories keeps your project clean and maintainable.`,
    },
    {
      id: B1.ch2FirstFileCode,
      type: 'code',
      title: '2.3 Creating Your First PHP File (index.php)',
      language: 'php',
      content: `<?php

echo "Hello PHP!";

// Output: Hello PHP!
// <?php starts PHP execution
// echo prints output
// ; ends a statement
// ?> is optional in pure PHP files to avoid trailing whitespace`,
    },
    {
      id: B1.ch2BuiltInServerInfo,
      type: 'warning',
      title: '2.4 Running PHP with the Built-in Server',
      content: `Open your terminal in the project folder and run:
\`\`\`bash
php -S localhost:8000
\`\`\`
Then open \`http://localhost:8000\` in your browser.
*(Important: PHP's built-in server is strictly for development and testing—never use it as a production web server.)*`,
    },
    {
      id: B1.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: PHP Syntax',
    },
    {
      id: B1.ch3TagsHtmlCode,
      type: 'code',
      title: '3.1 PHP Tags & Embedding PHP Inside HTML',
      language: 'php',
      content: `<?php
echo "Welcome to PHP\\n";
?>
<!DOCTYPE html>
<html>
<head>
    <title>PHP Lesson</title>
</head>
<body>
    <h1>
        <?php echo "Hello Student"; ?>
    </h1>
</body>
</html>`,
    },
    {
      id: B1.ch3CommentsCode,
      type: 'code',
      title: '3.2 Three Types of Comments in PHP',
      language: 'php',
      content: `<?php

// Single-line comment using //
echo "Hello\\n";

# Alternative single-line comment using #
echo "PHP\\n";

/*
This is a multi-line comment.
It can span multiple lines to explain complex logic.
*/
echo "Learning PHP\\n";`,
    },
    {
      id: B1.ch3CaseSemicolonCode,
      type: 'code',
      title: '3.3–3.4 Case Sensitivity & Semicolon Statements',
      language: 'php',
      content: `<?php

$name = "Dara";
$Name = "Sok"; // Variable names ARE case-sensitive!

echo $name; // Dara
echo $Name; // Sok -> combined: DaraSok
echo "\\n";

// Built-in keywords/functions like echo/ECHO are generally case-insensitive,
// but variables ($name vs $Name) are strictly case-sensitive.
$age = 20;
echo $name . " is " . $age . "\\n"; // Always terminate statements with ;`,
    },
    {
      id: B1.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: Variables',
    },
    {
      id: B1.ch4VariablesGuide,
      type: 'explanation',
      title: '4.1–4.4 Variable Rules, Assignment & Variable Variables',
      content: `### 4.1 What is a Variable?
A **Variable** is a named container for storing data in memory. In PHP, every variable starts with \`$\`.

### 4.2 Variable Naming Rules
1. Must begin with \`$\`.
2. The first character after \`$\` must be a letter or underscore (\`_\`).
3. Cannot begin with a digit.
4. May contain digits later in the name.
5. Do not use spaces.
6. Variable names are **case-sensitive**.

- **Valid:** \`$name\`, \`$userName\`, \`$age20\`, \`$_email\`
- **Invalid:** \`$20age\`, \`$user name\`

### 4.3 Variable Assignment & 4.4 Variable Variables
Reassigning a variable replaces its older value (\`$score = 90; $score = 95;\` outputs \`95\`). PHP also supports *variable variables* (\`$$name\`), though you should use them sparingly since they reduce readability.`,
    },
    {
      id: B1.ch4VariablesCode,
      type: 'code',
      title: 'Chapter 4: Variable Assignment & Variable Variables Example',
      language: 'php',
      content: `<?php

$name = "Dara";
$age = 20;
$price = 15.50;

$score = 90;
$score = 95; // Reassigned
echo $score . "\\n"; // 95

// Variable Variables (use cautiously)
$varName = "student";
$$varName = "Dara";
echo $student . "\\n"; // Dara`,
    },
    {
      id: B1.ch5Heading,
      type: 'heading',
      title: 'Chapter 5: Data Types',
    },
    {
      id: B1.ch5StringsQuotesCode,
      type: 'code',
      title: '5.1 Strings: Double Quotes vs Single Quotes',
      language: 'php',
      content: `<?php

$name = "Dara";
$country = 'Cambodia';

echo "Hello $name\\n"; // Double quotes interpolate variables -> Hello Dara
echo 'Hello $name';    // Single quotes output literal text -> Hello $name`,
    },
    {
      id: B1.ch5ScalarCompoundCode,
      type: 'code',
      title: '5.2–5.7 Integer, Float, Boolean, Array, Object & NULL',
      language: 'php',
      content: `<?php

// 5.2 Integer
$age = 20;
$year = 2026;
$score = -10;

// 5.3 Float
$price = 10.50;
$temperature = 36.5;
$percentage = 95.75;

// 5.4 Boolean (true / false)
$isLogin = true;
$isAdmin = false;
var_dump($isLogin);

// 5.5 Array
$colors = ["Red", "Green", "Blue"];
print_r($colors);

// 5.6 Object
class Student {
    public $name = "Dara";
}
$student = new Student();
echo $student->name . "\\n";

// 5.7 NULL
$data = null;
var_dump($data);`,
    },
    {
      id: B1.ch5InspectTypesGuide,
      type: 'explanation',
      title: '5.8 Inspecting Data Types in PHP',
      content: `PHP includes built-in functions for inspecting variable values and runtime types:

| Function | Role |
|---|---|
| \`var_dump()\` | Displays value and full type information |
| \`gettype()\` | Returns the type name as a string |
| \`is_string()\` | Checks if value is a String |
| \`is_int()\` | Checks if value is an Integer |
| \`is_float()\` | Checks if value is a Float |
| \`is_bool()\` | Checks if value is a Boolean |
| \`is_array()\` | Checks if value is an Array |
| \`is_null()\` | Checks if value is NULL |`,
    },
    {
      id: B1.ch6Heading,
      type: 'heading',
      title: 'Chapter 6: Type Casting',
    },
    {
      id: B1.ch6TypeCastingCode,
      type: 'code',
      title: 'Chapter 6: Explicit Type Casting & Helper Functions',
      language: 'php',
      content: `<?php

$number = "100";
$number = (int) $number;
var_dump($number); // int(100)

$a = (int) "100";
$b = (float) "10.5";
$c = (string) 100;
$d = (bool) 1;

// Equivalent casting functions:
var_dump(intval("100"), floatval("10.5"), strval(100), boolval(1));`,
    },
    {
      id: B1.ch6ValidationWarn,
      type: 'warning',
      title: 'Validate Before Casting',
      content: `Type casting does not guarantee that malformed input behaves as intended (for example, \`(int) "abc"\` becomes \`0\`). Always validate external input before casting.`,
    },
    {
      id: B1.exercise,
      type: 'exercise',
      title: 'Module 1 Practice: Variables, Types & Type Casting',
      language: 'php',
      content: `Run or edit the code below to print \`Dara | PHP 8.x | int(100)\`.`,
      starterCode: `<?php
$student = "Dara";
$stack = "PHP 8.x";
$raw = "100";
$num = (int) $raw;
echo "$student | $stack | ";
var_dump($num);`,
      expectedOutput: 'Dara | PHP 8.x | int(100)',
    },
    {
      id: B1.quiz,
      type: 'quiz',
      title: 'Module 1 Knowledge Check (Chapters 1–6)',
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
          explanation: 'PHP runs on the Web Server to process logic and database queries before sending responses to the browser.',
        },
        {
          question: '2. Which symbol must prefix every PHP variable?',
          options: ['#', '@', '$', '&'],
          correctIndex: 2,
          explanation: 'All PHP variables start with $ followed by a letter or underscore.',
        },
        {
          question: '3. What does `echo "Hello $name";` output vs `echo \'Hello $name\';` when `$name = "Dara"`?',
          options: [
            'Both output Hello Dara',
            'Double quotes output Hello Dara; single quotes output literal Hello $name',
            'Single quotes interpolate variables; double quotes do not',
            'Both trigger a syntax error',
          ],
          correctIndex: 1,
          explanation: 'Double quotes evaluate variables inside the string, whereas single quotes output literal characters.',
        },
      ],
    },
  ],
};

export const PHP_CORE_LESSON_KH = {
  title: 'ជំពូកទី១–៦៖ សេចក្ដីផ្ដើម PHP, ការដំឡើង, វាក្យសម្ព័ន្ធ, អថេរ និងប្រភេទទិន្នន័យ',
  description:
    'ស្វែងយល់ពីដំណើរការ Server-side PHP ការដំឡើងបរិស្ថាន (VS Code, XAMPP/Laragon, php -S localhost:8000) PHP Tags, Comments, Case Sensitivity, អថេរ ប្រភេទទិន្នន័យទាំង ៧ និង Type Casting។',
  objectives: [
    'ពន្យល់ពី PHP, កម្មវិធីដែលអាចបង្កើត (WordPress, Laravel, REST API) និងភាពខុសគ្នារវាង PHP និង JavaScript',
    'តាមដានលំហូរការងារ HTTP Request -> PHP Interpreter <-> Database -> HTML / JSON Response',
    'រៀបចំរចនាសម្ព័ន្ធ Folder គម្រោង និងដំណើរការ PHP Built-in Server (php -S localhost:8000)',
    'ប្រើ PHP Tags, HTML Embedding, Comments ទាំង ៣ ប្រភេទ និងច្បាប់ដាក់ឈ្មោះ Variable',
    'បែងចែក String (Double vs Single Quotes), Integer, Float, Boolean, Array, Object, NULL និងប្រើ var_dump()/is_*',
    'អនុវត្ត Type Casting ((int), (float), (string), (bool), intval) ដោយមានការ Validate ត្រឹមត្រូវ',
  ],
  commonMistakes: [
    'ប្រើ PHP Built-in Development Server (php -S) សម្រាប់ Production ជំនួស Apache ឬ Nginx',
    'ដាក់ឈ្មោះ Variable ចាប់ផ្ដើមដោយលេខ ($20age) ឬមានដកឃ្លា ($user name)',
    'ប្រើ Single Quotes (\'Hello $name\') ដោយរំពឹងថាវានឹងបកស្រាយ Variable ដូច Double Quotes',
    'ភ្លេចដាក់ Semicolon (;) ឬបម្លែងទិន្នន័យដោយមិនបាន Validate មុន',
  ],
  summary:
    'PHP ដំណើរការនៅលើ Server មុនពេលបញ្ជូន HTML ឬ JSON ទៅ Browser។ ការរៀបចំ Folder ត្រឹមត្រូវ ច្បាប់អថេរ ការយល់ដឹងពី Quotes/Data Types និងការ Validate មុន Type Casting គឺជាគ្រឹះសំខាន់បំផុត។',
  blocks: {
    [B1.overview]: {
      title: 'មាតិកាមេរៀនលម្អិត (Syllabus) — គោលការណ៍ស្នូលនៃ PHP (ជំពូកទី១–៣៣)',
      content: `- **កម្រិតសិក្សា៖** Beginner to Advanced | **ប្រភេទ៖** Software Development / Backend
- **បច្ចេកវិទ្យា៖** PHP 8.x, MySQL, PDO, Composer, Apache/Nginx, VS Code
- **រយៈពេលសិក្សាណែនាំ៖** 8–12 ម៉ោង (៧ មេរៀនពេញលេញ គ្របដណ្ដប់ជំពូកទី១ ដល់ទី៣៣)
- **គោលបំណង៖** យល់ដឹងពី Server-side PHP, ការភ្ជាប់ Database, REST API, សុវត្ថិភាព និងការបង្កើត Web Application ពេញលេញ។`,
    },
    [B1.ch1Heading]: {
      title: 'ជំពូកទី១៖ សេចក្ដីផ្ដើមអំពី PHP (Introduction to PHP)',
    },
    [B1.ch1WhatIsPhp]: {
      title: '១.១–១.៣ តើ PHP ជាអ្វី, ការប្រើប្រាស់ និងភាពខុសគ្នារវាង PHP និង JavaScript',
      content: `### ១.១ តើ PHP ជាអ្វី?
**PHP** (*Hypertext Preprocessor*) គឺជាភាសាសរសេរកម្មវិធីផ្នែក **Server-side** សម្រាប់ការអភិវឌ្ឍ Web និង Dynamic Websites។ កូដ PHP ត្រូវបានប្រតិបត្តិនៅលើ Web Server មុនពេលបញ្ជូនលទ្ធផលទៅ Browser។

**ឧទាហរណ៍ការចុះឈ្មោះគណនី៖**
1. អ្នកប្រើប្រាស់បញ្ចូលឈ្មោះ និងពាក្យសម្ងាត់។
2. Browser បញ្ជូនទិន្នន័យទៅ Server។
3. PHP ទទួលទិន្នន័យ។
4. PHP ពិនិត្យ និងដំណើរការទិន្នន័យ។
5. PHP ភ្ជាប់ទៅ Database ដើម្បីរក្សាទុកព័ត៌មាន។
6. Server បញ្ជូនលទ្ធផលត្រឡប់ទៅ Browser។

### ១.២ តើ PHP អាចប្រើសម្រាប់អ្វីខ្លះ?
- Website និង Blog, ប្រព័ន្ធគ្រប់គ្រងអ្នកប្រើប្រាស់ និង Authentication System
- ប្រព័ន្ធគ្រប់គ្រងទំនិញ (Inventory), E-commerce, សាលារៀន (School), និងបុគ្គលិក (HR)
- REST API សម្រាប់ Mobile/Web Apps និង CMS / Framework ដូចជា **WordPress** និង **Laravel**

### ១.៣ ភាពខុសគ្នារវាង PHP និង JavaScript
| លក្ខណៈ | PHP | JavaScript |
|---|---|---|
| ការដំណើរការ | Server-side ជាចម្បង | Browser និង Server |
| ការប្រើប្រាស់ | Backend | Frontend និង Backend |
| Database | ភ្ជាប់ Database ដោយផ្ទាល់ | ភ្ជាប់តាម Backend ឬ Runtime |
| HTML | បង្កើត HTML | កែប្រែ DOM |
| Form | ទទួល និងដំណើរការទិន្នន័យ | គ្រប់គ្រងអន្តរកម្ម Form |
| API | បង្កើត API | ប្រើប្រាស់ API |

*(ចំណាំ៖ JavaScript ក៏អាចដំណើរការនៅ Server ដោយប្រើ Node.js ផងដែរ។)*`,
    },
    [B1.ch1Lifecycle]: {
      title: '១.៤ របៀបដែល PHP ដំណើរការ (Request Lifecycle)',
      content: `\`\`\`text
User
  |
  v
Web Browser
  |
  | HTTP Request
  v
Web Server (Apache / Nginx)
  |
  v
PHP Interpreter  <--->  Database (MySQL / PostgreSQL)
  |
  v
PHP Processing
  |
  v
HTML / JSON Response
  |
  v
Web Browser
\`\`\`

PHP ត្រូវការបរិស្ថានដំណើរការ៖ **PHP Runtime**, **Web Server** (Apache ឬ Nginx) និង **Database** (MySQL ឬ PostgreSQL)។ សម្រាប់ការសាកល្បងដំបូង អាចប្រើ PHP Built-in Development Server។`,
    },
    [B1.ch2Heading]: {
      title: 'ជំពូកទី២៖ ការដំឡើង និងរៀបចំបរិស្ថាន PHP',
    },
    [B1.ch2ToolsAndStructure]: {
      title: '២.១–២.២ ឧបករណ៍ដែលត្រូវការ និងរចនាសម្ព័ន្ធ Folder PHP',
      content: `### ២.១ ឧបករណ៍ដែលត្រូវការ
1. **Visual Studio Code** សម្រាប់សរសេរកូដ។
2. **PHP** សម្រាប់ដំណើរការកូដ។
3. **XAMPP ឬ Laragon** សម្រាប់ Web Server និង Database។
4. **Browser** ដូចជា Chrome ឬ Firefox។

### ២.២ រចនាសម្ព័ន្ធ Folder PHP
\`\`\`text
my-php-project/
│
├── index.php
├── about.php
├── contact.php
│
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
│
├── includes/
│   ├── header.php
│   └── footer.php
│
└── config/
    └── database.php
\`\`\`
ការបែងចែក Folder ជួយឱ្យគម្រោងមានរបៀបរៀបរយ និងងាយស្រួលថែទាំ។`,
    },
    [B1.ch2FirstFileCode]: {
      title: '២.៣ បង្កើតឯកសារ PHP ដំបូង (index.php)',
    },
    [B1.ch2BuiltInServerInfo]: {
      title: '២.៤ ដំណើរការ PHP ដោយ Built-in Server',
      content: `បើក Terminal ក្នុង Folder គម្រោង រួចវាយ \`php -S localhost:8000\` ហើយបើក \`http://localhost:8000\`។
*(ចំណាំ៖ Built-in Server គឺសម្រាប់ការអភិវឌ្ឍ និងសាកល្បង មិនមែនសម្រាប់ប្រើជាម៉ាស៊ីនមេ Production ទេ។)*`,
    },
    [B1.ch3Heading]: {
      title: 'ជំពូកទី៣៖ វាក្យសម្ព័ន្ធ PHP (PHP Syntax)',
    },
    [B1.ch3TagsHtmlCode]: {
      title: '៣.១ PHP Tags និងការបញ្ចូល PHP ក្នុង HTML',
    },
    [B1.ch3CommentsCode]: {
      title: '៣.២ Comments ទាំង ៣ ប្រភេទក្នុង PHP (//, #, /* */)',
    },
    [B1.ch3CaseSemicolonCode]: {
      title: '៣.៣–៣.៤ Case Sensitivity និងការបញ្ចប់ Statement ដោយ ;',
    },
    [B1.ch4Heading]: {
      title: 'ជំពូកទី៤៖ អថេរ (Variables)',
    },
    [B1.ch4VariablesGuide]: {
      title: '៤.១–៤.៤ ច្បាប់ដាក់ឈ្មោះ Variable, Assignment និង Variable Variables',
      content: `### ៤.១ តើ Variable ជាអ្វី?
Variable គឺជាកន្លែងផ្ទុកទិន្នន័យ ហើយត្រូវចាប់ផ្ដើមដោយ \`$\`។

### ៤.២ ច្បាប់ក្នុងការដាក់ឈ្មោះ Variable
1. ត្រូវចាប់ផ្ដើមដោយ \`$\`។
2. តួអក្សរដំបូងក្រោយ \`$\` ត្រូវជាអក្សរ ឬ Underscore (\`_\`)។
3. មិនអាចចាប់ផ្ដើមដោយលេខបានទេ។
4. អាចមានលេខនៅខាងក្រោយ និងមិនគួរប្រើ Space។
5. Variable ប្រកាន់អក្សរតូចធំ។
- **ត្រឹមត្រូវ៖** \`$name\`, \`$userName\`, \`$age20\`, \`$_email\`
- **មិនត្រឹមត្រូវ៖** \`$20age\`, \`$user name\`

### ៤.៣ Variable Assignment & ៤.៤ Variable Variables
ការផ្ដល់តម្លៃថ្មីជំនួសតម្លៃចាស់ (\`$score = 90; $score = 95;\`)។ PHP អនុញ្ញាតឱ្យប្រើ Variable Variables (\`$$name\`) ប៉ុន្តែគួរប្រើដោយប្រុងប្រយ័ត្ន ព្រោះធ្វើឱ្យកូដពិបាកអាន។`,
    },
    [B1.ch4VariablesCode]: {
      title: 'ជំពូកទី៤៖ ឧទាហរណ៍ Variable Assignment និង Variable Variables',
    },
    [B1.ch5Heading]: {
      title: 'ជំពូកទី៥៖ ប្រភេទទិន្នន័យ (Data Types)',
    },
    [B1.ch5StringsQuotesCode]: {
      title: '៥.១ String: Double Quotes ទល់នឹង Single Quotes',
    },
    [B1.ch5ScalarCompoundCode]: {
      title: '៥.២–៥.៧ Integer, Float, Boolean, Array, Object និង NULL',
    },
    [B1.ch5InspectTypesGuide]: {
      title: '៥.៨ ការត្រួតពិនិត្យ Data Type',
      content: `| Function | តួនាទី |
|---|---|
| \`var_dump()\` | បង្ហាញតម្លៃ និងប្រភេទទិន្នន័យ |
| \`gettype()\` | ទទួលឈ្មោះប្រភេទទិន្នន័យ |
| \`is_string()\` | ពិនិត្យថាជា String |
| \`is_int()\` | ពិនិត្យថាជា Integer |
| \`is_float()\` | ពិនិត្យថាជា Float |
| \`is_bool()\` | ពិនិត្យថាជា Boolean |
| \`is_array()\` | ពិនិត្យថាជា Array |
| \`is_null()\` | ពិនិត្យថាជា NULL |`,
    },
    [B1.ch6Heading]: {
      title: 'ជំពូកទី៦៖ ការបម្លែងប្រភេទទិន្នន័យ (Type Casting)',
    },
    [B1.ch6TypeCastingCode]: {
      title: 'ជំពូកទី៦៖ ឧទាហរណ៍ Type Casting ((int), (float), intval)',
    },
    [B1.ch6ValidationWarn]: {
      title: 'ត្រូវ Validate ទិន្នន័យមុនពេលប្រើប្រាស់',
      content: `ការបម្លែងទិន្នន័យមិនមែនមានន័យថាតម្លៃដើមតែងតែត្រូវបានបកស្រាយតាមអ្វីដែលយើងរំពឹងទុកទេ (ឧ. \`(int) "abc"\` ក្លាយជា \`0\`)។ ត្រូវ Validate ទិន្នន័យមុនពេលប្រើប្រាស់ជានិច្ច។`,
    },
    [B1.exercise]: {
      title: 'លំហាត់អនុវត្តមេរៀនទី១៖ អថេរ ប្រភេទទិន្នន័យ និង Type Casting',
      content: `ដំណើរការ ឬកែប្រែកូដខាងក្រោមដើម្បីបង្ហាញ \`Dara | PHP 8.x | int(100)\`។`,
    },
    [B1.quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹងមេរៀនទី១ (ជំពូកទី១–៦)',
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
          question: '៣. តើ `echo "Hello $name";` និង `echo \'Hello $name\';` ខុសគ្នាដូចម្ដេច?',
          options: [
            'បង្ហាញ Hello Dara ដូចគ្នា',
            'Double Quotes បកស្រាយ Variable ឯ Single Quotes បង្ហាញអត្ថបទដើម $name',
            'Single Quotes បកស្រាយ Variable ឯ Double Quotes មិនបកស្រាយទេ',
            'ទាំងពីរមាន Syntax Error',
          ],
          explanation: 'Double Quotes បកស្រាយ Variable ខាងក្នុង ចំណែក Single Quotes បង្ហាញតួអក្សរត្រង់ៗ។',
        },
      ],
    },
  },
};

export const PHP_BACKEND_LESSONS: Lesson[] = [
  PHP_CORE_LESSON,
  ...PHP_MODULES_PART_A,
  ...PHP_MODULES_PART_B,
];

export const PHP_BACKEND_LESSONS_KH = {
  [PHP_CORE_LESSON.id]: PHP_CORE_LESSON_KH,
  ...PHP_MODULES_PART_A_KH,
  ...PHP_MODULES_PART_B_KH,
};
