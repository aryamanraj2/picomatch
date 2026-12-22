'use strict';

const assert = require('assert');
const { makeRe } = require('../lib/picomatch');

describe('picomatch.makeRe fastpaths', () => {
  it('should use the fastpaths output for patterns starting with a star or dot', () => {
    assert.strictEqual(makeRe('*.js').source, '^(?:(?!\\.)(?=.)[^/]*?\\.js\\/?)$');
    assert.strictEqual(makeRe('.*').source, '^(?:\\.(?=.)[^/]*?\\/?)$');
  });
});
