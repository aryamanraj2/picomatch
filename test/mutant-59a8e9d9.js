'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 59a8e9d9', () => {
  it('should ignore quoted parens when analyzing repeated extglobs', () => {
    assert.strictEqual(
      makeRe('+(+(")"))').source,
      '^(?:\\+\\(\\+\\("\\)"\\)\\))$'
    );
    assert.strictEqual(
      makeRe('+(+("("))').source,
      '^(?:\\+\\(\\+\\("\\("\\)\\))$'
    );
  });
});
