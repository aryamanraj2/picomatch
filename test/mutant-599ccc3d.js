'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 599ccc3d', () => {
  it('should not split on pipes nested inside parens in a repeated extglob', () => {
    assert.strictEqual(
      makeRe('+(@(z|a|aa|b))').source,
      '^(?:(?=.)(?:(z|a|aa|b))+)$'
    );
    assert(isMatch('zaab', '+(@(z|a|aa|b))'));
  });
});
