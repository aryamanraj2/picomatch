'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 5806c766', () => {
  it('should name the missing closing brace when `strictBrackets` is true', () => {
    assert.throws(() => makeRe('{a,b', { strictBrackets: true }), {
      name: 'SyntaxError',
      message: 'Missing closing: "}" - use "\\\\}" to match literal characters'
    });
  });
});
