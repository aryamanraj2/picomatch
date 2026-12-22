'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('parse() fast path with unchanged output', () => {
  it('should wrap a literal pattern when "contains" is not enabled', () => {
    assert.strictEqual(picomatch.makeRe('abc').source, '^(?:^(?:abc)$)$');
  });

  it('should keep escaping special characters when "contains" is enabled', () => {
    assert.strictEqual(picomatch.makeRe('a.b', { contains: true }).source, '(?:(?:a\\.b))');
    assert.strictEqual(picomatch.isMatch('axb', 'a.b', { contains: true }), false);
  });
});
