'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.matchBase', () => {
  it('should not treat backslashes as separators unless `options.windows` is set', () => {
    assert.strictEqual(picomatch.matchBase('a\\b.js', 'b.js'), false);
    assert.strictEqual(picomatch.matchBase('a\\b.js', 'b.js', {}), false);
    assert.strictEqual(picomatch.matchBase('a\\b.js', 'b.js', { windows: true }), true);
  });
});
