'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 0b3410c7', () => {
  it('should set the type of a "+(" extglob opening token to "plus"', () => {
    const { tokens } = parse('a+(b)');
    const token = tokens.find(tok => tok.value === '+');

    assert.strictEqual(token.type, 'plus');
  });
});
