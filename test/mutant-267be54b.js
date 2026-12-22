'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 267be54b', () => {
  it('should allow a trailing slash after consecutive stars that follow text', () => {
    assert(isMatch('a/bc/', 'a/b**'));
  });
});
