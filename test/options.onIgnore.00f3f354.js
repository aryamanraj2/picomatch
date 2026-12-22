'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('options.onIgnore', () => {
  it('should call options.onIgnore on each ignored string', () => {
    const ignored = [];
    const onIgnore = result => ignored.push(result.input);
    const isMatch = picomatch('*', { ignore: 'a', onIgnore });

    assert.strictEqual(isMatch('a'), false);
    assert.strictEqual(isMatch('b'), true);
    assert.deepStrictEqual(ignored, ['a']);
  });
});
