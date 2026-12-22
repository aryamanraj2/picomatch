'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('repeated extglobs with parentheses inside brackets', () => {
  it('should treat a nested extglob with a bracketed paren as risky', () => {
    assert(isMatch('+(+([(]))', '+(+([(]))'));
    assert(!isMatch('((', '+(+([(]))'));
  });
});
