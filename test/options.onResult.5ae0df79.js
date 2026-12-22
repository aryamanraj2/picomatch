'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('options.onResult', () => {
  it('should call onResult for matching and non-matching inputs', () => {
    const calls = [];
    const onResult = ({ glob, input, output, isMatch }) => {
      calls.push({ glob, input, output, isMatch });
    };

    const isMatch = picomatch('a*', { onResult });

    assert.strictEqual(isMatch('abc'), true);
    assert.strictEqual(isMatch('xyz'), false);
    assert.deepStrictEqual(calls, [
      { glob: 'a*', input: 'abc', output: 'abc', isMatch: true },
      { glob: 'a*', input: 'xyz', output: 'xyz', isMatch: false }
    ]);
  });
});
