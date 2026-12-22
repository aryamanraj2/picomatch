'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('braces - single-set braces followed by other patterns', () => {
  it('should keep the braces and their contents as literals', () => {
    assert.strictEqual(makeRe('{abc}').source, '^(?:\\{abc\\})$');
    assert(isMatch('{abc}.js', '{abc}*'));
    assert(!isMatch('abc.js', '{abc}*'));
  });
});
