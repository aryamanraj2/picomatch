'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 1f8f9b53', () => {
  it('should ignore quoted parens when detecting nested repeated extglobs', () => {
    assert.strictEqual(makeRe('+(+(")"))').source, '^(?:\\+\\(\\+\\("\\)"\\)\\))$');
    assert(isMatch('+(+(")"))', '+(+(")"))'));
    assert(!isMatch('))', '+(+(")"))'));
  });
});
