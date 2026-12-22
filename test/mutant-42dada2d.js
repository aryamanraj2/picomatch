'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('options.maxExtglobRecursion with quoted characters', () => {
  it('should ignore quoted parens and brackets when detecting nested repeated extglobs', () => {
    assert.strictEqual(
      makeRe('+(+(")"))').source,
      '^(?:\\+\\(\\+\\("\\)"\\)\\))$'
    );
    assert.strictEqual(
      makeRe('+(+("["))').source,
      '^(?:\\+\\(\\+\\("\\["\\)\\))$'
    );
  });
});
