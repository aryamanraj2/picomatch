'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 4b4e4f3c', () => {
  it('should not compare non-plain branches for repeated prefix overlap', () => {
    assert.strictEqual(makeRe('+(@|@@)').source, '^(?:(?=.)(?:@|@@)+)$');
    assert(isMatch('@@@', '+(@|@@)'));
  });
});
