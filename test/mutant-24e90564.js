'use strict';

const assert = require('assert');
const vm = require('vm');
const { parse } = require('..');

describe('trailing backslash', () => {
  it('should escape a trailing backslash when fastpaths are not used', () => {
    // the vm timeout turns a non-terminating parser loop into a test failure
    const run = () => parse('a\\', { fastpaths: false }).output;
    const output = vm.runInNewContext('run()', { run }, { timeout: 500 });

    assert.strictEqual(output, 'a\\\\');
  });
});
