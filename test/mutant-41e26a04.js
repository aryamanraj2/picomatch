'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('consecutive dots', () => {
  it('should match every consecutive dot literally', () => {
    assert(isMatch('a..b', 'a..b'));
    assert(!isMatch('a.xb', 'a..b'));
  });
});
