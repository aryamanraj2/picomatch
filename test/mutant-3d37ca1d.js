'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 3d37ca1d', () => {
  it('should not treat stars followed by text as a globstar with the bash option', () => {
    assert.strictEqual(makeRe('a/**b', { bash: true }).source, '^(?:a\\/(?!\\.).*?b)$');
  });
});
