'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('options.maxExtglobRecursion (5d041843)', () => {
  it('should not treat branches with extglob characters as repeated literals', () => {
    assert.strictEqual(isMatch('@@@', '+(@|@@)'), true);
    assert.strictEqual(isMatch('}}}', '+(}|}})'), true);
  });
});
