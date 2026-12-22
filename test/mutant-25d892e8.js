'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 25d892e8', () => {
  it('should treat two stars following a paren group as a globstar', () => {
    assert(isMatch('a/b/c', '(a)**'));
  });
});
