'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('unclosed brackets', () => {
  // the only "]" is escaped, so the bracket is still open at the end of input
  it('should escape a bracket that is left open', () => {
    assert.strictEqual(parse('[a\\]').output, '\\[a\\]\\/?');
    assert(isMatch('[a]', '[a\\]'));
  });

  it('should throw on a bracket that is left open with strictBrackets', () => {
    assert.throws(() => parse('[a\\]', { strictBrackets: true }), /Missing closing: "\]"/);
  });
});
