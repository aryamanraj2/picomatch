'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch state input', () => {
  it('should throw when a function with state properties is passed as the pattern', () => {
    const glob = Object.assign(() => {}, { input: 'a', tokens: [], output: 'a' });

    assert.throws(() => picomatch(glob), {
      name: 'TypeError',
      message: 'Expected pattern to be a non-empty string'
    });
  });
});
