'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('brackets inside nested repeated extglobs', () => {
  it('should literalize a nested repeated extglob containing a bracket expression', () => {
    assert.strictEqual(
      makeRe('+(+([a]))').source,
      '^(?:\\+\\(\\+\\(\\[a\\]\\)\\))$'
    );
    assert(!isMatch('aa', '+(+([a]))'));
  });
});
