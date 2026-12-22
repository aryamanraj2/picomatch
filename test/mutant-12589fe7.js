'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('negated extglob tokens', () => {
  it('should type the opening token of a negated extglob as "negate"', () => {
    const { tokens } = parse('!(a)');

    assert.deepStrictEqual(tokens.map(token => [token.type, token.value]), [
      ['bos', ''],
      ['negate', '!'],
      ['paren', '('],
      ['text', 'a'],
      ['paren', ')']
    ]);
  });
});
