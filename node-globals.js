// The tests are written Mocha-style, with describe() and it() as globals.
// This lets Node's built-in test runner run them as they are, so Mocha
// isn't needed: "npm test" loads this file first (see package.json).
const { describe, it } = require('node:test');

global.describe = describe;
global.it = it;
