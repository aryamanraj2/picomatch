'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 3cabaa59', () => {
  it('should skip escaped parens when parsing repeated extglobs', () => {
    assert.strictEqual(makeRe('+(*(\\)))').source, '^(?:(?=.)\\)*)$');
    assert(isMatch('))', '+(*(\\)))'));
    assert(!isMatch('a)', '+(*(\\)))'));
  });
});
