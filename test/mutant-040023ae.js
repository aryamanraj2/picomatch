'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('trailing backslash', () => {
  it('should keep a trailing backslash as an escaped literal', () => {
    assert.strictEqual(parse('(a)\\').output, '(a)\\\\');
    assert(isMatch('a\\', '(a)\\'));
    assert(!isMatch('a', '(a)\\'));
  });
});
