'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('mutant 0a7f5808 - collapsing backslashes', () => {
  it('should not add a backslash when an even number of extra backslashes is collapsed', () => {
    // one escaping backslash followed by four more, then "a"
    const input = `${'\\'.repeat(5)}a`;
    assert.strictEqual(parse(input).output, '\\a');
  });
});
