'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('unclosed braces', () => {
  it('should not throw on unclosed braces unless `options.strictBrackets` is true', () => {
    assert.strictEqual(isMatch('{abc', '{abc'), true);
    assert.strictEqual(isMatch('a/{b', 'a/{b'), true);
    assert.throws(() => isMatch('{abc', '{abc', { strictBrackets: true }), /Missing closing: "\}"/);
  });
});
