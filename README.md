# Testing Playground

A small JavaScript project for learning **Jest**: unit tests, integration tests, and how async code behaves with `Promise.all` vs `Promise.allSettled`.

This is a learning repo, not production code. The examples stay small on purpose so you can focus on the tests.

## What you will learn

- How Jest organizes tests with `describe` and `it`
- How `expect()` assertions work
- The difference between **unit tests** and **integration tests**
- How to test a calculator (including error cases like divide-by-zero)
- How `Promise.allSettled` returns `{ status, value }` instead of throwing
- How to inject a dependency (`findUser`) when testing login logic

## Setup

You need Node.js and Yarn.

```bash
yarn install
```

## How to run tests

Run everything:

```bash
yarn test
```

Run only unit tests:

```bash
yarn test tests/unit
```

Run only integration tests:

```bash
yarn test tests/integration
```

On Windows you can also use:

```powershell
.\run_integration_test.ps1
```

That script runs `yarn test tests/integration`.

## Project structure

```
src/                          # Code under test
  calculator.js               # add, subtract, multiply, divide
  api.js                      # fake user / posts / notifications APIs
  promise-all.js              # dashboard with Promise.all
  promise-all-settled.js      # dashboard with Promise.allSettled
  auth.js                     # login() with injected findUser

tests/
  unit/                       # test one function at a time
    calculator.test.js
    promise-all-settled.test.js
    auth.test.js              # empty — a good next exercise
  integration/                # test several pieces working together
    calculator.integration.test.js
    promise-all-settled.integration.test.js
```

## Unit vs integration tests

**Unit tests** check one function in isolation.

Example: `add(10, 30)` should return `40`. You do not care about subtract, multiply, or divide in that test.

**Integration tests** check a flow that uses several functions together.

Example: add → multiply → divide → subtract, then assert the final number. If one step is wrong, the whole chain fails.

That is why the folders are split into `tests/unit` and `tests/integration`.

## What each example teaches

### Calculator

`src/calculator.js` exports four functions. Divide throws if the second argument is `0`.

The unit tests check each operation on its own. The integration test chains them:

```
add(10, 20) → 30
multiply(30, 2) → 60
divide(60, 5) → 12
subtract(12, 2) → 10
```

Try changing one function and watch which tests fail. That is a useful way to see the difference between a unit failure and an integration failure.

### Promise.all vs Promise.allSettled

`src/api.js` is a fake backend: `getUser`, `getPosts`, and `getNotifications`.

- `promise-all.js` uses `Promise.all`. If **any** call fails, the whole dashboard fails.
- `promise-all-settled.js` uses `Promise.allSettled`. Each result is `{ status: "fulfilled", value }` or `{ status: "rejected", reason }`. The others still return.

The tests assert `status === "fulfilled"` and then check `.value`. That is the shape `Promise.allSettled` always gives you.

### Auth

`src/auth.js` has a `login(username, password, findUser)` function. It does not talk to a real database. You pass in `findUser`, which makes it easy to test:

- user not found
- wrong password
- successful login

`tests/unit/auth.test.js` is empty on purpose. Filling it in is a good next step.

## Jest cheat sheet

```js
describe("Calculator", () => {          // group related tests
  it("should add two numbers", () => {  // one example
    expect(add(10, 30)).toBe(40);       // assertion
  });
});
```

Useful matchers in this repo:

| Matcher | Meaning |
|---|---|
| `toBe(value)` | strict equality (`===`) |
| `toEqual(object)` | deep equality for objects and arrays |
| `toThrow()` | function throws (try this with `divide(1, 0)`) |

Async tests need `async` / `await`:

```js
it("should return all fulfilled results", async () => {
  const result = await getDashboardData();
  expect(result.user.status).toBe("fulfilled");
});
```

## Ideas to practice next

1. Write a unit test that `divide(10, 0)` throws `"Cannot divide by zero"`.
2. Fill in `tests/unit/auth.test.js` for success and failure cases.
3. Make `getPosts()` fail in `api.js` and compare `Promise.all` vs `Promise.allSettled`.
4. Add a test for a rejected promise: `expect(result.posts.status).toBe("rejected")`.

## Scripts

| Command | What it does |
|---|---|
| `yarn test` | run all Jest tests |
| `yarn test tests/unit` | unit tests only |
| `yarn test tests/integration` | integration tests only |
