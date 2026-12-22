'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('fastpaths guard (mutant 02d55ad4)', () => {
  it('should use fastpaths when "*" or "!" is not the first character', () => {
    assert.strictEqual(makeRe('a*').source, '^(?:^(?:a[^/]*?)$)$');
    assert.strictEqual(makeRe('a!').source, '^(?:^(?:a\\!)$)$');
    assert(!isMatch('a/', 'a*'));
  });
});
