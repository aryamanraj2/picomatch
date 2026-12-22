'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 37d6d727', () => {
  it('should tokenize a question mark following a paren as text', () => {
    const { tokens } = parse('(?)');

    assert.deepStrictEqual(tokens.map(({ type, value }) => [type, value]), [
      ['bos', ''],
      ['paren', '('],
      ['text', '?'],
      ['paren', ')']
    ]);
  });
});
