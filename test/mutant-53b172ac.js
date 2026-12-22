'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 53b172ac', () => {
  it('should not treat an empty repeated extglob as a star sequence', () => {
    assert.strictEqual(makeRe('+()').source, '^(?:(?=.)(?:)+)$');
    assert.strictEqual(makeRe('a*()').source, '^(?:a(?:)*)$');
  });
});
