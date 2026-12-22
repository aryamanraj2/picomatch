'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.test', () => {
  it('should throw a descriptive TypeError when input is not a string', () => {
    assert.throws(() => picomatch.test(123, /^123$/), {
      name: 'TypeError',
      message: 'Expected input to be a string'
    });
  });
});
