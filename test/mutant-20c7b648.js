'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('options.maxExtglobRecursion', () => {
  it('should split repeated extglob branches that follow a bracket expression', () => {
    assert.strictEqual(
      makeRe('+([x]|a|aa)').source,
      '^(?:\\+\\(\\[x\\]\\|a\\|aa\\))$'
    );
  });
});
