'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 0305bc12', () => {
  it('should not treat a star followed by another extglob as a repeated extglob', () => {
    assert(isMatch('xbxb', '+(*?(a)b)'));
    assert(isMatch('xx', '+(*?(a))'));
  });
});
