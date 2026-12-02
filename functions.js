// Re-creating a few of the classic Underscore.js helpers by hand, to
// practice callbacks: functions passed into other functions and called
// back for each item.

// Returns whatever it's given (handy as a default callback)
const identity = function (value) {
  return value;
};

// The first item, or an array of the first n items
const first = function (array, n) {
  // Math.max(0, n): a negative count gives an empty array (like last)
  return n === undefined ? array[0] : array.slice(0, Math.max(0, n));
};

// The last item, or an array of the last n items
const last = function (array, n) {
  if (n === undefined) {
    return array[array.length - 1];
  }
  return array.slice(Math.max(0, array.length - n));
};

// Call callback(value, key, collection) for every item. Arrays go by
// index (so extra properties on an array are skipped); objects go by key.
const each = function (collection, callback) {
  if (Array.isArray(collection)) {
    for (let i = 0; i < collection.length; i++) {
      callback(collection[i], i, collection);
    }
  } else {
    for (const key in collection) {
      callback(collection[key], key, collection);
    }
  }
};

// The index of the first match, or -1. Built on each: once a match is
// found, later matches are ignored.
const indexOf = function (array, target) {
  let result = -1;
  each(array, function (item, index) {
    if (item === target && result === -1) {
      result = index;
    }
  });
  return result;
};

// A new array of callback(item) for every item. Built on each.
const map = function (collection, callback) {
  const results = [];
  each(collection, function (item) {
    results.push(callback(item));
  });
  return results;
};

module.exports = {
  identity,
  first,
  last,
  each,
  indexOf,
  map,
};
