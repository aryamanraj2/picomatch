'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('stars adjacent to braces', () => {
  it('should not treat ** after a closed brace as a globstar', () => {
    assert(isMatch('ac', '{a,b}**'));
    assert(!isMatch('a/c', '{a,b}**'));
  });

  it('should not treat ** after text inside a brace as a globstar', () => {
    assert(isMatch('ac', '{a**,b}'));
    assert(!isMatch('a/c', '{a**,b}'));
  });
});
