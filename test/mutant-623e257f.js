'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('mutant 623e257f', () => {
  it('should only match literal brackets when `options.literalBrackets` is true', () => {
    const options = { literalBrackets: true };

    assert.strictEqual(parse('[abc]', options).output, '\\[abc\\]\\/?');
    assert(isMatch('[abc]', '[abc]', options));
    assert(!isMatch('a', '[abc]', options));
  });
});
