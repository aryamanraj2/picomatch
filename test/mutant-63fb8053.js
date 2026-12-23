'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('stars following a globstar', () => {
  it('should collapse a third star into a single star', () => {
    assert.strictEqual(makeRe('a/***').source, '^(?:a\\/(?!\\.)[^/]*?\\/?)$');
  });
});
