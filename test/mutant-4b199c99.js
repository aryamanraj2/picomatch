'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 4b199c99', () => {
  it('should not split extglob branches on pipes inside brackets', () => {
    assert.strictEqual(
      makeRe('+([a|?|b])').source,
      '^(?:(?=.)(?:[a|?|b])+)$'
    );

    assert(isMatch('ab?', '+([a|?|b])'));
  });
});
