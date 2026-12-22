'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('brace ranges that are not valid character classes', () => {
  it('should keep the range endpoints in the pattern', () => {
    // "[1z-2a]" is an invalid regex class, since "z-2" is out of order
    assert(isMatch('1z..2a', '{1z..2a}'));
    assert(!isMatch('ab', '{1z..2a}'));
  });
});
