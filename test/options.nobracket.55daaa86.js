'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('options.nobracket with options.strictBrackets', () => {
  it('should treat an unclosed bracket literally when nobracket is true', () => {
    const options = { nobracket: true, strictBrackets: true };
    assert(isMatch('a[b', 'a[b', options));
  });

  it('should throw on an unclosed bracket when nobracket is false', () => {
    const options = { nobracket: false, strictBrackets: true };
    assert.throws(() => isMatch('a[b', 'a[b', options), /Missing closing: "\]"/);
  });
});
