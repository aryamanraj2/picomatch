'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('options.onMatch callback', () => {
  it('should call options.onMatch once with the result of a successful match', () => {
    const calls = [];
    const isMatch = picomatch('*.js', { onMatch: result => calls.push(result) });

    assert.strictEqual(isMatch('a.md'), false);
    assert.strictEqual(calls.length, 0);

    assert.strictEqual(isMatch('a.js'), true);
    assert.strictEqual(calls.length, 1);
    assert.strictEqual(calls[0].glob, '*.js');
    assert.strictEqual(calls[0].input, 'a.js');
    assert.strictEqual(calls[0].output, 'a.js');
    assert.strictEqual(calls[0].isMatch, true);
  });
});
