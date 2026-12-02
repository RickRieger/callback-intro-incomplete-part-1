# Callback Intro, Part 1

[![Tests](https://github.com/RickRieger/callback-intro-incomplete-part-1/actions/workflows/tests.yml/badge.svg)](https://github.com/RickRieger/callback-intro-incomplete-part-1/actions/workflows/tests.yml)

**No live site.** This is a set of functions checked by tests in Node, not a web page. The badge above shows the latest test run on GitHub Actions; click it to see the results.

An exercise from the **Code Immersives** bootcamp in New York City (**May 2021**), at the start of the Node unit. It re-creates some classic helpers from the [Underscore.js](https://underscorejs.org/) library by hand (`identity`, `first`, `last`, `each`, `indexOf` and `map`) to practice **callbacks**. [Part 2](https://github.com/RickRieger/callback-intro-incomplete-part-2) continues with `filter`, `reject`, `uniq` and `reduce`. The original instructions are kept under [Original assignment](#original-assignment-from-the-instructor) below.

## What it practices

A **callback** is a function you hand to another function, which calls it "back" for you, usually once per item. `each` is the building block: it walks an array or an object and calls your function with each value, its index or key, and the whole collection:

```js
each(['ant', 'bat'], function (animal, index) {
  console.log(index, animal);   // 0 'ant', then 1 'bat'
});
```

Once `each` exists, the other functions are built on it instead of writing their own loops:

```js
const map = function (collection, callback) {
  const results = [];
  each(collection, function (item) {
    results.push(callback(item));   // whatever the callback returns goes in the new array
  });
  return results;
};
```

`each` loops over arrays by **index** but over objects by **key** (`for...in`). That's why an extra property stuck onto an array (`animals.shouldBeIgnored = "Ignore me!"`) is skipped, which one of the tests checks.

## Run the tests

```bash
npm ci
npm run test:ci   # runs once (expected: 20 passing)
npm test          # watch mode: re-runs on every save, Ctrl+C to stop
```

- [`test.js`](test.js) holds the class tests (18).
- [`cleanup.test.js`](cleanup.test.js) has 2 tests I added in 2026.
- **GitHub Actions** runs both on every push and pull request. The badge at the top shows the result.

## Cleanup log

### 2026-12-02

My one commit, "initial commit" on May 12, 2021, passed all 18 tests. The tests don't check two things, though, and the setup had aged.

**1. `each` created a global variable**

*Why:* the loop was written `for (i = 0; ...)` without `let`, which creates a **global** variable `i`, or overwrites one that already exists, every time `each` runs. Added `let`.

**2. `first` with a negative count**

*Why:* `first([1, 2, 3], -1)` returned `[1, 2]`, because `slice(0, -1)` counts back from the end, while `last` with `-1` already returned `[]`. A negative count now gives an empty array for both.

```js
return n === undefined ? array[0] : array.slice(0, n);               // before
return n === undefined ? array[0] : array.slice(0, Math.max(0, n));  // after
```

Both fixes have a test in `cleanup.test.js`. Both tests failed on the old code, and all 20 pass now.

**3. Tidied `functions.js`**

*Why:* the file kept several earlier attempts in comments: two other versions of `first` and `last`, loop versions of `indexOf` and `map`, and an unfinished `each`. I removed them and added a one-line description of each function. To check nothing changed, I ran the old and new code on 122 calls, covering arrays, objects, counts and targets. The results were identical.

**4. `node_modules` was committed**

*Why:* the installed packages, 851 files, were in the repo. `npm ci` rebuilds them from `package-lock.json`, so they're no longer tracked, and a `.gitignore` keeps them out.

**5. Tests that run on current Node, and on GitHub Actions**

*Why:* `npm test` ran `mocha -w`, which watches for changes and never finishes, and the old Mocha 8 no longer starts on current Node. The tests are written with `describe()` and `it()`, so [`node-globals.js`](node-globals.js) supplies those from **Node's built-in test runner**, and the tests run unchanged. Chai is now the only package: 0 vulnerabilities. I also gave `package.json` a real name (it was `"node"`).

**6. README**

*Why:* `readMe.md` held only the instructions. It's now `README.md`, with this section on top and the instructions unchanged below.

---

## Original assignment (from the instructor)

The purpose of this module is to teach about callbacks!

Read the instruction carefully below, each function has it specific requirement

NOTE: run npm i

In the terminal run npm run test

identity - Returns whatever value is passed as the argument. This function doesn't seem very useful, but remember it--if a function needs to provide an iterator when the user does not pass one in, this will be handy.

first - Return an array of the first n elements of an array. If n is undefined, return just the first element.


last - Like first, but for the last elements. If n is undefined, return just the last element.

each - Call iterator(value, key, collection) for each element of collection. Accepts both arrays and objects.

Note: each does not have a return value, but rather simply runs the
iterator function over each item in the input collection.

\*\*\* ALL EXCEPT THE FIRST FUNCTION TEST IS COMMENTED OUT. MUST UNCOMMENT EACH PART OF THE TEST TO CHECK EACH FUNCTION. (UNCOMMENT IN test.js)

indexOf - Returns the index at which value can be found in the array, or -1 if value is not present in the array.

filter - Return all elements of an array that pass a truth test.

reject - Return all elements of an array that don't pass a truth test.

uniq - Produce a duplicate-free version of the array.

map - Return the results of applying an iterator to each element.

reduce - Reduces an array or object to a single value by repetitively calling
iterator(accumulator, item) for each item. accumulator should be
the return value of the previous iterator call.

You can pass in a starting value for the accumulator as the third argument
to reduce. If no starting value is passed, the first element is used as
the accumulator, and is never passed to the iterator. In other words, in
the case where a starting value is not passed, the iterator is not invoked
until the second element, with the first element as its second argument.

Example:
var numbers = [1,2,3];
var sum = reduce(numbers, function(total, number){
return total + number;
}, 0); // should be 6

    var identity = reduce([5], function(total, number){
      return total + number * number;
    }); // should be 5, regardless of the iterator function passed in
           No accumulator is given so the first element is used.
