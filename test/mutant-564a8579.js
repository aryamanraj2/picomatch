'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('extglobs with consecutive stars', () => {
  it('should not convert stars following text inside an extglob to a globstar', () => {
    assert.strictEqual(makeRe('+(x**)').source, '^(?:(?=.)(?:x[^/]*?)+)$');
    assert(isMatch('xbc', '+(x**)'));
    assert(!isMatch('xb/c', '+(x**)'));
  });
});
