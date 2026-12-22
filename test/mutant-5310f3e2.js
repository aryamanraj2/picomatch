'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 5310f3e2', () => {
  it('should name the missing "]" when the only closing bracket is escaped', () => {
    assert.throws(() => makeRe('[\\]', { strictBrackets: true }), {
      name: 'SyntaxError',
      message: 'Missing closing: "]" - use "\\\\]" to match literal characters'
    });
  });
});
