'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 4a5175e5 - escaped characters in repeated extglob branches', () => {
  it('should treat escaped characters as plain literals when detecting overlapping branches', () => {
    assert.strictEqual(makeRe('+(\\*|\\*\\*)').source, '^(?:\\+\\(\\\\*\\|\\\\*\\\\*\\))$');
    assert(!isMatch('**', '+(\\*|\\*\\*)'));
  });
});
