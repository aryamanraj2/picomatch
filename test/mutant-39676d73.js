'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('mutant 39676d73', () => {
  it('should ignore quoted parens when detecting nested repeated extglobs', () => {
    assert.strictEqual(
      makeRe('+(*(")"))').source,
      '^(?:\\+\\(\\*\\("\\)"\\)\\))$'
    );
  });
});
