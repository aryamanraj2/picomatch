'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('mutant 6127d6b0', () => {
  it('should not collapse a star sequence mixed with a multi-character branch', () => {
    assert.strictEqual(
      makeRe('+(*(a)|bc)').source,
      '^(?:\\+\\(\\*\\(a\\)\\|bc\\))$'
    );
    assert(isMatch('+(*(a)|bc)', '+(*(a)|bc)'));
    assert(!isMatch('aaa', '+(*(a)|bc)'));
  });
});
