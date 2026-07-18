// Helper: pause execution for a given number of milliseconds
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Simulates an API call that resolves with data, or rejects if shouldFail is true
const mockFetch = (data, { shouldFail = false, ms = 1000 } = {}) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`Failed to fetch: ${JSON.stringify(data)}`));
      } else {
        resolve(data);
      }
    }, ms);
  });

// ---------------------------------------------------------------------------
// Task 01: Iterating with Async/Await
// ---------------------------------------------------------------------------
async function iterateWithAsyncAwait(values) {
  for (const value of values) {
    await delay(1000);
    console.log(value);
  }
}

// ---------------------------------------------------------------------------
// Task 02 & 03: Awaiting a Call + Handling Errors with Async/Await
// ---------------------------------------------------------------------------
async function awaitCall(shouldFail = false) {
  try {
    const data = await mockFetch({ id: 1, name: "Sample Data" }, { shouldFail });
    console.log("Data received:", data);
  } catch (error) {
    console.error("Something went wrong while fetching the data. Please try again later.");
  }
}

// Chaining Async/Await
async function step1() {
  await delay(1000);
  console.log("Step 1 complete");
}

async function step2() {
  await delay(1000);
  console.log("Step 2 complete");
}

async function step3() {
  await delay(1000);
  console.log("Step 3 complete");
}

async function chainedAsyncFunctions() {
  await step1();
  await step2();
  await step3();
  console.log("All steps complete");
}

// ---------------------------------------------------------------------------
// Task 04: Awaiting Concurrent Requests
// ---------------------------------------------------------------------------
async function concurrentRequests() {
  const [resultA, resultB] = await Promise.all([
    mockFetch({ source: "API A", value: 42 }),
    mockFetch({ source: "API B", value: 7 }),
  ]);

  console.log("Combined results:", resultA, resultB);
}

// ---------------------------------------------------------------------------
// Task 05: Awaiting Parallel Calls
// ---------------------------------------------------------------------------
async function parallelCalls(urls) {
  const requests = urls.map((url) => mockFetch({ url, body: `Response from ${url}` }));
  const responses = await Promise.all(requests);
  console.log("All responses:", responses);
}

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------
async function main() {
  console.log("--- Task 01: iterateWithAsyncAwait ---");
  await iterateWithAsyncAwait(["one", "two", "three"]);

  console.log("\n--- Task 02: awaitCall (success) ---");
  await awaitCall(false);

  console.log("\n--- Task 03: awaitCall (failure) ---");
  await awaitCall(true);

  console.log("\n--- Chaining Async/Await ---");
  await chainedAsyncFunctions();

  console.log("\n--- Task 04: concurrentRequests ---");
  await concurrentRequests();

  console.log("\n--- Task 05: parallelCalls ---");
  await parallelCalls(["/users", "/posts", "/comments"]);
}

main();
