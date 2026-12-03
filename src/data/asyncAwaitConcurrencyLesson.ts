import type { Lesson } from '../types/academy';

const BLOCK_IDS = {
  overview: 'lesson-js-2-b01',
  ch1Guide: 'lesson-js-2-b02',
  ch1Code: 'lesson-js-2-b03',
  ch2Heading: 'lesson-js-2-b04',
  ch2Guide: 'lesson-js-2-b05',
  ch2Code: 'lesson-js-2-b06',
  ch3Heading: 'lesson-js-2-b07',
  ch3Guide: 'lesson-js-2-b08',
  ch3Code: 'lesson-js-2-b09',
  ch4And5Heading: 'lesson-js-2-b10',
  ch4And5Guide: 'lesson-js-2-b11',
  ch4And5Code: 'lesson-js-2-b12',
  ch6Heading: 'lesson-js-2-b13',
  ch6Guide: 'lesson-js-2-b14',
  ch6Code: 'lesson-js-2-b15',
  ch7Heading: 'lesson-js-2-b16',
  ch7Code: 'lesson-js-2-b17',
  ch8Heading: 'lesson-js-2-b18',
  ch8Guide: 'lesson-js-2-b19',
  ch9To12Heading: 'lesson-js-2-b20',
  ch9To12Guide: 'lesson-js-2-b21',
  ch9And10Code: 'lesson-js-2-b22',
  ch11And12Code: 'lesson-js-2-b23',
  ch13Heading: 'lesson-js-2-b24',
  ch13Guide: 'lesson-js-2-b25',
  ch13Code: 'lesson-js-2-b26',
  ch14Heading: 'lesson-js-2-b27',
  ch14Guide: 'lesson-js-2-b28',
  ch14Code: 'lesson-js-2-b29',
  ch15Heading: 'lesson-js-2-b30',
  ch15Guide: 'lesson-js-2-b31',
  ch15Code: 'lesson-js-2-b32',
  ch16Heading: 'lesson-js-2-b33',
  ch16Guide: 'lesson-js-2-b34',
  ch16Code: 'lesson-js-2-b35',
  ch17Heading: 'lesson-js-2-b36',
  ch17Code: 'lesson-js-2-b37',
  ch18Heading: 'lesson-js-2-b38',
  ch18Guide: 'lesson-js-2-b39',
  ch18Code: 'lesson-js-2-b40',
  ch19Heading: 'lesson-js-2-b41',
  ch19Guide: 'lesson-js-2-b42',
  ch19Code: 'lesson-js-2-b43',
  ch20Heading: 'lesson-js-2-b44',
  ch20ExercisesGuide: 'lesson-js-2-b45',
  practiceExercise: 'lesson-js-2-b46',
  practiceQuiz: 'lesson-js-2-b47',
  ch22Conclusion: 'lesson-js-2-b48',
} as const;

export const ASYNC_AWAIT_CONCURRENCY_LESSON: Lesson = {
  id: 'lesson-js-2',
  courseId: 'course-javascript-core',
  orderIndex: 2,
  title: 'Async/Await & Concurrency Control',
  description:
    'Master Asynchronous JavaScript, the Event Loop (Call Stack, Web APIs, Task & Microtask Queues), Promises, async/await, Fetch API CRUD, try/catch/finally, Concurrency vs Parallelism, Promise.all/allSettled/race/any, Worker Concurrency Limiting, AbortController, Race Conditions & Mutex, DOM integration, and Debouncing.',
  durationMinutes: 95,
  published: true,
  objectives: [
    'Understand Asynchronous JavaScript and trace Call Stack, Web APIs, Microtask Queue, Task Queue, and Event Loop execution order',
    'Create, chain, and handle Promises (.then, .catch, .finally) as well as async functions and await (including Top-Level Await in ES Modules)',
    'Perform GET, POST, and DELETE requests with the Fetch API while validating response.ok and handling errors cleanly with try...catch...finally',
    'Distinguish Concurrency from Parallelism and select accurately among Promise.all(), Promise.allSettled(), Promise.race(), and Promise.any()',
    'Choose Sequential vs Concurrent execution, implement custom Worker Pool Concurrency Limiting, and cancel Fetch calls via AbortController',
    'Diagnose Race Conditions on shared state, enforce sequential critical sections with a Mutex lock, and optimize UI workflows with Debouncing and Web Workers',
  ],
  expectedOutput:
    'Auth ready | Curriculum ready\nAllSettled: fulfilled, rejected, fulfilled\nLimited Pool Done: Task 1, Task 2, Task 3, Task 4',
  commonMistakes: [
    'Assuming fetch() automatically rejects on HTTP 404 or 500 without checking response.ok',
    'Awaiting independent requests one by one sequentially instead of running them concurrently with Promise.all()',
    'Using Promise.race() to fake request cancellation without aborting the underlying Fetch via AbortController',
    'Running heavy CPU-bound loops inside async functions expecting them not to block the Main Thread',
    'Swallowing errors inside empty catch blocks or ignoring Race Conditions on shared mutable state',
  ],
  summary:
    'Modern JavaScript concurrency coordinates Promises, Microtasks, and async/await workflows with explicit error handling, Promise combinators, worker pool limits, AbortController cancellation, and race-condition protection.',
  blocks: [
    {
      id: BLOCK_IDS.overview,
      type: 'info',
      title: 'Async/Await & Concurrency Control Roadmap',
      content: `- **Scope:** Chapters 1–22 (Async Foundations, Event Loop, Promises, Async/Await, Fetch API, Error Handling, Concurrency vs Parallelism, Promise Combinators, Sequential vs Concurrent, Concurrency Limiting, AbortController, Race Conditions & Mutex, DOM Integration, Performance & Debouncing, Best Practices, 7 Exercises, 8-Question Quiz & Summary)
- **Runtime:** Modern ES6+ / Browser Fetch API & ES Modules
- **Goal:** Build responsive, fault-tolerant web apps that handle concurrent APIs, timeouts, cancellation, and shared state safely.`,
    },
    {
      id: BLOCK_IDS.ch1Guide,
      type: 'explanation',
      title: 'Chapter 1: Intro to Asynchronous JavaScript',
      content: `### 1.1 What is Asynchronous Programming?
**Asynchronous Programming** lets JavaScript start a task (such as fetching API data, loading images, or querying a database) and continue running subsequent code immediately rather than blocking everything until the first task finishes.

*(Note: \`setTimeout(fn, 2000)\` sets a **minimum** delay before the callback becomes eligible to run—it does not guarantee exact millisecond execution if the Call Stack is busy.)*

### 1.2 Eight Reasons Asynchronous Code Matters
1. Eliminates unnecessary blocking waits
2. Fetches live data from REST/GraphQL APIs
3. Communicates smoothly with backend servers
4. Reads and writes files without freezing execution
5. Executes database queries efficiently
6. Coordinates multiple concurrent requests
7. Keeps the User Interface (UI) responsive
8. Handles long-running I/O operations cleanly`,
    },
    {
      id: BLOCK_IDS.ch1Code,
      type: 'code',
      title: '1.1–1.2 Synchronous vs Asynchronous Execution & Async Fetch',
      language: 'javascript',
      content: `// Synchronous: strictly sequential
console.log("Start");
console.log("Download Data");
console.log("Show Data");
console.log("End");

// Asynchronous: non-blocking timer
console.log("Start");
setTimeout(() => {
  console.log("Download Data"); // Runs last (~2s later)
}, 2000);
console.log("Show Data");
console.log("End");

// Real-world async API fetch
async function loadUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  console.log("Loaded users:", users.length);
}
loadUsers();`,
    },
    {
      id: BLOCK_IDS.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: The JavaScript Event Loop',
    },
    {
      id: BLOCK_IDS.ch2Guide,
      type: 'explanation',
      title: '2.1–2.5 Call Stack, Web APIs, Task Queue, Microtask Queue & Event Loop',
      content: `1. **2.1 Call Stack (LIFO):** Tracks active function calls (*Last In, First Out*): \`first()\` pushes \`second()\`, which pushes \`third()\`, unwinding in reverse order.
2. **2.2 Web APIs:** Browser capabilities outside the JS Call Stack (\`setTimeout\`, \`setInterval\`, \`fetch\`, DOM Events).
3. **2.3 Task Queue (Macrotask Queue):** Holds completed Web API callbacks (\`setTimeout\`, \`setInterval\`, DOM events) waiting for an empty Call Stack.
4. **2.4 Microtask Queue (Higher Priority!):** Holds **Promise callbacks** (\`.then\`, \`.catch\`, \`.finally\`), **\`await\` continuations**, and \`queueMicrotask()\`. Microtasks drain **completely** before the next Task Queue callback runs!
5. **2.5 Event Loop:** Coordinates Synchronous execution -> drains Microtasks -> pulls the next Task when the Call Stack is clear. That is why \`await\` suspends only its own async function instead of freezing the entire app.`,
    },
    {
      id: BLOCK_IDS.ch2Code,
      type: 'code',
      title: '2.1–2.4 Call Stack & Microtask vs Task Queue Priority',
      language: 'javascript',
      content: `// 2.1 Call Stack (LIFO)
function first() { console.log("First"); second(); }
function second() { console.log("Second"); third(); }
function third() { console.log("Third"); }
first(); // First -> Second -> Third

// 2.4 Microtasks ALWAYS run before Task Queue timers!
console.log("Start");

setTimeout(() => {
  console.log("Timeout"); // Task Queue -> runs 4th
}, 0);

Promise.resolve().then(() => {
  console.log("Promise"); // Microtask Queue -> runs 3rd!
});

console.log("End");
// Output: Start, End, Promise, Timeout`,
    },
    {
      id: BLOCK_IDS.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: Understanding Promises',
    },
    {
      id: BLOCK_IDS.ch3Guide,
      type: 'explanation',
      title: '3.1–3.5 Promise States, .then(), .catch(), .finally() & Chaining',
      content: `A **Promise** represents the eventual completion (or failure) of an asynchronous operation:

| State | Meaning |
|---|---|
| \`Pending\` | Initial state, waiting for completion |
| \`Fulfilled\` | Operation succeeded (\`resolve(value)\`) |
| \`Rejected\` | Operation failed (\`reject(reason)\`) |

- **3.2 \`.then()\`:** Receives fulfilled values and **always returns a new Promise**, enabling clean **3.5 Promise Chaining**.
- **3.3 \`.catch()\`:** Catches rejections anywhere earlier in the chain.
- **3.4 \`.finally()\`:** Always runs whether resolved or rejected—ideal for hiding loading spinners or cleaning up resources.`,
    },
    {
      id: BLOCK_IDS.ch3Code,
      type: 'code',
      title: '3.1–3.5 Promise Creation, Handlers & Chaining',
      language: 'javascript',
      content: `const myPromise = new Promise((resolve, reject) => {
  const success = true;
  if (success) resolve("Operation Successful");
  else reject("Operation Failed");
});

myPromise
  .then((result) => console.log(result))
  .catch((error) => console.error(error))
  .finally(() => console.log("Finished"));

// 3.5 Promise Chaining (10 * 2 + 5 = 25)
Promise.resolve(10)
  .then((n) => n * 2)
  .then((n) => n + 5)
  .then((result) => console.log("Chained:", result))
  .catch((err) => console.error(err));`,
    },
    {
      id: BLOCK_IDS.ch4And5Heading,
      type: 'heading',
      title: 'Chapters 4–5: Async Functions & the Await Keyword',
    },
    {
      id: BLOCK_IDS.ch4And5Guide,
      type: 'explanation',
      title: '4.1–4.4 Async Return Guarantees & 5.1–5.4 How Await Works',
      content: `### Chapter 4: \`async\` Functions
- Declaring \`async function\` (declaration, expression, or arrow function) guarantees the function **always returns a Promise**. Even returning \`100\` wraps it in \`Promise.resolve(100)\`.

### Chapter 5: \`await\` Keyword
- \`await\` pauses **only the enclosing \`async\` function** until the Promise settles, freeing JavaScript to handle UI events and other tasks in the meantime.
- **5.4 Top-Level Await:** Allowed directly at the top level inside **ES Modules** (\`<script type="module">\`), though not in classic non-module scripts.`,
    },
    {
      id: BLOCK_IDS.ch4And5Code,
      type: 'code',
      title: '4.1–5.4 Async Functions, Await Suspension & Top-Level Await',
      language: 'javascript',
      content: `// 4.1–4.4 Async functions always return a Promise
async function calculate(a, b) {
  return a + b;
}
calculate(10, 20).then((res) => console.log("Sum:", res)); // 30

// 5.3 Awaiting an async helper
function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: 1, name: "Dara" }), 1000);
  });
}

async function showUser() {
  const user = await getUser();
  console.log(user);
}
showUser();

// 5.4 Inside <script type="module"> you can use Top-Level Await:
// const response = await fetch("https://jsonplaceholder.typicode.com/users");`,
    },
    {
      id: BLOCK_IDS.ch6Heading,
      type: 'heading',
      title: 'Chapter 6: Async/Await with the Fetch API',
    },
    {
      id: BLOCK_IDS.ch6Guide,
      type: 'explanation',
      title: '6.1–6.5 HTTP Methods, Checking response.ok & Demo API Caveat',
      content: `\`fetch()\` sends HTTP requests (**GET**, **POST**, **PUT**, **PATCH**, **DELETE**) and returns a Promise resolving to a \`Response\` object.

- **Critical Pitfall:** \`fetch()\` does **not** reject on HTTP status \`404\` or \`500\`! Always check \`if (!response.ok) throw new Error(\`HTTP \${response.status}\`)\`.
- **POST Payload:** Set \`method: "POST"\`, \`headers: { "Content-Type": "application/json" }\`, and serialize with \`JSON.stringify(...)\`.
- *(Note: JSONPlaceholder is a mock testing API—\`POST\`/\`DELETE\` responses simulate success without persisting permanently.)*`,
    },
    {
      id: BLOCK_IDS.ch6Code,
      type: 'code',
      title: '6.3–6.5 Fetch GET, POST & DELETE with response.ok Checks',
      language: 'javascript',
      content: `// 6.3 GET with proper error handling
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error(\`HTTP Error: \${response.status}\`);
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

// 6.4 POST request
async function createUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Dara", email: "dara@example.com" }),
  });
  if (!response.ok) throw new Error("Failed to create user");
  return response.json();
}

// 6.5 DELETE request
async function deleteUser(id) {
  const response = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Delete failed");
  console.log("User deleted successfully");
}`,
    },
    {
      id: BLOCK_IDS.ch7Heading,
      type: 'heading',
      title: 'Chapter 7: Error Handling (Try...Catch...Finally & Throw)',
    },
    {
      id: BLOCK_IDS.ch7Code,
      type: 'code',
      title: '7.1–7.3 Structured Error Handling & Custom throw Errors',
      language: 'javascript',
      content: `async function checkAge(age) {
  if (age < 18) {
    throw new Error("You must be 18 or older");
  }
  return "Access Granted";
}

async function loadProtectedResource() {
  try {
    console.log("Loading...");
    const status = await checkAge(15);
    console.log(status);
  } catch (error) {
    console.error("Caught:", error.message); // You must be 18 or older
  } finally {
    console.log("Loading finished"); // Always runs
  }
}

loadProtectedResource();`,
    },
    {
      id: BLOCK_IDS.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Concurrency vs Parallelism',
    },
    {
      id: BLOCK_IDS.ch8Guide,
      type: 'explanation',
      title: '8.1–8.2 Understanding Concurrency vs True Parallelism',
      content: `| Aspect | Concurrency | Parallelism |
|---|---|---|
| Meaning | Managing multiple tasks whose timelines overlap | Executing multiple tasks simultaneously |
| Primary Goal | Maximize time efficiency during I/O waits | Maximize raw CPU throughput |
| Execution | Interleaved / overlapping | Simultaneous on multiple CPU cores |
| Examples | \`async\`/\`await\`, Promises, Event Loop | Web Workers (Browser), Worker Threads (Node.js) |

*(Important note: \`async\`/\`await\` orchestrates **concurrency** on JavaScript's thread—it does not automatically spawn multi-core parallelism.)*`,
    },
    {
      id: BLOCK_IDS.ch9To12Heading,
      type: 'heading',
      title: 'Chapters 9–12: Promise.all, allSettled, race & any',
    },
    {
      id: BLOCK_IDS.ch9To12Guide,
      type: 'explanation',
      title: '9.1–12.1 Comparing All Four Promise Combinators',
      content: `| Method | Behavior |
|---|---|
| \`Promise.all()\` | Resolves when **all** succeed (in input order); rejects **immediately** if any one rejects (*fail-fast*) |
| \`Promise.allSettled()\` | Waits for **all** Promises to finish, returning \`{ status: "fulfilled", value }\` or \`{ status: "rejected", reason }\` |
| \`Promise.race()\` | Resolves or rejects with the **first settled** Promise (useful for timeouts) |
| \`Promise.any()\` | Resolves with the **first fulfilled** Promise; throws \`AggregateError\` only if **all** reject |

**Two Crucial Notes:**
- With \`Promise.allSettled()\` + \`fetch()\`, HTTP \`404\`/\`500\` still settles as \`fulfilled\`—remember to check \`response.ok\`.
- \`Promise.race([fetch(...), timeout(5000)])\` stops awaiting the fetch result, but does **not** cancel the underlying HTTP request unless paired with \`AbortController\`.`,
    },
    {
      id: BLOCK_IDS.ch9And10Code,
      type: 'code',
      title: '9.2 Promise.all() Dashboard & 10.1 Promise.allSettled() Batching',
      language: 'javascript',
      content: `// 9.2 Promise.all(): load independent dashboard data concurrently
async function loadDashboard() {
  const [usersRes, postsRes, commentsRes] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users"),
    fetch("https://jsonplaceholder.typicode.com/posts"),
    fetch("https://jsonplaceholder.typicode.com/comments"),
  ]);
  if (!usersRes.ok || !postsRes.ok || !commentsRes.ok) {
    throw new Error("Failed to load dashboard data");
  }
  const [users, posts, comments] = await Promise.all([
    usersRes.json(),
    postsRes.json(),
    commentsRes.json(),
  ]);
  return { users: users.length, posts: posts.length, comments: comments.length };
}

// 10.1 Promise.allSettled(): inspect every outcome without fail-fast
async function runTasks() {
  const results = await Promise.allSettled([
    Promise.resolve("Task 1 Success"),
    Promise.reject("Task 2 Failed"),
    Promise.resolve("Task 3 Success"),
  ]);
  console.log(results);
}
runTasks();`,
    },
    {
      id: BLOCK_IDS.ch11And12Code,
      type: 'code',
      title: '11.2 Promise.race() Timeout & 12.1 Promise.any() First Success',
      language: 'javascript',
      content: `// 11.2 Promise.race() with a timeout helper
function timeout(ms) {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Request Timeout")), ms)
  );
}

// 12.1 Promise.any(): pick the fastest successful server
async function getFirstSuccess() {
  try {
    const winner = await Promise.any([
      Promise.reject("Server 1 Failed"),
      new Promise((resolve) => setTimeout(() => resolve("Server 2 Success"), 200)),
      new Promise((resolve) => setTimeout(() => resolve("Server 3 Success"), 400)),
    ]);
    console.log("Fastest success:", winner); // Server 2 Success
  } catch (aggregateErr) {
    console.error("All servers failed:", aggregateErr.errors);
  }
}
getFirstSuccess();`,
    },
    {
      id: BLOCK_IDS.ch13Heading,
      type: 'heading',
      title: 'Chapter 13: Sequential vs Concurrent Execution',
    },
    {
      id: BLOCK_IDS.ch13Guide,
      type: 'explanation',
      title: '13.1–13.4 Timing Comparison & Decision Rule',
      content: `| Execution Mode | Task 1 | Task 2 | Task 3 | Estimated Total |
|---|---:|---:|---:|---:|
| **Sequential** (\`await\` one by one) | 2s | 2s | 2s | **~6s** |
| **Concurrent** (\`Promise.all\`) | 2s | 2s | 2s | **~2s** |

*(Timer estimates illustrate concurrency; real network durations vary by server and latency.)*

- **Use Sequential** when step B depends on step A's output (\`createOrder() -> processPayment(order) -> generateReceipt(payment)\`).
- **Use Concurrent** when tasks are independent (\`Promise.all([getUsers(), getProducts(), getCategories()])\`).`,
    },
    {
      id: BLOCK_IDS.ch13Code,
      type: 'code',
      title: '13.3 Sequential Workflow vs 13.4 Concurrent Workflow',
      language: 'javascript',
      content: `// 13.3 Sequential: dependent steps must run in strict order
async function processOrder(createOrder, processPayment, generateReceipt) {
  const order = await createOrder();
  const payment = await processPayment(order);
  const receipt = await generateReceipt(payment);
  return receipt;
}

// 13.4 Concurrent: independent data loads together
async function loadPage(getUsers, getProducts, getCategories) {
  const [users, products, categories] = await Promise.all([
    getUsers(),
    getProducts(),
    getCategories(),
  ]);
  return { users, products, categories };
}`,
    },
    {
      id: BLOCK_IDS.ch14Heading,
      type: 'heading',
      title: 'Chapter 14: Concurrency Limiting (Worker Pool)',
    },
    {
      id: BLOCK_IDS.ch14Guide,
      type: 'explanation',
      title: '14.1–14.2 Limiting Active Workers to Protect Servers & Rate Limits',
      content: `Firing 100 requests simultaneously with \`Promise.all()\` can exhaust memory, overload APIs, or trigger rate limits. **Concurrency Limiting** runs a fixed pool of \`limit\` workers (e.g., 3–5 at a time) pulling from a shared task queue while preserving result order.`,
    },
    {
      id: BLOCK_IDS.ch14Code,
      type: 'code',
      title: '14.2 Custom runWithLimit(tasks, limit) Worker Pool',
      language: 'javascript',
      content: `async function runWithLimit(tasks, limit) {
  const results = new Array(tasks.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < tasks.length) {
      const currentIndex = nextIndex++;
      results[currentIndex] = await tasks[currentIndex]();
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, tasks.length) },
    () => worker()
  );
  await Promise.all(workers);
  return results;
}

function createTask(id) {
  return async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return \`Result \${id}\`;
  };
}

const tasks = Array.from({ length: 10 }, (_, i) => createTask(i + 1));
runWithLimit(tasks, 3).then((res) => console.log(res));`,
    },
    {
      id: BLOCK_IDS.ch15Heading,
      type: 'heading',
      title: 'Chapter 15: Cancelling Requests with AbortController',
    },
    {
      id: BLOCK_IDS.ch15Guide,
      type: 'explanation',
      title: '15.1–15.3 Aborting Stale or Timed-Out Fetch Calls',
      content: `\`AbortController\` lets you pass \`signal: controller.signal\` into \`fetch()\` and call \`controller.abort()\` when a user cancels, navigates away, types a newer search query, or exceeds a timeout. Handle cancellations cleanly by checking \`error.name === "AbortError"\` and clearing timers inside \`finally\`. *(Note: Aborting disconnects the client request, though a server may still finish processing work it already started.)*`,
    },
    {
      id: BLOCK_IDS.ch15Code,
      type: 'code',
      title: '15.3 Fetch Timeout Cancellation with AbortController',
      language: 'javascript',
      content: `async function fetchWithTimeout(url, timeoutMs = 3000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Request cancelled after timeout");
    } else {
      console.error("Fetch error:", error.message);
    }
  } finally {
    clearTimeout(timer);
  }
}`,
    },
    {
      id: BLOCK_IDS.ch16Heading,
      type: 'heading',
      title: 'Chapter 16: Race Conditions & Mutex Locks',
    },
    {
      id: BLOCK_IDS.ch16Guide,
      type: 'explanation',
      title: '16.1–16.2 Why Shared Async Writes Break & How Mutex Fixes It',
      content: `A **Race Condition** happens when overlapping async tasks read the same stale state (\`balance = 100\`), pause at an \`await\`, and overwrite each other's updates (\`100 - 30 - 50\` unexpectedly leaves \`50\` instead of \`20\`!).

A **Mutex** (\`runExclusive\`) queues critical sections so one async update completes before the next enters. *(Note: On distributed backends/databases, pair client serialization with server-side DB Transactions, Locks, or Atomic Operations.)*`,
    },
    {
      id: BLOCK_IDS.ch16Code,
      type: 'code',
      title: '16.2 Eliminating Race Conditions Using a Promise-Based Mutex',
      language: 'javascript',
      content: `class Mutex {
  constructor() {
    this.queue = Promise.resolve();
  }
  async runExclusive(callback) {
    const previous = this.queue;
    let release;
    this.queue = new Promise((resolve) => {
      release = resolve;
    });
    await previous;
    try {
      return await callback();
    } finally {
      release();
    }
  }
}

let balance = 100;
const mutex = new Mutex();

async function safeWithdraw(amount) {
  return mutex.runExclusive(async () => {
    const current = balance;
    await new Promise((r) => setTimeout(r, 50));
    balance = current - amount;
  });
}

Promise.all([safeWithdraw(30), safeWithdraw(50)]).then(() => {
  console.log("Safe final balance:", balance); // 20
});`,
    },
    {
      id: BLOCK_IDS.ch17Heading,
      type: 'heading',
      title: 'Chapter 17: Async/Await with the DOM',
    },
    {
      id: BLOCK_IDS.ch17Code,
      type: 'code',
      title: '17.1–17.2 Interactive Async User List Loader (HTML + JS)',
      language: 'html',
      content: `<button id="loadBtn">Load Users</button>
<p id="status" aria-live="polite"></p>
<ul id="userList"></ul>

<script>
  const loadBtn = document.getElementById("loadBtn");
  const userList = document.getElementById("userList");
  const statusEl = document.getElementById("status");

  async function loadUsers() {
    loadBtn.disabled = true;
    statusEl.textContent = "Loading...";
    userList.innerHTML = "";

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!response.ok) throw new Error("Failed to load users");
      const users = await response.json();

      users.forEach((user) => {
        const li = document.createElement("li");
        li.textContent = \`\${user.name} - \${user.email}\`;
        userList.appendChild(li);
      });
      statusEl.textContent = "Users loaded successfully";
    } catch (error) {
      statusEl.textContent = error.message;
    } finally {
      loadBtn.disabled = false;
    }
  }

  loadBtn.addEventListener("click", loadUsers);
</script>`,
    },
    {
      id: BLOCK_IDS.ch18Heading,
      type: 'heading',
      title: 'Chapter 18: Performance Optimization & Debouncing',
    },
    {
      id: BLOCK_IDS.ch18Guide,
      type: 'explanation',
      title: '18.1–18.3 Avoiding Redundant Awaits, CPU Blocking & Debounced Search',
      content: `- **18.1 Parallelize Independent Awaits:** Use \`Promise.all\` instead of sequential \`await\` chains when calls don't depend on each other.
- **18.2 CPU-Heavy Work Still Blocks:** Marking a 1-billion-iteration loop \`async\` does **not** make it non-blocking—offload heavy computation to **Web Workers** (browser) or **Worker Threads** (Node.js).
- **18.3 Debouncing + AbortController:** Wait until the user stops typing (e.g., 500ms) before querying search APIs, and abort stale in-flight requests when a newer keystroke arrives.`,
    },
    {
      id: BLOCK_IDS.ch18Code,
      type: 'code',
      title: '18.3 Debounced Search Helper',
      language: 'javascript',
      content: `function debounce(callback, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}

async function searchUsers(keyword) {
  if (!keyword.trim()) return;
  try {
    const response = await fetch(
      \`https://jsonplaceholder.typicode.com/users?name_like=\${encodeURIComponent(keyword)}\`
    );
    if (!response.ok) throw new Error("Search failed");
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.error(error.message);
  }
}

const search = debounce(searchUsers, 500);`,
    },
    {
      id: BLOCK_IDS.ch19Heading,
      type: 'heading',
      title: 'Chapter 19: Seven Async/Await Best Practices',
    },
    {
      id: BLOCK_IDS.ch19Guide,
      type: 'explanation',
      title: '19.1–19.7 Production Best Practices Checklist',
      content: `1. **Always handle errors with \`try...catch\`** (never swallow errors silently in an empty \`catch {}\`).
2. **Use \`Promise.all()\`** for independent tasks.
3. **Keep dependent tasks sequential** (\`createUser() -> createProfile(user.id)\`).
4. **Avoid accidental \`await\` inside \`for...of\` loops**—use \`Promise.all(ids.map(...))\` or \`runWithLimit()\` for large batches.
5. **Use \`AbortController\`** to cancel stale or timed-out requests.
6. **Log or rethrow errors meaningfully** so failures are observable.
7. **Separate concerns:** Keep data fetching (\`fetchUsers\`) separate from rendering (\`renderUsers\`) and orchestration (\`initialize\`).`,
    },
    {
      id: BLOCK_IDS.ch19Code,
      type: 'code',
      title: '19.4–19.7 Clean Layered Async Architecture',
      language: 'javascript',
      content: `async function fetchUsers() {
  const response = await fetch("/api/users");
  if (!response.ok) throw new Error("Failed to fetch users");
  return response.json();
}

function renderUsers(users) {
  console.log("Rendering users:", users.length);
}

async function initialize() {
  try {
    const users = await fetchUsers();
    renderUsers(users);
  } catch (error) {
    console.error("Unable to load data:", error);
  }
}`,
    },
    {
      id: BLOCK_IDS.ch20Heading,
      type: 'heading',
      title: 'Chapter 20: Practical Exercises (1–7) & Hands-On Lab',
    },
    {
      id: BLOCK_IDS.ch20ExercisesGuide,
      type: 'explanation',
      title: '20.1–20.7 Seven Practical Coding Exercises',
      content: `1. **Ex 1 (Async Function):** Create \`async function getStudent()\` returning \`{ id: 1, name: "Dara", age: 20 }\` and consume via \`.then()\`.
2. **Ex 2 (Await Timer):** Create \`getMessage()\` awaiting a 3-second Promise and logging \`"Hello Async JavaScript"\`.
3. **Ex 3 (Fetch API):** Fetch \`jsonplaceholder.typicode.com/users\` using \`async/await\`, \`try/catch\`, and \`response.ok\`, printing \`name\` & \`email\`.
4. **Ex 4 (\`Promise.all\`):** Run 1s, 2s, and 3s Promises concurrently and collect all results.
5. **Ex 5 (\`Promise.allSettled\`):** Run 5 Promises (3 fulfilled, 2 rejected) and log each status cleanly.
6. **Ex 6 (Concurrency Limiting):** Execute 20 async tasks with max 4 active workers logging task start and completion.
7. **Ex 7 (\`AbortController\`):** Build Start & Cancel buttons controlling a fetch request with live status messages.`,
    },
    {
      id: BLOCK_IDS.practiceExercise,
      type: 'exercise',
      title: 'Hands-On Sandbox: Concurrent Tasks, allSettled & Worker Pool',
      language: 'javascript',
      starterCode: `async function fetchStep(name, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(\`\${name} ready\`), ms));
}

async function runWithLimit(tasks, limit) {
  const results = new Array(tasks.length);
  let nextIndex = 0;
  async function worker() {
    while (nextIndex < tasks.length) {
      const idx = nextIndex++;
      results[idx] = await tasks[idx]();
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, tasks.length) }, () => worker())
  );
  return results;
}

async function main() {
  const ready = await Promise.all([
    fetchStep("Auth", 20),
    fetchStep("Curriculum", 10),
  ]);
  console.log(ready.join(" | "));

  const settled = await Promise.allSettled([
    Promise.resolve("OK"),
    Promise.reject("ERR"),
    Promise.resolve("DONE"),
  ]);
  console.log("AllSettled:", settled.map((s) => s.status).join(", "));

  const poolTasks = [1, 2, 3, 4].map((id) => () => fetchStep(\`Task \${id}\`, 15));
  const poolResults = await runWithLimit(poolTasks, 2);
  console.log("Limited Pool Done:", poolResults.map((r) => r.replace(" ready", "")).join(", "));
}

main();`,
      expectedOutput:
        'Auth ready | Curriculum ready\nAllSettled: fulfilled, rejected, fulfilled\nLimited Pool Done: Task 1, Task 2, Task 3, Task 4',
      content: `Run and experiment with \`Promise.all\`, \`Promise.allSettled\`, and \`runWithLimit\`! Try extending this lab with a \`Promise.any()\` fallback or \`Mutex\` counter test.`,
    },
    {
      id: BLOCK_IDS.practiceQuiz,
      type: 'quiz',
      title: 'Chapter 21: Knowledge Quiz (8 Questions)',
      questions: [
        {
          question: '1. What does an async function ALWAYS return?',
          options: ['String', 'Number', 'Promise', 'Boolean'],
          correctIndex: 2,
          explanation: 'Every async function wraps its return value inside a resolved Promise (or a rejected Promise if it throws).',
        },
        {
          question: '2. What is the await keyword used for?',
          options: [
            'Stopping the entire program thread',
            'Waiting for a Promise to settle inside an async context',
            'Creating a loop',
            'Deleting a function',
          ],
          correctIndex: 1,
          explanation: 'await pauses only the enclosing async function until the awaited Promise resolves or rejects.',
        },
        {
          question: '3. What does Promise.all() do?',
          options: [
            'Waits for all Promises to fulfill (rejecting immediately if any rejects)',
            'Takes only the very first settled Promise',
            'Cancels all Promises',
            'Runs only a single Promise',
          ],
          correctIndex: 0,
          explanation: 'Promise.all() collects all resolved values in order, or fails fast on the first rejection.',
        },
        {
          question: '4. How does Promise.allSettled() differ from Promise.all()?',
          options: [
            'It cannot be used with async/await',
            'It waits for all Promises to finish regardless of whether each fulfilled or rejected',
            'It returns only the first Promise',
            'It cannot catch errors',
          ],
          correctIndex: 1,
          explanation: 'Promise.allSettled() never short-circuits on rejections; it reports every outcome via status objects.',
        },
        {
          question: '5. What is AbortController used for?',
          options: [
            'Creating plain Objects',
            'Creating Arrays',
            'Cancelling Fetch requests and supported async operations',
            'Parsing JSON strings',
          ],
          correctIndex: 2,
          explanation: 'Passing controller.signal into fetch() allows controller.abort() to cancel the request.',
        },
        {
          question: '6. What is a Race Condition?',
          options: [
            'Declaring a function',
            'A bug where final results depend unpredictably on task completion order',
            'Writing CSS styles',
            'Writing HTML markup',
          ],
          correctIndex: 1,
          explanation: 'Overlapping async reads/writes to shared state can overwrite updates unless serialized (e.g., via Mutex or backend transactions).',
        },
        {
          question: '7. Which method resolves with the FIRST successful Promise among multiple Promises?',
          options: ['Promise.all()', 'Promise.race()', 'Promise.any()', 'Promise.resolve()'],
          correctIndex: 2,
          explanation: 'Promise.any() ignores earlier rejections and resolves with the first fulfilled Promise (throwing AggregateError only if all fail).',
        },
        {
          question: '8. What is the primary goal of Concurrency Limiting?',
          options: [
            'Increasing the number of errors',
            'Capping how many async tasks execute concurrently at once',
            'Deleting Promises',
            'Stopping JavaScript',
          ],
          correctIndex: 1,
          explanation: 'Worker pools limit simultaneous requests to protect memory, servers, and API rate limits.',
        },
      ],
    },
    {
      id: BLOCK_IDS.ch22Conclusion,
      type: 'info',
      title: 'Chapter 22: Lesson Summary (18 Concepts) & 10 Professional Skills',
      content: `### Quick Reference Summary
| Concept | Key Takeaway |
|---|---|
| Asynchronous Programming | Start tasks without blocking subsequent code |
| Event Loop | Coordinates Call Stack, Web APIs & Queues |
| Call Stack | Tracks active function execution (LIFO) |
| Task Queue | Queues timer/DOM callbacks |
| Microtask Queue | Prioritizes Promise & \`await\` continuations |
| Promise | Future async result (\`Pending\`, \`Fulfilled\`, \`Rejected\`) |
| \`async\` / \`await\` | Cleaner Promise syntax & localized function pause |
| \`try...catch\` | Structured async error recovery |
| \`Promise.all()\` | Wait for all to succeed (fail-fast) |
| \`Promise.allSettled()\` | Wait for all outcomes (fulfilled & rejected) |
| \`Promise.race()\` | First settled outcome (timeouts) |
| \`Promise.any()\` | First fulfilled success |
| Concurrency vs Parallelism | Overlapping timelines vs simultaneous multi-core execution |
| \`AbortController\` | Cancel Fetch requests cleanly |
| Race Condition | Shared-state bug solved with Mutex / backend transactions |
| Concurrency Limiting | Worker pool capping active parallel requests |

### 10 Essential Skills Mastered
1. Writing \`async\` functions · 2. Using \`await\` properly · 3. Fetching REST APIs · 4. Handling errors cleanly · 5. Applying all 4 Promise combinators · 6. Choosing Sequential vs Concurrent flows · 7. Building Worker concurrency limits · 8. Preventing Race Conditions · 9. Cancelling with \`AbortController\` · 10. Optimizing UI performance with Debouncing & Web Workers.`,
    },
  ],
};

export const ASYNC_AWAIT_CONCURRENCY_LESSON_KH = {
  title: 'Async/Await និងការគ្រប់គ្រង Concurrency',
  description:
    'ស្វែងយល់ពេញលេញអំពី Asynchronous JavaScript, Event Loop (Call Stack, Web APIs, Task & Microtask Queues), Promises, async/await, Fetch API, try/catch/finally, Concurrency vs Parallelism, Promise.all/allSettled/race/any, Concurrency Limiting, AbortController, Race Conditions & Mutex, DOM និង Debouncing។',
  objectives: [
    'យល់ពី Asynchronous JavaScript និងតាមដានលំដាប់ Call Stack, Web APIs, Microtask Queue, Task Queue និង Event Loop',
    'ប្រើ Promise (.then, .catch, .finally) ព្រមទាំង async/await និង Top-Level Await ក្នុង ES Modules',
    'ផ្ញើ GET, POST និង DELETE Request ជាមួយ Fetch API ដោយពិនិត្យ response.ok និងគ្រប់គ្រង Error តាម try...catch...finally',
    'បែងចែក Concurrency ពី Parallelism និងជ្រើសរើស Promise.all(), allSettled(), race(), any() បានត្រឹមត្រូវ',
    'ជ្រើស Sequential vs Concurrent Execution បង្កើត Worker Pool Concurrency Limiting និងបញ្ឈប់ Fetch ដោយ AbortController',
    'ដោះស្រាយ Race Condition ដោយ Mutex Lock និងបង្កើន Performance ជាមួយ Debouncing និង Web Workers',
  ],
  commonMistakes: [
    'គិតថា fetch() បង្កើត Rejection ស្វ័យប្រវត្តិលើ HTTP 404 ឬ 500 ដោយភ្លេចពិនិត្យ response.ok',
    'រង់ចាំ await មួយៗតាមលំដាប់លើ Request ដែលមិនពឹងផ្អែកគ្នាជំនួសឱ្យ Promise.all()',
    'ប្រើ Promise.race() ដោយគិតថាវាបញ្ឈប់ HTTP Request ពិតប្រាកដ (ត្រូវប្រើ AbortController)',
    'ប្រើ async សម្រាប់ Loop គណនា CPU ធ្ងន់ៗដោយគិតថាវាមិនបិទ Main Thread',
    'លេបកំហុសក្នុង catch ទទេ ឬទុកឱ្យ Race Condition កើតឡើងលើទិន្នន័យរួមគ្នា',
  ],
  summary:
    'ការគ្រប់គ្រង Concurrency ក្នុង JavaScript ផ្សំបញ្ចូលគ្នារវាង Event Loop, Promises, async/await, Fetch Error Handling, Promise Combinators, Worker Limits, AbortController និង Mutex ដើម្បីបង្កើត Web App រលូន និងសុវត្ថិភាព។',
  blocks: {
    [BLOCK_IDS.overview]: {
      title: 'ផែនទីសិក្សា៖ Async/Await និងការគ្រប់គ្រង Concurrency',
      content: `- **វិសាលភាព៖** ជំពូកទី១–២២ (Async JS, Event Loop, Promise, Async/Await, Fetch API, Error Handling, Concurrency vs Parallelism, Promise Combinators, Sequential vs Concurrent, Concurrency Limiting, AbortController, Race Condition & Mutex, DOM, Debouncing, Best Practices, លំហាត់ ៧ និងសំណួរ ៨)
- **បច្ចេកវិទ្យា៖** Modern JavaScript (ES6+ / Fetch API / ES Modules)
- **គោលដៅ៖** បង្កើត Web Applications ដែលទាញយក API ច្រើនក្នុងពេលតែមួយ មានការគ្រប់គ្រងកំហុសត្រឹមត្រូវ និងដំណើរការរលូន។`,
    },
    [BLOCK_IDS.ch1Guide]: {
      title: 'ជំពូកទី១៖ សេចក្ដីផ្ដើមអំពី Asynchronous JavaScript',
      content: `### ១.១ តើ Asynchronous Programming ជាអ្វី?
**Asynchronous Programming** អនុញ្ញាតឱ្យ JavaScript ចាប់ផ្ដើមដំណើរការការងារមួយ (ទាញទិន្នន័យពី Server បង្ហាញ UI ទាញរូបភាព) ហើយបន្តធ្វើការងារបន្ទាប់ដោយមិនចាំបាច់រង់ចាំការងារដំបូងបញ្ចប់សិនទេ។

*(ចំណាំ៖ \`setTimeout(fn, 2000)\` កំណត់ពេលអប្បបរមាមុន Callback អាចដំណើរការ មិនមែនធានាពេលវេលាពិតប្រាកដ ១០០% ទេ។)*

### ១.២ អត្ថប្រយោជន៍ទាំង ៨ នៃ Asynchronous Programming
1. កាត់បន្ថយការរង់ចាំដោយមិនចាំបាច់
2. ទាញយកទិន្នន័យពី API
3. ទំនាក់ទំនងជាមួយ Server
4. អាន និងសរសេរ Files
5. គ្រប់គ្រង Database Operations
6. ដំណើរការការងារច្រើនក្នុងពេលតែមួយ
7. រក្សាឱ្យ User Interface មានភាពរលូន
8. គ្រប់គ្រងការងារដែលចំណាយពេលយូរ`,
    },
    [BLOCK_IDS.ch1Code]: {
      title: '១.១–១.២ ប្រៀបធៀប Synchronous vs Asynchronous និង Fetch API',
    },
    [BLOCK_IDS.ch2Heading]: {
      title: 'ជំពូកទី២៖ ការយល់ដឹងអំពី JavaScript Event Loop',
    },
    [BLOCK_IDS.ch2Guide]: {
      title: '២.១–២.៥ Call Stack, Web APIs, Task Queue, Microtask Queue និង Event Loop',
      content: `1. **២.១ Call Stack (LIFO):** គ្រប់គ្រង Function ដែលកំពុងដំណើរការ (*ចូលក្រោយ ចេញមុន*)៖ \`first() -> second() -> third()\`។
2. **២.២ Web APIs:** សមត្ថភាព Browser ក្រៅ Call Stack (\`setTimeout\`, \`setInterval\`, \`fetch\`, DOM Events)។
3. **២.៣ Task Queue:** ជួររង់ចាំសម្រាប់ Callback ធម្មតា (\`setTimeout\`, DOM Events)។
4. **២.៤ Microtask Queue (អាទិភាពខ្ពស់ជាង!):** ជួរសម្រាប់ \`Promise.then/catch/finally\`, \`await\` continuations និង \`queueMicrotask()\` — ដំណើរការ**មុន** Task Queue ជានិច្ច!
5. **២.៥ Event Loop:** រត់ Sync Code -> បង្ហូរ Microtasks ទាំងអស់ -> យក Task បន្ទាប់ពេល Call Stack ទំនេរ។ ដូច្នេះ \`await\` ផ្អាកតែ Async Function នោះ មិនបញ្ឈប់កម្មវិធីទាំងមូលទេ។`,
    },
    [BLOCK_IDS.ch2Code]: {
      title: '២.១–២.៤ កូដបង្ហាញ Call Stack និងអាទិភាព Microtask Queue vs Task Queue',
    },
    [BLOCK_IDS.ch3Heading]: {
      title: 'ជំពូកទី៣៖ ការយល់ដឹងអំពី Promise',
    },
    [BLOCK_IDS.ch3Guide]: {
      title: '៣.១–៣.៥ ស្ថានភាព Promise, then(), catch(), finally() និង Promise Chaining',
      content: `**Promise** តំណាងឱ្យលទ្ធផលនៃការងារមិនស៊ីសង្វាក់គ្នា ដែលមានស្ថានភាព ៣៖

| ស្ថានភាព | អត្ថន័យ |
|---|---|
| \`Pending\` | កំពុងរង់ចាំលទ្ធផល |
| \`Fulfilled\` | ការងារបានជោគជ័យ (\`resolve\`) |
| \`Rejected\` | ការងារបរាជ័យ (\`reject\`) |

- **៣.២ \`.then()\`:** ទទួលលទ្ធផលជោគជ័យ និងតែងតែបង្កើត Promise ថ្មីសម្រាប់ **៣.៥ Promise Chaining**។
- **៣.៣ \`.catch()\`:** ចាប់កំហុសពេល Rejected។
- **៣.៤ \`.finally()\`:** ដំណើរការជានិច្ច (បិទ Loading / Spinner / សម្អាតធនធាន)។`,
    },
    [BLOCK_IDS.ch3Code]: {
      title: '៣.១–៣.៥ ឧទាហរណ៍ Promise, then/catch/finally និង Chaining',
    },
    [BLOCK_IDS.ch4And5Heading]: {
      title: 'ជំពូកទី៤–៥៖ Async Function និង Await Keyword',
    },
    [BLOCK_IDS.ch4And5Guide]: {
      title: '៤.១–៤.៤ Async Returns Promise និង ៥.១–៥.៤ ដំណើរការ Await',
      content: `### ជំពូកទី៤៖ \`async\` Function
- \`async\` (ទាំង Function Declaration, Expression ឬ Arrow Function) **តែងតែ Return Promise**។ ទោះបី Return លេខ \`100\` ក៏វាត្រូវបម្លែងជា \`Fulfilled Promise(100)\`។

### ជំពូកទី៥៖ \`await\` Keyword
- \`await\` ផ្អាកការបន្តដំណើរការ**តែ Async Function នោះប៉ុណ្ណោះ** ដោយមិនបញ្ឈប់ Thread ទាំងមូលរបស់ JavaScript ទេ។
- **៥.៤ Top-Level Await:** អាចប្រើនៅកម្រិតកំពូលក្នុង **JavaScript Module** (\`<script type="module">\`) ប៉ុន្តែមិនអាចប្រើក្នុង Script ធម្មតាទេ។`,
    },
    [BLOCK_IDS.ch4And5Code]: {
      title: '៤.១–៥.៤ ឧទាហរណ៍ Async Function, Await និង Top-Level Await',
    },
    [BLOCK_IDS.ch6Heading]: {
      title: 'ជំពូកទី៦៖ ការប្រើ Async/Await ជាមួយ Fetch API',
    },
    [BLOCK_IDS.ch6Guide]: {
      title: '៦.១–៦.៥ HTTP Methods, ការពិនិត្យ response.ok និងចំណាំ JSONPlaceholder',
      content: `\`fetch()\` ផ្ញើ HTTP Requests (**GET, POST, PUT, PATCH, DELETE**) ទៅ Server។

- **ចំណាំសំខាន់៖** \`fetch()\` មិនចាត់ទុក HTTP Status \`404\` ឬ \`500\` ថាជា Rejection ស្វ័យប្រវត្តិទេ ដូច្នេះត្រូវពិនិត្យ \`if (!response.ok) throw new Error(...)\`។
- **POST Request:** កំណត់ \`method: "POST"\`, \`headers: { "Content-Type": "application/json" }\` និង \`body: JSON.stringify(...)\`។ *(JSONPlaceholder គ្រាន់តែសាកល្បង មិនរក្សាទុកអចិន្ត្រៃយ៍ទេ។)*`,
    },
    [BLOCK_IDS.ch6Code]: {
      title: '៦.៣–៦.៥ កូដ GET, POST និង DELETE Request ជាមួយ response.ok',
    },
    [BLOCK_IDS.ch7Heading]: {
      title: 'ជំពូកទី៧៖ Error Handling ក្នុង Async/Await',
    },
    [BLOCK_IDS.ch7Code]: {
      title: '៧.១–៧.៣ Try...Catch...Finally និង Throw Custom Error',
    },
    [BLOCK_IDS.ch8Heading]: {
      title: 'ជំពូកទី៨៖ Concurrency និង Parallelism',
    },
    [BLOCK_IDS.ch8Guide]: {
      title: '៨.១–៨.២ ភាពខុសគ្នារវាង Concurrency និង Parallelism',
      content: `| ចំណុច | Concurrency | Parallelism |
|---|---|---|
| អត្ថន័យ | គ្រប់គ្រងការងារច្រើន | ដំណើរការការងារច្រើនក្នុងពេលតែមួយ |
| គោលដៅ | ប្រើពេលវេលាឱ្យមានប្រសិទ្ធភាព | បង្កើនល្បឿនដំណើរការ |
| ដំណើរការ | អាចត្រួតស៊ីគ្នាតាមពេលវេលា | ដំណើរការពិតប្រាកដក្នុងពេលតែមួយ |
| ឧទាហរណ៍ | Async/Await និង Promise | Web Workers និង Worker Threads |

*(ចំណាំ៖ Async/Await ជួយគ្រប់គ្រង Asynchronous Concurrency មិនមែនបង្កើត Parallelism ដោយខ្លួនឯងទេ។)*`,
    },
    [BLOCK_IDS.ch9To12Heading]: {
      title: 'ជំពូកទី៩–១២៖ Promise.all(), allSettled(), race() និង any()',
    },
    [BLOCK_IDS.ch9To12Guide]: {
      title: '៩.១–១២.១ តារាងប្រៀបធៀប Promise Methods ទាំង ៤',
      content: `| Method | អាកប្បកិរិយា |
|---|---|
| \`Promise.all()\` | រង់ចាំទាំងអស់ បរាជ័យភ្លាមបើមានមួយបរាជ័យ |
| \`Promise.allSettled()\` | រង់ចាំទាំងអស់ មិនថាជោគជ័យ ឬបរាជ័យ |
| \`Promise.race()\` | យកលទ្ធផលដំបូងដែល Settled |
| \`Promise.any()\` | យកលទ្ធផលជោគជ័យដំបូង (បើខូចទាំងអស់ចេញ \`AggregateError\`) |

**ចំណាំ៖** ពេលប្រើ \`Promise.allSettled()\` ជាមួយ \`fetch()\` ត្រូវពិនិត្យ \`response.ok\` ផង ហើយ \`Promise.race()\` មិនបញ្ឈប់ Fetch ដើមទេ បើចង់បញ្ឈប់ពិតប្រាកដត្រូវប្រើ \`AbortController\`។`,
    },
    [BLOCK_IDS.ch9And10Code]: {
      title: '៩.២ Promise.all() Dashboard និង ១០.១ Promise.allSettled()',
    },
    [BLOCK_IDS.ch11And12Code]: {
      title: '១១.២ Promise.race() Timeout និង ១២.១ Promise.any() First Success',
    },
    [BLOCK_IDS.ch13Heading]: {
      title: 'ជំពូកទី១៣៖ Sequential និង Concurrent Execution',
    },
    [BLOCK_IDS.ch13Guide]: {
      title: '១៣.១–១៣.៤ ប្រៀបធៀបពេលវេលា និងពេលណាគួរប្រើ Sequential vs Concurrent',
      content: `| ការដំណើរការ | Task 1 | Task 2 | Task 3 | ពេលសរុប (ប៉ាន់ស្មាន) |
|---|---:|---:|---:|---:|
| **Sequential** (រង់ចាំម្ដងមួយ) | 2s | 2s | 2s | **6s** |
| **Concurrent** (\`Promise.all\`) | 2s | 2s | 2s | **2s** |

- **ប្រើ Sequential:** ពេលការងារមួយត្រូវការលទ្ធផលពីការងារមុន (\`createOrder -> processPayment -> generateReceipt\`)។
- **ប្រើ Concurrent:** ពេលការងារមិនពឹងផ្អែកលើគ្នា (\`Promise.all([getUsers(), getProducts(), getCategories()])\`)។`,
    },
    [BLOCK_IDS.ch13Code]: {
      title: '១៣.៣ កូដ Sequential vs ១៣.៤ Concurrent',
    },
    [BLOCK_IDS.ch14Heading]: {
      title: 'ជំពូកទី១៤៖ Concurrency Limiting (Worker Pool)',
    },
    [BLOCK_IDS.ch14Guide]: {
      title: '១៤.១–១៤.២ កំណត់ចំនួនការងាររត់រួមគ្នាដើម្បីការពារ Server & Rate Limits',
      content: `**Concurrency Limiting** កំណត់ចំនួនការងារដំណើរការក្នុងពេលតែមួយ (ឧ. ៣ ឬ ៥ ក្នុងចំណោម ១០០) ដើម្បីកាត់បន្ថយ Memory, Server Load, ការពារ API Rate Limits និងរក្សាលំដាប់លទ្ធផលដើម។`,
    },
    [BLOCK_IDS.ch14Code]: {
      title: '១៤.២ កូដ runWithLimit(tasks, limit) (Worker Pool)',
    },
    [BLOCK_IDS.ch15Heading]: {
      title: 'ជំពូកទី១៥៖ ការគ្រប់គ្រង Fetch ជាមួយ AbortController',
    },
    [BLOCK_IDS.ch15Guide]: {
      title: '១៥.១–១៥.៣ បញ្ឈប់ Fetch Request ពេល Timeout ឬ User Cancel',
      content: `\`AbortController\` អនុញ្ញាតឱ្យបញ្ឈប់ Fetch Request តាម \`signal: controller.signal\` និង \`controller.abort()\` (ពេលចុច Cancel, ប្ដូរទំព័រ, Search ថ្មី ឬ Timeout) ដោយចាប់ \`error.name === "AbortError"\` និងសម្អាត Timer ក្នុង \`finally\`។`,
    },
    [BLOCK_IDS.ch15Code]: {
      title: '១៥.៣ បញ្ឈប់ Fetch ក្រោយ Timeout ៣ វិនាទីជាមួយ AbortController',
    },
    [BLOCK_IDS.ch16Heading]: {
      title: 'ជំពូកទី១៦៖ Race Conditions និងការដោះស្រាយដោយ Mutex Lock',
    },
    [BLOCK_IDS.ch16Guide]: {
      title: '១៦.១–១៦.២ បញ្ហា Shared State និង Mutex Lock',
      content: `**Race Condition** កើតឡើងពេល Async Tasks ច្រើនអាន \`balance = 100\` ដូចគ្នា ហើយសរសេរជាន់គ្នា (\`100 - 30 - 50\` ក្លាយជា \`50\` ជំនួស \`20\`)។ ការប្រើ **Mutex** (\`runExclusive\`) ធានាថាការងារមួយចប់សិនទើបបន្ទាប់ចូលកែទិន្នន័យបាន *(និងត្រូវប្រើ Transaction/Atomic DB Operations នៅ Backend ផង)*។`,
    },
    [BLOCK_IDS.ch16Code]: {
      title: '១៦.២ កូដដោះស្រាយ Race Condition ដោយ Mutex',
    },
    [BLOCK_IDS.ch17Heading]: {
      title: 'ជំពូកទី១៧៖ Async/Await ជាមួយ DOM',
    },
    [BLOCK_IDS.ch17Code]: {
      title: '១៧.១–១៧.២ គម្រោងទាញ User List ជាមួយ Loading, Disable Button & Error Handling',
    },
    [BLOCK_IDS.ch18Heading]: {
      title: 'ជំពូកទី១៨៖ Async/Await និង Performance Optimization',
    },
    [BLOCK_IDS.ch18Guide]: {
      title: '១៨.១–១៨.៣ ជៀសវាង Await ស្ទួន, CPU-Heavy Tasks (Workers) និង Debouncing',
      content: `- **១៨.១ ជៀសវាង Await មិនចាំបាច់៖** ប្រើ \`Promise.all\` សម្រាប់ការងារឯករាជ្យ។
- **១៨.២ កុំប្រើ \`async\` សម្រាប់ Loop CPU ធ្ងន់៖** Loop ១ ពាន់លានដងនៅតែរារាំង Main Thread (ត្រូវប្រើ **Web Workers** / **Worker Threads**)។
- **១៨.៣ Debouncing + AbortController:** រង់ចាំអ្នកប្រើឈប់វាយអក្សរ (ឧ. 500ms) សិនមុនផ្ញើ Search Request និង Abort Request ចាស់។`,
    },
    [BLOCK_IDS.ch18Code]: {
      title: '១៨.៣ កូដ Debounced Search Users',
    },
    [BLOCK_IDS.ch19Heading]: {
      title: 'ជំពូកទី១៩៖ Best Practices ទាំង ៧ សម្រាប់ Async/Await',
    },
    [BLOCK_IDS.ch19Guide]: {
      title: '១៩.១–១៩.៧ គោលការណ៍សរសេរកូដ Async គុណភាពខ្ពស់',
      content: `1. **ប្រើ \`try...catch\`** គ្រប់គ្រងកំហុសឱ្យច្បាស់លាស់។
2. **ប្រើ \`Promise.all()\`** សម្រាប់ការងារឯករាជ្យ។
3. **ប្រើ Sequential** សម្រាប់ការងារដែលពឹងផ្អែកគ្នា។
4. **កុំប្រើ \`await\` ក្នុង Loop ដោយមិនចាំបាច់** — ប្រើ \`Promise.all\` ឬ Concurrency Limiting។
5. **ប្រើ \`AbortController\`** បញ្ឈប់ Request មិនចាំបាច់។
6. **កុំលេបកំហុសដោយស្ងាត់** (Empty \`catch\`)។
7. **បែងចែក Function តាមតួនាទី** (\`fetchUsers\` ដាច់ពី \`renderUsers\` និង \`initialize\`)។`,
    },
    [BLOCK_IDS.ch19Code]: {
      title: '១៩.៤–១៩.៧ គំរូបែងចែក Async Function តាមតួនាទី',
    },
    [BLOCK_IDS.ch20Heading]: {
      title: 'ជំពូកទី២០៖ លំហាត់អនុវត្តន៍ (១–៧) និង Sandbox',
    },
    [BLOCK_IDS.ch20ExercisesGuide]: {
      title: '២០.១–២០.៧ លំហាត់អនុវត្តន៍ទាំង ៧',
      content: `1. **លំហាត់ទី១ (Async Function):** បង្កើត \`getStudent()\` Return \`{ id: 1, name: "Dara", age: 20 }\` ហើយហៅដោយ \`.then()\`។
2. **លំហាត់ទី២ (Await):** បង្កើត \`getMessage()\` រង់ចាំ ៣ វិនាទី និងបង្ហាញ \`"Hello Async JavaScript"\`។
3. **លំហាត់ទី៣ (Fetch API):** ទាញ \`users\` ពី JSONPlaceholder ដោយ \`async/await\`, \`try/catch\`, \`response.ok\` បង្ហាញ Name & Email។
4. **លំហាត់ទី៤ (\`Promise.all\`):** បង្កើត Promise 1s, 2s, 3s រត់ជាមួយគ្នាដោយ \`Promise.all()\`។
5. **លំហាត់ទី៥ (\`Promise.allSettled\`):** បង្កើត ៥ Promise (៣ ជោគជ័យ ២ បរាជ័យ) បង្ហាញលទ្ធផលទាំងអស់។
6. **លំហាត់ទី៦ (Concurrency Limiting):** ដំណើរការ ២០ Tasks កំណត់ត្រឹម ៤ Worker ក្នុងពេលតែមួយ។
7. **លំហាត់ទី៧ (\`AbortController\`):** បង្កើតប៊ូតុង Start និង Cancel គ្រប់គ្រង Fetch Request។`,
    },
    [BLOCK_IDS.practiceExercise]: {
      title: 'លំហាត់អនុវត្តផ្ទាល់៖ Concurrent Tasks, allSettled និង Worker Pool',
      content: `ដំណើរការ និងសាកល្បង \`Promise.all\`, \`Promise.allSettled\` និង \`runWithLimit\` ខាងក្រោម ហើយសាកបន្ថែម \`Promise.any()\` ឬ \`Mutex\` ដោយខ្លួនឯង។`,
    },
    [BLOCK_IDS.practiceQuiz]: {
      title: 'ជំពូកទី២១៖ សំណួរតេស្តចំណេះដឹង (៨ សំណួរ)',
      questions: [
        {
          question: '១. តើ Async Function តែងតែ Return អ្វី?',
          options: ['String', 'Number', 'Promise', 'Boolean'],
          explanation: 'Async Function តែងតែ Return Promise ជានិច្ច ទោះបី Return តម្លៃធម្មតាក៏ដោយ។',
        },
        {
          question: '២. តើ await ប្រើសម្រាប់អ្វី?',
          options: [
            'បញ្ឈប់កម្មវិធីទាំងមូល',
            'រង់ចាំ Promise ទទួលលទ្ធផល',
            'បង្កើត Loop',
            'លុប Function',
          ],
          explanation: 'await រង់ចាំ Promise បញ្ចប់នៅក្នុង Async Function ដោយមិនរារាំង Thread ទាំងមូលទេ។',
        },
        {
          question: '៣. តើ Promise.all() ធ្វើអ្វី?',
          options: [
            'រង់ចាំ Promise ទាំងអស់ឱ្យជោគជ័យ (បរាជ័យភ្លាមបើមានមួយខូច)',
            'យកលទ្ធផលដំបូង',
            'បញ្ឈប់ Promise ទាំងអស់',
            'ដំណើរការ Promise តែមួយ',
          ],
          explanation: 'Promise.all() រង់ចាំ Promise ទាំងអស់សម្រេចតាមលំដាប់ដើម ឬ Reject ភ្លាមៗពេលមួយបរាជ័យ។',
        },
        {
          question: '៤. តើ Promise.allSettled() ខុសពី Promise.all() ដូចម្ដេច?',
          options: [
            'មិនអាចប្រើ Async/Await បាន',
            'រង់ចាំ Promise ទាំងអស់ មិនថាជោគជ័យ ឬបរាជ័យ',
            'យកតែ Promise ដំបូង',
            'មិនអាចចាប់ Error បាន',
          ],
          explanation: 'Promise.allSettled() បង្ហាញលទ្ធផលគ្រប់ Promise ទាំងអស់ដោយមិនផ្ដាច់មុនពេលមាន Error ទេ។',
        },
        {
          question: '៥. តើ AbortController ប្រើសម្រាប់អ្វី?',
          options: ['បង្កើត Object', 'បង្កើត Array', 'បញ្ឈប់ Fetch Request', 'បម្លែង JSON'],
          explanation: 'AbortController ផ្ដល់ signal សម្រាប់បញ្ឈប់ Fetch Request តាម controller.abort()។',
        },
        {
          question: '៦. តើ Race Condition ជាអ្វី?',
          options: [
            'ការបង្កើត Function',
            'បញ្ហាដែលលទ្ធផលអាស្រ័យលើលំដាប់នៃការដំណើរការ',
            'ការបង្កើត CSS',
            'ការប្រើ HTML',
          ],
          explanation: 'Race Condition កើតឡើងពេលកូដ Async ច្រើនកែប្រែទិន្នន័យរួមគ្នាដោយគ្មានការតម្រៀបជួរ (Mutex/Transaction)។',
        },
        {
          question: '៧. តើ Method ណាដែលទទួលជោគជ័យដំបូងពី Promise ច្រើន?',
          options: ['Promise.all()', 'Promise.race()', 'Promise.any()', 'Promise.resolve()'],
          explanation: 'Promise.any() យក Promise ដំបូងដែល Fulfilled ដោយរំលង Rejection មុនៗ។',
        },
        {
          question: '៨. តើ Concurrency Limiting មានគោលបំណងអ្វី?',
          options: [
            'បង្កើនចំនួន Error',
            'កំណត់ចំនួនការងារដែលដំណើរការក្នុងពេលតែមួយ',
            'លុប Promise',
            'បញ្ឈប់ JavaScript',
          ],
          explanation: 'Concurrency Limiting កំណត់ចំនួន Worker ដើម្បីការពារ Memory, Server Load និង Rate Limits។',
        },
      ],
    },
    [BLOCK_IDS.ch22Conclusion]: {
      title: 'ជំពូកទី២២៖ សង្ខេបមេរៀន (១៨ ចំណុច) និងជំនាញទាំង ១០',
      content: `### សង្ខេបប្រធានបទសំខាន់ៗ
| ប្រធានបទ | អ្វីដែលត្រូវចេះ |
|---|---|
| Asynchronous Programming | ការដំណើរការការងារដោយមិនចាំបាច់រង់ចាំគ្នា |
| Event Loop | គ្រប់គ្រង Call Stack, Web APIs និង Queues |
| Call Stack | គ្រប់គ្រង Function ដែលកំពុងដំណើរការ (LIFO) |
| Task Queue | គ្រប់គ្រង Timer & DOM Callbacks |
| Microtask Queue | គ្រប់គ្រង Promise & \`await\` Callbacks (អាទិភាពខ្ពស់) |
| Promise | តំណាងឱ្យលទ្ធផលនាពេលអនាគត |
| \`async\` / \`await\` | ប្រកាស Async Function និងរង់ចាំ Promise |
| \`try...catch\` | គ្រប់គ្រងកំហុស |
| \`Promise.all()\` | រង់ចាំទាំងអស់ជោគជ័យ |
| \`Promise.allSettled()\` | រង់ចាំទាំងអស់គ្រប់ស្ថានភាព |
| \`Promise.race()\` | ទទួលលទ្ធផលដំបូងដែល Settled |
| \`Promise.any()\` | ទទួលជោគជ័យដំបូង |
| Concurrency vs Parallelism | ការងារត្រួតស៊ីគ្នា vs ដំណើរការលើ Cores ច្រើន |
| \`AbortController\` | បញ្ឈប់ Fetch Request |
| Race Condition | បញ្ហាអាស្រ័យលំដាប់ (ដោះស្រាយដោយ Mutex) |
| Concurrency Limiting | កំណត់ចំនួនការងារដំណើរការរួមគ្នា |

### ជំនាញទាំង ១០ ដែលត្រូវចេះស្ទាត់
1. សរសេរ Async Functions · 2. ប្រើ Await ត្រឹមត្រូវ · 3. ទាញទិន្នន័យ Fetch API · 4. គ្រប់គ្រង Errors · 5. ប្រើ Promise Methods ទាំង ៤ · 6. គ្រប់គ្រង Sequential & Concurrent · 7. កំណត់ Concurrency Limits · 8. ដោះស្រាយ Race Conditions · 9. ប្រើ AbortController · 10. បង្កើន Performance ជាមួយ Debouncing & Web Workers។`,
    },
  },
};
