'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.test with formatted input equal to glob', () => {
  it('should report a literal match without executing the regex', () => {
    const format = str => str.replace(/^\.\//, '');
    const regex = picomatch.makeRe('a/b');
    const result = picomatch.test('./a/b', regex, { format }, { glob: 'a/b' });

    assert.deepStrictEqual(result, { isMatch: true, match: true, output: 'a/b' });
  });
});
