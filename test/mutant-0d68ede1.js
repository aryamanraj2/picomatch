'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('mutant 0d68ede1', () => {
  it('should decrement the brace count when a brace is closed', () => {
    assert.strictEqual(parse('{a,b}', { strictBrackets: true }).braces, 0);
    assert(isMatch('a', '{a,b}', { strictBrackets: true }));
  });
});
