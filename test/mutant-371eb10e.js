'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.parse() trailing globstar', () => {
  it('should keep the full value on a globstar token following a slash', () => {
    const { tokens } = picomatch.parse('a/**');
    const globstar = tokens.find(token => token.type === 'globstar');

    assert.strictEqual(globstar.value, '**');
  });
});
