'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('options.regex - plus', () => {
  it('should treat "+" inside parens as a literal when regex is false', () => {
    assert(isMatch('a+', '(a+)', { regex: false }));
    assert(!isMatch('aa', '(a+)', { regex: false }));
  });

  it('should treat "+" after a paren group as a literal when regex is false', () => {
    assert(isMatch('a+', '(a)+', { regex: false }));
    assert(!isMatch('aa', '(a)+', { regex: false }));
  });
});
