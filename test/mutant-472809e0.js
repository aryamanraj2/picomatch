'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('extglob closing paren token', () => {
  it('should flag the closing paren of an extglob as part of the extglob', () => {
    const { tokens } = parse('!(a)');
    const close = tokens[tokens.length - 1];

    assert.strictEqual(close.type, 'paren');
    assert.strictEqual(close.value, ')');
    assert.strictEqual(close.extglob, true);
  });
});
