'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('extglobs with an unmatched closing bracket', () => {
  it('should treat parens in a later bracket expression as bracket content', () => {
    assert(isMatch('+(+(][)]))', '+(+(][)]))'));
    assert(!isMatch('])', '+(+(][)]))'));
  });
});
