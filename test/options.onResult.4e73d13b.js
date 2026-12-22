'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('options.onResult', () => {
  it('should call onResult for both matching and non-matching inputs', () => {
    const calls = [];
    const onResult = ({ glob, input, output, isMatch }) => calls.push({ glob, input, output, isMatch });
    const matcher = picomatch('a*', { onResult });

    assert.strictEqual(matcher('abc'), true);
    assert.strictEqual(matcher('xyz'), false);
    assert.deepStrictEqual(calls, [
      { glob: 'a*', input: 'abc', output: 'abc', isMatch: true },
      { glob: 'a*', input: 'xyz', output: 'xyz', isMatch: false }
    ]);
  });
});
