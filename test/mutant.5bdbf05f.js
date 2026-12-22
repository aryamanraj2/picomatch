'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('parse state.consumed', () => {
  it('should accumulate the consumed input', () => {
    assert.strictEqual(parse('abc').consumed, 'abc');
    assert.strictEqual(parse('a/*.js').consumed, 'a/*.js');
  });
});
