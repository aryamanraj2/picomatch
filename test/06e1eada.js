'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 06e1eada', () => {
  it('should not treat consecutive stars after text in an extglob as a globstar', () => {
    assert.strictEqual(makeRe('+(a**)').source, '^(?:(?=.)(?:a[^/]*?)+)$');
    assert(isMatch('abc', '+(a**)'));
    assert(!isMatch('a/b', '+(a**)'));
  });
});
