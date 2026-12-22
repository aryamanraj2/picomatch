'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('parse fast paths', () => {
  it('should compile simple patterns with the fast path', () => {
    assert.strictEqual(makeRe('a*').source, '^(?:^(?:a[^/]*?)$)$');
    assert(!isMatch('a/', 'a*'));
    assert(!isMatch('a', 'a|b'));
  });
});
