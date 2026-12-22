'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 2983bc23', () => {
  it('should blank the values of tokens absorbed by a literalized risky extglob', () => {
    const { tokens } = parse('+(a|aa)');

    assert.deepStrictEqual(
      tokens.map(token => token.value),
      ['', '+(a|aa)', '', '', ')']
    );
  });
});
