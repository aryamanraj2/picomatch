'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('regex quantifier after parens (4fd5564a)', () => {
  it('should treat a star following a paren group as a regex quantifier', () => {
    assert(isMatch('aa', '(a)*', { regex: true }));
    assert(!isMatch('ab', '(a)*', { regex: true }));
  });
});
