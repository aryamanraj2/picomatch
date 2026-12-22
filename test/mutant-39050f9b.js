'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('strictBrackets with balanced parens', () => {
  it('should not throw on a closing paren that has a matching opening paren', () => {
    const opts = { strictBrackets: true };
    assert.strictEqual(makeRe('a(b)c', opts).source, '^(?:a(b)c)$');
    assert(isMatch('abc', 'a(b)c', opts));
  });
});
