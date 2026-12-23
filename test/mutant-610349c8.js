'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('leading globstar tokens', () => {
  it('should type a leading "**/" token as a globstar', () => {
    const { tokens } = parse('**/a');

    assert.deepStrictEqual(tokens.map(token => token.type), ['bos', 'globstar', 'slash', 'text']);
  });
});
