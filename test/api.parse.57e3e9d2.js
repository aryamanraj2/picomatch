'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('picomatch.parse()', () => {
  it('should only set state.globstar when the pattern has a globstar', () => {
    assert.strictEqual(parse('a/b').globstar, false);
    assert.strictEqual(parse('a/*').globstar, false);
    assert.strictEqual(parse('a/**').globstar, true);
  });
});
