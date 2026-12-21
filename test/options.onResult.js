'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('options.onResult', () => {
  it('should call onResult with the result for matching and non-matching inputs', () => {
    const results = [];
    const isMatch = picomatch('*.js', { onResult: result => results.push(result) });

    assert.strictEqual(isMatch('file.js'), true);
    assert.strictEqual(isMatch('file.txt'), false);
    assert.strictEqual(results.length, 2);
    assert.strictEqual(results[0].input, 'file.js');
    assert.strictEqual(results[0].isMatch, true);
    assert.strictEqual(results[1].input, 'file.txt');
    assert.strictEqual(results[1].isMatch, false);
  });
});
