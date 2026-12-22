'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('fastpaths with options.contains', () => {
  it('should escape a literal dot when the pattern is rewritten', () => {
    assert.strictEqual(makeRe('a.b', { contains: true }).source, '(?:(?:a\\.b))');
    assert(isMatch('xa.by', 'a.b', { contains: true }));
    assert(!isMatch('xaxby', 'a.b', { contains: true }));
  });
});
