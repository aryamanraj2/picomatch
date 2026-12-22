'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 526fde26: globstar inside parens', () => {
  it('should not treat a globstar as the end of the pattern when more segments follow it inside parens', () => {
    assert(isMatch('a/b', '(a/**/b)'));
    assert(isMatch('a/x/b', '(a/**/b)'));
    assert(!isMatch('a', '(a/**/b)'));
  });
});
