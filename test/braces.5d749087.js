'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('braces with a leading globstar', () => {
  it('should treat ** directly after an opening brace as a globstar', () => {
    assert(isMatch('a/b', '{**,b}'));
    assert(isMatch('a/x/b', 'a/{**,b}'));
  });
});
