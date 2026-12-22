'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('null characters in patterns', () => {
  it('should ignore null characters when tokenizing', () => {
    assert(isMatch('a/b', 'a/\u0000b'));
  });
});
