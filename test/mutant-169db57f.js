'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 169db57f', () => {
  it('should skip escaped parens when analyzing repeated extglobs', () => {
    assert.strictEqual(makeRe('*(*(\\)))').source, '^(?:(?=.)\\)*)$');
    assert.strictEqual(makeRe('*(*(\\())').source, '^(?:(?=.)\\(*)$');
  });
});
