'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('picomatch.parse() consumed', () => {
  it('should contain only the input that was consumed', () => {
    assert.strictEqual(parse('abc').consumed, 'abc');
  });
});
