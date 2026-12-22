'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 5f6428e7: stars with options.regex', () => {
  it('should treat a star after a text character as a glob star, not a quantifier', () => {
    assert(isMatch('abc', 'a*', { regex: true }));
    assert(isMatch('x/abc', 'x/a*', { regex: true }));
    assert(!isMatch('aaa', 'x/a*', { regex: true }));
  });
});
