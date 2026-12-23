'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 60382c10', () => {
  it('should collapse extra stars into a single star', () => {
    assert.strictEqual(makeRe('a/***', { windows: false }).source, '^(?:a\\/(?!\\.)[^/]*?\\/?)$');
    assert.strictEqual(makeRe('a/***/b', { windows: false }).source, '^(?:a\\/(?!\\.)[^/]*?\\/b)$');
  });
});
