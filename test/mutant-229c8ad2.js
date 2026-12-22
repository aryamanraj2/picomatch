'use strict';

const assert = require('assert');
const { isMatch, parse } = require('..');

describe('mutant 229c8ad2', () => {
  it('should close braces when nobrace is explicitly false', () => {
    assert.strictEqual(parse('{a,b}', { nobrace: false }).output, '(a|b)');
    assert(isMatch('a', '{a,b}', { nobrace: false }));
    assert(isMatch('b', '{a,b}', { nobrace: false }));
  });
});
