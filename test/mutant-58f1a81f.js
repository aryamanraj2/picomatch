'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('leading slash globstar', () => {
  it('should not make the leading slash optional in "/**"', () => {
    const regex = makeRe('/**');

    assert(regex.test('/a/b'));
    assert(!regex.test(''));
  });
});
