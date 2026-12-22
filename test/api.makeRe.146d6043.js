'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('picomatch.makeRe fastpaths', () => {
  it('should use the fastpath output for patterns starting with a star', () => {
    assert.strictEqual(makeRe('*.js').source, '^(?:(?!\\.)(?=.)[^/]*?\\.js\\/?)$');
    assert(isMatch('a.js/', '*.js', { windows: false }));
  });
});
