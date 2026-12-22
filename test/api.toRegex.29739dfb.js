'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.toRegex', () => {
  it('should throw on invalid regex source when options.debug is true', () => {
    assert.throws(() => picomatch.toRegex('(', { debug: true }), SyntaxError);
  });
});
