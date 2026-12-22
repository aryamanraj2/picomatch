'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 0d751e79', () => {
  it('should treat nested repeated extglobs containing brackets as literals', () => {
    assert.strictEqual(makeRe('+(*([ab]))').source, '^(?:\\+\\(\\*\\(\\[ab\\]\\)\\))$');
    assert.strictEqual(isMatch('ab', '+(*([ab]))'), false);
  });
});
