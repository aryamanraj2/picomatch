'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('unmatched closing bracket', () => {
  it('should create a text token for a "]" without an opening bracket', () => {
    const { tokens } = parse(']');

    assert.strictEqual(tokens.length, 2);
    assert.strictEqual(tokens[1].type, 'text');
    assert.strictEqual(tokens[1].value, ']');
    assert.strictEqual(tokens[1].output, '\\]');
  });
});
