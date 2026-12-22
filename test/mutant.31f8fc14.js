'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 31f8fc14', () => {
  it('should strip double quotes that immediately follow a pipe', () => {
    assert(isMatch('b', 'a|"b"'));
    assert(!isMatch('"b"', 'a|"b"'));
  });
});
