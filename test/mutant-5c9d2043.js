'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('contains option with literal patterns', () => {
  it('should not wrap the output of an unchanged pattern', () => {
    assert.strictEqual(makeRe('abc', { contains: true }).source, '(?:abc)');
  });
});
