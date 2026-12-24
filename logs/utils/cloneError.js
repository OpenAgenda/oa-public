'use strict';

// What Object.assign misses: the constructors set these non-enumerable, and a
// DOMException (a fetch that timed out) reads them from getters that only work
// on the original.
const ERROR_KEYS = ['name', 'message', 'stack', 'cause', 'errors'];

module.exports = function cloneError(error) {
  const clone = Object.assign(
    Object.create(Object.getPrototypeOf(error)),
    error,
  );
  for (const key of ERROR_KEYS) {
    if (key in error) {
      Object.defineProperty(clone, key, {
        value: error[key],
        writable: true,
        configurable: true,
      });
    }
  }
  return clone;
};
