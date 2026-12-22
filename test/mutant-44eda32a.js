'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('posix brackets with options.posix disabled', () => {
  it('should not convert POSIX bracket expressions when posix is false', () => {
    assert.strictEqual(parse('[[:alpha:]]', { posix: false }).output, '[[:alpha:]\\]');
    assert(isMatch(':]', '[[:alpha:]]', { posix: false }));
    assert(!isMatch('b', '[[:alpha:]]', { posix: false }));
  });
});
