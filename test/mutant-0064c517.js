'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 0064c517', () => {
  it('should match files with extensions using **/*.*', () => {
    assert(isMatch('a.js', '**/*.*'));
    assert(isMatch('a/b/c.js', '**/*.*'));
    assert(!isMatch('a/b/c', '**/*.*'));
    assert(!isMatch('a/.js', '**/*.*'));
  });
});
