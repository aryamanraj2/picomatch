'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('mutant 1db6d0ae', () => {
  it('should set the "plus" type on a literal plus token', () => {
    const { tokens } = picomatch.parse('a+');
    const keyValuePairs = tokens.map(token => [token.type, token.value]);

    assert.deepStrictEqual(keyValuePairs, [['bos', ''], ['text', 'a'], ['plus', '\\+']]);
  });
});
