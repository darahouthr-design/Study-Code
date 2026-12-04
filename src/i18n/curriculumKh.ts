import type { Course, Exercise, Lesson, LessonBlock } from '../types/academy';
import { HTML_FOUNDATIONS_LESSON_KH } from '../data/htmlFoundationsLesson';
import { SEMANTIC_LANDMARKS_LESSON_KH } from '../data/semanticLandmarksLesson';
import { ACCESSIBLE_FORMS_LESSON_KH } from '../data/accessibleFormsLesson';
import { CSS_GRID_LESSON_KH } from '../data/cssGridLesson';
import { CSS_CUSTOM_PROPERTIES_LESSON_KH } from '../data/cssCustomPropertiesLesson';
import { CLOSURES_LEXICAL_SCOPE_LESSON_KH } from '../data/closuresLexicalScopeLesson';
import { ASYNC_AWAIT_CONCURRENCY_LESSON_KH } from '../data/asyncAwaitConcurrencyLesson';
import { GIT_GITHUB_LESSON_KH } from '../data/gitGithubLesson';
import { PHP_BACKEND_LESSONS_KH } from '../data/phpCoreLesson';
import { PYTHON_COMPREHENSIONS_LESSON_KH } from '../data/pythonComprehensionsLesson';
import { SEED_LESSONS } from '../data/curriculumSeed';

interface CourseTranslation {
  title: string;
  description: string;
  introduction?: string;
  objectives?: string[];
  finalProjectTitle?: string;
  finalProjectDescription?: string;
}

interface LessonTranslation {
  title: string;
  description: string;
  objectives?: string[];
  commonMistakes?: string[];
  summary?: string;
  blocks?: Record<
    string,
    {
      title?: string;
      content?: string;
      questions?: Array<{
        question: string;
        options: string[];
        explanation?: string;
      }>;
    }
  >;
}

export const COURSES_KH: Record<string, CourseTranslation> = {
  'course-html5-foundations': {
    title: 'ស្ថាបត្យកម្ម HTML5 Semantic',
    description: 'បង្កើតឯកសារវេបសាយតាមស្តង់ដារ និងងាយស្រួលប្រើប្រាស់ ដោយប្រើធាតុ Semantic HTML5 ទម្រង់ Form និងមេឌៀ។',
    introduction: 'ការអភិវឌ្ឍន៍វេបសាយទំនើបចាប់ផ្តើមពីរចនាសម្ព័ន្ធ Semantic។ រៀនពីរបៀបដែល Browser និង Screen Reader បកស្រាយផ្នែកសំខាន់ៗនៃទំព័រ។',
    objectives: ['រៀបចំរចនាសម្ព័ន្ធទំព័រដោយប្រើ Semantic Landmarks', 'បង្កើតទម្រង់ Form HTML5 ដែលមានការផ្ទៀងផ្ទាត់ត្រឹមត្រូវ', 'បញ្ចូលរូបភាព វីដេអូ និង Metadata'],
    finalProjectTitle: 'គេហទំព័រឯកសារបច្ចេកទេស Accessible Documentation',
    finalProjectDescription: 'បង្កើតគេហទំព័រឯកសារ HTML5 ច្រើនផ្នែក ជាមួយម៉ឺនុយ និង Form ដែលងាយស្រួលប្រើ។',
  },
  'course-css3-layouts': {
    title: 'ប្រព័ន្ធប្លង់ CSS3 Grid, Flexbox និង Design Systems',
    description: 'ស្ទាត់ជំនាញរៀបចំប្លង់ Responsive ជាមួយ CSS Grid, Flexbox, Variables និងផ្ទៃ Light/Dark។',
    introduction: 'ឈប់រចនាដោយការស្មានទៀត។ បង្កើតប្លង់ដែលបត់បែនបានស្អាតលើទូរស័ព្ទ ថេប្លេត និងអេក្រង់កុំព្យូទ័រធំ។',
    objectives: ['បង្កើត CSS Grid ១២ កូឡោនបែប Responsive', 'បង្កើតប្រព័ន្ធ Theme ពន្លឺ និងងងឹតដោយប្រើ Tokens', 'បង្កើនល្បឿន Animation អោយរលូន 60fps'],
    finalProjectTitle: 'ប្រព័ន្ធតារាងតម្លៃ SaaS និង Grid Responsive',
    finalProjectDescription: 'អនុវត្តប្លង់ CSS Grid បត់បែន ជាមួយ CSS Variables សម្រាប់ប្តូរពណ៌ Light/Dark។',
  },
  'course-javascript-core': {
    title: 'វិស្វកម្ម JavaScript ES2025 ទំនើប',
    description: 'ស្ទាត់ជំនាញ Closures, Async/Await, Event Loop, DOM និងការបំលែងទិន្នន័យ Array។',
    introduction: 'JavaScript ជាកម្លាំងចលករទាំងផ្នែក Frontend និង Backend។ ស្វែងយល់ពីរបៀបដែល V8 ដំណើរការ Promise និងរចនាសម្ព័ន្ធ Module។',
    objectives: ['យល់ច្បាស់ពី Closures, Scope និង Prototypes', 'គ្រប់គ្រង Async/Await និង Promise combinators', 'បង្កើតកម្មវិធី DOM ផ្អែកលើ State'],
    finalProjectTitle: 'ប្រព័ន្ធទាញទិន្នន័យ Async និង Cache Engine',
    finalProjectDescription: 'បង្កើតឧបករណ៍ JavaScript សម្រាប់ទាញទិន្នន័យដោយមាន Retry Backoff និង Cache។',
  },
  'course-typescript-pro': {
    title: 'ប្រព័ន្ធ Type និងស្ថាបត្យកម្ម TypeScript',
    description: 'កាត់បន្ថយកំហុសពេលដំណើរការ ដោយប្រើ Generics, Discriminated Unions, Type Guards និង Contract តឹងរ៉ឹង។',
    introduction: 'TypeScript ជួយបំលែងច្បាប់ស្ថាបត្យកម្មទៅជាការត្រួតពិនិត្យតាំងពីពេលសរសេរកូដ។',
    objectives: ['រចនា Domain State ដោយប្រើ Discriminated Unions', 'សរសេរ Generic Constraints ដែលប្រើឡើងវិញបាន', 'ផ្ទៀងផ្ទាត់ទិន្នន័យ Runtime ដោយប្រើ Schema'],
    finalProjectTitle: 'ប្រព័ន្ធ Event Bus និង State Machine មាន Type សុវត្ថិភាព',
    finalProjectDescription: 'រចនា Event Dispatcher ដែលស្គាល់ Type ទិន្នន័យដោយស្វ័យប្រវត្តិ។',
  },
  'course-python-mastery': {
    title: 'វិស្វកម្ម Python និងក្បួនដោះស្រាយ (Algorithms)',
    description: 'សរសេរ Python 3 ស្តង់ដារសម្រាប់ស្វ័យប្រវត្តិកម្ម រចនាសម្ព័ន្ធទិន្នន័យ ក្បួនដោះស្រាយ និងសេវាកម្ម Backend។',
    introduction: 'Python មានវេយ្យាករណ៍ងាយស្រួលអាន និងបណ្ណាល័យសម្បូរបែបសម្រាប់ប្រព័ន្ធ Backend និងទិន្នន័យ។',
    objectives: ['អនុវត្តរចនាសម្ព័ន្ធទិន្នន័យ និងក្បួនដោះស្រាយស្នូល', 'ប្រើប្រាស់ Generators, Decorators និង Type Hints', 'ដំណើរការឯកសារ JSON និងទិន្នន័យស្វ័យប្រវត្តិ'],
    finalProjectTitle: 'កម្មវិធីវិភាគ Log ម៉ាស៊ីនមេ CLI ស្វ័យប្រវត្តិ',
    finalProjectDescription: 'បង្កើតឧបករណ៍វិភាគទិន្នន័យ Server Log ដោយប្រើ Python Generators និង Dataclasses។',
  },
  'course-php-backend': {
    title: 'ការអភិវឌ្ឍ Backend ជាមួយ PHP 8 ទំនើប',
    description:
      'កម្មវិធីសិក្សា PHP 8.x ពេញលេញ ៣៣ ជំពូក៖ វាក្យសម្ព័ន្ធ អថេរ Strict Types, Operators, Loops, Arrays, Functions, HTML Forms, Sessions/Cookies, MySQL & PDO CRUD, OOP, REST API, សុវត្ថិភាព Composer PSR-4 និងគម្រោង Student Management System។',
    introduction:
      'PHP ដំណើរការនៅលើ Web Server ដើម្បីបង្កើតគេហទំព័រ Dynamic, ប្រព័ន្ធគ្រប់គ្រងទិន្នន័យ MySQL និង REST API។ សិក្សាទាំង ៣៣ ជំពូកតាម ៧ មេរៀនជាជំហានៗ ចាប់ពីការដំឡើង PHP 8 រហូតដល់ PDO CRUD, OOP, សុវត្ថិភាព និងគម្រោងអនុវត្តជាក់ស្ដែង។',
    objectives: [
      'រៀបចំបរិស្ថាន PHP 8.x និងស្ទាត់ជំនាញអថេរ Strict Types, Operators, Loops, Arrays, Functions និង String UTF-8',
      'គ្រប់គ្រង HTML Form (GET/POST), Superglobals, require_once, Sessions និង Cookies សុវត្ថិភាព',
      'បង្កើត MySQL CRUD តាម PDO Prepared Statements, OOP Classes/Interfaces និង Exception Handling',
      'បង្កើត JSON REST API, ការពារ SQL Injection/XSS/CSRF, ប្រើ Composer PSR-4 និងសាងសង់ Student Management System',
    ],
    finalProjectTitle: 'ប្រព័ន្ធគ្រប់គ្រងសិស្ស (Simple Student Management System)',
    finalProjectDescription:
      'បង្កើតប្រព័ន្ធ CRUD គ្រប់គ្រងសិស្សដោយប្រើ PHP 8, PDO MySQL, Form Validation និងការការពារ XSS/CSRF។',
  },
  'course-java-enterprise': {
    title: 'ប្រព័ន្ធ Java OOP កម្រិតសហគ្រាស',
    description: 'រចនាកម្មវិធី Java Concurrent ប្រកបដោយសុវត្ថិភាព ដោយប្រើ Interfaces, Streams និង Generics។',
  },
  'course-c-systems': {
    title: 'ប្រព័ន្ធ C និងស្ថាបត្យកម្ម Memory',
    description: 'យល់ដឹងពី Pointers, Stack និង Heap, Structs, Bitwise និងប្រសិទ្ធភាពកម្រិតប្រព័ន្ធក្នុងភាសា C។',
  },
  'course-cpp-performance': {
    title: 'វិស្វកម្ម C++17 និង STL ទំនើប',
    description: 'ស្ទាត់ជំនាញ RAII, Smart Pointers, Move Semantics, Templates និង STL Containers ល្បឿនលឿន។',
  },
  'course-csharp-dotnet': {
    title: 'ស្ថាបត្យកម្ម C# និង .NET ស្អាត',
    description: 'បង្កើតកម្មវិធី C# ជាមួយ LINQ, Async Tasks, Dependency Injection និង Domain Models។',
  },
  'course-react-architecture': {
    title: 'ស្ថាបត្យកម្ម Component ក្នុង React 19',
    description: 'រចនាកម្មវិធី React ជាផ្នែកៗដោយប្រើ Custom Hooks, Context Isolation និងគំរូ UI ស្តង់ដារ។',
  },
  'course-nodejs-runtime': {
    title: 'Node.js Event Loop និងសេវាកម្ម Express',
    description: 'បង្កើត HTTP Server ពិតប្រាកដ Middleware Pipelines, Streams និងដំណើរការ Async ក្នុង Node.js។',
  },
  'course-sql-analytics': {
    title: 'ការសរសេរ SQL និងរចនាទិន្នន័យ Relational',
    description: 'សរសេរ Joins, Window Functions, CTEs និងរចនាតារាង Normalized សម្រាប់ប្រព័ន្ធទិន្នន័យ។',
  },
  'course-mysql-admin': {
    title: 'ការបង្កើនល្បឿន MySQL និង Indexing',
    description: 'បង្កើនប្រសិទ្ធភាព B-Tree Indexes, Execution Plans, Transactions និង InnoDB Locking។',
  },
  'course-mongodb-nosql': {
    title: 'ការរចនា Document ក្នុង MongoDB និង Pipelines',
    description: 'រៀបចំ Document Schemas បត់បែន Compound Indexes និង Aggregation Pipelines ក្នុង MongoDB។',
  },
  'course-git-github': {
    title: 'គោលការណ៍ Git និងការសហការលើ GitHub',
    description: 'ស្ទាត់ជំនាញ Commits, Branching, Rebasing, Pull Requests និងការដោះស្រាយ Conflict។',
  },
  'course-web-fullstack': {
    title: 'វិស្វកម្មវេបសាយ Full-Stack ពេញលេញ',
    description: 'តភ្ជាប់ Frontend State, REST APIs, Authentication Tokens, Caching និងការ Deploy។',
  },
  'course-api-design': {
    title: 'ការរចនា REST និង GraphQL API',
    description: 'រចនា API ដែលមាន Version, Rate-limit, OpenAPI Contracts, Bearer Auth និង Error ស្តង់ដារ។',
  },
  'course-software-engineering': {
    title: 'ស្ថាបត្យកម្ម Software និង Design Patterns',
    description: 'អនុវត្ត Domain-Driven Design, Clean Architecture, SOLID និងការធ្វើតេស្តស្វ័យប្រវត្តិ។',
  },
  'course-cybersecurity': {
    title: 'មូលដ្ឋានគ្រឹះ Cybersecurity និង AppSec',
    description: 'ការពារប្រព័ន្ធវេប និង API ពីការវាយប្រហារ XSS, Injection, SSRF និងបញ្ហា Access Control។',
  },
};

export const EXERCISES_KH: Record<string, { title: string; description: string }> = {
  'ex-py-palindrome': {
    title: 'កម្មវិធីពិនិត្យពាក្យ Palindrome',
    description: 'សរសេរអនុគមន៍ Python is_palindrome(text) ដែលមិនប្រកាន់អក្សរធំ/តូច ឬដកឃ្លា ហើយបោះពុម្ព True សម្រាប់ "Never odd or even"។',
  },
  'ex-js-dedupe': {
    title: 'តម្រៀបលេខមិនស្ទួន (Unique Sorted Array)',
    description: 'យកលេខមិនស្ទួនហើយតម្រៀបពីតូចទៅធំពី [5, 2, 8, 2, 5, 1] រួចបោះពុម្ពជា JSON។',
  },
  'ex-cpp-factorial': {
    title: 'គណនា Factorial ដោយ Loop ក្នុង C++17',
    description: 'គណនាតម្លៃ 6! ដោយប្រើ Loop ក្នុង C++17 ហើយបោះពុម្ពលទ្ធផល។',
  },
  'ex-c-sum-array': {
    title: 'បូកសរុប Array ដោយប្រើ Pointer ក្នុង C',
    description: 'បូកលេខ {3, 6, 9, 12} ក្នុងភាសា C ហើយបោះពុម្ពផលបូកសរុប។',
  },
};

export const LESSONS_KH: Record<string, LessonTranslation> = {
  'lesson-html5-0-complete-guide': HTML_FOUNDATIONS_LESSON_KH,
  'lesson-html5-1': SEMANTIC_LANDMARKS_LESSON_KH,
  'lesson-html5-2': ACCESSIBLE_FORMS_LESSON_KH,
  'lesson-css3-1': CSS_GRID_LESSON_KH,
  'lesson-css3-2': CSS_CUSTOM_PROPERTIES_LESSON_KH,
  'lesson-js-1': CLOSURES_LEXICAL_SCOPE_LESSON_KH,
  'lesson-js-2': ASYNC_AWAIT_CONCURRENCY_LESSON_KH,
  'lesson-ts-1': {
    title: 'Discriminated Unions និងការត្រួតពិនិត្យ Exhaustive Checks',
    description: 'រចនាការផ្លាស់ប្តូរ State អោយត្រឹមត្រូវដើម្បីការពារ State មិនត្រឹមត្រូវតាំងពីពេល Compile។',
    blocks: {
      'lesson-ts-1-b5': {
        title: 'ការពន្យល់កូដតាមបន្ទាត់',
        content: '១. ExecutionState ប្រើលក្ខណៈសម្បត្តិ status រួមគ្នាដើម្បីបែងចែកករណីនីមួយៗ។\n២. switch (state.status) ជួយអោយ TypeScript ស្គាល់ Property (output ឬ message) ដោយស្វ័យប្រវត្តិ។\n៣. ការហៅ formatState បោះពុម្ព "Output: All tests passed"។',
      },
      'lesson-ts-1-b8': {
        title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង',
        questions: [
          {
            question: 'តើអ្វីដែលធ្វើអោយ Union type ក្លាយជា "discriminated union" ក្នុង TypeScript?',
            options: ['គ្រប់សមាជិកមាន property literal រួមគ្នាមួយ', 'វាប្រើពាក្យ any', 'វាបន្តពី Array', 'វាបិទ strictNullChecks'],
            explanation: 'Property រួមដូចជា status អនុញ្ញាតអោយ TypeScript បង្រួម Type បានត្រឹមត្រូវក្នុង switch/if។',
          },
        ],
      },
    },
  },
  'lesson-py-1': PYTHON_COMPREHENSIONS_LESSON_KH,
  'lesson-py-2': {
    title: 'ក្បួនដោះស្រាយ Binary Search និង Complexity O(log N)',
    description: 'អនុវត្តការស្វែងរក Binary Search ល្បឿន O(log n) លើបញ្ជីដែលបានតម្រៀបរួច។',
    blocks: {
      'lesson-py-2-b5': {
        title: 'ការពន្យល់កូដតាមបន្ទាត់',
        content: '១. កំណត់ព្រំដែន low = 0 និង high = len(nums) - 1។\n២. រាល់ជុំ mid = (low + high) // 2 ចែកបញ្ជីជាពីរពាក់កណ្តាល។\n៣. រកឃើញលេខ 42 នៅសន្ទស្សន៍ index 4 យ៉ាងឆាប់រហ័ស។',
      },
      'lesson-py-2-b8': {
        title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង',
        questions: [
          {
            question: 'តើ Time Complexity អាក្រក់បំផុតនៃ Binary Search លើបញ្ជីតម្រៀបមាន N ធាតុគឺជាអ្វី?',
            options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
            explanation: 'Binary search កាត់បន្ថយចន្លោះស្វែងរកពាក់កណ្តាលរាល់ការប្រៀបធៀប ដូច្នេះវាមានភាពស្មុគស្មាញ O(log N)។',
          },
        ],
      },
    },
  },
  'lesson-course-git-github-1': GIT_GITHUB_LESSON_KH,
  ...PHP_BACKEND_LESSONS_KH,
};

function translateGenericBlock(block: LessonBlock, lesson: Lesson): LessonBlock {
  const genericMap: Record<string, { title?: string; content?: string }> = {
    heading: {
      title: block.title === 'Conceptual Foundation' ? 'មូលដ្ឋានគ្រឹះគំនិត (Conceptual Foundation)' : block.title,
    },
    info: {
      title: block.title === 'Architecture Note' ? 'កំណត់ចំណាំស្ថាបត្យកម្ម (Architecture Note)' : block.title,
      content: block.content?.includes('Always keep functions focused')
        ? 'ត្រូវរក្សាមុខងារអោយមានតួនាទីច្បាស់លាស់មួយ ហើយផ្ទៀងផ្ទាត់ករណីពិសេសជានិច្ចមុនពេល Commit កូដទៅ GitHub។'
        : block.content,
    },
    code: {
      title: block.title === 'Production Syntax Example' ? 'ឧទាហរណ៍វេយ្យាករណ៍កូដស្តង់ដារ' : block.title,
    },
    explanation: {
      title: block.title === 'Line-by-Line Walkthrough' ? 'ការពន្យល់កូដតាមជំហាន (Walkthrough)' : block.title,
      content: block.content?.includes('Declarations establish explicit types')
        ? '១. ការប្រកាសអថេរកំណត់ Type និងតម្លៃចាប់ផ្តើមយ៉ាងច្បាស់លាស់។\n២. កូដដំណើរការស្នូលបំលែងទិន្នន័យយ៉ាងត្រឹមត្រូវ។\n៣. លទ្ធផលត្រូវបានបោះពុម្ពយ៉ាងស្អាតដើម្បីអោយសិស្សអាចផ្ទៀងផ្ទាត់បានភ្លាមៗ។'
        : block.content,
    },
    warning: {
      title: block.title === 'Common Pitfall' ? 'កំហុសដែលគួរប្រុងប្រយ័ត្ន' : block.title,
      content: block.content?.includes('Avoid hardcoding magic constants')
        ? 'ជៀសវាងការសរសេរតម្លៃថេរដោយគ្មានការផ្ទៀងផ្ទាត់ ហើយត្រូវត្រួតពិនិត្យទិន្នន័យបញ្ចូលជានិច្ច។'
        : block.content,
    },
    exercise: {
      title: block.title === 'Practical Coding Exercise' ? 'លំហាត់អនុវត្តសរសេរកូដ' : block.title,
      content: block.content?.includes('Modify or run the code below')
        ? 'កែប្រែ ឬដំណើរការកូដខាងក្រោមក្នុងប្រអប់សាកល្បងដើម្បីអោយចេញលទ្ធផលត្រឹមត្រូវ។'
        : block.content,
    },
    quiz: {
      title: block.title === 'Knowledge Check Quiz' ? 'សំណួរសាកល្បងចំណេះដឹង' : block.title,
    },
    paragraph: {
      content: block.content?.includes('Clean software engineering starts by making data flow')
        ? `${LESSONS_KH[lesson.id]?.description || lesson.description} ការសរសេរកម្មវិធីល្អចាប់ផ្តើមពីការរៀបចំលំហូរទិន្នន័យអោយច្បាស់លាស់។ ខាងក្រោមនេះជាគំរូកូដស្តង់ដារដែលប្រើក្នុងការអភិវឌ្ឍន៍ពិតប្រាកដ។`
        : block.content,
    },
  };

  const patch = genericMap[block.type];
  if (!patch) return block;
  return {
    ...block,
    ...(patch.title !== undefined ? { title: patch.title } : {}),
    ...(patch.content !== undefined ? { content: patch.content } : {}),
  };
}

export function localizeCourseData(course: Course, lang: 'en' | 'kh'): Course {
  if (lang !== 'kh') return course;
  const kh = COURSES_KH[course.id];
  if (!kh) return course;
  return {
    ...course,
    title: kh.title,
    description: kh.description,
    introduction: kh.introduction || kh.description,
    objectives: kh.objectives || course.objectives,
    finalProjectTitle: kh.finalProjectTitle || course.finalProjectTitle,
    finalProjectDescription: kh.finalProjectDescription || course.finalProjectDescription,
  };
}

export function localizeExerciseData(exercise: Exercise, lang: 'en' | 'kh'): Exercise {
  if (lang !== 'kh') return exercise;
  const kh = EXERCISES_KH[exercise.id];
  if (!kh) return exercise;
  return {
    ...exercise,
    title: kh.title,
    description: kh.description,
  };
}

export function localizeLessonData(lesson: Lesson, lang: 'en' | 'kh'): Lesson {
  if (lang !== 'kh') return lesson;
  const kh = LESSONS_KH[lesson.id];
  const seedLesson = (SEED_LESSONS[lesson.courseId] || []).find((s) => s.id === lesson.id);

  // If Master Admin edited fields/blocks in Firestore away from the English seed, keep Admin's saved text
  const titleEdited = Boolean(seedLesson && lesson.title !== seedLesson.title);
  const descEdited = Boolean(seedLesson && lesson.description !== seedLesson.description);
  const summaryEdited = Boolean(
    seedLesson && lesson.summary !== undefined && lesson.summary !== seedLesson.summary
  );
  const objectivesEdited = Boolean(
    seedLesson &&
      JSON.stringify(lesson.objectives || []) !== JSON.stringify(seedLesson.objectives || [])
  );
  const mistakesEdited = Boolean(
    seedLesson &&
      JSON.stringify(lesson.commonMistakes || []) !== JSON.stringify(seedLesson.commonMistakes || [])
  );

  // Auto-generated starter lessons for courses without explicit lesson entries
  const isCorePrinciples = lesson.title.endsWith(' Core Principles');
  const categoryName = isCorePrinciples ? lesson.title.replace(' Core Principles', '') : '';

  const localizedTitle = titleEdited
    ? lesson.title
    : kh?.title || (isCorePrinciples ? `គោលការណ៍ស្នូលនៃ ${categoryName}` : lesson.title);
  const localizedDesc = descEdited
    ? lesson.description
    : kh?.description || (COURSES_KH[lesson.courseId]?.description ?? lesson.description);

  const lessonLang = lesson.blocks.find((b) => b.language)?.language || categoryName || 'កម្មវិធី';

  const localizedObjectives = objectivesEdited
    ? lesson.objectives || []
    : kh?.objectives || [
        `យល់ច្បាស់ពីវេយ្យាករណ៍ និងគោលការណ៍ដំណើរការនៃ ${localizedTitle}`,
        `សរសេរកូដ ${lessonLang} ស្អាត និងមានសុវត្ថិភាព`,
        'ផ្ទៀងផ្ទាត់លទ្ធផលដោយផ្ទាល់នៅក្នុងប្រអប់សាកល្បងកូដ',
      ];

  const localizedMistakes = mistakesEdited
    ? lesson.commonMistakes || []
    : kh?.commonMistakes || [
        'ភ្លេចត្រួតពិនិត្យលក្ខខណ្ឌព្រំដែន និងករណីពិសេសនៃទិន្នន័យ',
        'កែប្រែ State រួមដោយអចេតនាជំនួសការប្រើ Pure Functions',
        'មើលរំលងសារព្រមានពី Compiler ឬ Runtime មុនពេល Deploy',
      ];

  const localizedSummary = summaryEdited
    ? lesson.summary || ''
    : kh?.summary ||
      `ក្នុងមេរៀននេះអ្នកបានសិក្សាពី ${localizedTitle} អនុវត្តសរសេរកូដស្តង់ដារ និងផ្ទៀងផ្ទាត់លទ្ធផលរួចរាល់។`;

  const blocks = lesson.blocks.map((block) => {
    const specific = kh?.blocks?.[block.id];
    const seedBlock = seedLesson?.blocks.find((sb) => sb.id === block.id);
    const blockTitleEdited = Boolean(seedBlock && (block.title || '') !== (seedBlock.title || ''));
    const blockContentEdited = Boolean(
      seedBlock && (block.content || '') !== (seedBlock.content || '')
    );
    const blockQuestionsEdited = Boolean(
      seedBlock &&
        JSON.stringify(block.questions || []) !== JSON.stringify(seedBlock.questions || [])
    );

    const base = translateGenericBlock(block, { ...lesson, description: localizedDesc });
    if (!specific) {
      if (base.type === 'quiz' && base.questions?.length) {
        return {
          ...base,
          questions: base.questions.map((q) =>
            q.question.startsWith('What is a primary engineering goal when working with')
              ? {
                  question: `តើគោលដៅវិស្វកម្មសំខាន់បំផុតនៅពេលធ្វើការជាមួយ ${categoryName || 'បច្ចេកវិទ្យានេះ'} គឺជាអ្វី?`,
                  options: [
                    'សរសេរកូដដែលអាចទស្សន៍ទាយបាន អាចធ្វើតេស្តបាន និងមានសុវត្ថិភាព',
                    'រំលងការផ្ទៀងផ្ទាត់ទិន្នន័យដើម្បីកាត់បន្ថយបន្ទាត់កូដ',
                    'រក្សាទុកព័ត៌មានសម្ងាត់ទាំងអស់នៅក្នុងកូដ Frontend',
                    'មិនអើពើនឹងការព្រមានរបស់ Compiler និង Linter',
                  ],
                  correctIndex: q.correctIndex,
                  explanation: 'ស្ថាបត្យកម្មដែលអាចទស្សន៍ទាយបាន ធ្វើតេស្តបាន និងមានសុវត្ថិភាព ការពារប្រព័ន្ធផលិតកម្មពីកំហុស។',
                }
              : q
          ),
        };
      }
      return base;
    }

    return {
      ...base,
      ...(!blockTitleEdited && specific.title ? { title: specific.title } : {}),
      ...(!blockContentEdited && specific.content ? { content: specific.content } : {}),
      ...(!blockQuestionsEdited && specific.questions && base.questions
        ? {
            questions: base.questions.map((q, idx) => ({
              ...q,
              question: specific.questions?.[idx]?.question || q.question,
              options: specific.questions?.[idx]?.options || q.options,
              explanation: specific.questions?.[idx]?.explanation || q.explanation,
            })),
          }
        : {}),
    };
  });

  return {
    ...lesson,
    title: localizedTitle,
    description: localizedDesc,
    objectives: localizedObjectives,
    commonMistakes: localizedMistakes,
    summary: localizedSummary,
    blocks,
  };
}
