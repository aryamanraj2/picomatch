'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('fastpaths: **/*.*', () => {
  it('should create the fast path regex for "**/*.*"', () => {
    const expected = '^(?:(?:(?!\\.)(?:(?:(?!(?:^|\\/)\\.)[\\s\\S])*?)\\/)?(?!\\.)[^/]*?\\.(?=.)[^/]*?\\/?)$';

    assert.strictEqual(makeRe('**/*.*', { windows: false }).source, expected);
  });
});
