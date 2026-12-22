'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 5c4a60ea', () => {
  it('should keep the slash value on the token following a mid-pattern globstar', () => {
    const { tokens } = parse('a/**/b');

    assert.deepStrictEqual(
      tokens.map(token => [token.type, token.value]),
      [
        ['bos', ''],
        ['text', 'a'],
        ['slash', '/'],
        ['globstar', '**'],
        ['slash', '/'],
        ['text', 'b']
      ]
    );
  });
});
