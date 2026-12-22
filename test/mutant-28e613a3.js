'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 28e613a3', () => {
  it('should not split repeated extglob branches on an escaped pipe', () => {
    assert.strictEqual(makeRe('+(\\|)').source, '^(?:(?=.)(?:\\|)+)$');
    assert(isMatch('||', '+(\\|)'));
  });
});
