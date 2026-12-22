'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('picomatch.makeRe', () => {
  it('should use the fastpaths output for patterns starting with a dot', () => {
    assert.strictEqual(makeRe('.*').source, '^(?:\\.(?=.)[^/]*?\\/?)$');
  });
});
