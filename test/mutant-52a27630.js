'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('mutant 52a27630', () => {
  it('should keep quoted text on the previous token', () => {
    assert.deepStrictEqual(parse('@"b"').tokens.map(t => t.value), ['', '@b']);
  });

  it('should keep quoted text when the output is rebuilt after backtracking', () => {
    assert(isMatch('@b/2', '@"b"/{1..3}'));
  });
});
