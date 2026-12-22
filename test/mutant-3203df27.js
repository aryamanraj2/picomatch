'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 3203df27', () => {
  it('should treat a globstar followed by text inside an extglob as a single star', () => {
    assert(isMatch('xa', '+(**a)'));
    assert(!isMatch('x/ya', '+(**a)'));
  });
});
