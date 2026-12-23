'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('globstar followed by a comma outside braces', () => {
  it('should treat the globstar as a single star', () => {
    assert(isMatch('a,b', '**,b'));
    assert(!isMatch('a/a,b', '**,b'));
  });
});
