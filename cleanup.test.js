// Extra tests added in 2026, for cases test.js doesn't cover.
const { expect } = require("chai");
const { first, last, each } = require("./functions");

describe("2026: each", function () {
  it("doesn't create a global variable while looping", function () {
    delete globalThis.i;
    each([1, 2, 3], function () {});
    expect(globalThis.i).to.equal(undefined);
  });
});

describe("2026: first and last with a negative count", function () {
  it("first returns an empty array, like last does", function () {
    expect(first([1, 2, 3], -1)).to.eql([]);
    expect(last([1, 2, 3], -1)).to.eql([]);
  });
});
