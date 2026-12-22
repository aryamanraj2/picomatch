'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('fastpaths with a literal extension', () => {
  it('should use the fast path output for patterns ending in a literal extension', () => {
    assert.strictEqual(makeRe('*.js', { windows: false }).source, '^(?:(?!\\.)(?=.)[^/]*?\\.js\\/?)$');
    assert(isMatch('a.js/', '*.js', { windows: false }));
  });
});
