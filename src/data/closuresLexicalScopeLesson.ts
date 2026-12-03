import type { Lesson } from '../types/academy';

const BLOCK_IDS = {
  overview: 'lesson-js-1-b01',
  ch1Guide: 'lesson-js-1-b02',
  ch2Heading: 'lesson-js-1-b03',
  ch2WhatGuide: 'lesson-js-1-b04',
  ch2WhatCode: 'lesson-js-1-b05',
  ch2TypesGuide: 'lesson-js-1-b06',
  ch2TypesCode: 'lesson-js-1-b07',
  ch2ChainDiffGuide: 'lesson-js-1-b08',
  ch2ChainCode: 'lesson-js-1-b09',
  ch3Heading: 'lesson-js-1-b10',
  ch3IntroGuide: 'lesson-js-1-b11',
  ch3FirstCode: 'lesson-js-1-b12',
  ch3CounterCode: 'lesson-js-1-b13',
  ch3PrivacyEventsGuide: 'lesson-js-1-b14',
  ch3BankCode: 'lesson-js-1-b15',
  ch3EventCode: 'lesson-js-1-b16',
  ch3LoopsGuide: 'lesson-js-1-b17',
  ch3LoopsCode: 'lesson-js-1-b18',
  ch4Heading: 'lesson-js-1-b19',
  ch4IntroGuide: 'lesson-js-1-b20',
  ch4PureImpureCode: 'lesson-js-1-b21',
  ch4ImmutabilityGuide: 'lesson-js-1-b22',
  ch4ImmutableCode: 'lesson-js-1-b23',
  ch4ArrayCode: 'lesson-js-1-b24',
  ch5Heading: 'lesson-js-1-b25',
  ch5DiffGuide: 'lesson-js-1-b26',
  ch5DiffCode: 'lesson-js-1-b27',
  ch6Heading: 'lesson-js-1-b28',
  ch6AuthCode: 'lesson-js-1-b29',
  ch6ThemeCode: 'lesson-js-1-b30',
  ch6CartSearchCode: 'lesson-js-1-b31',
  ch7Heading: 'lesson-js-1-b32',
  ch7MistakesWarn: 'lesson-js-1-b33',
  ch7MistakesCode: 'lesson-js-1-b34',
  ch8Heading: 'lesson-js-1-b35',
  ch8BestGuide: 'lesson-js-1-b36',
  ch8BestCode: 'lesson-js-1-b37',
  ch9And10Heading: 'lesson-js-1-b38',
  ch9ExercisesGuide: 'lesson-js-1-b39',
  ch10SolutionsPart1Code: 'lesson-js-1-b40',
  ch10SolutionsPart2Code: 'lesson-js-1-b41',
  practiceExercise: 'lesson-js-1-b42',
  practiceQuiz: 'lesson-js-1-b43',
  ch11Conclusion: 'lesson-js-1-b44',
} as const;

export const CLOSURES_LEXICAL_SCOPE_LESSON: Lesson = {
  id: 'lesson-js-1',
  courseId: 'course-javascript-core',
  orderIndex: 1,
  title: 'Closures, Lexical Scope & Pure Functions',
  description:
    'Master JavaScript Lexical Scope (Global, Function, Block, Scope Chain), Closures (state retention, independent instances, data privacy, event listeners, loop pitfalls), Pure Functions, Immutability, real-world web patterns, and clean functional architecture.',
  durationMinutes: 80,
  published: true,
  objectives: [
    'Explain Lexical Scope vs Dynamic Scope and trace variable lookup across Global, Function, Block Scope, and the Scope Chain',
    'Understand how Closures retain lexical bindings even after outer functions finish executing',
    'Build stateful counters, independent closure instances, private bank accounts, and DOM event handlers using Closures',
    'Solve classic loop closure bugs caused by var using let or IIFE scopes',
    'Distinguish Pure Functions from Impure Functions, identify Side Effects, and transform data immutably with Spread, map, filter, and reduce',
    'Combine Closures and Pure Functions cleanly in real web apps while decoupling business logic from DOM/API side effects',
  ],
  expectedOutput:
    'A working JavaScript counter closure and pure calculateAverage utility producing:\n1\n2\n3\n2\n0\nAverage: 80',
  commonMistakes: [
    'Confusing Scope (lookup rules) with Closure (retaining a lexical environment after outer execution completes)',
    'Assuming an outer function can read variables declared inside an inner function',
    'Thinking Closures snapshot/copy primitive values instead of referencing live lexical bindings',
    'Assuming any function with a return statement is automatically Pure even when it mutates external state',
    'Using var inside async loops instead of let or an isolated closure scope',
  ],
  summary:
    'Lexical Scope defines where variables are visible based on code placement, Closures preserve access to outer lexical bindings after execution finishes, and Pure Functions compute deterministic outputs without side effects.',
  blocks: [
    {
      id: BLOCK_IDS.overview,
      type: 'info',
      title: 'Closures, Lexical Scope & Pure Functions Roadmap',
      content: `- **Scope:** Chapters 1–11 (Lexical Scope, Scope Types & Chain, Closures, Data Privacy, Loop Pitfalls, Pure Functions, Immutability, Web App Patterns, Common Mistakes, Best Practices, 5 Practical Exercises & Solutions)
- **Language:** Modern JavaScript (ES6+ / ES Modules)
- **Goal:** Write predictable, testable, bug-resistant JavaScript code ready for React, Node.js, and large-scale web applications.`,
    },
    {
      id: BLOCK_IDS.ch1Guide,
      type: 'explanation',
      title: 'Chapter 1: Introduction to Three Core JavaScript Pillars',
      content: `Intermediate and advanced JavaScript mastery rests on three foundational concepts:
1. **Lexical Scope:** Variable visibility determined by where code is written and declared.
2. **Closures:** A function's ability to remember and access variables from its outer lexical scope even after the outer function finishes.
3. **Pure Functions:** Functions that always return the exact same output for the same inputs without causing external side effects.

### Why These Three Concepts Matter
- Clean, modular code architecture
- Safe and predictable state/data management
- Protecting internal variables from accidental external mutation
- Effortless unit testing
- Clear separation between pure business logic and side effects
- Readiness for large-scale frameworks like React and Node.js`,
    },
    {
      id: BLOCK_IDS.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: Lexical Scope',
    },
    {
      id: BLOCK_IDS.ch2WhatGuide,
      type: 'explanation',
      title: '2.1 What is Lexical Scope?',
      content: `**Lexical Scope** (static scope) defines which variables a function or block can access based on **where the code is physically written**, not where it is called.

- An **inner function** can access variables declared in its **outer function** and global scope.
- An **outer function** can **never** access variables declared privately inside an inner function.

In the example below, \`greet()\` is written inside \`sayHello()\`, so it accesses both local \`message\` (\`"Hello"\`) and global \`name\` (\`"Dara"\`).`,
    },
    {
      id: BLOCK_IDS.ch2WhatCode,
      type: 'code',
      title: '2.1 Lexical Scope Example (sayHello & greet)',
      language: 'javascript',
      content: `const name = "Dara";

function sayHello() {
  const message = "Hello";

  function greet() {
    console.log(message);
    console.log(name);
  }

  greet();
}

sayHello();
// Output:
// Hello
// Dara`,
    },
    {
      id: BLOCK_IDS.ch2TypesGuide,
      type: 'explanation',
      title: '2.2 Scope Types in JavaScript (Global, Function & Block Scope)',
      content: `1. **Global Scope:** Declared outside all functions and blocks, accessible throughout the file. *(Note: In modern ES Modules, top-level variables stay scoped to their module rather than attaching to \`window\`.)*
2. **Function Scope:** Variables declared inside a function exist only within that function and its nested functions; reading them outside throws \`ReferenceError\`.
3. **Block Scope (\`{ }\`):** \`let\` and \`const\` are confined to the \`{ }\` block (such as \`if\` or \`for\`). By contrast, \`var\` ignores block boundaries and leaks to its enclosing function or global scope—which is why modern JavaScript always prefers \`const\` and \`let\`.`,
    },
    {
      id: BLOCK_IDS.ch2TypesCode,
      type: 'code',
      title: '2.2 Global, Function & Block Scope (const/let vs var)',
      language: 'javascript',
      content: `// 1. Global Scope
const websiteName = "Study Code";
function showWebsite() {
  console.log(websiteName);
}
showWebsite(); // Study Code

// 2. Function Scope
function calculate() {
  const price = 100;
  const quantity = 5;
  console.log(price * quantity); // 500
}
calculate();
// console.log(price); -> ReferenceError: price is not defined

// 3. Block Scope: let/const vs var
if (true) {
  var x = 10;
  let y = 20;
}
console.log(x); // 10 (var leaks out of the block!)
// console.log(y); -> ReferenceError: y is not defined`,
    },
    {
      id: BLOCK_IDS.ch2ChainDiffGuide,
      type: 'explanation',
      title: '2.3 Scope Chain & 2.4 Lexical Scope vs Dynamic Scope',
      content: `### 2.3 How the Scope Chain Resolves Variables
When code references a variable, JavaScript walks outward step by step:
1. Check the **current local scope**.
2. If not found, walk up to the **immediate outer scope**.
3. Continue climbing outward toward the **global scope**.
4. If still missing, throw a **\`ReferenceError\`**.

### 2.4 Lexical Scope vs Dynamic Scope
| Comparison | Lexical Scope | Dynamic Scope |
|---|---|---|
| How Scope is Determined | By where the code is written | By the runtime call order |
| Lookup Mechanism | Scope Chain | Call Stack |
| Used by JavaScript? | **Yes (standard)** | No (except dynamic \`this\` binding) |
| Predictability | High & easy to reason about | Harder to predict |`,
    },
    {
      id: BLOCK_IDS.ch2ChainCode,
      type: 'code',
      title: '2.3 Nested Scope Chain Example (first -> second -> third)',
      language: 'javascript',
      content: `const a = "Global";

function first() {
  const b = "First";

  function second() {
    const c = "Second";

    function third() {
      console.log(c); // Found in second()
      console.log(b); // Found in first()
      console.log(a); // Found in Global scope
    }

    third();
  }

  second();
}

first();
// Output:
// Second
// First
// Global`,
    },
    {
      id: BLOCK_IDS.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: Closures',
    },
    {
      id: BLOCK_IDS.ch3IntroGuide,
      type: 'explanation',
      title: '3.1 What is a Closure? & 3.2 Five-Step Execution Breakdown',
      content: `A **Closure** is a function's ability to preserve and access its surrounding **Lexical Environment** even after the outer function that created it has finished running.

### How \`outerFunction\` + \`innerFunction\` Works in 5 Steps
1. \`outerFunction()\` defines a local variable \`message = "Hello Study Code"\`.
2. \`innerFunction()\` is created inside and references \`message\`.
3. \`outerFunction()\` returns \`innerFunction\` instead of running it immediately.
4. \`const myFunction = outerFunction()\` executes the outer function and stores the returned inner function.
5. Calling \`myFunction()\` still logs \`"Hello Study Code"\` because the closure keeps \`message\` alive!`,
    },
    {
      id: BLOCK_IDS.ch3FirstCode,
      type: 'code',
      title: '3.2 First Closure Example',
      language: 'javascript',
      content: `function outerFunction() {
  const message = "Hello Study Code";

  function innerFunction() {
    console.log(message);
  }

  return innerFunction;
}

const myFunction = outerFunction();
myFunction(); // Hello Study Code`,
    },
    {
      id: BLOCK_IDS.ch3CounterCode,
      type: 'code',
      title: '3.3 Retaining State & 3.4 Independent Instances (counterA vs counterB)',
      language: 'javascript',
      content: `function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

// Each call to createCounter() creates a brand-new independent lexical environment
const counterA = createCounter();
const counterB = createCounter();

console.log(counterA()); // 1
console.log(counterA()); // 2
console.log(counterB()); // 1 (counterB has its own separate count!)
console.log(counterB()); // 2`,
    },
    {
      id: BLOCK_IDS.ch3PrivacyEventsGuide,
      type: 'explanation',
      title: '3.5 Data Privacy & 3.6 Event Listener Closures',
      content: `- **3.5 Data Privacy (Private State):** By keeping variables inside a factory function (like \`balance\` inside \`createBankAccount\`) and returning only controlled methods (\`deposit\`, \`withdraw\`, \`getBalance\`), external code cannot tamper with \`account.balance\` directly (\`account.balance\` evaluates to \`undefined\`).
- **3.6 Event Listeners:** DOM handlers frequently rely on closures so callbacks remember click counts, element state, or debounced timers long after setup code finishes running.`,
    },
    {
      id: BLOCK_IDS.ch3BankCode,
      type: 'code',
      title: '3.5 Data Privacy with Closure (createBankAccount)',
      language: 'javascript',
      content: `function createBankAccount(initialBalance) {
  let balance = initialBalance; // Private via closure

  return {
    deposit(amount) {
      if (amount <= 0) return "Invalid amount";
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount <= 0 || amount > balance) return "Invalid withdrawal";
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    },
  };
}

const account = createBankAccount(1000);
console.log(account.getBalance()); // 1000
console.log(account.deposit(500)); // 1500
console.log(account.withdraw(200)); // 1300
console.log(account.balance); // undefined (cannot access directly!)`,
    },
    {
      id: BLOCK_IDS.ch3EventCode,
      type: 'code',
      title: '3.6 Closure in DOM Event Listeners',
      language: 'html',
      content: `<button id="clickBtn">Click Me</button>

<script>
  function createClickHandler() {
    let count = 0;
    return function () {
      count++;
      console.log(\`Clicked \${count} times\`);
    };
  }

  const handleClick = createClickHandler();
  document.getElementById("clickBtn").addEventListener("click", handleClick);
</script>`,
    },
    {
      id: BLOCK_IDS.ch3LoopsGuide,
      type: 'explanation',
      title: '3.7 Closures & Loops: Why var Prints 4, 4, 4 and How to Fix It',
      content: `When using \`var i = 1\` inside a \`for\` loop with \`setTimeout\`, all three callbacks share **the single function-scoped \`i\`**. By the time the timers fire after 1 second, the loop has finished and \`i\` equals \`4\`, printing \`4, 4, 4\`.

- **Fix 1 (Modern):** Use \`let i = 1\`, which creates a fresh per-iteration binding for each callback.
- **Fix 2 (Classic IIFE Closure):** Wrap the timer in an immediately invoked function \`(function (number) { ... })(i)\` to lock each iteration's value into its own scope.`,
    },
    {
      id: BLOCK_IDS.ch3LoopsCode,
      type: 'code',
      title: '3.7 Loop Closure Pitfall (var) & Fixes (let and IIFE)',
      language: 'javascript',
      content: `// Problem with var -> prints 4, 4, 4
for (var i = 1; i <= 3; i++) {
  setTimeout(function () {
    console.log("var:", i);
  }, 1000);
}

// Solution 1: Use let (prints 1, 2, 3)
for (let j = 1; j <= 3; j++) {
  setTimeout(function () {
    console.log("let:", j);
  }, 1000);
}

// Solution 2: Isolate each value with an IIFE closure (prints 1, 2, 3)
for (var k = 1; k <= 3; k++) {
  (function (number) {
    setTimeout(function () {
      console.log("IIFE:", number);
    }, 1000);
  })(k);
}`,
    },
    {
      id: BLOCK_IDS.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: Pure Functions',
    },
    {
      id: BLOCK_IDS.ch4IntroGuide,
      type: 'explanation',
      title: '4.1–4.4 Pure Functions, Impure Functions & Side Effects',
      content: `A **Pure Function** obeys two strict rules:
1. **Deterministic:** Same inputs **always** produce the exact same output.
2. **No Side Effects:** It never alters anything outside itself.

### 7 Common Side Effects (Makes a Function Impure)
1. Mutating a global variable
2. Mutating an object or array passed in as an argument
3. Logging to \`console.log()\`
4. Updating the DOM
5. Sending HTTP requests
6. Writing to a database
7. Reading/writing \`localStorage\``,
    },
    {
      id: BLOCK_IDS.ch4PureImpureCode,
      type: 'code',
      title: '4.2 Pure Functions vs 4.3 Impure Global Mutation',
      language: 'javascript',
      content: `// 4.2 Pure Functions: deterministic & zero side effects
function add(a, b) {
  return a + b;
}
function calculateArea(width, height) {
  return width * height;
}
console.log(add(10, 20)); // Always 30
console.log(calculateArea(10, 5)); // Always 50

// 4.3 Impure: depends on & mutates external global state
let total = 100;
function addAmountImpure(amount) {
  total += amount;
  return total;
}
console.log(addAmountImpure(50)); // 150
console.log(addAmountImpure(50)); // 200 (same input, different output!)

// Pure Refactor: pass all dependencies explicitly
function addAmountPure(currentTotal, amount) {
  return currentTotal + amount;
}
console.log(addAmountPure(100, 50)); // 150
console.log(addAmountPure(100, 50)); // 150`,
    },
    {
      id: BLOCK_IDS.ch4ImmutabilityGuide,
      type: 'explanation',
      title: '4.5 Immutable Data & 4.6 Pure Array Methods',
      content: `**Immutability** means returning a brand-new copy instead of modifying existing objects or arrays in place:
- Use the **Spread Operator (\`{ ...user, age: 25 }\`)** to return updated objects without mutating the original reference. *(Important note: Spread creates a **shallow copy**—nested objects inside still share references unless deeply cloned too.)*
- Prefer non-mutating functional array methods like **\`map()\`**, **\`filter()\`**, and **\`reduce()\`** over mutating methods like \`push()\` or \`sort()\` directly on external arrays.`,
    },
    {
      id: BLOCK_IDS.ch4ImmutableCode,
      type: 'code',
      title: '4.4 Mutating Objects (Impure) vs 4.5 Immutable Spread Update (Pure)',
      language: 'javascript',
      content: `const user = { name: "Dara", age: 20 };

// Impure: mutates original object
function updateUserImpure(target) {
  target.age = 25;
  return target;
}

// Pure: returns a new object using Spread
function updateUserPure(target) {
  return { ...target, age: 25 };
}

const updatedUser = updateUserPure(user);
console.log(user);        // { name: "Dara", age: 20 }
console.log(updatedUser); // { name: "Dara", age: 25 }`,
    },
    {
      id: BLOCK_IDS.ch4ArrayCode,
      type: 'code',
      title: '4.6 Pure Array Operations (map, filter, reduce & Student Filtering)',
      language: 'javascript',
      content: `const numbers = [1, 2, 3, 4, 5, 6];

const doubleNumbers = (arr) => arr.map((n) => n * 2);
const getEvenNumbers = (arr) => arr.filter((n) => n % 2 === 0);
const calculateTotal = (arr) => arr.reduce((total, n) => total + n, 0);

console.log(doubleNumbers(numbers));  // [2, 4, 6, 8, 10, 12]
console.log(getEvenNumbers(numbers)); // [2, 4, 6]
console.log(calculateTotal(numbers)); // 21
console.log(numbers); // Original array unchanged!

const students = [
  { name: "Dara", score: 85 },
  { name: "Sokha", score: 45 },
  { name: "Vanna", score: 90 },
  { name: "Mony", score: 60 },
];

function getPassedStudents(list) {
  return list.filter((student) => student.score >= 50);
}
console.log(getPassedStudents(students));`,
    },
    {
      id: BLOCK_IDS.ch5Heading,
      type: 'heading',
      title: 'Chapter 5: Closures vs Pure Functions',
    },
    {
      id: BLOCK_IDS.ch5DiffGuide,
      type: 'explanation',
      title: '5.1 Key Differences & How Closures Can Also Be Pure',
      content: `| Comparison | Closure | Pure Function |
|---|---|---|
| Primary Purpose | Retain & use an outer Lexical Environment | Compute output with zero side effects |
| Remembers Outer Variables? | Yes | Optional (only if read-only/unchanged) |
| Modifies External State? | Allowed | Forbidden |
| Deterministic Output? | Can vary over calls | Always identical for same inputs |
| Typical Uses | Data privacy, stateful factories, listeners | Calculations, testing, data transforms |

**Important Insight:** A closure is **not** automatically impure! A counter closure mutates closed-over \`count\` (impure), whereas \`createCalculator()\` closing over a constant \`const taxRate = 0.10\` is **both** a Closure and a Pure Function.`,
    },
    {
      id: BLOCK_IDS.ch5DiffCode,
      type: 'code',
      title: '5.2 Stateful Counter Closure (Impure) vs Constant Tax Closure (Pure)',
      language: 'javascript',
      content: `// Closure that mutates state -> NOT pure
function createCounter() {
  let count = 0;
  return () => ++count;
}

// Closure reading an immutable constant -> BOTH Closure AND Pure!
function createCalculator() {
  const taxRate = 0.10;
  return function calculateTax(price) {
    return price * taxRate;
  };
}

const calculateTax = createCalculator();
console.log(calculateTax(100)); // 10
console.log(calculateTax(200)); // 20`,
    },
    {
      id: BLOCK_IDS.ch6Heading,
      type: 'heading',
      title: 'Chapter 6: Real-World Web Application Patterns',
    },
    {
      id: BLOCK_IDS.ch6AuthCode,
      type: 'code',
      title: '6.1 User Authentication State Closure (Plus Server Security Note)',
      language: 'javascript',
      content: `// Note: Real production auth must always verify sessions/tokens on the backend server.
function createAuth() {
  let isLoggedIn = false;

  return {
    login() {
      isLoggedIn = true;
      return "Login Successful";
    },
    logout() {
      isLoggedIn = false;
      return "Logout Successful";
    },
    checkStatus() {
      return isLoggedIn;
    },
  };
}

const auth = createAuth();
console.log(auth.checkStatus()); // false
console.log(auth.login());       // Login Successful
console.log(auth.checkStatus()); // true`,
    },
    {
      id: BLOCK_IDS.ch6ThemeCode,
      type: 'code',
      title: '6.2 Theme Switcher Closure (HTML + CSS + JS)',
      language: 'html',
      content: `<style>
  body.light { background: #ffffff; color: #0f172a; }
  body.dark { background: #121212; color: #f8fafc; }
</style>

<button id="themeBtn">Change Theme</button>

<script>
  function createThemeSwitcher() {
    let currentTheme = "light";
    return function () {
      currentTheme = currentTheme === "light" ? "dark" : "light";
      document.body.className = currentTheme;
      return currentTheme;
    };
  }

  const switchTheme = createThemeSwitcher();
  document.getElementById("themeBtn").addEventListener("click", switchTheme);
</script>`,
    },
    {
      id: BLOCK_IDS.ch6CartSearchCode,
      type: 'code',
      title: '6.3 Pure Shopping Cart Total & 6.4 Pure Product Search',
      language: 'javascript',
      content: `const cart = [
  { name: "Keyboard", price: 25, quantity: 2 },
  { name: "Mouse", price: 15, quantity: 1 },
];

function calculateCartTotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}
console.log("Cart Total:", calculateCartTotal(cart)); // 65

const products = ["Laptop", "Keyboard", "Mouse", "Monitor", "Headphone"];

function searchProducts(items, keyword) {
  return items.filter((product) =>
    product.toLowerCase().includes(keyword.toLowerCase())
  );
}
console.log("Search 'key':", searchProducts(products, "key")); // ["Keyboard"]`,
    },
    {
      id: BLOCK_IDS.ch7Heading,
      type: 'heading',
      title: 'Chapter 7: Four Common Beginner Mistakes',
    },
    {
      id: BLOCK_IDS.ch7MistakesWarn,
      type: 'warning',
      title: '7.1–7.4 Avoid These Four Scope, Closure & Purity Traps',
      content: `1. **7.1 Confusing Scope with Closure:** Scope is the visibility rule; Closure is a function carrying its lexical environment after outer execution finishes.
2. **7.2 Assuming Outer Functions Can Read Inner Variables:** Inner functions see outward, never the reverse—reading \`secret\` outside \`inner()\` throws \`ReferenceError\`.
3. **7.3 Thinking Closures Copy Values Instead of Live Bindings:** Closures reference the **live variable binding**, so reassigning \`message = "Welcome"\` before returning \`inner\` causes \`inner()\` to print \`"Welcome"\`.
4. **7.4 Assuming Every Function with \`return\` is Pure:** A function that mutates external state (\`count++\`) and returns \`count\` is still **Impure**.`,
    },
    {
      id: BLOCK_IDS.ch7MistakesCode,
      type: 'code',
      title: '7.2–7.4 Code Demonstrating Live Bindings & Impure Returns',
      language: 'javascript',
      content: `// 7.3 Closure uses the live lexical binding, not an old snapshot
function outerLiveBinding() {
  let message = "Hello";
  function inner() {
    console.log(message);
  }
  message = "Welcome";
  return inner;
}
const showWelcome = outerLiveBinding();
showWelcome(); // Welcome

// 7.4 Having a return statement does NOT make a function pure!
let globalCount = 0;
function getCountImpure() {
  globalCount++; // Side effect!
  return globalCount;
}`,
    },
    {
      id: BLOCK_IDS.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Clean JavaScript Best Practices',
    },
    {
      id: BLOCK_IDS.ch8BestGuide,
      type: 'explanation',
      title: '8.1–8.6 Six Production Guidelines',
      content: `1. **Use \`const\` by default**, and reach for \`let\` only when reassignment is genuinely required.
2. **Minimize Global Variables** to avoid naming collisions across modules.
3. **Use Closures for Private State** so sensitive internal values aren't exposed directly.
4. **Keep Calculations Pure** (e.g., \`calculateDiscount(price, discount)\`).
5. **Avoid Mutating Input Objects/Arrays**—return fresh copies with Spread or array helpers.
6. **Decouple Pure Logic from Side Effects**—compute values in pure functions first, then pass results into thin DOM/network functions.`,
    },
    {
      id: BLOCK_IDS.ch8BestCode,
      type: 'code',
      title: '8.3–8.6 Decoupling Pure Business Logic from DOM Side Effects',
      language: 'javascript',
      content: `// Pure calculation function: easy to unit-test without a browser DOM
function calculateDiscount(price, discountPercent) {
  return price - (price * discountPercent) / 100;
}

function calculateTotal(price, quantity) {
  return price * quantity;
}

// Separate side-effect layer handles DOM updates
function displayTotal(totalValue) {
  const el = document.getElementById("result");
  if (el) el.textContent = String(totalValue);
}

const orderTotal = calculateTotal(20, 5);
console.log("Discounted:", calculateDiscount(orderTotal, 10)); // 90`,
    },
    {
      id: BLOCK_IDS.ch9And10Heading,
      type: 'heading',
      title: 'Chapters 9–10: Practical Exercises (1–5) & Sample Solutions',
    },
    {
      id: BLOCK_IDS.ch9ExercisesGuide,
      type: 'explanation',
      title: '9.1–9.5 Five Practice Challenges',
      content: `1. **Exercise 1 (Lexical Scope):** Create global \`schoolName = "Study Code"\`, \`showStudent()\` with local \`studentName = "Dara"\`, and an inner \`display()\` printing \`School: Study Code\` and \`Student: Dara\`.
2. **Exercise 2 (Closure Counter):** Build \`createCounter()\` starting at \`0\` with \`increment()\`, \`decrement()\`, \`reset()\`, and \`getValue()\` producing \`1, 2, 3, 2, 0\`.
3. **Exercise 3 (Pure Average):** Write \`calculateAverage(scores)\` returning \`80\` for \`[80, 90, 70, 60, 100]\` without mutating \`scores\`.
4. **Exercise 4 (Bank Account Closure):** Build \`createBankAccount(initialBalance)\` supporting safe \`deposit\`, \`withdraw\`, and \`getBalance\` without exposing \`balance\`.
5. **Exercise 5 (Pure Array Utilities):** Build \`getEvenNumbers\`, \`getOddNumbers\`, and \`getTotal\` on \`[1..10]\` yielding \`[2,4,6,8,10]\`, \`[1,3,5,7,9]\`, and \`55\`.`,
    },
    {
      id: BLOCK_IDS.ch10SolutionsPart1Code,
      type: 'code',
      title: '10.1–10.3 Sample Solutions: Lexical Scope, Counter & Pure Average',
      language: 'javascript',
      content: `// Solution 1: Lexical Scope
const schoolName = "Study Code";
function showStudent() {
  const studentName = "Dara";
  function display() {
    console.log("School:", schoolName);
    console.log("Student:", studentName);
  }
  display();
}
showStudent();

// Solution 2: Closure Counter
function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    decrement: () => --count,
    reset: () => (count = 0),
    getValue: () => count,
  };
}
const counter = createCounter();
console.log(counter.increment(), counter.increment(), counter.increment(), counter.decrement(), counter.reset());

// Solution 3: Pure Average
function calculateAverage(scores) {
  if (scores.length === 0) return 0;
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}
console.log(calculateAverage([80, 90, 70, 60, 100])); // 80`,
    },
    {
      id: BLOCK_IDS.ch10SolutionsPart2Code,
      type: 'code',
      title: '10.4–10.5 Sample Solutions: Bank Account & Pure Array Utilities',
      language: 'javascript',
      content: `// Solution 4: Private Bank Account Closure
function createBankAccount(initialBalance = 0) {
  let balance = initialBalance;
  return {
    deposit(amount) {
      if (amount <= 0) return "Invalid deposit";
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount <= 0 || amount > balance) return "Invalid withdrawal";
      balance -= amount;
      return balance;
    },
    getBalance: () => balance,
  };
}

// Solution 5: Pure Array Methods
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const getEvenNumbers = (arr) => arr.filter((n) => n % 2 === 0);
const getOddNumbers = (arr) => arr.filter((n) => n % 2 !== 0);
const getTotal = (arr) => arr.reduce((sum, n) => sum + n, 0);

console.log("Even:", JSON.stringify(getEvenNumbers(nums)));
console.log("Odd:", JSON.stringify(getOddNumbers(nums)));
console.log("Total:", getTotal(nums));`,
    },
    {
      id: BLOCK_IDS.practiceExercise,
      type: 'exercise',
      title: 'Hands-On Sandbox: Closure Counter & Pure Average',
      language: 'javascript',
      starterCode: `function createCounter() {
  let count = 0;
  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    },
    reset() {
      count = 0;
      return count;
    },
    getValue() {
      return count;
    },
  };
}

function calculateAverage(scores) {
  if (scores.length === 0) return 0;
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

const counter = createCounter();
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.reset());
console.log("Average:", calculateAverage([80, 90, 70, 60, 100]));`,
      expectedOutput: '1\n2\n3\n2\n0\nAverage: 80',
      content: `Run and customize this closure + pure function lab. Try adding a \`createBankAccount(1000)\` or a pure \`getPassedStudents(students)\` filter without modifying the original array.`,
    },
    {
      id: BLOCK_IDS.practiceQuiz,
      type: 'quiz',
      title: 'Closures, Lexical Scope & Pure Functions Quiz (8 Questions)',
      questions: [
        {
          question: '1. What determines variable accessibility under JavaScript Lexical Scope?',
          options: [
            'The runtime order in which functions are called',
            'Where variables and functions are physically written and declared in source code',
            'Alphabetical naming order',
            'Only global window properties',
          ],
          correctIndex: 1,
          explanation: 'Lexical (static) scope resolves variables based on code placement in the source file and walks outward along the Scope Chain.',
        },
        {
          question: '2. What error is thrown when accessing a let or const variable outside its { } block?',
          options: ['TypeError', 'SyntaxError', 'ReferenceError', 'RangeError'],
          correctIndex: 2,
          explanation: 'let and const are block-scoped, so referencing them outside their block throws a ReferenceError.',
        },
        {
          question: '3. What enables an inner function to keep accessing outer variables after the outer function has returned?',
          options: ['Hoisting', 'Closure', 'Event bubbling', 'Dynamic scoping'],
          correctIndex: 1,
          explanation: 'A closure preserves the inner function together with its outer Lexical Environment.',
        },
        {
          question: '4. What does `for (var i = 1; i <= 3; i++) { setTimeout(() => console.log(i), 1000); }` log?',
          options: ['1, 2, 3', '0, 1, 2', '4, 4, 4', 'undefined, undefined, undefined'],
          correctIndex: 2,
          explanation: 'var shares one function-scoped variable i across all iterations, which finishes at 4 before callbacks execute.',
        },
        {
          question: '5. In `outer()`, `message` starts as "Hello" and changes to "Welcome" before `return inner`. What does `inner()` log?',
          options: ['Hello', 'Welcome', 'undefined', 'ReferenceError'],
          correctIndex: 1,
          explanation: 'Closures hold a live reference to the lexical binding, not a static copy from when the inner function was defined.',
        },
        {
          question: '6. Which two conditions define a Pure Function?',
          options: [
            'Uses var and console.log()',
            'Always returns the same output for the same inputs and causes zero side effects',
            'Mutates input arrays in place',
            'Contains at least one return statement',
          ],
          correctIndex: 1,
          explanation: 'Purity requires deterministic outputs for identical arguments and no external mutations or side effects.',
        },
        {
          question: '7. How does `{ ...user, age: 25 }` behave when updating an object?',
          options: [
            'It mutates the original user object directly',
            'It creates a new shallow-copied object with age updated to 25',
            'It deletes all other properties on user',
            'It deep-clones every nested object automatically',
          ],
          correctIndex: 1,
          explanation: 'Object spread performs a shallow copy into a new object without mutating top-level properties of the original.',
        },
        {
          question: '8. Can a Closure also be a Pure Function?',
          options: [
            'No, closures are always impure',
            'Yes, if the closed-over value (e.g., const taxRate = 0.10) is never mutated and no side effects occur',
            'Only when using var instead of const',
            'Only inside setTimeout callbacks',
          ],
          correctIndex: 1,
          explanation: 'Closing over immutable constants (such as taxRate) preserves determinism and purity with zero side effects.',
        },
      ],
    },
    {
      id: BLOCK_IDS.ch11Conclusion,
      type: 'info',
      title: 'Chapter 11: Conclusion & 10 Next Topics Roadmap',
      content: `### Core Summary
- **Lexical Scope:** Determines which variables a function can see based on code placement (Global, Function, Block Scope, Scope Chain).
- **Closure:** Allows an inner function to remember and use outer lexical bindings—ideal for private state, counters, state managers, and event handlers.
- **Pure Function:** Produces deterministic outputs for identical inputs with zero side effects—ideal for testing, maintenance, and reusable transformations.

### 10 Next Topics to Master
| # | Topic | Purpose |
|---|---|---|
| 1 | JavaScript Execution Context | Understand how JS evaluates code |
| 2 | Call Stack & Event Loop | Understand synchronous vs async scheduling |
| 3 | Hoisting & Temporal Dead Zone | Master declaration & initialization phases |
| 4 | Higher-Order Functions | Functions accepting or returning functions |
| 5 | Functional Programming | Composable declarative transformations |
| 6 | \`this\`, \`call\`, \`apply\`, \`bind\` | Explicit function execution context |
| 7 | Promises & Async/Await | Structured asynchronous workflows |
| 8 | Modules & Module Scope | Clean multi-file code encapsulation |
| 9 | JavaScript Memory Management | Heap allocation & Garbage Collection |
| 10 | Memory Leaks & Closures | Preventing accidental retained references |`,
    },
  ],
};

export const CLOSURES_LEXICAL_SCOPE_LESSON_KH = {
  title: 'Closures, Lexical Scope និង Pure Functions',
  description:
    'ស្វែងយល់ស៊ីជម្រៅអំពី Lexical Scope (Global, Function, Block Scope និង Scope Chain), Closures (រក្សា State, Instance ឯករាជ្យ, Data Privacy, Event Listeners, Loop Pitfalls), Pure Functions, Immutability, ការប្រើក្នុង Web App កំហុសញឹកញាប់ និង Best Practices។',
  objectives: [
    'ពន្យល់ពី Lexical Scope vs Dynamic Scope និងតាមដានការស្វែងរកអថេរក្នុង Global, Function, Block Scope និង Scope Chain',
    'យល់ពីរបៀបដែល Closure រក្សា Lexical Environment ទោះបី Function ខាងក្រៅបញ្ចប់ដំណើរការហើយក៏ដោយ',
    'បង្កើត Counter, Instance ឯករាជ្យ, Bank Account ឯកជន និង DOM Event Listeners ដោយប្រើ Closure',
    'ដោះស្រាយបញ្ហា Closure ក្នុង Loop ដែលបណ្ដាលមកពី var ដោយប្រើ let ឬ IIFE',
    'បែងចែក Pure Functions ពី Impure Functions កំណត់អត្តសញ្ញាណ Side Effects និងប្រើ Spread, map, filter, reduce ដោយមិនកែទិន្នន័យដើម',
    'បំបែក Pure Logic ចេញពី DOM/API Side Effects និងអនុវត្តលំហាត់ទាំង ៥ នៅក្នុង Web Application',
  ],
  commonMistakes: [
    'ច្រឡំរវាង Scope (ច្បាប់ស្វែងរកអថេរ) និង Closure (ការរក្សា Lexical Environment ក្រោយ Function ខាងក្រៅចប់)',
    'គិតថា Function ខាងក្រៅអាចចូលប្រើអថេរខាងក្នុងរបស់ Inner Function បាន',
    'គិតថា Closure ចម្លងតម្លៃអថេរទុកជា Snapshot ជំនួសឱ្យការភ្ជាប់ Lexical Binding ពិតប្រាកដ',
    'គិតថា Function ដែលមាន return សុទ្ធតែជា Pure Function បើទោះវាកែប្រែ Global State ក៏ដោយ',
    'ប្រើ var នៅក្នុង Async Loop ជំនួសឱ្យ let ឬ IIFE Closure',
  ],
  summary:
    'Lexical Scope កំណត់ថា Function អាចមើលឃើញអថេរណាខ្លះ, Closure អនុញ្ញាតឱ្យ Function ចងចាំ និងប្រើអថេរពី Scope ខាងក្រៅ និង Pure Function ផ្ដល់ Output ដូចគ្នាសម្រាប់ Input ដូចគ្នាដោយគ្មាន Side Effects។',
  blocks: {
    [BLOCK_IDS.overview]: {
      title: 'ផែនទីសិក្សា៖ Closures, Lexical Scope និង Pure Functions',
      content: `- **វិសាលភាព៖** ជំពូកទី១–១១ (Lexical Scope, ប្រភេទ Scope & Scope Chain, Closures, Data Privacy, Loop Pitfalls, Pure Functions, Immutability, Web App Patterns, កំហុសញឹកញាប់, Best Practices, លំហាត់ ៥ និងចម្លើយគំរូ)
- **ភាសា៖** Modern JavaScript (ES6+ / ES Modules)
- **គោលដៅ៖** សរសេរកូដ JavaScript ដែលមានរចនាសម្ព័ន្ធល្អ ងាយធ្វើតេស្ត សុវត្ថិភាព និងត្រៀមខ្លួនសម្រាប់ React និង Web App ទំហំធំ។`,
    },
    [BLOCK_IDS.ch1Guide]: {
      title: 'ជំពូកទី១៖ សេចក្ដីផ្ដើម (Introduction)',
      content: `ក្នុងការសរសេរកម្មវិធី JavaScript កម្រិតមធ្យម និងកម្រិតខ្ពស់ មានគោលគំនិតសំខាន់ៗចំនួនបីដែលត្រូវយល់ឱ្យច្បាស់៖
1. **Lexical Scope** – វិសាលភាពនៃអថេរដែលកំណត់តាមទីតាំងប្រកាសកូដ។
2. **Closures** – សមត្ថភាពរបស់ Function ក្នុងការចងចាំ និងប្រើប្រាស់អថេរពី Scope ខាងក្រៅ។
3. **Pure Functions** – អនុគមន៍ដែលផ្ដល់លទ្ធផលដូចគ្នាជានិច្ច នៅពេលទទួលបាន Input ដូចគ្នា និងមិនបង្កផលប៉ះពាល់ដល់ទិន្នន័យខាងក្រៅ។

### សារៈសំខាន់នៃគោលគំនិតទាំងបី
- រចនាសម្ព័ន្ធកូដល្អ និងការគ្រប់គ្រងទិន្នន័យបានត្រឹមត្រូវ
- ការការពារអថេរពីការកែប្រែដោយមិនចាំបាច់
- ការធ្វើតេស្តកូដងាយស្រួល និងបំបែក Logic ឱ្យមានភាពច្បាស់លាស់
- មូលដ្ឋានសម្រាប់ការអភិវឌ្ឍ Web Application ទំហំធំ`,
    },
    [BLOCK_IDS.ch2Heading]: {
      title: 'ជំពូកទី២៖ Lexical Scope',
    },
    [BLOCK_IDS.ch2WhatGuide]: {
      title: '២.១ តើ Lexical Scope ជាអ្វី?',
      content: `**Lexical Scope** គឺជាគោលការណ៍របស់ JavaScript ដែលកំណត់ថា Function ឬ Block មួយអាចចូលប្រើអថេរណាខ្លះ ដោយផ្អែកលើ**ទីតាំងដែលកូដត្រូវបានសរសេរ និងប្រកាស**។

- Function ខាងក្នុងអាចចូលប្រើអថេររបស់ Function ខាងក្រៅ និង Global Scope បាន។
- ប៉ុន្តែ Function ខាងក្រៅ**មិនអាច**ចូលប្រើអថេរដែលប្រកាសនៅក្នុង Function ខាងក្នុងបានទេ។

ក្នុងឧទាហរណ៍ \`greet()\` ត្រូវបានសរសេរនៅក្នុង \`sayHello()\` ដូច្នេះវាអាចប្រើទាំង \`message\` (\`"Hello"\`) និង \`name\` (\`"Dara"\`) បាន។`,
    },
    [BLOCK_IDS.ch2WhatCode]: {
      title: '២.១ ឧទាហរណ៍ទី១៖ Lexical Scope (sayHello និង greet)',
    },
    [BLOCK_IDS.ch2TypesGuide]: {
      title: '២.២ ប្រភេទ Scope ក្នុង JavaScript (Global, Function និង Block Scope)',
      content: `1. **Global Scope:** ប្រកាសនៅខាងក្រៅ Function និង Block ផ្សេងៗ អាចប្រើបានពីទីតាំងជាច្រើន *(ចំណាំ៖ ក្នុង ES Module អថេរ Top-level មិនក្លាយជា Property របស់ \`window\` ទេ)*។
2. **Function Scope:** អថេរប្រកាសក្នុង Function អាចប្រើបានតែក្នុង Function នោះ និង Scope ខាងក្នុងវាប៉ុណ្ណោះ (ហៅក្រៅ Function នឹងចេញ \`ReferenceError\`)។
3. **Block Scope (\`{ }\`):** \`let\` និង \`const\` ប្រើបានតែក្នុង \`{ }\`។ ដោយឡែក \`var\` មិនមាន Block Scope ទេ វាមាន Function Scope ដូច្នេះគេណែនាំឱ្យប្រើ \`const\` និង \`let\` ជំនួស \`var\`។`,
    },
    [BLOCK_IDS.ch2TypesCode]: {
      title: '២.២ ឧទាហរណ៍ Global, Function និង Block Scope (let/const vs var)',
    },
    [BLOCK_IDS.ch2ChainDiffGuide]: {
      title: '២.៣ Scope Chain និង ២.៤ Lexical Scope vs Dynamic Scope',
      content: `### ២.៣ យន្តការ Scope Chain
នៅពេល Function ត្រូវការប្រើអថេរមួយ JavaScript ស្វែងរកតាមលំដាប់៖
1. ស្វែងរកក្នុង **Local Scope** របស់ខ្លួន។
2. បើរកមិនឃើញ ស្វែងរកក្នុង **Scope ខាងក្រៅ**។
3. បន្តស្វែងរកឡើងទៅ **Scope ខាងលើ** រហូតដល់ Global។
4. បើមិនមានទេ នឹងបង្កើត **\`ReferenceError\`**។

### ២.៤ ភាពខុសគ្នារវាង Lexical Scope និង Dynamic Scope
| ចំណុចប្រៀបធៀប | Lexical Scope | Dynamic Scope |
|---|---|---|
| ការកំណត់ Scope | ផ្អែកលើទីតាំងសរសេរកូដ | ផ្អែកលើលំដាប់ហៅ Function |
| ការស្វែងរកអថេរ | តាម Scope Chain | តាម Call Stack |
| JavaScript | **ប្រើប្រាស់** | មិនប្រើជាគោលការណ៍ទេ |
| ភាពងាយយល់ | ងាយព្យាករណ៍ | ពិបាកព្យាករណ៍ជាង |`,
    },
    [BLOCK_IDS.ch2ChainCode]: {
      title: '២.៣ ឧទាហរណ៍ Scope Chain (first -> second -> third)',
    },
    [BLOCK_IDS.ch3Heading]: {
      title: 'ជំពូកទី៣៖ Closures',
    },
    [BLOCK_IDS.ch3IntroGuide]: {
      title: '៣.១ និយមន័យ Closure និង ៣.២ ការពន្យល់តាម ៥ ជំហាន',
      content: `**Closure** គឺជាសមត្ថភាពរបស់ Function ក្នុងការរក្សាទុក និងចងចាំ **Lexical Environment** របស់ខ្លួន ទោះបីជា Function ខាងក្រៅដែលបង្កើតវាបានបញ្ចប់ការដំណើរការរួចក៏ដោយ។

### ដំណើរការទាំង ៥ ជំហាន
1. បង្កើត \`outerFunction()\` ដែលមានអថេរ \`message = "Hello Study Code"\`។
2. បង្កើត \`innerFunction()\` នៅខាងក្នុងដែលប្រើ \`message\`។
3. បញ្ជូន (\`return\`) \`innerFunction\` ចេញពី \`outerFunction\`។
4. ហៅ \`const myFunction = outerFunction()\` ដើម្បីរក្សាទុក Function ខាងក្នុង។
5. ហៅ \`myFunction()\` ហើយវានៅតែអាចបោះពុម្ព \`"Hello Study Code"\` បានដោយសារ Closure។`,
    },
    [BLOCK_IDS.ch3FirstCode]: {
      title: '៣.២ ឧទាហរណ៍ដំបូងនៃ Closure',
    },
    [BLOCK_IDS.ch3CounterCode]: {
      title: '៣.៣ រក្សាតម្លៃអថេរ និង ៣.៤ បង្កើត Instance ឯករាជ្យ (counterA vs counterB)',
    },
    [BLOCK_IDS.ch3PrivacyEventsGuide]: {
      title: '៣.៥ Closure សម្រាប់ Data Privacy និង ៣.៦ Event Listeners',
      content: `- **៣.៥ Data Privacy (Private State):** អថេរ \`balance\` ក្នុង \`createBankAccount()\` ត្រូវបានការពារដោយ Closure ដូច្នេះកូដខាងក្រៅមិនអាចចូលកែប្រែដោយផ្ទាល់បានទេ (\`account.balance\` ផ្ដល់ \`undefined\`) — អាចប្រើបានតែតាម \`deposit()\`, \`withdraw()\`, \`getBalance()\`។
- **៣.៦ Event Listeners:** Closure ត្រូវបានប្រើច្រើនក្នុង Event Listeners ដើម្បីចងចាំចំនួនដងចុច (\`count\`) ឬ State របស់ UI។`,
    },
    [BLOCK_IDS.ch3BankCode]: {
      title: '៣.៥ ឧទាហរណ៍ Closure សម្រាប់ Data Privacy (createBankAccount)',
    },
    [BLOCK_IDS.ch3EventCode]: {
      title: '៣.៦ ឧទាហរណ៍ Closure ក្នុង JavaScript Event Listener',
    },
    [BLOCK_IDS.ch3LoopsGuide]: {
      title: '៣.៧ Closure និង Loop៖ មូលហេតុ var បង្ហាញ 4, 4, 4 និងវិធីដោះស្រាយ',
      content: `ពេលប្រើ \`var i = 1\` ក្នុង \`for\` Loop ជាមួយ \`setTimeout\` អថេរ \`var\` មាន Function Scope ដូច្នេះ Function ទាំងបីចូលប្រើ \`i\` តែមួយ។ ពេល Timer ដំណើរការ Loop បានបញ្ចប់ហើយ \`i\` ស្មើ \`4\` (បង្ហាញ \`4, 4, 4\`)។

- **វិធីដោះស្រាយទី១៖ ប្រើ \`let\`** — \`let\` បង្កើត Binding ដាច់ដោយឡែកសម្រាប់ការវិលនីមួយៗ (បង្ហាញ \`1, 2, 3\`)។
- **វិធីដោះស្រាយទី២៖ ប្រើ IIFE Closure** — \`(function(number){ ... })(i)\` បង្កើត Scope ថ្មីសម្រាប់តម្លៃនីមួយៗ។`,
    },
    [BLOCK_IDS.ch3LoopsCode]: {
      title: '៣.៧ បញ្ហា Loop ជាមួយ var និងវិធីកែដោយ let / IIFE',
    },
    [BLOCK_IDS.ch4Heading]: {
      title: 'ជំពូកទី៤៖ Pure Functions',
    },
    [BLOCK_IDS.ch4IntroGuide]: {
      title: '៤.១–៤.៤ Pure Functions, Impure Functions និង Side Effects ទាំង ៧',
      content: `**Pure Function** មានលក្ខណៈសំខាន់ពីរ៖
1. ទទួលបាន Input ដូចគ្នា នឹងផ្ដល់ **Output ដូចគ្នាជានិច្ច**។
2. **មិនបង្ក Side Effects** ទៅលើទិន្នន័យ ឬស្ថានភាពខាងក្រៅ។

### ឧទាហរណ៍ Side Effects ទាំង ៧ (ធ្វើឱ្យ Function ក្លាយជា Impure)
1. កែប្រែ Global Variable
2. កែប្រែ Object ឬ Array ពីខាងក្រៅ
3. បង្ហាញទិន្នន័យតាម \`console.log()\`
4. កែប្រែ DOM
5. ផ្ញើ HTTP Request
6. សរសេរទិន្នន័យទៅ Database
7. ប្រើប្រាស់ \`localStorage\``,
    },
    [BLOCK_IDS.ch4PureImpureCode]: {
      title: '៤.២ Pure Functions vs ៤.៣ Impure Functions និងវិធីកែតម្រូវ',
    },
    [BLOCK_IDS.ch4ImmutabilityGuide]: {
      title: '៤.៥ Immutable Data និង ៤.៦ Pure Function ជាមួយ Array',
      content: `**Immutable Data** មានន័យថា មិនកែប្រែទិន្នន័យដើមដោយផ្ទាល់ ប៉ុន្តែបង្កើតទិន្នន័យថ្មីនៅពេលត្រូវការផ្លាស់ប្ដូរ៖
- ប្រើ **Spread Operator (\`{ ...user, age: 25 }\`)** ដើម្បីចម្លង Object ថ្មី *(ចំណាំ៖ Spread បង្កើតតែ Shallow Copy ប៉ុណ្ណោះ បើមាន Nested Object ត្រូវចម្លងជ្រៅផង)*។
- ប្រើ Array Methods បែប Functional ដូចជា **\`map()\`**, **\`filter()\`**, និង **\`reduce()\`** ដែលមិនប៉ះពាល់ Array ដើម។`,
    },
    [BLOCK_IDS.ch4ImmutableCode]: {
      title: '៤.៤ ការកែ Object ដើម vs ៤.៥ Immutable Spread Update',
    },
    [BLOCK_IDS.ch4ArrayCode]: {
      title: '៤.៦ ឧទាហរណ៍ map(), filter(), reduce() និង getPassedStudents',
    },
    [BLOCK_IDS.ch5Heading]: {
      title: 'ជំពូកទី៥៖ ភាពខុសគ្នារវាង Closure និង Pure Function',
    },
    [BLOCK_IDS.ch5DiffGuide]: {
      title: '៥.១ តារាងប្រៀបធៀប Closure និង Pure Function',
      content: `| ចំណុចប្រៀបធៀប | Closure | Pure Function |
|---|---|---|
| គោលបំណង | រក្សា និងប្រើ Lexical Environment | គណនាលទ្ធផលដោយគ្មាន Side Effects |
| ចងចាំអថេរ | បាន | មិនចាំបាច់ |
| ប្រើអថេរខាងក្រៅ | អាចប្រើបាន | អាចប្រើបាន បើគ្មានការបំពានលក្ខខណ្ឌ Purity |
| កែប្រែ State | អាចធ្វើបាន | មិនគួរធ្វើ |
| Output | អាចប្រែប្រួល | ដូចគ្នាសម្រាប់ Input ដូចគ្នា |
| ការប្រើប្រាស់ | Data Privacy, State Management | Calculation, Testing, Data Transformation |

**ចំណុចពិសេស៖** Closure និង Pure Function អាចនៅក្នុង Function តែមួយបាន ឧទាហរណ៍ \`createCalculator()\` ចងចាំ \`const taxRate = 0.10\` ដែលមិនត្រូវបានកែប្រែ!`,
    },
    [BLOCK_IDS.ch5DiffCode]: {
      title: '៥.២ Counter Closure (Impure) vs Calculator Closure (Pure)',
    },
    [BLOCK_IDS.ch6Heading]: {
      title: 'ជំពូកទី៦៖ ការប្រើប្រាស់ក្នុងការអភិវឌ្ឍ Web Application',
    },
    [BLOCK_IDS.ch6AuthCode]: {
      title: '៦.១ User Authentication Closure (និងចំណាំសុវត្ថិភាព Server)',
    },
    [BLOCK_IDS.ch6ThemeCode]: {
      title: '៦.២ Theme Switcher Closure (HTML + CSS + JS)',
    },
    [BLOCK_IDS.ch6CartSearchCode]: {
      title: '៦.៣ Shopping Cart និង ៦.៤ Search Function ដោយប្រើ Pure Functions',
    },
    [BLOCK_IDS.ch7Heading]: {
      title: 'ជំពូកទី៧៖ កំហុសទាំង ៤ ដែលអ្នកចាប់ផ្ដើមសរសេរកម្មវិធីជួបញឹកញាប់',
    },
    [BLOCK_IDS.ch7MistakesWarn]: {
      title: '៧.១–៧.៤ កំហុសញឹកញាប់អំពី Scope, Closure និង Purity',
      content: `1. **៧.១ ច្រឡំរវាង Scope និង Closure:** Scope ជាច្បាប់កំណត់ការចូលប្រើអថេរ រីឯ Closure ជាសមត្ថភាពរក្សា Lexical Environment។
2. **៧.២ គិតថា Function ខាងក្រៅអាចចូលប្រើអថេរខាងក្នុងបាន:** \`outer()\` មិនអាចអាន \`secret\` ក្នុង \`inner()\` បានទេ (ចេញ \`ReferenceError\`)។
3. **៧.៣ គិតថា Closure ចម្លងតម្លៃអថេរ:** Closure រក្សា Lexical Binding ផ្ទាល់ ដូច្នេះពេលកែ \`message = "Welcome"\` វានឹងបង្ហាញ \`"Welcome"\`។
4. **៧.៤ គិតថា Function ដែលមាន \`return\` សុទ្ធតែជា Pure Function:** បើវាកែប្រែ Global Variable (\`count++\`) វានៅតែជា Impure Function។`,
    },
    [BLOCK_IDS.ch7MistakesCode]: {
      title: '៧.២–៧.៤ កូដបង្ហាញ Live Lexical Binding និង Impure Return',
    },
    [BLOCK_IDS.ch8Heading]: {
      title: 'ជំពូកទី៨៖ Best Practices',
    },
    [BLOCK_IDS.ch8BestGuide]: {
      title: '៨.១–៨.៦ គោលការណ៍ទាំង ៦ សម្រាប់កូដ JavaScript គុណភាពខ្ពស់',
      content: `1. **ប្រើ \`const\` ជាលំនាំដើម** — ប្រើ \`let\` តែពេលចាំបាច់ត្រូវផ្លាស់ប្ដូរតម្លៃ។
2. **កាត់បន្ថយ Global Variables** — ការពារការប៉ះទង្គិចរវាង Function ផ្សេងៗ។
3. **ប្រើ Closure សម្រាប់ Private State** — លាក់ព័ត៌មានសំខាន់ៗដូចជា \`password\` ឬ \`balance\`។
4. **ប្រើ Pure Functions សម្រាប់ការគណនា** — ឧ. \`calculateDiscount(price, discount)\`។
5. **ជៀសវាងការកែប្រែ Object ដើម** — ប្រើ Spread Operator ឬវិធីចម្លងទិន្នន័យសមស្រប។
6. **បំបែក Logic និង Side Effects** — គណនាដោយ Pure Function ដាច់ដោយឡែកពី Function កែប្រែ DOM។`,
    },
    [BLOCK_IDS.ch8BestCode]: {
      title: '៨.៣–៨.៦ កូដបំបែក Pure Logic ចេញពី DOM Side Effects',
    },
    [BLOCK_IDS.ch9And10Heading]: {
      title: 'ជំពូកទី៩–១០៖ លំហាត់អនុវត្ត (១–៥) និងចម្លើយគំរូ',
    },
    [BLOCK_IDS.ch9ExercisesGuide]: {
      title: '៩.១–៩.៥ តម្រូវការលំហាត់អនុវត្តទាំង ៥',
      content: `1. **លំហាត់ទី១ (Lexical Scope):** បង្កើត Global \`schoolName\`, \`showStudent()\` ដែលមាន \`studentName\`, និង Function ខាងក្នុងបង្ហាញ \`School: Study Code\` និង \`Student: Dara\`។
2. **លំហាត់ទី២ (Closure Counter):** បង្កើត \`createCounter()\` ចាប់ពី \`0\` មាន \`increment()\`, \`decrement()\`, \`reset()\`, \`getValue()\` បោះពុម្ព \`1, 2, 3, 2, 0\`។
3. **លំហាត់ទី៣ (Pure Average):** បង្កើត \`calculateAverage(scores)\` សម្រាប់ \`[80, 90, 70, 60, 100]\` បោះពុម្ព \`80\` ដោយមិនកែ Array ដើម។
4. **លំហាត់ទី៤ (Data Privacy):** បង្កើត \`createBankAccount()\` មានដាក់ប្រាក់ ដកប្រាក់ និងពិនិត្យសមតុល្យ ដោយមិនឱ្យកែ Balance ផ្ទាល់។
5. **លំហាត់ទី៥ (Array Methods):** បង្កើត \`getEvenNumbers()\`, \`getOddNumbers()\`, \`getTotal()\` សម្រាប់ \`[1..10]\` ផ្ដល់ \`[2,4,6,8,10]\`, \`[1,3,5,7,9]\` និង \`55\`។`,
    },
    [BLOCK_IDS.ch10SolutionsPart1Code]: {
      title: '១០.១–១០.៣ ចម្លើយគំរូ៖ Lexical Scope, Counter និង Pure Average',
    },
    [BLOCK_IDS.ch10SolutionsPart2Code]: {
      title: '១០.៤–១០.៥ ចម្លើយគំរូ៖ Bank Account និង Array Methods',
    },
    [BLOCK_IDS.practiceExercise]: {
      title: 'លំហាត់អនុវត្តផ្ទាល់៖ Closure Counter & Pure Average',
      content: `ដំណើរការ និងកែលម្អកូដ Closure Counter និង Pure \`calculateAverage()\` ខាងក្រោម។ សាកល្បងបន្ថែម \`createBankAccount(1000)\` ឬ \`getPassedStudents(students)\` ដោយមិនកែទិន្នន័យដើម។`,
    },
    [BLOCK_IDS.practiceQuiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង Closures, Lexical Scope & Pure Functions (៨ សំណួរ)',
      questions: [
        {
          question: '១. តើអ្វីកំណត់ការចូលប្រើអថេរក្រោមគោលការណ៍ Lexical Scope ក្នុង JavaScript?',
          options: [
            'លំដាប់នៃការហៅ Function ពេលដំណើរការ',
            'ទីតាំងដែលអថេរ និង Function ត្រូវបានសរសេរ និងប្រកាសក្នុងកូដ',
            'លំដាប់អក្ខរក្រមនៃឈ្មោះអថេរ',
            'មានតែ Property លើ window ប៉ុណ្ណោះ',
          ],
          explanation: 'Lexical Scope កំណត់វិសាលភាពអថេរតាមទីតាំងប្រកាសកូដ និងស្វែងរកឡើងតាម Scope Chain។',
        },
        {
          question: '២. តើ Error អ្វីកើតឡើងនៅពេលហៅអថេរ let ឬ const នៅខាងក្រៅ Block { } របស់វា?',
          options: ['TypeError', 'SyntaxError', 'ReferenceError', 'RangeError'],
          explanation: 'let និង const មាន Block Scope ដូច្នេះការហៅក្រៅ Block បង្កើត ReferenceError។',
        },
        {
          question: '៣. តើអ្វីអនុញ្ញាតឱ្យ Function ខាងក្នុងនៅតែចូលប្រើអថេរពី Function ខាងក្រៅបានបន្ទាប់ពីវា Return?',
          options: ['Hoisting', 'Closure', 'Event bubbling', 'Dynamic scoping'],
          explanation: 'Closure រក្សាទុក Lexical Environment របស់ Function ខាងក្រៅសម្រាប់ Function ខាងក្នុងប្រើបន្ត។',
        },
        {
          question: '៤. តើកូដ `for (var i = 1; i <= 3; i++) { setTimeout(() => console.log(i), 1000); }` បង្ហាញលទ្ធផលអ្វី?',
          options: ['1, 2, 3', '0, 1, 2', '4, 4, 4', 'undefined, undefined, undefined'],
          explanation: 'var ប្រើអថេរ i រួមគ្នាតែមួយក្នុង Loop ដូច្នេះពេល Callback ដំណើរការ តម្លៃ i បានឡើងដល់ 4 រួចហើយ។',
        },
        {
          question: '៥. ក្នុង `outer()` អថេរ `message` ចាប់ពី "Hello" រួចប្ដូរទៅ "Welcome" មុន `return inner`។ តើ `inner()` បង្ហាញអ្វី?',
          options: ['Hello', 'Welcome', 'undefined', 'ReferenceError'],
          explanation: 'Closure ចូលប្រើ Lexical Binding ផ្ទាល់ មិនមែនចម្លងតម្លៃចាស់ទេ ដូច្នេះវាឃើញ "Welcome"។',
        },
        {
          question: '៦. តើលក្ខខណ្ឌពីរណាខ្លះដែលកំណត់ Pure Function?',
          options: [
            'ប្រើ var និង console.log()',
            'Input ដូចគ្នាផ្ដល់ Output ដូចគ្នាជានិច្ច និងមិនបង្ក Side Effects',
            'កែប្រែ Array ដើមដោយផ្ទាល់',
            'ឱ្យតែមានពាក្យ return នៅខាងក្នុង',
          ],
          explanation: 'Pure Function ត្រូវតែមានលទ្ធផលដូចគ្នាសម្រាប់ Input ដូចគ្នា និងគ្មាន Side Effects ខាងក្រៅ។',
        },
        {
          question: '៧. តើកូដ `{ ...user, age: 25 }` ដំណើរការយ៉ាងដូចម្ដេច?',
          options: [
            'កែប្រែ Object user ដើមដោយផ្ទាល់',
            'បង្កើត Object ថ្មីជា Shallow Copy ដែលមាន age: 25 ដោយមិនប៉ះ user ដើម',
            'លុប Property ផ្សេងទៀតរបស់ user',
            'ចម្លង Nested Object ជ្រៅដោយស្វ័យប្រវត្តិទាំងអស់',
          ],
          explanation: 'Spread Operator បង្កើត Shallow Copy ជា Object ថ្មីដោយរក្សាទិន្នន័យដើមមិនឱ្យផ្លាស់ប្ដូរ។',
        },
        {
          question: '៨. តើ Closure អាចជា Pure Function ផងបានដែរឬទេ?',
          options: [
            'មិនបានទេ Closure តែងតែ Impure',
            'បាន ប្រសិនបើតម្លៃក្នុង Closure (ឧ. const taxRate = 0.10) មិនត្រូវបានកែប្រែ និងគ្មាន Side Effects',
            'បានតែពេលប្រើ var ប៉ុណ្ណោះ',
            'បានតែក្នុង setTimeout ប៉ុណ្ណោះ',
          ],
          explanation: 'នៅពេល Closure គ្រាន់តែអាន Constant ដែលមិនកែប្រែដូច taxRate វាជាទាំង Closure និង Pure Function។',
        },
      ],
    },
    [BLOCK_IDS.ch11Conclusion]: {
      title: 'ជំពូកទី១១៖ សេចក្ដីសន្និដ្ឋាន និងមេរៀនបន្ទាប់ទាំង ១០',
      content: `### ចំណុចសំខាន់បំផុតទាំង ៣
- **Lexical Scope:** កំណត់ថា Function អាចមើលឃើញអថេរណាខ្លះ (Global, Function, Block Scope, Scope Chain)។
- **Closure:** Function អាចចងចាំ និងប្រើអថេរពី Scope ខាងក្រៅ (Private Variables, Counter, State Management, Event Handlers)។
- **Pure Function:** Input ដូចគ្នា ផ្ដល់ Output ដូចគ្នា ដោយមិនបង្ក Side Effects (ងាយធ្វើតេស្ត ថែទាំ និងប្រើឡើងវិញ)។

### មេរៀនដែលគួររៀនបន្តបន្ទាប់
| ល.រ | មេរៀន | គោលបំណង |
|---|---|---|
| 1 | JavaScript Execution Context | យល់ពីរបៀបដែល JavaScript ដំណើរការកូដ |
| 2 | Call Stack & Event Loop | យល់ពីដំណើរការ Function និង Asynchronous |
| 3 | Hoisting & Temporal Dead Zone | យល់ពីការប្រកាសអថេរ និង Function |
| 4 | Higher-Order Functions | យល់ពី Function ដែលទទួល ឬបញ្ជូន Function |
| 5 | Functional Programming | ស្វែងយល់ពីរបៀបសរសេរកម្មវិធីបែប Functional |
| 6 | \`this\`, \`call\`, \`apply\`, \`bind\` | យល់ពី Context របស់ Function |
| 7 | Promises & Async/Await | គ្រប់គ្រង Asynchronous Operations |
| 8 | Modules & Module Scope | បែងចែកកូដជា Module ផ្សេងៗ |
| 9 | JavaScript Memory Management | យល់ពីការគ្រប់គ្រង Memory និង Garbage Collection |
| 10 | Memory Leaks & Closures | ស្វែងយល់ពីបញ្ហា Memory ដែលអាចកើតឡើង |`,
    },
  },
};
