'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 1dbd664b', () => {
  it('should not treat a wildcard inside a star extglob as a literal character', () => {
    assert.strictEqual(makeRe('+(*(?))').source, '^(?:\\+\\(\\*\\(\\?\\)\\))$');
    assert(!isMatch('??', '+(*(?))'));
  });
});
