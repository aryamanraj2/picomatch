'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('brackets: literal closing bracket (mutant 20044fd2)', () => {
  it('should treat "]" as text when `nobracket` and `strictBrackets` are enabled', () => {
    const options = { nobracket: true, strictBrackets: true };
    assert.strictEqual(parse('[a]', options).output, '\\[a\\]');
  });
});
