'use strict';

const assert = require('assert');
const { isMatch, makeRe } = require('..');

describe('escaped slashes with options.bash', () => {
  it('should keep an escaped slash as an escaped literal', () => {
    assert.strictEqual(makeRe('a\\/*', { bash: true }).source, '^(?:a\\/.*?\\/?)$');
    assert(isMatch('a/.b', 'a\\/*', { bash: true }));
  });
});
