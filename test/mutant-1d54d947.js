'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 1d54d947', () => {
  it('should skip escaped parens when analyzing repeated extglobs', () => {
    assert.strictEqual(makeRe('+(*(\\)))').source, '^(?:(?=.)\\)*)$');
  });
});
