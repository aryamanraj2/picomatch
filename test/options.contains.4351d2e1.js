'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('options.contains', () => {
  it('should use a literal pattern as the unwrapped regex source when `options.contains` is true', () => {
    assert.strictEqual(makeRe('abc', { contains: true }).source, '(?:abc)');
  });
});
