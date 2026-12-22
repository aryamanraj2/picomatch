'use strict';

const assert = require('assert');
const picomatch = require('..');
const { isMatch } = picomatch;

describe('leading "./" after negation', () => {
  it('should not add the "./" characters to the output', () => {
    assert.strictEqual(picomatch.parse('!./a').output, 'a');
    assert(!isMatch('a', '!./a'));
    assert(isMatch('b', '!./a'));
  });
});
