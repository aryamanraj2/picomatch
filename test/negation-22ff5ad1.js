'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('negation patterns - repeated "!" (22ff5ad1)', () => {
  it('should ignore a leading "./" after an odd number of "!"', () => {
    assert(!isMatch('abc', '!!!./*'));
    assert(isMatch('.abc', '!!!./*'));
  });
});
