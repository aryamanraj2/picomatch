'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('braces: commas nested in parens', () => {
  it('should not treat a comma inside parens as a brace separator', () => {
    assert(isMatch('{a,b}', '{(a,b)}'));
    assert(!isMatch('a', '{(a,b)}'));
    assert(!isMatch('b', '{(a,b)}'));
  });
});
