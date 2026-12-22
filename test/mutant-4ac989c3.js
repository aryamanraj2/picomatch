'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('options.capture with globstar', () => {
  it('should capture the globstar without adding literal text to the group', () => {
    const regex = makeRe('a/**/b', { capture: true });
    assert.deepStrictEqual(regex.exec('a/x/y/b').slice(1), ['x/y']);
    assert(isMatch('a/x/y/b', 'a/**/b', { capture: true }));
  });
});
