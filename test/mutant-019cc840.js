'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 019cc840 - negation before a "!(" extglob', () => {
  it('should negate a negated extglob for a leading "!!("', () => {
    assert(isMatch('a/b', '!!(abc)'));
    assert(isMatch('abc', '!!(abc)'));
    assert(!isMatch('abcd', '!!(abc)'));
  });
});
