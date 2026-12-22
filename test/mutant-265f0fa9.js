'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 265f0fa9', () => {
  it('should not split a repeated extglob on an escaped pipe', () => {
    assert(isMatch('x|a', '+(x\\|a|a)'));
    assert(isMatch('ax|a', '+(x\\|a|a)'));
  });
});
