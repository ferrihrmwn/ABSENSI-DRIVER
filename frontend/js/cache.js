/**
 * Client-Side In-Memory Cache & Invalidasi Otomatis
 * - Perpindahan menu terasa instan tanpa loading berulang.
 * - Otomatis dibersihkan (invalidate) saat ada mutasi data (absen / edit master).
 */
(function (window) {
  'use strict';

  var store = Object.create(null);

  window.AppCache = {
    get: function (key, maxAgeMs) {
      var entry = store[key];
      if (!entry) return null;
      if (maxAgeMs && (Date.now() - entry.ts) > maxAgeMs) {
        delete store[key];
        return null;
      }
      return entry.data;
    },
    set: function (key, data) {
      store[key] = {
        data: data,
        ts: Date.now()
      };
      return data;
    },
    del: function (key) {
      delete store[key];
    },
    invalidatePrefix: function (prefix) {
      var keys = Object.keys(store);
      for (var i = 0; i < keys.length; i++) {
        if (keys[i].indexOf(prefix) === 0) {
          delete store[keys[i]];
        }
      }
    },
    clear: function () {
      store = Object.create(null);
    }
  };
})(window);
