/**
 * Shared utility functions for formatting and validation.
 */
var Utils = (function () {
  function formatCurrency (amount, currency) {
    var symbol = currency === 'USD' ? '$' : currency === 'VND' ? '₫' : currency;
    var value = Number(amount || 0);
    return symbol + value.toLocaleString('en-US', { minimumFractionDigits: 0 });
  }

  function toIsoDate (date) {
    if (!date) return '';
    if (Object.prototype.toString.call(date) === '[object Date]') {
      return date.toISOString().substring(0, 10);
    }
    return new Date(date).toISOString().substring(0, 10);
  }

  function ensureObject (value) {
    return value && typeof value === 'object' ? value : {};
  }

  return {
    formatCurrency: formatCurrency,
    toIsoDate: toIsoDate,
    ensureObject: ensureObject
  };
})();
