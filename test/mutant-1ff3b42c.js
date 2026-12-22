'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('options.bash - consecutive stars after text', () => {
  it('should keep the second star as a consumed, empty-output star token', () => {
    const state = parse('a**', { bash: true });
    const second = state.tokens[state.tokens.length - 2];

    assert.strictEqual(state.consumed, 'a**');
    assert.strictEqual(second.type, 'star');
    assert.strictEqual(second.value, '*');
    assert.strictEqual(second.output, '');
  });
});
