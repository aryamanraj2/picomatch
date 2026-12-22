'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('options.onMatch', () => {
  it('should pass the result object to options.onMatch when the input matches', () => {
    const calls = [];
    const onMatch = result => calls.push([result.glob, result.input, result.isMatch]);
    const isMatch = picomatch('*.js', { onMatch });

    assert.strictEqual(isMatch('a.js'), true);
    assert.strictEqual(isMatch('a.md'), false);
    assert.deepStrictEqual(calls, [['*.js', 'a.js', true]]);
  });
});
