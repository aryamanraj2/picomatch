'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 01024009: consecutive stars', () => {
  it('should collapse three or more stars into a single star', () => {
    assert.strictEqual(makeRe('a/***').source, '^(?:a\\/(?!\\.)[^/]*?\\/?)$');
    assert.strictEqual(makeRe('***/a').source, '^(?:(?!\\.)[^/]*?\\/a)$');
  });
});
