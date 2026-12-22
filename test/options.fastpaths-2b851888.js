'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('options.fastpaths', () => {
  it('should not use fastpaths in makeRe when disabled', () => {
    assert.strictEqual(makeRe('*.js', { fastpaths: false }).source, '^(?:(?!\\.)(?=.)[^/]*?\\.js)$');
    assert(!isMatch('a.js/', '*.js', { fastpaths: false }));
  });
});
