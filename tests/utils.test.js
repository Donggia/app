const fs = require('fs');
const vm = require('vm');

describe('Utils', () => {
  let utils;
  beforeAll(() => {
    const scriptContent = fs.readFileSync('apps-script/Utils.gs', 'utf8');
    const sandbox = {};
    vm.createContext(sandbox);
    vm.runInContext(scriptContent, sandbox);
    utils = sandbox.Utils;
  });

  test('formats currency with symbol and thousand separators', () => {
    expect(utils.formatCurrency(1500000, 'VND')).toBe('₫1,500,000');
  });

  test('converts date to ISO string', () => {
    const iso = utils.toIsoDate('2024-01-02');
    expect(iso).toBe('2024-01-02');
  });

  test('ensureObject returns empty object for invalid input', () => {
    expect(utils.ensureObject(null)).toEqual({});
  });
});
