'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 3568dc71', () => {
  it('should give the opening token of a star extglob the "star" type', () => {
    const { tokens } = parse('*(a)');
    const types = tokens.map(token => token.type);

    assert.deepStrictEqual(types, ['bos', 'star', 'paren', 'text', 'paren']);
  });
});
