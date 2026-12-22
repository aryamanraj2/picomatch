'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 58f4ce40', () => {
  it('should not rewrite an empty repeated extglob into an empty character class', () => {
    for (const pattern of ['a+()', 'a*()']) {
      assert(!makeRe(pattern).source.includes('[]*'), makeRe(pattern).source);
      assert(isMatch('a', pattern), `expected "a" to match ${pattern}`);
    }
  });
});
