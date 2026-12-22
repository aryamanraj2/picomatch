'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 0cca2d98', () => {
  it('should skip escaped parens when rewriting star-only repeated extglobs', () => {
    assert.strictEqual(makeRe('+(*(\\)))').source, '^(?:(?=.)\\)*)$');
    assert(isMatch('))', '+(*(\\)))'));
  });
});
