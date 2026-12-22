'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('literal patterns on the fast path', () => {
  it('should wrap the parsed output of a literal pattern when contains is not enabled', () => {
    assert.strictEqual(makeRe('abc').source, '^(?:^(?:abc)$)$');
  });
});
