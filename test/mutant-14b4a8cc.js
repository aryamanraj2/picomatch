'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 14b4a8cc', () => {
  it('should not match dotfiles with a leading star when options.bash is true', () => {
    assert(!isMatch('.abc', '*c', { bash: true }));
    assert(isMatch('abc', '*c', { bash: true }));
  });
});
