'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 200ca448', () => {
  it('should ignore quoted parens when detecting nested repeated extglobs', () => {
    assert.strictEqual(makeRe('+(+("("))').source, '^(?:\\+\\(\\+\\("\\("\\)\\))$');
    assert(isMatch('+(+("("))', '+(+("("))'));
    assert(!isMatch('((', '+(+("("))'));
  });
});
