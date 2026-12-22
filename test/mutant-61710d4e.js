'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('picomatch.makeRe with fastpaths disabled', () => {
  it('should not use the fastpaths output', () => {
    assert.strictEqual(makeRe('*.js', { fastpaths: false }).source, '^(?:(?!\\.)(?=.)[^/]*?\\.js)$');
    assert.strictEqual(isMatch('a.js/', '*.js', { fastpaths: false }), false);
  });
});
