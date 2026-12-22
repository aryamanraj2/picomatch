'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('parse state.dot (mutant 52ad0569)', () => {
  it('should expose options.dot on the returned state', () => {
    assert.strictEqual(picomatch('a*', { dot: true }, true).state.dot, true);
    assert.strictEqual(picomatch('a*', {}, true).state.dot, false);
  });
});
