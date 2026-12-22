'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 56a974e9', () => {
  it('should not split a repeated extglob body on an escaped pipe', () => {
    assert(isMatch('x|a', '+(x\\|?)'));
    assert(isMatch('x|ax|b', '+(x\\|?)'));
    assert(!isMatch('+(x|a)', '+(x\\|?)'));
  });
});
