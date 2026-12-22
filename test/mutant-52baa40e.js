'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('globstar followed by a comma inside braces', () => {
  it('should remain a globstar', () => {
    assert(isMatch('b/c', '{**,a}'));
    assert(isMatch('x/b/c', 'x/{**,a}'));
  });
});
