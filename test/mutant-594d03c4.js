'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('mutant 594d03c4', () => {
  it('should treat an opening brace as a literal when braces are disabled', () => {
    assert(isMatch('{abc}', '{a*}', { nobrace: true }));
    assert(isMatch('{a,b}', '{a,*}', { nobrace: true }));
  });
});
