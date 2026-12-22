'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('fastpaths', () => {
  it('should compile "**/.*" using the fast path', () => {
    const output = makeRe('**/.*', { windows: false }, true);
    assert.strictEqual(output, String.raw`(?:(?!\.)(?:(?:(?!(?:^|\/)\.)[\s\S])*?)\/)?\.(?=.)[^/]*?\/?`);
  });
});
