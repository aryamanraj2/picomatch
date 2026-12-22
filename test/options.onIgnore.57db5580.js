'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('options.onIgnore', () => {
  it('should call options.onIgnore with the result of an ignored string', () => {
    const ignored = [];
    const onIgnore = ({ glob, input, output, isMatch }) => {
      ignored.push({ glob, input, output, isMatch });
    };

    const isMatch = picomatch('*', { ignore: 'b', onIgnore });

    assert.strictEqual(isMatch('a'), true);
    assert.strictEqual(isMatch('b'), false);
    assert.deepStrictEqual(ignored, [{ glob: '*', input: 'b', output: 'b', isMatch: true }]);
  });
});
