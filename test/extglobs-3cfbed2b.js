'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('extglobs with stars followed by text', () => {
  it('should not treat "**" as a globstar when followed by text inside an extglob', () => {
    assert(isMatch('foo.js', '?(**.js)'));
    assert(!isMatch('a/foo.js', '?(**.js)'));
    assert(isMatch('xa', '?(**a)'));
    assert(!isMatch('x/a', '?(**a)'));
  });
});
