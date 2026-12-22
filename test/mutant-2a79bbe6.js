'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 2a79bbe6: escaped characters in repeated extglob branches', () => {
  it('should detect overlapping branches made of escaped characters', () => {
    assert(!isMatch('***', '+(\\*|\\*\\*)'));
    assert(!isMatch('*', '+(\\*|\\*\\*)'));
  });

  it('should flatten a nested star extglob of an escaped character', () => {
    assert(isMatch('???', '+(*(\\?))'));
    assert(!isMatch('abc', '+(*(\\?))'));
  });
});
