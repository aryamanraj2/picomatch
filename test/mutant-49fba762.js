'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 49fba762', () => {
  it('should name the missing closing brace in strictBrackets errors', () => {
    assert.throws(() => parse('{a,b', { strictBrackets: true }), {
      name: 'SyntaxError',
      message: 'Missing closing: "}" - use "\\\\}" to match literal characters'
    });
  });
});
