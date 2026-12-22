'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 48d99477', () => {
  it('should not treat ** after a closed brace as a globstar', () => {
    assert(isMatch('axy', '{a,b}**'));
    assert(!isMatch('ax/y', '{a,b}**'));
  });
});
