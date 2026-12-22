'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 47e2abee', () => {
  it('should wrap unchanged fast path output in anchors when contains is not enabled', () => {
    assert.strictEqual(makeRe('abc').source, '^(?:^(?:abc)$)$');
  });
});
