'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 63c8f61d', () => {
  it('should not split repeated extglob branches on a quoted pipe', () => {
    assert.strictEqual(makeRe('+("|a|aa|")').source, '^(?:(?=.)(?:\\|a\\|aa\\|)+)$');
  });
});
