'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('braces without a comma or range', () => {
  it('should match the braces literally', () => {
    assert(!isMatch('a', '{a}'));
    assert(!isMatch('a/b', 'a/{b}'));
    assert(isMatch('a/{b}', 'a/{b}*'));
  });
});
