'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('escaped dots', () => {
  it('should not match dot segments with a star following an escaped dot', () => {
    assert(!isMatch('a/..', 'a/\\.*'));
    assert(isMatch('a/.a', 'a/\\.*'));
  });
});
