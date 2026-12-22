'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('repeated extglobs with parentheses inside brackets', () => {
  it('should ignore bracketed parentheses when detecting nested repeated extglobs', () => {
    assert.strictEqual(
      makeRe('+(+([)]))').source,
      '^(?:\\+\\(\\+\\(\\[\\)\\]\\)\\))$'
    );
    assert.strictEqual(
      makeRe('+(+([(]))').source,
      '^(?:\\+\\(\\+\\(\\[\\(\\]\\)\\))$'
    );
  });
});
