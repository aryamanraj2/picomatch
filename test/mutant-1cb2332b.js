'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 1cb2332b', () => {
  it('should compile **/.* using the fast path', () => {
    assert.strictEqual(makeRe('**/.*').source, '^(?:(?:(?!\\.)(?:(?:(?!(?:^|\\/)\\.)[\\s\\S])*?)\\/)?\\.(?=.)[^/]*?\\/?)$');
  });
});
