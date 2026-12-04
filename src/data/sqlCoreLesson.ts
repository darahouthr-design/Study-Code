import type { Lesson } from '../types/academy';

const B = {
  overview: 'lesson-course-sql-analytics-1-b01',
  ch1Heading: 'lesson-course-sql-analytics-1-b02',
  ch1Guide: 'lesson-course-sql-analytics-1-b03',
  ch2Heading: 'lesson-course-sql-analytics-1-b04',
  ch2Guide: 'lesson-course-sql-analytics-1-b05',
  ch2Code: 'lesson-course-sql-analytics-1-b06',
  ch3Heading: 'lesson-course-sql-analytics-1-b07',
  ch3Guide: 'lesson-course-sql-analytics-1-b08',
  ch4Heading: 'lesson-course-sql-analytics-1-b09',
  ch4Guide: 'lesson-course-sql-analytics-1-b10',
  ch4Code: 'lesson-course-sql-analytics-1-b11',
  ch5Heading: 'lesson-course-sql-analytics-1-b12',
  ch5Guide: 'lesson-course-sql-analytics-1-b13',
  ch5Code: 'lesson-course-sql-analytics-1-b14',
  ch6And7Heading: 'lesson-course-sql-analytics-1-b15',
  ch6And7Guide: 'lesson-course-sql-analytics-1-b16',
  ch6And7Code: 'lesson-course-sql-analytics-1-b17',
  ch8And9Heading: 'lesson-course-sql-analytics-1-b18',
  ch8And9Guide: 'lesson-course-sql-analytics-1-b19',
  ch8And9Code: 'lesson-course-sql-analytics-1-b20',
  ch10Heading: 'lesson-course-sql-analytics-1-b21',
  ch10Guide: 'lesson-course-sql-analytics-1-b22',
  ch10Code: 'lesson-course-sql-analytics-1-b23',
  ch11Heading: 'lesson-course-sql-analytics-1-b24',
  ch11Guide: 'lesson-course-sql-analytics-1-b25',
  ch12Heading: 'lesson-course-sql-analytics-1-b26',
  ch12Guide: 'lesson-course-sql-analytics-1-b27',
  ch12Code: 'lesson-course-sql-analytics-1-b28',
  ch13To15Heading: 'lesson-course-sql-analytics-1-b29',
  ch13To15Guide: 'lesson-course-sql-analytics-1-b30',
  ch13To15Code: 'lesson-course-sql-analytics-1-b31',
  ch16To18Heading: 'lesson-course-sql-analytics-1-b32',
  ch16To18Guide: 'lesson-course-sql-analytics-1-b33',
  ch16To18Code: 'lesson-course-sql-analytics-1-b34',
  ch19And20Heading: 'lesson-course-sql-analytics-1-b35',
  ch19Warning: 'lesson-course-sql-analytics-1-b36',
  ch19PdoCode: 'lesson-course-sql-analytics-1-b37',
  ch20ExecutionOrder: 'lesson-course-sql-analytics-1-b38',
  ch21Heading: 'lesson-course-sql-analytics-1-b39',
  ch21ProjectCode: 'lesson-course-sql-analytics-1-b40',
  ch22Heading: 'lesson-course-sql-analytics-1-b41',
  ch22Exercises: 'lesson-course-sql-analytics-1-b42',
  ch22SolutionsCode: 'lesson-course-sql-analytics-1-b43',
  ch23Heading: 'lesson-course-sql-analytics-1-b44',
  ch23ToolsGuide: 'lesson-course-sql-analytics-1-b45',
  exercise: 'lesson-course-sql-analytics-1-b46',
  quiz: 'lesson-course-sql-analytics-1-b47',
  ch24SummaryPlan: 'lesson-course-sql-analytics-1-b48',
} as const;

export const SQL_CORE_LESSON: Lesson = {
  id: 'lesson-course-sql-analytics-1',
  courseId: 'course-sql-analytics',
  orderIndex: 1,
  title: 'SQL Core Principles (24-Chapter Complete Syllabus)',
  description:
    'Master relational databases and SQL across 24 structured chapters: DBMS fundamentals, PK/FK, data types, DDL/DML/DQL/DCL/TCL, filtering, sorting, pagination, aggregates, GROUP BY/HAVING, 6 JOIN types, constraints, built-in functions, subqueries, views, indexes, ACID transactions, 1NF–3NF normalization, SQL Injection & PDO defense, query execution order, school_db project, and 10 employees exercises.',
  durationMinutes: 120,
  published: true,
  objectives: [
    'Explain Databases, DBMS/RDBMS, Tables, Rows, Columns, Primary Keys, and Foreign Keys',
    'Select accurate SQL Data Types and enforce integrity using Constraints (NOT NULL, UNIQUE, CHECK, FK)',
    'Distinguish DDL, DML, DQL, DCL, and TCL commands cleanly',
    'Filter, sort, and paginate datasets using SELECT, DISTINCT, WHERE, ORDER BY, LIMIT, and OFFSET',
    'Summarize groups using COUNT, SUM, AVG, MAX, MIN, GROUP BY, and HAVING vs WHERE',
    'Combine multi-table datasets via INNER, LEFT, RIGHT, FULL OUTER, CROSS, and SELF JOINs',
    'Build Subqueries (IN, EXISTS), Views, Indexes, and ACID Transactions (BEGIN, COMMIT, ROLLBACK)',
    'Design 1:1, 1:N, and M:N relational schemas normalized through 1NF, 2NF, and 3NF',
    'Prevent SQL Injection using parameterized PHP PDO Prepared Statements',
    'Trace SQL Logical Query Execution Order from FROM/JOIN down to LIMIT/OFFSET',
  ],
  expectedOutput: 'dept_name | staff_count | avg_salary\nEngineering | 3 | 2000',
  commonMistakes: [
    'Running UPDATE or DELETE without a WHERE clause, accidentally modifying or erasing every row',
    'Comparing NULL using = NULL or != NULL instead of IS NULL and IS NOT NULL',
    'Using WHERE to filter aggregate results such as COUNT(*) or AVG(salary) instead of HAVING',
    'Writing a JOIN without a valid ON condition, triggering a massive Cartesian product',
    'Referencing a SELECT column alias inside WHERE before SELECT has logically executed',
    'Concatenating raw user input directly into SQL strings instead of using Prepared Statements',
  ],
  summary:
    'This 24-chapter SQL curriculum takes you from foundational relational structure (PK/FK, data types, DDL/DML/DQL) through multi-table JOINs, analytics (GROUP BY/HAVING), Views, Indexes, ACID Transactions, 1NF–3NF Normalization, PDO security, the real-world school_db project, and 10 hands-on employees exercises.',
  blocks: [
    {
      id: B.overview,
      type: 'info',
      title: 'SQL Core Principles — 24-Chapter Syllabus Roadmap',
      content: `- **Coverage:** Chapters 1–24 covering Relational Databases, PK/FK, Data Types, DDL/DML/DQL/DCL/TCL, Filtering, Sorting & Pagination, Aggregates & \`GROUP BY\`/\`HAVING\`, All 6 \`JOIN\` Types, Constraints, String/Numeric/Date Functions & \`COALESCE\`, Subqueries, Views, Indexes, ACID Transactions, 1:1 / 1:N / M:N Modeling & 1NF–3NF Normalization, SQL Injection & PHP PDO Security, Logical Execution Order, the \`school_db\` Project, 10 \`employees\` Exercises + Solutions, Essential Tools, 20-Topic Summary Table, and a 14-Day Study Plan.
- **Hands-On Engine:** Use the interactive SQL sandbox at the end of this lesson to run live \`CREATE\`, \`INSERT\`, \`JOIN\`, \`GROUP BY\`, and \`HAVING\` queries directly.`,
    },
    {
      id: B.ch1Heading,
      type: 'heading',
      title: 'Chapter 1: Introduction to SQL, Databases & DBMS',
    },
    {
      id: B.ch1Guide,
      type: 'explanation',
      title: '1.1–1.3 What SQL Is, Database Structure & RDBMS Engines',
      content: `### 1.1 What Is SQL?
**SQL (Structured Query Language)** is the standard declarative language used to manage and query data inside a **Database Management System (DBMS)**. In real software systems, SQL is used for 9 core tasks:
1. Creating Databases (\`CREATE DATABASE\`).
2. Creating Tables (\`CREATE TABLE\`).
3. Inserting Data (\`INSERT INTO\`).
4. Reading and Searching Data (\`SELECT\`).
5. Updating Data (\`UPDATE\`).
6. Deleting Data (\`DELETE\`).
7. Joining Data across multiple tables (\`JOIN\`).
8. Managing User Permissions (\`GRANT\` / \`REVOKE\`).
9. Controlling Safe Transactions (\`BEGIN\`, \`COMMIT\`, \`ROLLBACK\`).

### 1.2 Database vs Table vs Row vs Column
| Concept | Analogy / Role | Example |
|---|---|---|
| **Database** | Digital filing cabinet holding related tables | \`school_db\` |
| **Table** | Organized grid representing one entity | \`students\`, \`courses\` |
| **Row (Record)** | One complete item or person | \`(1, 'Sokha', 'IT', 3.85)\` |
| **Column (Field)** | One specific attribute of every record | \`full_name\`, \`gpa\` |

### 1.3 DBMS & Popular RDBMS Engines
- **DBMS** stores, indexes, secures, and retrieves data reliably for applications.
- **RDBMS (Relational DBMS)** stores data in linked tables with keys: **MySQL**, **PostgreSQL**, **SQLite**, **Microsoft SQL Server**, and **Oracle Database**.`,
    },
    {
      id: B.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: Relational Structure, Primary Key & Foreign Key',
    },
    {
      id: B.ch2Guide,
      type: 'explanation',
      title: '2.1–2.3 Keys That Connect Relational Tables',
      content: `### 2.1 Primary Key (PK)
A **Primary Key** uniquely identifies every single row in a table:
- Values must be **unique** (no duplicates).
- Values must be **NOT NULL** (never empty).
- Each table should have **one** Primary Key (e.g., \`id\`).

### 2.2 Foreign Key (FK)
A **Foreign Key** is a column in a child table that points to the Primary Key of a parent table, guaranteeing **Referential Integrity** so a student cannot belong to a non-existent department.

### 2.3 Composite & Candidate Keys
- **Candidate Key:** Any column (or minimal set of columns) capable of uniquely identifying rows (e.g., \`email\`, \`national_id\`).
- **Composite Key:** A Primary Key formed by combining 2+ columns together, very common in M:N junction tables such as \`(student_id, course_id)\` in \`enrollments\`.`,
    },
    {
      id: B.ch2Code,
      type: 'code',
      language: 'sql',
      title: 'Chapter 2 Example: Linking Parent (departments) and Child (students) via PK & FK',
      content: `CREATE TABLE departments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  dept_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  department_id INT NOT NULL,
  CONSTRAINT fk_student_dept
    FOREIGN KEY (department_id) REFERENCES departments(id)
);`,
    },
    {
      id: B.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: SQL Data Types',
    },
    {
      id: B.ch3Guide,
      type: 'explanation',
      title: '3.1–3.4 Numeric, String, Date/Time & Boolean/JSON Types',
      content: `Choosing the tightest, most accurate data type saves disk space, speeds up indexes, and stops bad data early:

| Category | SQL Type | Purpose / Example |
|---|---|---|
| **Numeric** | \`INT\` / \`BIGINT\` | Whole numbers (\`age\`, \`id\`, large counters) |
| **Numeric** | \`DECIMAL(10, 2)\` | Exact money/GPA values without rounding drift |
| **Numeric** | \`FLOAT\` / \`DOUBLE\` | Approximate scientific measurements |
| **String** | \`CHAR(n)\` | Fixed-length codes (e.g., \`CHAR(2)\` country \`'KH'\`) |
| **String** | \`VARCHAR(n)\` | Variable-length text up to \`n\` (\`email\`, \`full_name\`) |
| **String** | \`TEXT\` | Long articles, descriptions, notes |
| **Date & Time** | \`DATE\` | Calendar date \`'2026-12-04'\` |
| **Date & Time** | \`TIME\` | Time of day \`'14:30:00'\` |
| **Date & Time** | \`DATETIME\` / \`TIMESTAMP\` | Full date & time (audit logs \`created_at\`) |
| **Logic & Binary** | \`BOOLEAN\` | \`TRUE\` / \`FALSE\` (\`is_active\`) |
| **Structured** | \`ENUM\`, \`JSON\`, \`BLOB\` | Fixed options, semi-structured data, raw binary |`,
    },
    {
      id: B.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: SQL Command Categories (DDL, DML, DQL, DCL, TCL)',
    },
    {
      id: B.ch4Guide,
      type: 'explanation',
      title: '4.1 Five SQL Sub-Languages & DELETE vs TRUNCATE vs DROP',
      content: `### 4.1 The 5 SQL Command Families
| Sub-Language | Full Name | Core Commands | Role |
|---|---|---|---|
| **DDL** | Data Definition Language | \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\` | Defines or changes database/table structure |
| **DML** | Data Manipulation Language | \`INSERT\`, \`UPDATE\`, \`DELETE\` | Adds, edits, or removes row data |
| **DQL** | Data Query Language | \`SELECT\` | Reads and analyzes stored data |
| **DCL** | Data Control Language | \`GRANT\`, \`REVOKE\` | Grants or removes user access privileges |
| **TCL** | Transaction Control Language | \`BEGIN\`, \`COMMIT\`, \`ROLLBACK\`, \`SAVEPOINT\` | Confirms or undoes multi-step changes |

### 4.2 Comparing DELETE vs TRUNCATE vs DROP
- \`DELETE FROM students WHERE id = 5;\` — Removes matched rows (DML), fires triggers, can be rolled back.
- \`TRUNCATE TABLE students;\` — Quickly empties **all** rows while keeping the table schema (DDL) and usually resets auto-increment counters.
- \`DROP TABLE students;\` — Permanently destroys both all rows **and** the table structure itself (DDL).`,
    },
    {
      id: B.ch4Code,
      type: 'code',
      language: 'sql',
      title: 'Chapter 4 Example: DDL Schema Evolution & DML CRUD Operations',
      content: `-- DDL: Create and alter table
CREATE DATABASE IF NOT EXISTS academy_db;
CREATE TABLE courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(120) NOT NULL,
  credits INT DEFAULT 3
);
ALTER TABLE courses ADD COLUMN level VARCHAR(30) DEFAULT 'Beginner';

-- DML: Insert, Update with WHERE, Delete with WHERE
INSERT INTO courses (title, credits, level)
VALUES ('SQL Mastery', 4, 'Elementary'),
       ('Database Design', 3, 'Intermediate');

UPDATE courses
SET credits = 5
WHERE title = 'SQL Mastery';

DELETE FROM courses
WHERE id = 2;`,
    },
    {
      id: B.ch5Heading,
      type: 'heading',
      title: 'Chapter 5: SELECT, DISTINCT, WHERE & Filtering Operators',
    },
    {
      id: B.ch5Guide,
      type: 'explanation',
      title: '5.1–5.5 Querying & Filtering Conditions',
      content: `### 5.1 SELECT & Column Aliases
- Avoid \`SELECT *\` in production APIs—explicitly name columns (\`SELECT id, full_name AS student_name\`) to save bandwidth and prevent breaking changes.
- Use \`SELECT DISTINCT department\` to remove duplicate rows from query output.

### 5.2 WHERE Operators Reference
| Operator Type | Operators | Example |
|---|---|---|
| **Comparison** | \`=\`, \`!=\` or \`<>\`, \`>\`, \`<\`, \`>=\`, \`<=\` | \`WHERE gpa >= 3.50\` |
| **Logical** | \`AND\`, \`OR\`, \`NOT\` | \`WHERE major = 'IT' AND gpa >= 3.0\` |
| **Range** | \`BETWEEN a AND b\` (inclusive) | \`WHERE age BETWEEN 18 AND 25\` |
| **Set Match** | \`IN (...)\`, \`NOT IN (...)\` | \`WHERE major IN ('IT', 'CS', 'Data')\` |
| **Pattern** | \`LIKE\` (\`%\` = any chars, \`_\` = 1 char) | \`WHERE full_name LIKE 'Sok%'\` |
| **Null Check** | \`IS NULL\`, \`IS NOT NULL\` | \`WHERE phone IS NULL\` (never \`= NULL\`) |`,
    },
    {
      id: B.ch5Code,
      type: 'code',
      language: 'sql',
      title: 'Chapter 5 Example: Filtering Students with WHERE, BETWEEN, IN, LIKE & IS NULL',
      content: `SELECT DISTINCT major
FROM students;

SELECT id, full_name AS name, major, gpa
FROM students
WHERE major IN ('IT', 'Computer Science')
  AND gpa BETWEEN 3.20 AND 4.00
  AND full_name LIKE 'S%'
  AND graduated_at IS NULL;`,
    },
    {
      id: B.ch6And7Heading,
      type: 'heading',
      title: 'Chapters 6 & 7: Sorting (ORDER BY) & Pagination (LIMIT, OFFSET)',
    },
    {
      id: B.ch6And7Guide,
      type: 'explanation',
      title: '6.1–7.2 Multi-Column Ordering & Real-World Page Formulas',
      content: `### Chapter 6: ORDER BY (Sorting Results)
- \`ASC\` sorts ascending (smallest to largest, A → Z; default if omitted).
- \`DESC\` sorts descending (largest to smallest, Z → A, newest first).
- **Multi-column sorting:** \`ORDER BY major ASC, gpa DESC\` groups majors alphabetically first, then ranks top GPAs inside each major.

### Chapter 7: LIMIT, OFFSET & API Pagination
- \`LIMIT N\` caps how many rows return.
- \`OFFSET M\` skips the first \`M\` rows before returning results.
- **Standard Pagination Formula:** For page \`page\` (1-based) and \`pageSize\` items per page:
  \`OFFSET = (page - 1) * pageSize\`
  Example (\`pageSize = 10\`): Page 1 → \`LIMIT 10 OFFSET 0\`, Page 2 → \`LIMIT 10 OFFSET 10\`, Page 3 → \`LIMIT 10 OFFSET 20\`. Always pair \`LIMIT/OFFSET\` with a deterministic \`ORDER BY\`!`,
    },
    {
      id: B.ch6And7Code,
      type: 'code',
      language: 'sql',
      title: 'Chapters 6–7 Example: Leaderboard Sorting & Page 2 Pagination',
      content: `-- Top 3 students overall
SELECT full_name, major, gpa
FROM students
ORDER BY gpa DESC, full_name ASC
LIMIT 3;

-- Page 2 with 5 students per page: OFFSET = (2 - 1) * 5 = 5
SELECT id, full_name, gpa
FROM students
ORDER BY id ASC
LIMIT 5 OFFSET 5;`,
    },
    {
      id: B.ch8And9Heading,
      type: 'heading',
      title: 'Chapters 8 & 9: Aggregate Functions, GROUP BY & HAVING',
    },
    {
      id: B.ch8And9Guide,
      type: 'explanation',
      title: '8.1–9.3 Summarizing Groups & WHERE vs HAVING',
      content: `### Chapter 8: Five Essential Aggregate Functions
- \`COUNT(*)\` — Counts all rows in the group (including NULL columns).
- \`COUNT(col)\` — Counts only rows where \`col\` is **not NULL**.
- \`SUM(col)\` — Total sum of numeric values (ignores NULLs).
- \`AVG(col)\` — Arithmetic mean (ignores NULLs).
- \`MAX(col)\` / \`MIN(col)\` — Highest and lowest non-NULL values.

### Chapter 9: GROUP BY & HAVING vs WHERE
\`GROUP BY\` collapses rows sharing the same category into summary rows. Never mix ungrouped columns into \`SELECT\` unless they appear in \`GROUP BY\` or inside an aggregate function!

| Feature | \`WHERE\` | \`HAVING\` |
|---|---|---|
| **When it filters** | **Before** \`GROUP BY\` (individual rows) | **After** \`GROUP BY\` (aggregated groups) |
| **Allowed aggregates?** | No (\`WHERE COUNT(*) > 2\` fails!) | Yes (\`HAVING COUNT(*) > 2\`) |
| **Performance rule** | Filter raw rows early with \`WHERE\` first | Filter final summaries with \`HAVING\` |`,
    },
    {
      id: B.ch8And9Code,
      type: 'code',
      language: 'sql',
      title: 'Chapters 8–9 Example: Aggregating & Filtering Departments with WHERE + GROUP BY + HAVING',
      content: `SELECT
  department,
  COUNT(*) AS total_staff,
  SUM(salary) AS payroll_total,
  ROUND(AVG(salary), 2) AS avg_salary,
  MAX(salary) AS top_salary,
  MIN(salary) AS lowest_salary
FROM employees
WHERE status = 'active'
GROUP BY department
HAVING COUNT(*) >= 2 AND AVG(salary) > 1200
ORDER BY avg_salary DESC;`,
    },
    {
      id: B.ch10Heading,
      type: 'heading',
      title: 'Chapter 10: SQL Joins (INNER, LEFT, RIGHT, FULL OUTER, CROSS, SELF)',
    },
    {
      id: B.ch10Guide,
      type: 'explanation',
      title: '10.1–10.6 Complete Relational Join Matrix',
      content: `Real databases split entities across separate tables to eliminate duplicate data. \`JOIN\` reunites them cleanly via \`ON\`:

| Join Type | What Rows Are Returned? | Common Use Case |
|---|---|---|
| \`INNER JOIN\` | Only rows matching in **both** Left and Right tables | Orders with valid customers |
| \`LEFT JOIN\` | **All** Left rows + matching Right rows (\`NULL\` if none) | All students even with 0 enrollments; finding orphans via \`WHERE r.id IS NULL\` |
| \`RIGHT JOIN\` | **All** Right rows + matching Left rows (\`NULL\` if none) | All departments including empty ones |
| \`FULL OUTER JOIN\` | **All** rows from both tables (\`NULL\` where unmatched) | Full audit/reconciliation (in MySQL, emulate via \`LEFT JOIN UNION RIGHT JOIN\`) |
| \`CROSS JOIN\` | Every Left row paired with every Right row (\`M x N\`) | Generating size x color product matrices |
| \`SELF JOIN\` | A table joined to **itself** via distinct aliases | Employee-to-Manager hierarchy (\`e.manager_id = m.id\`) |`,
    },
    {
      id: B.ch10Code,
      type: 'code',
      language: 'sql',
      title: 'Chapter 10 Example: INNER, LEFT (Orphan Check), SELF & CROSS JOIN',
      content: `-- 1. INNER JOIN: students with their department name
SELECT s.full_name, d.dept_name
FROM students s
INNER JOIN departments d ON s.department_id = d.id;

-- 2. LEFT JOIN: departments with 0 students
SELECT d.dept_name
FROM departments d
LEFT JOIN students s ON s.department_id = d.id
WHERE s.id IS NULL;

-- 3. SELF JOIN: employee + their manager name
SELECT e.full_name AS employee, m.full_name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;`,
    },
    {
      id: B.ch11Heading,
      type: 'heading',
      title: 'Chapter 11: Table Constraints & Referential Integrity',
    },
    {
      id: B.ch11Guide,
      type: 'explanation',
      title: '11.1–11.7 Enforcing Rules at the Database Layer',
      content: `Application validation can be bypassed, so databases enforce strict rules directly on tables:
- \`NOT NULL\` — Rejects empty/missing values (e.g., \`full_name VARCHAR(100) NOT NULL\`).
- \`UNIQUE\` — Ensures no two rows share the same value (e.g., \`email VARCHAR(150) UNIQUE\`).
- \`PRIMARY KEY\` — Combines \`NOT NULL + UNIQUE\` as the row's canonical identifier.
- \`FOREIGN KEY\` — Restricts values to existing parent PKs, with optional cascade behavior:
  - \`ON DELETE CASCADE\`: Deleting a parent auto-deletes child rows.
  - \`ON DELETE SET NULL\`: Deleting a parent clears the child FK to \`NULL\`.
  - \`ON DELETE RESTRICT\` (default): Blocks parent deletion while children exist.
- \`CHECK (condition)\` — Enforces domain rules (e.g., \`CHECK (gpa BETWEEN 0.0 AND 4.0)\`, \`CHECK (salary > 0)\`).
- \`DEFAULT value\` — Supplies a fallback value when omitted during \`INSERT\` (e.g., \`created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\`).
- \`AUTO_INCREMENT\` (MySQL) / \`SERIAL\` (PostgreSQL) / \`AUTOINCREMENT\` (SQLite) — Generates sequential integer IDs automatically.`,
    },
    {
      id: B.ch12Heading,
      type: 'heading',
      title: 'Chapter 12: Built-in SQL Functions (String, Numeric, Date & COALESCE)',
    },
    {
      id: B.ch12Guide,
      type: 'explanation',
      title: '12.1–12.4 Transforming Text, Numbers, Dates & NULLs Inside Queries',
      content: `### 12.1 String Functions
- \`UPPER(s)\` / \`LOWER(s)\` — Normalize text casing.
- \`LENGTH(s)\` — Character/byte length.
- \`CONCAT(a, ' ', b)\` (or \`a || ' ' || b\` in PostgreSQL/SQLite) — Combine text columns.
- \`SUBSTRING(s, start, len)\` & \`TRIM(s)\` — Slice substrings and strip leading/trailing spaces.

### 12.2 Numeric Functions
- \`ROUND(x, decimals)\`, \`CEIL(x)\`, \`FLOOR(x)\`, \`ABS(x)\`, \`MOD(a, b)\`.

### 12.3 Date & Time Functions
- \`CURRENT_DATE\`, \`NOW()\` / \`CURRENT_TIMESTAMP\`.
- Extract parts: \`YEAR(d)\`, \`MONTH(d)\`, \`DAY(d)\` (or \`STRFTIME('%Y', d)\` in SQLite).
- Calculate differences: \`DATEDIFF(d1, d2)\`.

### 12.4 Handling NULL & Branching Logic
- \`COALESCE(val1, val2, 'Fallback')\` — Returns the **first non-NULL** argument cleanly.
- \`CASE WHEN cond THEN res ELSE fallback END\` — Inline conditional categorization (e.g., GPA grade bands or salary tiers).`,
    },
    {
      id: B.ch12Code,
      type: 'code',
      language: 'sql',
      title: 'Chapter 12 Example: String, Numeric, COALESCE & CASE in Action',
      content: `SELECT
  UPPER(TRIM(full_name)) AS normalized_name,
  COALESCE(phone, 'No Phone') AS contact_phone,
  ROUND(salary * 1.10, 2) AS projected_salary,
  CASE
    WHEN salary >= 2000 THEN 'Senior Tier'
    WHEN salary >= 1200 THEN 'Mid Tier'
    ELSE 'Junior Tier'
  END AS compensation_band
FROM employees;`,
    },
    {
      id: B.ch13To15Heading,
      type: 'heading',
      title: 'Chapters 13, 14 & 15: Subqueries, Views & Indexes',
    },
    {
      id: B.ch13To15Guide,
      type: 'explanation',
      title: '13.1–15.3 Nested Queries, Virtual Views & B-Tree Indexing',
      content: `### Chapter 13: Subqueries (Nested Queries)
- **Scalar Subquery:** Returns 1 value, used with \`=\`, \`>\`, \`<\` (e.g., \`WHERE salary > (SELECT AVG(salary) FROM employees)\`).
- **List Subquery (\`IN\` / \`NOT IN\`):** Matches against a multi-row single-column result.
- **\`EXISTS\` / \`NOT EXISTS\`:** Short-circuits as soon as one matching row is found—safer than \`NOT IN\` when \`NULL\` values exist.
- **Correlated Subquery:** References an outer table alias row-by-row (e.g., salaries above their own department's average).

### Chapter 14: Views (\`CREATE VIEW\`)
A **View** is a saved virtual table backed by a \`SELECT\` query—it stores no duplicate data (only the query definition):
- Simplifies complex multi-table \`JOIN\` reports.
- Enhances security by exposing only safe non-sensitive columns to reporting tools.

### Chapter 15: Indexes (\`CREATE INDEX\`)
An **Index** (typically a **B-Tree** structure) lets the engine locate rows in \`O(log N)\` instead of scanning every row (\`O(N)\` full table scan):
- **Index frequently filtered/joined columns** (\`WHERE\`, \`JOIN ON\`, \`ORDER BY\`, Foreign Keys).
- **Composite Index \`(a, b)\`:** Follows the **Leftmost Prefix Rule** (accelerates \`a\` and \`a + b\`, not standalone \`b\`).
- **Trade-off:** Indexes speed up \`SELECT\` reads dramatically, while adding slight overhead on \`INSERT\`/\`UPDATE\`/\`DELETE\` writes and extra disk space.`,
    },
    {
      id: B.ch13To15Code,
      type: 'code',
      language: 'sql',
      title: 'Chapters 13–15 Example: Subqueries, Views & Composite Indexes',
      content: `-- Ch 13: Scalar subquery + EXISTS
SELECT full_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

SELECT d.dept_name
FROM departments d
WHERE EXISTS (
  SELECT 1 FROM students s WHERE s.department_id = d.id
);

-- Ch 14: Reusable reporting View
CREATE VIEW v_public_students AS
SELECT s.id, s.full_name, d.dept_name, s.gpa
FROM students s
INNER JOIN departments d ON s.department_id = d.id;

-- Ch 15: Composite Index for fast department + GPA queries
CREATE INDEX idx_students_dept_gpa ON students (department_id, gpa DESC);`,
    },
    {
      id: B.ch16To18Heading,
      type: 'heading',
      title: 'Chapters 16, 17 & 18: Transactions (ACID), Relationships & Normalization',
    },
    {
      id: B.ch16To18Guide,
      type: 'explanation',
      title: '16.1–18.3 ACID Guarantees, 1:1 / 1:N / M:N Modeling & 1NF–3NF',
      content: `### Chapter 16: Transactions & ACID Properties
A **Transaction** wraps multiple SQL statements into a single atomic unit (\`BEGIN\`, \`COMMIT\` to save, \`ROLLBACK\` to undo on error):
- **A — Atomicity:** All-or-nothing execution (e.g., debit Account A AND credit Account B).
- **C — Consistency:** Database moves only from one valid constraint-safe state to another.
- **I — Isolation:** Concurrent transactions do not corrupt each other's in-flight state.
- **D — Durability:** Once \`COMMIT\` finishes, changes survive power loss or crashes.

### Chapter 17: Three Relational Cardinalities
- **1:1 (One-to-One):** One \`users\` row maps to one \`user_profiles\` row (FK with \`UNIQUE\`).
- **1:N (One-to-Many):** One \`departments\` row owns many \`students\` rows (FK on the N side).
- **M:N (Many-to-Many):** Many \`students\` enroll in many \`courses\` → resolved using a **Junction / Pivot Table** (\`enrollments\`) containing \`(student_id, course_id)\`!

### Chapter 18: Normalization (1NF, 2NF, 3NF)
- **1NF (First Normal Form):** Every cell holds **atomic** single values—no comma-separated lists like \`'Math, SQL'\` in one column, and every table has a PK.
- **2NF (Second Normal Form):** Satisfies 1NF + no **partial dependencies** (non-key columns must depend on the *entire* composite PK, not half of it).
- **3NF (Third Normal Form):** Satisfies 2NF + no **transitive dependencies** (non-key columns depend *only* on the PK, e.g., move \`dept_building\` out of \`students\` into \`departments\`).`,
    },
    {
      id: B.ch16To18Code,
      type: 'code',
      language: 'sql',
      title: 'Chapters 16–18 Example: Atomic Bank Transfer & Normalized M:N Junction Schema',
      content: `-- Ch 16: Atomic Transaction
START TRANSACTION;
UPDATE accounts SET balance = balance - 250.00 WHERE id = 101 AND balance >= 250.00;
UPDATE accounts SET balance = balance + 250.00 WHERE id = 202;
COMMIT; -- Or ROLLBACK; if balance check failed

-- Ch 17 & 18: Normalized M:N Junction Table (3NF)
CREATE TABLE enrollments (
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  enrolled_on DATE NOT NULL DEFAULT (CURRENT_DATE),
  grade DECIMAL(4, 2),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);`,
    },
    {
      id: B.ch19And20Heading,
      type: 'heading',
      title: 'Chapters 19 & 20: Database Security (SQL Injection / PDO) & Execution Order',
    },
    {
      id: B.ch19Warning,
      type: 'warning',
      title: 'Chapter 19: Never Concatenate User Input Into SQL Queries',
      content: `Concatenating raw input like \`"SELECT * FROM users WHERE email = '$email'"\` lets an attacker submit \`' OR '1'='1\` or \`'; DROP TABLE students; --\` to bypass login or destroy tables (**SQL Injection**).
Always combine three defenses:
1. **Prepared Statements / Parameterized Queries** (separates SQL structure from user data values).
2. **Least Privilege DB Accounts** (app web user gets \`SELECT, INSERT, UPDATE, DELETE\`—never \`DROP\` or \`SUPER\` privileges).
3. **Strict Input Validation & Output Escaping** (\`htmlspecialchars()\` when rendering database text back into HTML).`,
    },
    {
      id: B.ch19PdoCode,
      type: 'code',
      language: 'php',
      title: 'Chapter 19 Example: Safe PHP PDO Prepared Statement Defense',
      content: `<?php
declare(strict_types=1);

$pdo = new PDO(
    'mysql:host=127.0.0.1;dbname=school_db;charset=utf8mb4',
    'app_user',
    $dbPassword,
    [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]
);

$stmt = $pdo->prepare('SELECT id, full_name, gpa FROM students WHERE major = :major AND gpa >= :min_gpa');
$stmt->execute([
    ':major'   => $_GET['major'] ?? 'IT',
    ':min_gpa' => (float) ($_GET['min_gpa'] ?? 3.0),
]);
$students = $stmt->fetchAll();`,
    },
    {
      id: B.ch20ExecutionOrder,
      type: 'explanation',
      title: 'Chapter 20: Logical Query Execution Order (How SQL Engines Actually Think)',
      content: `Although we **write** \`SELECT\` first, the database engine **executes** clauses in this strict logical sequence:

| Step | Clause | What Happens |
|---|---|---|
| **1** | \`FROM\` & \`JOIN\` | Loads base tables and combines rows via \`ON\` |
| **2** | \`WHERE\` | Discards individual rows failing predicates |
| **3** | \`GROUP BY\` | Buckets surviving rows into distinct groups |
| **4** | \`HAVING\` | Discards whole groups failing aggregate conditions |
| **5** | \`SELECT\` | Computes expressions, aggregates, and column aliases |
| **6** | \`DISTINCT\` | Removes duplicate output rows |
| **7** | \`ORDER BY\` | Sorts the final result rows (can see \`SELECT\` aliases!) |
| **8** | \`LIMIT\` / \`OFFSET\` | Slices the final page window |

**Key Insight:** Because Step 2 (\`WHERE\`) runs *before* Step 5 (\`SELECT\`), a \`SELECT\` alias like \`AS annual_pay\` cannot be referenced inside \`WHERE\`, whereas Step 7 (\`ORDER BY\`) *can* use \`ORDER BY annual_pay DESC\`.`,
    },
    {
      id: B.ch21Heading,
      type: 'heading',
      title: 'Chapter 21: Real-World Relational Project — school_db',
    },
    {
      id: B.ch21ProjectCode,
      type: 'code',
      language: 'sql',
      title: 'Chapter 21 Project: school_db Multi-Table Schema, Seed Data & Analytical Reports',
      content: `-- Complete school_db setup & reporting queries
CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  dept_name TEXT NOT NULL UNIQUE
);

CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL,
  department_id INTEGER NOT NULL REFERENCES departments(id),
  gpa REAL CHECK (gpa BETWEEN 0.0 AND 4.0)
);

CREATE TABLE courses (
  id INTEGER PRIMARY KEY,
  course_code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  credits INTEGER NOT NULL
);

CREATE TABLE enrollments (
  student_id INTEGER NOT NULL REFERENCES students(id),
  course_id INTEGER NOT NULL REFERENCES courses(id),
  semester TEXT NOT NULL,
  score INTEGER CHECK (score BETWEEN 0 AND 100),
  PRIMARY KEY (student_id, course_id, semester)
);

-- Report 1: Student transcript summary with department & average score
SELECT
  s.full_name,
  d.dept_name,
  COUNT(e.course_id) AS courses_taken,
  COALESCE(ROUND(AVG(e.score), 1), 0) AS avg_score
FROM students s
INNER JOIN departments d ON d.id = s.department_id
LEFT JOIN enrollments e ON e.student_id = s.id
GROUP BY s.id, s.full_name, d.dept_name
ORDER BY avg_score DESC, s.full_name ASC;`,
    },
    {
      id: B.ch22Heading,
      type: 'heading',
      title: 'Chapter 22: 10 Practical Exercises on employees (+ Solutions)',
    },
    {
      id: B.ch22Exercises,
      type: 'explanation',
      title: '22.1 Practice Prompt Set Using employees(id, full_name, department, salary, hire_date, manager_id, email)',
      content: `Test yourself on the 10 progressively challenging tasks below before checking the reference solutions right underneath:
1. List \`full_name\`, \`department\`, and \`salary\` for all \`IT\` staff sorted by \`salary DESC\`.
2. Find all employees earning \`BETWEEN 1200 AND 2200\`.
3. Find employees whose name starts with \`'S'\` (\`LIKE 'S%'\`).
4. Find employees missing an email address (\`email IS NULL\`).
5. Display top **3** highest-paid employees (Page 1, size 3) and Page 2 (\`LIMIT 3 OFFSET 3\`).
6. Compute company-wide headcount, total payroll, average salary, highest salary, and lowest salary.
7. Group by \`department\` and show only departments with at least **2** employees and \`AVG(salary) >= 1500\`.
8. Classify every employee into \`Senior\` (\`>= 2000\`), \`Mid\` (\`>= 1200\`), or \`Junior\` using \`CASE\`.
9. Display each employee alongside their manager's name using a \`SELF JOIN\`.
10. Find all employees earning strictly more than the company's overall average salary using a subquery.`,
    },
    {
      id: B.ch22SolutionsCode,
      type: 'code',
      language: 'sql',
      title: '22.2 Reference Solutions (Exercises 1–10)',
      content: `-- 1
SELECT full_name, department, salary FROM employees WHERE department = 'IT' ORDER BY salary DESC;
-- 2
SELECT full_name, salary FROM employees WHERE salary BETWEEN 1200 AND 2200;
-- 3
SELECT id, full_name FROM employees WHERE full_name LIKE 'S%';
-- 4
SELECT id, full_name FROM employees WHERE email IS NULL;
-- 5
SELECT full_name, salary FROM employees ORDER BY salary DESC LIMIT 3 OFFSET 3;
-- 6
SELECT COUNT(*) AS headcount, SUM(salary) AS payroll, ROUND(AVG(salary), 2) AS avg_sal, MAX(salary) AS max_sal, MIN(salary) AS min_sal FROM employees;
-- 7
SELECT department, COUNT(*) AS staff_cnt, ROUND(AVG(salary), 2) AS avg_sal FROM employees GROUP BY department HAVING COUNT(*) >= 2 AND AVG(salary) >= 1500;
-- 8
SELECT full_name, CASE WHEN salary >= 2000 THEN 'Senior' WHEN salary >= 1200 THEN 'Mid' ELSE 'Junior' END AS level FROM employees;
-- 9
SELECT e.full_name AS employee, COALESCE(m.full_name, 'Top Executive') AS manager FROM employees e LEFT JOIN employees m ON e.manager_id = m.id;
-- 10
SELECT full_name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees) ORDER BY salary DESC;`,
    },
    {
      id: B.ch23Heading,
      type: 'heading',
      title: 'Chapter 23: Essential SQL Tools, Clients & Practice Platforms',
    },
    {
      id: B.ch23ToolsGuide,
      type: 'explanation',
      title: '23.1 Industry Database Clients & Interactive SQL Websites',
      content: `### Desktop & Web Administration Tools
- **DBeaver** — Universal cross-platform SQL IDE supporting MySQL, PostgreSQL, SQLite, SQL Server, and ER diagrams.
- **MySQL Workbench / phpMyAdmin** — Official GUI and browser administration suite for MySQL/MariaDB.
- **pgAdmin** — Full-featured PostgreSQL query console, EXPLAIN visualizer, and role manager.
- **SQLite CLI / DB Browser for SQLite** — Zero-config local relational databases for prototypes and testing.

### Recommended SQL Practice Websites
- **SQLBolt** & **SQLZoo** — Interactive step-by-step query challenges right in the browser.
- **LeetCode Database** & **HackerRank SQL** — Real technical interview problems covering Joins, Subqueries, and Aggregation.
- **PostgreSQL & MySQL Official Docs** — Authoritative references for functions, constraints, and indexing internals.`,
    },
    {
      id: B.exercise,
      type: 'exercise',
      title: 'Interactive SQL Lab: Multi-Table Department Analytics',
      language: 'sql',
      content:
        'Run this live SQL script on the SQLite 3 engine to create `departments` & `employees`, join them, group by department, filter groups with `HAVING COUNT(e.id) >= 2`, and output `dept_name`, `staff_count`, and `avg_salary`.',
      starterCode: `CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  dept_name TEXT NOT NULL
);

CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL,
  dept_id INTEGER NOT NULL REFERENCES departments(id),
  salary INTEGER NOT NULL
);

INSERT INTO departments (id, dept_name) VALUES
  (1, 'Engineering'),
  (2, 'Design'),
  (3, 'Finance');

INSERT INTO employees (id, full_name, dept_id, salary) VALUES
  (1, 'Sokha', 1, 1800),
  (2, 'Dara', 1, 2200),
  (3, 'Vanna', 2, 1400),
  (4, 'Nita', 3, 1600),
  (5, 'Bopha', 1, 2000);

SELECT
  d.dept_name,
  COUNT(e.id) AS staff_count,
  CAST(AVG(e.salary) AS INTEGER) AS avg_salary
FROM departments d
INNER JOIN employees e ON e.dept_id = d.id
GROUP BY d.id, d.dept_name
HAVING COUNT(e.id) >= 2
ORDER BY avg_salary DESC;`,
      expectedOutput: 'dept_name | staff_count | avg_salary\nEngineering | 3 | 2000',
    },
    {
      id: B.quiz,
      type: 'quiz',
      title: 'SQL Core Principles Knowledge Check',
      questions: [
        {
          question: 'Which clause filters aggregated groups AFTER GROUP BY runs?',
          options: ['HAVING', 'WHERE', 'ORDER BY', 'DISTINCT'],
          correctIndex: 0,
          explanation: 'WHERE filters individual rows before grouping; HAVING filters summary groups after GROUP BY.',
        },
        {
          question: 'In SQL logical query execution order, which clause executes FIRST?',
          options: ['FROM / JOIN', 'SELECT', 'WHERE', 'ORDER BY'],
          correctIndex: 0,
          explanation: 'SQL loads tables in FROM/JOIN first, then WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, and LIMIT/OFFSET.',
        },
        {
          question: 'How should a Many-to-Many (M:N) relationship between students and courses be modeled?',
          options: [
            'Create an enrollments junction table with foreign keys to both tables',
            'Store comma-separated course IDs inside one students column',
            'Duplicate every student row for each course inside departments',
            'Remove all Primary Keys from both tables',
          ],
          correctIndex: 0,
          explanation: 'A junction (pivot) table satisfies 1NF–3NF and cleanly connects students and courses.',
        },
        {
          question: 'Which SQL check correctly finds rows where the email column is empty?',
          options: ['WHERE email IS NULL', 'WHERE email = NULL', 'WHERE email == NULL', 'WHERE email != ""'],
          correctIndex: 0,
          explanation: 'NULL represents unknown/missing state, so comparisons with = NULL always fail; always use IS NULL or IS NOT NULL.',
        },
        {
          question: 'What is the strongest defense against SQL Injection in backend PHP/SQL apps?',
          options: [
            'Parameterized queries / PDO Prepared Statements',
            'Building SQL strings with double quotes',
            'Hiding errors with @mysqli_query',
            'Validating only in frontend HTML attributes',
          ],
          correctIndex: 0,
          explanation: 'Prepared Statements separate SQL syntax from user parameters so input cannot alter query logic.',
        },
      ],
    },
    {
      id: B.ch24SummaryPlan,
      type: 'info',
      title: 'Chapter 24: 20-Topic Summary Table, 14-Day Study Plan & Career Pathways',
      content: `### 24.1 20-Topic Mastery Checklist
| # | Topic | Key Syntax / Concept | # | Topic | Key Syntax / Concept |
|---|---|---|---|---|---|
| 1 | DB & RDBMS | Tables, Rows, Columns | 11 | Constraints | \`NOT NULL\`, \`UNIQUE\`, \`CHECK\`, \`DEFAULT\` |
| 2 | Keys | \`PRIMARY KEY\`, \`FOREIGN KEY\` | 12 | Built-in Funcs | \`UPPER\`, \`ROUND\`, \`DATEDIFF\`, \`COALESCE\` |
| 3 | Data Types | \`INT\`, \`DECIMAL\`, \`VARCHAR\`, \`DATE\` | 13 | Subqueries | Scalar, \`IN\`, \`EXISTS\` / \`NOT EXISTS\` |
| 4 | DDL / DML / DQL | \`CREATE\`, \`INSERT\`, \`UPDATE\`, \`SELECT\` | 14 | Views | \`CREATE VIEW\` virtual layer |
| 5 | DCL / TCL | \`GRANT\`, \`BEGIN\`, \`COMMIT\`, \`ROLLBACK\` | 15 | Indexes | B-Tree \`CREATE INDEX\` speedup |
| 6 | Filtering | \`WHERE\`, \`BETWEEN\`, \`IN\`, \`LIKE\`, \`IS NULL\` | 16 | Transactions | **ACID** guarantees |
| 7 | Sorting & Paging | \`ORDER BY\`, \`LIMIT\`, \`OFFSET\` | 17 | Relationships | \`1:1\`, \`1:N\`, \`M:N\` Junction Table |
| 8 | Aggregates | \`COUNT\`, \`SUM\`, \`AVG\`, \`MAX\`, \`MIN\` | 18 | Normalization | **1NF**, **2NF**, **3NF** |
| 9 | Grouping | \`GROUP BY\` & \`HAVING\` vs \`WHERE\` | 19 | Security | SQL Injection & PDO Prepared Statements |
| 10 | Joins | \`INNER\`, \`LEFT\`, \`RIGHT\`, \`FULL\`, \`CROSS\`, \`SELF\` | 20 | Execution Order | \`FROM -> WHERE -> GROUP -> HAVING -> SELECT -> ORDER -> LIMIT\` |

### 24.2 14-Day SQL Study Plan
- **Days 1–3:** Chapters 1–5 (RDBMS, Keys, Data Types, DDL/DML, \`SELECT\` & \`WHERE\`).
- **Days 4–6:** Chapters 6–10 (\`ORDER BY\`, \`LIMIT/OFFSET\`, Aggregates, \`GROUP BY/HAVING\`, all 6 \`JOIN\`s).
- **Days 7–9:** Chapters 11–15 (Constraints, Built-in Functions, Subqueries, Views, Indexes).
- **Days 10–12:** Chapters 16–20 (ACID Transactions, 1:1/1:N/M:N, 1NF–3NF, PDO Security, Execution Order).
- **Days 13–14:** Chapters 21–23 (Build \`school_db\` end-to-end + solve all 10 \`employees\` exercises cleanly).

### 24.3 Career Pathways
Mastering relational SQL directly powers careers as a **Backend Developer** (PHP/Node/Python/Java), **Data Analyst / BI Engineer**, **Database Administrator (DBA)**, and **Full-Stack Software Engineer**.`,
    },
  ],
};

export const SQL_CORE_LESSON_KH = {
  title: 'គោលការណ៍ស្នូលនៃ SQL (កម្មវិធីសិក្សា ២៤ ជំពូកពេញលេញ)',
  description:
    'ស្វែងយល់ពីប្រព័ន្ធទិន្នន័យ Relational និងភាសា SQL ទាំង ២៤ ជំពូក៖ DBMS, PK/FK, ប្រភេទទិន្នន័យ, DDL/DML/DQL/DCL/TCL, ការច្រោះទិន្នន័យ, ORDER BY, Pagination, Aggregates, GROUP BY/HAVING, JOIN ទាំង ៦, Constraints, Functions, Subqueries, Views, Indexes, Transactions (ACID), Normalization (1NF–3NF), សុវត្ថិភាព PDO, លំដាប់ប្រតិបត្តិការ Query, គម្រោង school_db និងលំហាត់ employees ទាំង ១០។',
  objectives: [
    'ពន្យល់ពី Database, DBMS/RDBMS, តារាង, ជួរដេក, កូឡោន, Primary Key និង Foreign Key',
    'ជ្រើសរើសប្រភេទទិន្នន័យ (Data Types) និងការពារភាពត្រឹមត្រូវដោយ Constraints (NOT NULL, UNIQUE, CHECK, FK)',
    'បែងចែកភាពខុសគ្នារវាងពាក្យបញ្ជា DDL, DML, DQL, DCL និង TCL បានយ៉ាងច្បាស់',
    'ទាញ ច្រោះ តម្រៀប និងបែងចែកទំព័រទិន្នន័យដោយ SELECT, DISTINCT, WHERE, ORDER BY, LIMIT និង OFFSET',
    'សរុបទិន្នន័យជាក្រុមដោយ COUNT, SUM, AVG, MAX, MIN, GROUP BY និង HAVING ទល់នឹង WHERE',
    'ភ្ជាប់ទិន្នន័យច្រើនតារាងដោយ INNER, LEFT, RIGHT, FULL OUTER, CROSS និង SELF JOIN',
    'ប្រើប្រាស់ Subqueries (IN, EXISTS), Views, Indexes និង ACID Transactions (BEGIN, COMMIT, ROLLBACK)',
    'រចនាទំនាក់ទំនង 1:1, 1:N, M:N និងធ្វើ Normalization កម្រិត 1NF, 2NF និង 3NF',
    'ការពារការវាយប្រហារ SQL Injection ដោយប្រើ PHP PDO Prepared Statements',
    'យល់ពីលំដាប់ប្រតិបត្តិការឡូជីខលនៃ SQL (FROM/JOIN រហូតដល់ LIMIT/OFFSET)',
  ],
  commonMistakes: [
    'ប្រើ UPDATE ឬ DELETE ដោយភ្លេចលក្ខខណ្ឌ WHERE ដែលធ្វើអោយកែប្រែ ឬលុបទិន្នន័យទាំងអស់ក្នុងតារាង',
    'ប្រៀបធៀបតម្លៃទទេ NULL ដោយប្រើ = NULL ឬ != NULL ជំនួសអោយ IS NULL និង IS NOT NULL',
    'យក WHERE ទៅច្រោះលទ្ធផល Aggregate ដូចជា COUNT(*) ឬ AVG(salary) ជំនួសអោយ HAVING',
    'សរសេរ JOIN ដោយគ្មានលក្ខខណ្ឌ ON ត្រឹមត្រូវ ដែលបណ្តាលអោយផ្ទុះចំនួនជួរដេក (Cartesian Product)',
    'ហៅឈ្មោះ Alias ពី SELECT មកប្រើក្នុង WHERE មុនពេល SELECT ត្រូវបានដំណើរការ',
    'តភ្ជាប់អថេរ User Input ផ្ទាល់ចូលក្នុង String SQL ជំនួសអោយ Prepared Statements',
  ],
  summary:
    'កម្មវិធីសិក្សា SQL ទាំង ២៤ ជំពូកនេះបង្រៀនចាប់ពីគ្រឹះរចនាសម្ព័ន្ធ Relational (PK/FK, Data Types, DDL/DML/DQL) រហូតដល់ JOINs, ការវិភាគ (GROUP BY/HAVING), Views, Indexes, ACID Transactions, Normalization 1NF–3NF, សុវត្ថិភាព PDO, គម្រោង school_db និងលំហាត់ employees ទាំង ១០។',
  blocks: {
    [B.overview]: {
      title: 'ផែនទីកម្មវិធីសិក្សាគោលការណ៍ស្នូលនៃ SQL (ជំពូកទី១–២៤)',
      content: `- **ខ្លឹមសារទាំង ២៤ ជំពូក៖** សេចក្តីផ្តើម DBMS, រចនាសម្ព័ន្ធ PK/FK, Data Types, DDL/DML/DQL/DCL/TCL, ការច្រោះទិន្នន័យ, ការតម្រៀប និង Pagination, Aggregates & \`GROUP BY\`/\`HAVING\`, \`JOIN\` ទាំង ៦ ប្រភេទ, Constraints, Functions & \`COALESCE\`, Subqueries, Views, Indexes, ACID Transactions, ទំនាក់ទំនង 1:1 / 1:N / M:N & 1NF–3NF, សុវត្ថិភាព SQL Injection & PDO, លំដាប់ប្រតិបត្តិការ Query, គម្រោង \`school_db\`, លំហាត់ \`employees\` ទាំង ១០ + ចម្លើយ, ឧបករណ៍សំខាន់ៗ, តារាងសង្ខេប ២០ ចំណុច និងផែនការសិក្សា ១៤ ថ្ងៃ។
- **បរិស្ថានអនុវត្តផ្ទាល់៖** លោកអ្នកអាចដំណើរការកូដ SQL (\`CREATE\`, \`INSERT\`, \`JOIN\`, \`GROUP BY\`, \`HAVING\`) ផ្ទាល់នៅចុងមេរៀននេះ។`,
    },
    [B.ch1Heading]: {
      title: 'ជំពូកទី១៖ សេចក្ដីផ្ដើមអំពី SQL, Database និង DBMS',
    },
    [B.ch1Guide]: {
      title: '១.១–១.៣ តើ SQL ជាអ្វី? រចនាសម្ព័ន្ធ Database និងប្រព័ន្ធ RDBMS',
      content: `### ១.១ តើ SQL ជាអ្វី?
**SQL (Structured Query Language)** គឺជាភាសាស្តង់ដារសម្រាប់គ្រប់គ្រង និងធ្វើការជាមួយទិន្នន័យនៅក្នុងប្រព័ន្ធគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ (**Database Management System ឬ DBMS**)។ SQL ត្រូវបានប្រើប្រាស់ដើម្បី៖
1. បង្កើត Database (\`CREATE DATABASE\`)។
2. បង្កើតតារាង (\`CREATE TABLE\`)។
3. បញ្ចូលទិន្នន័យ (\`INSERT INTO\`)។
4. អាន និងស្វែងរកទិន្នន័យ (\`SELECT\`)។
5. កែប្រែទិន្នន័យ (\`UPDATE\`)។
6. លុបទិន្នន័យ (\`DELETE\`)។
7. ភ្ជាប់ទិន្នន័យពីតារាងច្រើន (\`JOIN\`)។
8. កំណត់សិទ្ធិអ្នកប្រើប្រាស់ (\`GRANT\` / \`REVOKE\`)។
9. គ្រប់គ្រងប្រតិបត្តិការទិន្នន័យដោយសុវត្ថិភាព (\`BEGIN\`, \`COMMIT\`, \`ROLLBACK\`)។

### ១.២ Database vs Table vs Row vs Column
| គំនិត | តួនាទី | ឧទាហរណ៍ |
|---|---|---|
| **Database** | ឃ្លាំងផ្ទុកតារាងទិន្នន័យទាំងមូល | \`school_db\` |
| **Table (តារាង)** | បណ្តុំទិន្នន័យតាមប្រធានបទមួយ | \`students\`, \`courses\` |
| **Row (Record / ជួរដេក)** | ទិន្នន័យពេញលេញរបស់ធាតុឬមនុស្សម្នាក់ | \`(1, 'Sokha', 'IT', 3.85)\` |
| **Column (Field / កូឡោន)** | លក្ខណៈសម្បត្តិជាក់លាក់នីមួយៗ | \`full_name\`, \`gpa\` |

### ១.៣ DBMS និង RDBMS ពេញនិយម
- **DBMS** ជួយរក្សាទុក ស្វែងរក ការពារសុវត្ថិភាព និងគ្រប់គ្រងទិន្នន័យដោយស្វ័យប្រវត្តិ។
- **RDBMS (Relational DBMS)** ផ្ទុកទិន្នន័យជាតារាងដែលភ្ជាប់គ្នាដោយ Key ដូចជា៖ **MySQL**, **PostgreSQL**, **SQLite**, **Microsoft SQL Server** និង **Oracle Database**។`,
    },
    [B.ch2Heading]: {
      title: 'ជំពូកទី២៖ រចនាសម្ព័ន្ធ Relational, Primary Key និង Foreign Key',
    },
    [B.ch2Guide]: {
      title: '២.១–២.៣ សោសម្រាប់ភ្ជាប់តារាងទិន្នន័យ',
      content: `### ២.១ Primary Key (PK)
**Primary Key** គឺជាកូឡោនសម្រាប់សម្គាល់ជួរដេកនីមួយៗដោយមិនអោយជាន់គ្នា៖
- តម្លៃមិនអាចស្ទួនគ្នាបានទេ (**UNIQUE**)។
- តម្លៃមិនអាចទទេបានទេ (**NOT NULL**)។
- តារាងមួយមាន Primary Key តែមួយគត់ (ឧទាហរណ៍ \`id\`)។

### ២.២ Foreign Key (FK)
**Foreign Key** គឺជាកូឡោនក្នុងតារាងកូនដែលភ្ជាប់ទៅកាន់ Primary Key នៃតារាងមេ ដើម្បីធានា **Referential Integrity** (មិនអោយបញ្ចូលសិស្សចូលដេប៉ាតឺម៉ង់ដែលគ្មានពិតប្រាកដ)។

### ២.៣ Composite Key និង Candidate Key
- **Candidate Key៖** កូឡោនណាដែលអាចសម្គាល់ជួរដេកដោយមិនជាន់គ្នា (ដូចជា \`email\`, \`national_id\`)។
- **Composite Key៖** Primary Key ដែលផ្គុំពី ២ កូឡោនឡើងទៅ ពេញនិយមប្រើក្នុងតារាងភ្ជាប់ M:N ដូចជា \`(student_id, course_id)\`។`,
    },
    [B.ch2Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី២៖ ការភ្ជាប់តារាង departments (PK) និង students (FK)',
    },
    [B.ch3Heading]: {
      title: 'ជំពូកទី៣៖ ប្រភេទទិន្នន័យក្នុង SQL (SQL Data Types)',
    },
    [B.ch3Guide]: {
      title: '៣.១–៣.៤ ប្រភេទលេខ អក្សរ កាលបរិច្ឆេទ និង Boolean/JSON',
      content: `ការជ្រើសរើសប្រភេទទិន្នន័យអោយសមស្របជួយសន្សំទំហំផ្ទុក បង្កើនល្បឿន Index និងការពារទិន្នន័យខុសទម្រង់៖

| ក្រុម | ប្រភេទ SQL | ការប្រើប្រាស់ / ឧទាហរណ៍ |
|---|---|---|
| **លេខ (Numeric)** | \`INT\` / \`BIGINT\` | ចំនួនគត់ (\`age\`, \`id\`, ចំនួនរាប់ធំ) |
| **លេខទសភាគ** | \`DECIMAL(10, 2)\` | លុយ ឬ GPA ជាក់លាក់មិនលម្អៀង |
| **លេខទសភាគ** | \`FLOAT\` / \`DOUBLE\` | តម្លៃគណនាវិទ្យាសាស្ត្រប្រហែល |
| **អក្សរ (String)** | \`CHAR(n)\` | អក្សរប្រវែងថេរ (ឧ. លេខកូដប្រទេស \`CHAR(2)\` \`'KH'\`) |
| **អក្សរ** | \`VARCHAR(n)\` | អក្សរប្រវែងប្រែប្រួលអតិបរមា \`n\` (\`email\`, \`full_name\`) |
| **អក្សរវែង** | \`TEXT\` | អត្ថបទវែង ពណ៌នា ឬមេរៀន |
| **កាលបរិច្ឆេទ** | \`DATE\` | ថ្ងៃខែឆ្នាំ \`'2026-12-04'\` |
| **ពេលវេលា** | \`TIME\` | ម៉ោងនាទីវិនាទី \`'14:30:00'\` |
| **ថ្ងៃនិងម៉ោង** | \`DATETIME\` / \`TIMESTAMP\` | ថ្ងៃខែម៉ោងពេញលេញ (\`created_at\`) |
| **តក្កវិទ្យា និងផ្សេងៗ** | \`BOOLEAN\` | \`TRUE\` / \`FALSE\` (\`is_active\`) |
| **រចនាសម្ព័ន្ធ** | \`ENUM\`, \`JSON\`, \`BLOB\` | ជម្រើសកំណត់ ទិន្នន័យ JSON ឬឯកសារ Binary |`,
    },
    [B.ch4Heading]: {
      title: 'ជំពូកទី៤៖ ប្រភេទពាក្យបញ្ជា SQL (DDL, DML, DQL, DCL, TCL)',
    },
    [B.ch4Guide]: {
      title: '៤.១ ក្រុមពាក្យបញ្ជាទាំង ៥ និងភាពខុសគ្នា DELETE vs TRUNCATE vs DROP',
      content: `### ៤.១ ក្រុមពាក្យបញ្ជា SQL ទាំង ៥
| ក្រុម | ឈ្មោះពេញ | ពាក្យបញ្ជាស្នូល | តួនាទី |
|---|---|---|---|
| **DDL** | Data Definition Language | \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\` | បង្កើត កែ និងលុបរចនាសម្ព័ន្ធ Database / តារាង |
| **DML** | Data Manipulation Language | \`INSERT\`, \`UPDATE\`, \`DELETE\` | បញ្ចូល កែប្រែ និងលុបជួរដេកទិន្នន័យ |
| **DQL** | Data Query Language | \`SELECT\` | អាន និងវិភាគទិន្នន័យពីតារាង |
| **DCL** | Data Control Language | \`GRANT\`, \`REVOKE\` | ផ្តល់ ឬដកសិទ្ធិអ្នកប្រើប្រាស់ |
| **TCL** | Transaction Control Language | \`BEGIN\`, \`COMMIT\`, \`ROLLBACK\`, \`SAVEPOINT\` | អនុម័ត ឬត្រឡប់ក្រោយការផ្លាស់ប្តូរទិន្នន័យ |

### ៤.២ ប្រៀបធៀប DELETE vs TRUNCATE vs DROP
- \`DELETE FROM students WHERE id = 5;\` — លុបជួរដេកតាមលក្ខខណ្ឌ (DML) និងអាច \`ROLLBACK\` បាន។
- \`TRUNCATE TABLE students;\` — សម្អាតទិន្នន័យ **ទាំងអស់** យ៉ាងលឿនដោយរក្សារចនាសម្ព័ន្ធតារាងទុក (DDL)។
- \`DROP TABLE students;\` — លុបបាត់ទាំងទិន្នន័យ **និង** រចនាសម្ព័ន្ធតារាងទាំងមូល (DDL)។`,
    },
    [B.ch4Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៤៖ ពាក្យបញ្ជា DDL និង DML CRUD',
    },
    [B.ch5Heading]: {
      title: 'ជំពូកទី៥៖ ការទាញ និងច្រោះទិន្នន័យ (SELECT, DISTINCT, WHERE)',
    },
    [B.ch5Guide]: {
      title: '៥.១–៥.៥ ការប្រើ Operators សម្រាប់ស្វែងរកទិន្នន័យ',
      content: `### ៥.១ SELECT និង Column Aliases
- ជៀសវាងប្រើ \`SELECT *\` ក្នុងកម្មវិធីពិតប្រាកដ—គួរសរសេរឈ្មោះកូឡោនជាក់លាក់ (\`SELECT id, full_name AS student_name\`)។
- ប្រើ \`SELECT DISTINCT major\` ដើម្បីកាត់ចោលតម្លៃស្ទួនគ្នា។

### ៥.២ សញ្ញាប្រៀបធៀប និងតក្កវិទ្យាក្នុង WHERE
| ប្រភេទ | Operators | ឧទាហរណ៍ |
|---|---|---|
| **ប្រៀបធៀប** | \`=\`, \`!=\` ឬ \`<>\`, \`>\`, \`<\`, \`>=\`, \`<=\` | \`WHERE gpa >= 3.50\` |
| **តក្កវិទ្យា** | \`AND\`, \`OR\`, \`NOT\` | \`WHERE major = 'IT' AND gpa >= 3.0\` |
| **ចន្លោះតម្លៃ** | \`BETWEEN a AND b\` (រាប់ទាំងសងខាង) | \`WHERE age BETWEEN 18 AND 25\` |
| **ក្នុងបញ្ជី** | \`IN (...)\`, \`NOT IN (...)\` | \`WHERE major IN ('IT', 'CS', 'Data')\` |
| **ស្វែងរកទម្រង់** | \`LIKE\` (\`%\` ច្រើនតួ, \`_\` ១តួ) | \`WHERE full_name LIKE 'S%'\` |
| **ពិនិត្យទទេ** | \`IS NULL\`, \`IS NOT NULL\` | \`WHERE graduated_at IS NULL\` (កុំប្រើ \`= NULL\`) |`,
    },
    [B.ch5Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៥៖ ការច្រោះទិន្នន័យសិស្សជាមួយ WHERE, BETWEEN, IN, LIKE និង IS NULL',
    },
    [B.ch6And7Heading]: {
      title: 'ជំពូកទី៦ និងទី៧៖ ការតម្រៀប (ORDER BY) និងការបែងចែកទំព័រ (LIMIT, OFFSET)',
    },
    [B.ch6And7Guide]: {
      title: '៦.១–៧.២ ការតម្រៀបច្រើនកូឡោន និងរូបមន្ត Pagination',
      content: `### ជំពូកទី៦៖ ORDER BY (ការតម្រៀបលទ្ធផល)
- \`ASC\` តម្រៀបពីតូចទៅធំ ឬ A → Z (លំនាំដើម)។
- \`DESC\` តម្រៀបពីធំទៅតូច ឬ Z → A។
- **តម្រៀបច្រើនកូឡោន៖** \`ORDER BY major ASC, gpa DESC\` តម្រៀបជំនាញតាមអក្ខរក្រមជាមុន រួចតម្រៀបពិន្ទុ GPA ខ្ពស់បំផុតក្នុងជំនាញនីមួយៗ។

### ជំពូកទី៧៖ LIMIT, OFFSET និង API Pagination
- \`LIMIT N\` កំណត់ចំនួនជួរដេកអតិបរមាដែលបង្ហាញ។
- \`OFFSET M\` រំលង \`M\` ជួរដេកដំបូង។
- **រូបមន្តបែងចែកទំព័រ៖** សម្រាប់ទំព័រ \`page\` (រាប់ពី ១) និងទំហំ \`pageSize\`៖
  \`OFFSET = (page - 1) * pageSize\`
  ឧទាហរណ៍ (\`pageSize = 10\`)៖ ទំព័រ ១ → \`LIMIT 10 OFFSET 0\`, ទំព័រ ២ → \`LIMIT 10 OFFSET 10\`។`,
    },
    [B.ch6And7Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៦–៧៖ ការតម្រៀបចំណាត់ថ្នាក់ និងទំព័រទី២',
    },
    [B.ch8And9Heading]: {
      title: 'ជំពូកទី៨ និងទី៩៖ អនុគមន៍សរុប (Aggregates), GROUP BY និង HAVING',
    },
    [B.ch8And9Guide]: {
      title: '៨.១–៩.៣ ការបូកសរុបទិន្នន័យ និងភាពខុសគ្នា WHERE vs HAVING',
      content: `### ជំពូកទី៨៖ អនុគមន៍ Aggregate ទាំង ៥
- \`COUNT(*)\` — រាប់ជួរដេកទាំងអស់ក្នុងក្រុម។
- \`COUNT(col)\` — រាប់តែជួរដេកដែល \`col\` **មិនមែន NULL**។
- \`SUM(col)\` — ផលបូកសរុប (រំលង NULL)។
- \`AVG(col)\` — មធ្យមភាគ (រំលង NULL)។
- \`MAX(col)\` / \`MIN(col)\` — តម្លៃធំបំផុត និងតូចបំផុត។

### ជំពូកទី៩៖ GROUP BY និង HAVING vs WHERE
\`GROUP BY\` ប្រមូលជួរដេកដែលមានតម្លៃដូចគ្នាមកសរុបជាក្រុម។

| ចំណុចប្រៀបធៀប | \`WHERE\` | \`HAVING\` |
|---|---|---|
| **ពេលដំណើរការ** | ច្រោះ **មុន** \`GROUP BY\` (តាមជួរដេកនីមួយៗ) | ច្រោះ **ក្រោយ** \`GROUP BY\` (តាមក្រុមដែលសរុបរួច) |
| **ប្រើជាមួយ COUNT/AVG?** | មិនបានទេ (\`WHERE COUNT(*) > 2\` នឹង Error!) | បាន (\`HAVING COUNT(*) > 2\`) |
| **គោលការណ៍ល្បឿន** | ច្រោះជួរដេកមិនចាំបាច់អោយអស់ជាមុនដោយ \`WHERE\` | ប្រើ \`HAVING\` សម្រាប់លក្ខខណ្ឌលើក្រុមតែប៉ុណ្ណោះ |`,
    },
    [B.ch8And9Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៨–៩៖ ការសរុបប្រាក់ខែតាមដេប៉ាតឺម៉ង់ជាមួយ WHERE + GROUP BY + HAVING',
    },
    [B.ch10Heading]: {
      title: 'ជំពូកទី១០៖ ការភ្ជាប់តារាង SQL Joins (INNER, LEFT, RIGHT, FULL, CROSS, SELF)',
    },
    [B.ch10Guide]: {
      title: '១០.១–១០.៦ តារាងប្រៀបធៀប JOIN ទាំង ៦ ប្រភេទ',
      content: `ប្រព័ន្ធ Database បំបែកទិន្នន័យជាតារាងច្រើនដើម្បីកុំអោយស្ទួនគ្នា រួចប្រើ \`JOIN ... ON\` ដើម្បីផ្គុំមកវិញ៖

| ប្រភេទ Join | លទ្ធផលជួរដេកដែលទាញបាន | ការប្រើប្រាស់ជាក់ស្ដែង |
|---|---|---|
| \`INNER JOIN\` | ទាញយកតែជួរដេកដែលមានគូត្រូវគ្នាទាំងសងខាង | ការបញ្ជាទិញដែលមានអតិថិជនត្រឹមត្រូវ |
| \`LEFT JOIN\` | យកតារាងខាងឆ្វេង **ទាំងអស់** + គូខាងស្តាំ (\`NULL\` បើគ្មាន) | រកសិស្សទាំងអស់ ឬរកតារាងទំនេរតាម \`WHERE r.id IS NULL\` |
| \`RIGHT JOIN\` | យកតារាងខាងស្តាំ **ទាំងអស់** + គូខាងឆ្វេង (\`NULL\` បើគ្មាន) | បង្ហាញគ្រប់ដេប៉ាតឺម៉ង់រួមទាំងផ្នែកគ្មានសិស្ស |
| \`FULL OUTER JOIN\` | យក **ទាំងអស់** ពីតារាងទាំងពីរ (\`NULL\` កន្លែងគ្មានគូ) | ផ្ទៀងផ្ទាត់ទិន្នន័យទ្វេទិស (MySQL ប្រើ \`LEFT UNION RIGHT\`) |
| \`CROSS JOIN\` | ផ្គូផ្គងគ្រប់ជួរឆ្វេងជាមួយគ្រប់ជួរស្តាំ (\`M x N\`) | បង្កើតបន្សំទំហំ x ពណ៌ផលិតផល |
| \`SELF JOIN\` | ភ្ជាប់តារាងមួយទៅនឹង **ខ្លួនឯង** ដោយប្រើ Alias ២ | បុគ្គលិក និងប្រធានគ្រប់គ្រង (\`e.manager_id = m.id\`) |`,
    },
    [B.ch10Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១០៖ INNER, LEFT (រកគ្មានគូ) និង SELF JOIN',
    },
    [B.ch11Heading]: {
      title: 'ជំពូកទី១១៖ វិធានការពារភាពត្រឹមត្រូវនៃទិន្នន័យ (Constraints)',
    },
    [B.ch11Guide]: {
      title: '១១.១–១១.៧ ការដាក់កំហិតនៅកម្រិតតារាង Database',
      content: `Database ការពារទិន្នន័យមិនអោយខូចដោយប្រើ Constraints ផ្ទាល់លើតារាង៖
- \`NOT NULL\` — ហាមមិនអោយទុកចន្លោះទទេ។
- \`UNIQUE\` — ហាមមិនអោយមានតម្លៃស្ទួនគ្នា (ដូចជា \`email\`)។
- \`PRIMARY KEY\` — បូកបញ្ចូលគ្នារវាង \`NOT NULL + UNIQUE\`។
- \`FOREIGN KEY\` — ភ្ជាប់សោទៅតារាងមេ ជាមួយជម្រើសពេលលុប៖
  - \`ON DELETE CASCADE\`: លុបមេ លុបកូនស្វ័យប្រវត្តិ។
  - \`ON DELETE SET NULL\`: លុបមេ ប្តូរតម្លៃ FK កូនទៅជា \`NULL\`។
  - \`ON DELETE RESTRICT\`: ហាមមិនអោយលុបមេ ដរាបណានៅមានកូនភ្ជាប់។
- \`CHECK (លក្ខខណ្ឌ)\` — ផ្ទៀងផ្ទាត់តម្លៃ (ឧ. \`CHECK (gpa BETWEEN 0.0 AND 4.0)\`, \`CHECK (salary > 0)\`)។
- \`DEFAULT តម្លៃ\` — បំពេញតម្លៃស្វ័យប្រវត្តិពេលមិនបានបញ្ចូល (ឧ. \`DEFAULT CURRENT_TIMESTAMP\`)។
- \`AUTO_INCREMENT\` (MySQL) / \`SERIAL\` (PostgreSQL) — បង្កើនលេខ ID ស្វ័យប្រវត្តិ។`,
    },
    [B.ch12Heading]: {
      title: 'ជំពូកទី១២៖ អនុគមន៍ស្តង់ដារក្នុង SQL (String, Numeric, Date & COALESCE)',
    },
    [B.ch12Guide]: {
      title: '១២.១–១២.៤ ការកែច្នៃអក្សរ លេខ កាលបរិច្ឆេទ និងការគ្រប់គ្រង NULL',
      content: `### ១២.១ String Functions (អក្សរ)
- \`UPPER(s)\` / \`LOWER(s)\` — បំលែងអក្សរធំ ឬតូច។
- \`LENGTH(s)\`, \`TRIM(s)\` (កាត់ដកឃ្លាសងខាង), \`SUBSTRING(s, start, len)\`។
- \`CONCAT(a, ' ', b)\` (ឬ \`a || ' ' || b\` ក្នុង PostgreSQL/SQLite) — តភ្ជាប់អក្សរ។

### ១២.២ Numeric Functions (លេខ)
- \`ROUND(x, decimals)\`, \`CEIL(x)\`, \`FLOOR(x)\`, \`ABS(x)\`, \`MOD(a, b)\`។

### ១២.៣ Date & Time Functions (កាលបរិច្ឆេទ)
- \`CURRENT_DATE\`, \`NOW()\` / \`CURRENT_TIMESTAMP\`, \`YEAR(d)\`, \`MONTH(d)\`, \`DAY(d)\`, \`DATEDIFF(d1, d2)\`។

### ១២.៤ ការដោះស្រាយ NULL និង CASE WHEN
- \`COALESCE(val1, val2, 'ជំនួស')\` — ត្រឡប់តម្លៃដំបូងដែល **មិនមែន NULL**។
- \`CASE WHEN ... THEN ... ELSE ... END\` — បំលែងតម្លៃតាមលក្ខខណ្ឌ (ដូចជា \`if/else\` ក្នុង SQL)។`,
    },
    [B.ch12Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១២៖ ការប្រើ UPPER, TRIM, COALESCE, ROUND និង CASE',
    },
    [B.ch13To15Heading]: {
      title: 'ជំពូកទី១៣, ១៤ និង១៥៖ Subqueries, Views និង Indexes',
    },
    [B.ch13To15Guide]: {
      title: '១៣.១–១៥.៣ សំណួរបង្កប់ តារាងនិម្មិត និងលិបិក្រម B-Tree',
      content: `### ជំពូកទី១៣៖ Subqueries (Query បង្កប់ក្នុង Query)
- **Scalar Subquery៖** ត្រឡប់តម្លៃ ១ គត់សម្រាប់ប្រៀបធៀប (\`WHERE salary > (SELECT AVG(salary) FROM employees)\`)។
- **List Subquery (\`IN\` / \`NOT IN\`)៖** ផ្ទៀងផ្ទាត់ជាមួយបញ្ជីតម្លៃមួយកូឡោន។
- **\`EXISTS\` / \`NOT EXISTS\`៖** ឈប់ស្វែងរកភ្លាមពេលរកឃើញជួរដំបូង ហើយមានសុវត្ថិភាពជាង \`NOT IN\` ពេលមានតម្លៃ \`NULL\`។

### ជំពូកទី១៤៖ Views (\`CREATE VIEW\`)
**View** គឺជាតារាងនិម្មិតដែលរក្សាទុកតែរូបមន្ត \`SELECT\` ប៉ុណ្ណោះ ជួយកាត់បន្ថយការសរសេរ \`JOIN\` ដដែលៗ និងលាក់កូឡោនសម្ងាត់ពីអ្នកប្រើប្រាស់។

### ជំពូកទី១៥៖ Indexes (\`CREATE INDEX\`)
**Index** (ភាគច្រើនប្រើរចនាសម្ព័ន្ធ **B-Tree**) ជួយស្វែងរកទិន្នន័យក្នុងល្បឿន \`O(log N)\` ជំនួសអោយការស្កេនពេញតារាង (\`O(N)\`)៖
- គួរដាក់ Index លើកូឡោនដែលឧស្សាហ៍ប្រើក្នុង \`WHERE\`, \`JOIN ON\`, \`ORDER BY\` និង Foreign Keys។
- **Composite Index \`(a, b)\`៖** អនុវត្តតាម **Leftmost Prefix Rule** (លឿនសម្រាប់ \`a\` និង \`a+b\`)។
- **ចំណុចថ្លឹងថ្លែង៖** លឿនខ្លាំងពេលអាន (\`SELECT\`) ប៉ុន្តែបន្ថែមបន្ទុកតិចតួចពេលសរសេរ (\`INSERT/UPDATE/DELETE\`)។`,
    },
    [B.ch13To15Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៣–១៥៖ Subquery, EXISTS, CREATE VIEW និង CREATE INDEX',
    },
    [B.ch16To18Heading]: {
      title: 'ជំពូកទី១៦, ១៧ និង១៨៖ Transactions (ACID), ទំនាក់ទំនង និង Normalization',
    },
    [B.ch16To18Guide]: {
      title: '១៦.១–១៨.៣ គោលការណ៍ ACID, 1:1 / 1:N / M:N និង 1NF–3NF',
      content: `### ជំពូកទី១៦៖ Transactions និងលក្ខណៈ ACID
**Transaction** ចងពាក្យបញ្ជាច្រើនជំហានចូលគ្នាជាឯកតាតែមួយ (\`BEGIN\`, \`COMMIT\` រក្សាទុក, \`ROLLBACK\` ត្រឡប់ក្រោយពេលមានកំហុស)៖
- **A — Atomicity:** ជោគជ័យទាំងអស់ ឬបរាជ័យទាំងអស់ (ឧ. កាត់លុយពីគណនី A និងបន្ថែមចូលគណនី B)។
- **C — Consistency:** Database រក្សាភាពត្រឹមត្រូវតាម Constraints ជានិច្ច។
- **I — Isolation:** Transaction ច្រើនដំណើរការព្រមគ្នាដោយមិនរំខានទិន្នន័យគ្នា។
- **D — Durability:** ក្រោយ \`COMMIT\` ទិន្នន័យត្រូវរក្សាទុកគង់វង្សទោះដាច់ភ្លើងក៏ដោយ។

### ជំពូកទី១៧៖ ទំនាក់ទំនង ៣ ប្រភេទ
- **1:1 (មួយទល់មួយ)៖** \`users\` ភ្ជាប់ទៅ \`user_profiles\` ដោយ FK + \`UNIQUE\`។
- **1:N (មួយទល់ច្រើន)៖** \`departments\` ១ មាន \`students\` ច្រើន (ដាក់ FK នៅខាង N)។
- **M:N (ច្រើនទល់ច្រើន)៖** សិស្សច្រើនរៀនមុខវិជ្ជាច្រើន → ត្រូវបង្កើត **Junction / Pivot Table** (\`enrollments\`) ដែលផ្ទុក \`(student_id, course_id)\`។

### ជំពូកទី១៨៖ Normalization (1NF, 2NF, 3NF)
- **1NF៖** ក្រឡានីមួយៗផ្ទុកតម្លៃ **ទោល (Atomic)** មិនបញ្ចូលបញ្ជីច្រើនដូច \`'Math, SQL'\` ក្នុងក្រឡាតែមួយទេ ហើយមាន PK។
- **2NF៖** ត្រូវតាម 1NF + គ្មាន **Partial Dependency** (គ្រប់កូឡោនផ្សេងពឹងផ្អែកលើ Composite PK *ទាំងមូល*)។
- **3NF៖** ត្រូវតាម 2NF + គ្មាន **Transitive Dependency** (កូឡោនមិនមែនជា Key មិនត្រូវពឹងផ្អែកលើកូឡោនមិនមែន Key ផ្សេងទៀតទេ)។`,
    },
    [B.ch16To18Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៦–១៨៖ Transaction ផ្ទេរប្រាក់ និងតារាងភ្ជាប់ M:N កម្រិត 3NF',
    },
    [B.ch19And20Heading]: {
      title: 'ជំពូកទី១៩ និងទី២០៖ សុវត្ថិភាព SQL Injection (PDO) និងលំដាប់ប្រតិបត្តិការ Query',
    },
    [B.ch19Warning]: {
      title: 'ជំពូកទី១៩៖ ហាមតភ្ជាប់ User Input ផ្ទាល់ចូលកូដ SQL ជាដាច់ខាត',
      content: `ការសរសេរ \`"SELECT * FROM users WHERE email = '$email'"\` បើកចន្លោះអោយជនខិលខូចវាយ \`' OR '1'='1\` ឬ \`'; DROP TABLE students; --\` ដើម្បីចូលប្រព័ន្ធ ឬលុបទិន្នន័យ (**SQL Injection**)។
វិធីការពារស្តង់ដារមាន ៣ ជំហាន៖
1. **Prepared Statements / Parameterized Queries** (បំបែករចនាសម្ព័ន្ធ SQL ចេញពីទិន្នន័យអ្នកប្រើ)។
2. **គណនី Database សិទ្ធិតិចបំផុត (Least Privilege)** (ផ្តល់ត្រឹម \`SELECT, INSERT, UPDATE, DELETE\`)។
3. **ផ្ទៀងផ្ទាត់ទិន្នន័យបញ្ចូល និង Escape ពេលបង្ហាញ** (\`htmlspecialchars()\`)។`,
    },
    [B.ch19PdoCode]: {
      title: 'ឧទាហរណ៍ជំពូកទី១៩៖ កូដ PHP PDO Prepared Statements សុវត្ថិភាព',
    },
    [B.ch20ExecutionOrder]: {
      title: 'ជំពូកទី២០៖ លំដាប់ប្រតិបត្តិការឡូជីខលនៃ SQL (Execution Order)',
      content: `ទោះបីយើង **សរសេរ** \`SELECT\` មុនគេក៏ដោយ ក៏ម៉ាស៊ីន Database **ដំណើរការ** តាមលំដាប់ដូចតទៅ៖

| ជំហាន | Clause | សកម្មភាព |
|---|---|---|
| **១** | \`FROM\` & \`JOIN\` | ទាញតារាង និងផ្គុំជួរដេកតាម \`ON\` |
| **២** | \`WHERE\` | ច្រោះជួរដេកដែលមិនត្រូវលក្ខខណ្ឌចោល |
| **៣** | \`GROUP BY\` | ចងក្រុមជួរដេកដែលនៅសល់ |
| **៤** | \`HAVING\` | ច្រោះក្រុមដែលមិនត្រូវលក្ខខណ្ឌ Aggregate |
| **៥** | \`SELECT\` | គណនាកូឡោន និងបង្កើត Alias |
| **៦** | \`DISTINCT\` | លុបជួរដេកស្ទួនចេញ |
| **៧** | \`ORDER BY\` | តម្រៀបលទ្ធផលចុងក្រោយ (ស្គាល់ Alias ពី \`SELECT\`!) |
| **៨** | \`LIMIT\` / \`OFFSET\` | កាត់យកទំព័រចុងក្រោយ |

**ចំណុចសំខាន់៖** ដោយសារជំហានទី ២ (\`WHERE\`) រត់ *មុន* ជំហានទី ៥ (\`SELECT\`) ទើបយើងមិនអាចយក Alias ក្នុង \`SELECT\` មកប្រើក្នុង \`WHERE\` បានទេ ប៉ុន្តែអាចប្រើក្នុង \`ORDER BY\` បាន។`,
    },
    [B.ch21Heading]: {
      title: 'ជំពូកទី២១៖ គម្រោងអនុវត្តជាក់ស្ដែង — ប្រព័ន្ធ school_db',
    },
    [B.ch21ProjectCode]: {
      title: 'គម្រោងជំពូកទី២១៖ រចនាសម្ព័ន្ធតារាង school_db និងរបាយការណ៍ JOIN',
    },
    [B.ch22Heading]: {
      title: 'ជំពូកទី២២៖ លំហាត់អនុវត្ត ១០ ចំណុចលើតារាង employees (+ ចម្លើយ)',
    },
    [B.ch22Exercises]: {
      title: '២២.១ លំហាត់ទាំង ១០ សម្រាប់តារាង employees(id, full_name, department, salary, hire_date, manager_id, email)',
      content: `សាកល្បងសរសេរ SQL សម្រាប់លំហាត់ទាំង ១០ ខាងក្រោមមុននឹងផ្ទៀងផ្ទាត់ជាមួយចម្លើយ៖
១. បង្ហាញ \`full_name\`, \`department\` និង \`salary\` របស់ផ្នែក \`IT\` តម្រៀបតាម \`salary DESC\`។
២. រកបុគ្គលិកដែលមានប្រាក់ខែចន្លោះ \`BETWEEN 1200 AND 2200\`។
៣. រកបុគ្គលិកដែលមានឈ្មោះផ្តើមដោយអក្សរ \`'S'\` (\`LIKE 'S%'\`)។
៤. រកបុគ្គលិកដែលមិនទាន់មានអ៊ីមែល (\`email IS NULL\`)។
៥. បង្ហាញបុគ្គលិកប្រាក់ខែខ្ពស់បំផុត ៣ នាក់ដំបូង និងទំព័រទី២ (\`LIMIT 3 OFFSET 3\`)។
៦. គណនាចំនួនបុគ្គលិកសរុប ប្រាក់ខែសរុប មធ្យមភាគ ខ្ពស់បំផុត និងទាបបំផុត។
៧. ចងក្រុមតាម \`department\` ហើយបង្ហាញតែផ្នែកដែលមានបុគ្គលិកយ៉ាងតិច **២ នាក់** និង \`AVG(salary) >= 1500\`។
៨. ចាត់ថ្នាក់កម្រិតបុគ្គលិកជា \`Senior\` (\`>= 2000\`), \`Mid\` (\`>= 1200\`) ឬ \`Junior\` ដោយប្រើ \`CASE\`។
៩. បង្ហាញឈ្មោះបុគ្គលិកគូជាមួយឈ្មោះប្រធានគ្រប់គ្រងដោយប្រើ \`SELF JOIN\`។
១០. រកបុគ្គលិកដែលមានប្រាក់ខែខ្ពស់ជាងមធ្យមភាគក្រុមហ៊ុនទាំងមូលដោយប្រើ Subquery។`,
    },
    [B.ch22SolutionsCode]: {
      title: '២២.២ ចម្លើយគំរូលំហាត់ទី ១–១០',
    },
    [B.ch23Heading]: {
      title: 'ជំពូកទី២៣៖ ឧបករណ៍គ្រប់គ្រង SQL និងគេហទំព័រអនុវត្តល្អៗ',
    },
    [B.ch23ToolsGuide]: {
      title: '២៣.១ កម្មវិធីកុំព្យូទ័រ និងវេបសាយហ្វឹកហាត់ SQL',
      content: `### កម្មវិធីគ្រប់គ្រង Database ពេញនិយម
- **DBeaver** — កម្មវិធីប្រើបានគ្រប់ប្រព័ន្ធ (MySQL, PostgreSQL, SQLite, SQL Server) និងគូរ ER Diagram។
- **MySQL Workbench / phpMyAdmin** — កម្មវិធីផ្លូវការសម្រាប់គ្រប់គ្រង MySQL និង MariaDB។
- **pgAdmin** — ឧបករណ៍ស្តង់ដារសម្រាប់ PostgreSQL និងពិនិត្យ EXPLAIN Plan។
- **SQLite CLI / DB Browser for SQLite** — Database ទំហំតូចមិនបាច់ដំឡើង Server សម្រាប់ហ្វឹកហាត់។

### គេហទំព័រហ្វឹកហាត់ SQL
- **SQLBolt** និង **SQLZoo** — មេរៀន និងលំហាត់ SQL អនុវត្តផ្ទាល់លើ Browser។
- **LeetCode Database** និង **HackerRank SQL** — លំហាត់សម្ភាសន៍ការងារកម្រិតវិជ្ជាជីវៈ។
- **ឯកសារផ្លូវការ PostgreSQL & MySQL** — ប្រភពច្បាស់លាស់សម្រាប់ Indexing និង Functions។`,
    },
    [B.exercise]: {
      title: 'លំហាត់អនុវត្ត SQL ផ្ទាល់៖ ការវិភាគទិន្នន័យតារាងច្រើន',
      content:
        'ចុចដំណើរការកូដ SQL ខាងក្រោមលើម៉ាស៊ីន SQLite 3 ដើម្បីបង្កើតតារាង `departments` និង `employees` ភ្ជាប់ដោយ `INNER JOIN` ចងក្រុមតាមផ្នែក ហើយច្រោះដោយ `HAVING COUNT(e.id) >= 2`។',
    },
    [B.quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹងគោលការណ៍ស្នូល SQL',
      questions: [
        {
          question: 'តើពាក្យបញ្ជាណាប្រើសម្រាប់ច្រោះលទ្ធផលក្រុម *ក្រោយពេល* GROUP BY ដំណើរការ?',
          options: ['HAVING', 'WHERE', 'ORDER BY', 'DISTINCT'],
          correctIndex: 0,
          explanation: 'WHERE ច្រោះជួរដេកមុនពេលចងក្រុម រីឯ HAVING ច្រោះក្រុមបន្ទាប់ពី GROUP BY។',
        },
        {
          question: 'ក្នុងលំដាប់ប្រតិបត្តិការឡូជីខលនៃ SQL តើផ្នែកណាដំណើរការមុនគេបង្អស់?',
          options: ['FROM / JOIN', 'SELECT', 'WHERE', 'ORDER BY'],
          correctIndex: 0,
          explanation: 'ម៉ាស៊ីន SQL ចាប់ផ្តើមពី FROM/JOIN មុនគេ បន្ទាប់មក WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY និង LIMIT/OFFSET។',
        },
        {
          question: 'តើយើងគួររចនាទំនាក់ទំនង Many-to-Many (M:N) រវាង students និង courses យ៉ាងដូចម្តេច?',
          options: [
            'បង្កើតតារាងភ្ជាប់ enrollments ដែលមាន Foreign Key ទៅតារាងទាំងពីរ',
            'ដាក់ ID មុខវិជ្ជាច្រើនដាច់ដោយក្បៀសក្នុងក្រឡាតែមួយ',
            'ចម្លងជួរដេកសិស្សដដែលៗក្នុងតារាង departments',
            'លុប Primary Key ចេញពីតារាងទាំងពីរ',
          ],
          correctIndex: 0,
          explanation: 'តារាងភ្ជាប់ (Junction Table) គោរពតាម 1NF–3NF និងភ្ជាប់ទំនាក់ទំនង M:N បានស្អាតបំផុត។',
        },
        {
          question: 'តើលក្ខខណ្ឌណាត្រឹមត្រូវសម្រាប់ស្វែងរកជួរដេកដែលគ្មានអ៊ីមែល (NULL)?',
          options: ['WHERE email IS NULL', 'WHERE email = NULL', 'WHERE email == NULL', 'WHERE email != ""'],
          correctIndex: 0,
          explanation: 'តម្លៃ NULL ត្រូវប្រៀបធៀបដោយ IS NULL ឬ IS NOT NULL ជានិច្ច។',
        },
        {
          question: 'តើវិធីណាមានសុវត្ថិភាពខ្ពស់បំផុតដើម្បីការពារ SQL Injection?',
          options: [
            'ប្រើ Parameterized Queries / PDO Prepared Statements',
            'តភ្ជាប់ String SQL ដោយប្រើសញ្ញា Double Quotes',
            'លាក់សារកំហុសដោយសញ្ញា @',
            'ផ្ទៀងផ្ទាត់តែលើ HTML Frontend ប៉ុណ្ណោះ',
          ],
          correctIndex: 0,
          explanation: 'Prepared Statements បំបែកកូដ SQL ចេញពីទិន្នន័យបញ្ចូល ការពារមិនអោយជនខិលខូចកែប្រែបញ្ជា SQL បានឡើយ។',
        },
      ],
    },
    [B.ch24SummaryPlan]: {
      title: 'ជំពូកទី២៤៖ តារាងសង្ខេប ២០ មេរៀន ផែនការសិក្សា ១៤ ថ្ងៃ និងអាជីពការងារ',
      content: `### ២៤.១ តារាងសង្ខេបមេរៀនស្នូលទាំង ២០
| ល.រ | ប្រធានបទ | គំនិតស្នូល | ល.រ | ប្រធានបទ | គំនិតស្នូល |
|---|---|---|---|---|---|
| ១ | DB & RDBMS | តារាង ជួរដេក កូឡោន | ១១ | Constraints | \`NOT NULL\`, \`UNIQUE\`, \`CHECK\`, \`DEFAULT\` |
| ២ | Keys | \`PRIMARY KEY\`, \`FOREIGN KEY\` | ១២ | Functions | \`UPPER\`, \`ROUND\`, \`DATEDIFF\`, \`COALESCE\` |
| ៣ | Data Types | \`INT\`, \`DECIMAL\`, \`VARCHAR\`, \`DATE\` | ១៣ | Subqueries | Scalar, \`IN\`, \`EXISTS\` / \`NOT EXISTS\` |
| ៤ | DDL / DML / DQL | \`CREATE\`, \`INSERT\`, \`UPDATE\`, \`SELECT\` | ១៤ | Views | \`CREATE VIEW\` តារាងនិម្មិត |
| ៥ | DCL / TCL | \`GRANT\`, \`BEGIN\`, \`COMMIT\`, \`ROLLBACK\` | ១៥ | Indexes | B-Tree \`CREATE INDEX\` បង្កើនល្បឿន |
| ៦ | ការច្រោះ | \`WHERE\`, \`BETWEEN\`, \`IN\`, \`LIKE\`, \`IS NULL\` | ១៦ | Transactions | គោលការណ៍ **ACID** |
| ៧ | តម្រៀប/ទំព័រ | \`ORDER BY\`, \`LIMIT\`, \`OFFSET\` | ១៧ | Relationships | \`1:1\`, \`1:N\`, \`M:N\` Junction Table |
| ៨ | Aggregates | \`COUNT\`, \`SUM\`, \`AVG\`, \`MAX\`, \`MIN\` | ១៨ | Normalization | **1NF**, **2NF**, **3NF** |
| ៩ | Grouping | \`GROUP BY\` & \`HAVING\` vs \`WHERE\` | ១៩ | សុវត្ថិភាព | SQL Injection & PDO Prepared Statements |
| ១០ | Joins | \`INNER\`, \`LEFT\`, \`RIGHT\`, \`FULL\`, \`CROSS\`, \`SELF\` | ២០ | Execution Order | \`FROM -> WHERE -> GROUP -> HAVING -> SELECT -> ORDER -> LIMIT\` |

### ២៤.២ ផែនការសិក្សា ១៤ ថ្ងៃ
- **ថ្ងៃទី ១–៣៖** ជំពូកទី ១–៥ (RDBMS, Keys, Data Types, DDL/DML, \`SELECT\` & \`WHERE\`)។
- **ថ្ងៃទី ៤–៦៖** ជំពូកទី ៦–១០ (\`ORDER BY\`, \`LIMIT/OFFSET\`, Aggregates, \`GROUP BY/HAVING\`, \`JOIN\` ទាំង ៦)។
- **ថ្ងៃទី ៧–៩៖** ជំពូកទី ១១–១៥ (Constraints, Functions, Subqueries, Views, Indexes)។
- **ថ្ងៃទី ១០–១២៖** ជំពូកទី ១៦–២០ (ACID Transactions, 1:1/1:N/M:N, 1NF–3NF, សុវត្ថិភាព PDO, Execution Order)។
- **ថ្ងៃទី ១៣–១៤៖** ជំពូកទី ២១–២៣ (អនុវត្តគម្រោង \`school_db\` និងដោះស្រាយលំហាត់ \`employees\` ទាំង ១០)។

### ២៤.៣ ឱកាសអាជីពការងារ
ការស្ទាត់ជំនាញ SQL បើកផ្លូវទៅកាន់អាជីព **Backend Developer**, **Data Analyst / BI Engineer**, **Database Administrator (DBA)** និង **Full-Stack Software Engineer**។`,
    },
  },
};
