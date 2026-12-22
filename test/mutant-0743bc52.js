'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 0743bc52', () => {
  it('should allow an optional trailing slash for a star followed by an extension', () => {
    assert.strictEqual(makeRe('*.js').source, '^(?:(?!\\.)(?=.)[^/]*?\\.js\\/?)$');
    assert(isMatch('a.js/', '*.js'));
  });
});
