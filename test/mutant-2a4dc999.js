'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('unclosed square brackets', () => {
  it('should escape the opening bracket when the closing bracket is escaped', () => {
    assert.strictEqual(parse('[\\]').output, '\\[\\]\\/?');
    assert(isMatch('[]', '[\\]'));
  });
});
