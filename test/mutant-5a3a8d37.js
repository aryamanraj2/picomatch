'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('fastpaths: bare globstar', () => {
  it('should compile `**` to a globstar expression', () => {
    assert.strictEqual(makeRe('**').source, '^(?:(?!\\.)(?:(?:(?!(?:^|\\/)\\.)[\\s\\S])*?)\\/?)$');
    assert(isMatch('a/b', '**'));
  });
});
