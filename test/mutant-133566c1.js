'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('escaped question marks (mutant 133566c1)', () => {
  it('should treat an escaped question mark as a literal in fast paths', () => {
    assert(isMatch('a?', 'a\\?'));
    assert(!isMatch('ab', 'a\\?'));
  });
});
