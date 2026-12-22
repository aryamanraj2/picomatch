'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('fastpaths with multi-character extensions', () => {
  it('should use the fast path for a star followed by a multi-character extension', () => {
    assert.strictEqual(makeRe('*.js').source, '^(?:(?!\\.)(?=.)[^/]*?\\.js\\/?)$');
    assert(isMatch('a.js/', '*.js'));
  });
});
