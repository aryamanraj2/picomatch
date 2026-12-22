'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 2f3068bf', () => {
  it('should not split repeated extglob branches on quoted pipes', () => {
    assert.strictEqual(
      makeRe('+("|a|aa|")').source,
      '^(?:(?=.)(?:\\|a\\|aa\\|)+)$'
    );
  });
});
