'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('strictBrackets with a bracket left open after parsing (mutant 2d30a1b9)', () => {
  it('should throw when the only closing bracket is consumed as a literal', () => {
    const opts = { strictBrackets: true };
    assert.throws(() => makeRe('[]', opts), { name: 'SyntaxError', message: /Missing closing: "\]"/ });
    assert.throws(() => makeRe('[\\]', opts), { name: 'SyntaxError', message: /Missing closing: "\]"/ });
  });
});
