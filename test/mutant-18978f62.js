'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 18978f62', () => {
  it('should ignore parens inside brackets when checking nested repeated extglobs', () => {
    assert.strictEqual(makeRe('+(+([ab(]))').source, '^(?:\\+\\(\\+\\(\\[ab\\(\\]\\)\\))$');
    assert(isMatch('+(+([ab(]))', '+(+([ab(]))'));
    assert(!isMatch('ab', '+(+([ab(]))'));
  });
});
