'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('braces - globstar followed by a comma (12279ab9)', () => {
  it('should keep a globstar that is followed by a comma inside braces', () => {
    assert(isMatch('x/y/z', '{**,a}'));
    assert(isMatch('x/y', '{a,**,b}'));
  });
});
