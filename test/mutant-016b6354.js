'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 016b6354', () => {
  it('should not treat ** as a globstar when it follows text inside braces', () => {
    assert(isMatch('axx', '{a**,b}'));
    assert(!isMatch('a/c', '{a**,b}'));
  });
});
