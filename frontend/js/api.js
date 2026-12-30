/**
 * API Client (Fetch -> Google Apps Script Web App)
 * - Menggunakan Content-Type: text/plain;charset=utf-8 agar tidak memicu CORS preflight OPTIONS.
 * - Mendukung timeout (AbortController), failure handler, dan deteksi sesi berakhir.
 */
(function (window) {
  'use strict';

  var DEFAULT_TIMEOUT_MS = 35000;

  function getToken() {
    try {
      return window.localStorage.getItem(window.APP_CONFIG.STORAGE_KEY_TOKEN) || '';
    } catch (e) {
      return '';
    }
  }

  function request(action, payload, options) {
    var opts = options || {};
    var apiUrl = opts.apiUrl || window.APP_CONFIG.getApiUrl();

    if (!apiUrl) {
      return Promise.reject(
        new Error('URL Backend API belum diatur. Buka tombol "Pengaturan Server" dan tempel URL Web App Apps Script Anda.')
      );
    }

    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timeoutId = null;
    if (controller) {
      timeoutId = setTimeout(function () {
        controller.abort();
      }, opts.timeoutMs || DEFAULT_TIMEOUT_MS);
    }

    var bodyObj = {
      action: String(action || ''),
      token: opts.skipAuth ? '' : getToken(),
      payload: payload || {}
    };

    var fetchOpts = {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(bodyObj),
      redirect: 'follow'
    };
    if (controller) {
      fetchOpts.signal = controller.signal;
    }

    return fetch(apiUrl, fetchOpts)
      .then(function (res) {
        if (timeoutId) clearTimeout(timeoutId);
        return res.text().then(function (text) {
          var json;
          try {
            json = JSON.parse(text);
          } catch (e) {
            throw new Error('Respons server bukan JSON valid. Pastikan Web App di-deploy "Who has access: Anyone".');
          }
          if (!json || json.ok === false) {
            var err = new Error((json && json.error) ? json.error : 'Permintaan gagal diproses server.');
            if (json && json.code) err.code = json.code;
            if (err.code === 'UNAUTHORIZED' && typeof window.onApiUnauthorized === 'function') {
              window.onApiUnauthorized();
            }
            throw err;
          }
          return json;
        });
      })
      .catch(function (err) {
        if (timeoutId) clearTimeout(timeoutId);
        if (err && err.name === 'AbortError') {
          throw new Error('Koneksi timeout. Periksa jaringan internet Anda lalu coba lagi.');
        }
        throw err;
      });
  }

  window.AppAPI = {
    request: request,
    testHealth: function (url) {
      return request('health', {}, { apiUrl: url, skipAuth: true, timeoutMs: 15000 });
    },
    login: function (userId, pin) {
      return request('login', { userId: String(userId || ''), pin: String(pin || '') }, { skipAuth: true });
    },
    getBootstrap: function () {
      return request('getBootstrap', {});
    },
    submitAbsensi: function (payload) {
      return request('submitAbsensi', payload, { timeoutMs: 60000 });
    },
    getMyLogs: function (filter) {
      return request('getMyLogs', filter || {});
    },
    changePin: function (oldPin, newPin) {
      return request('changePin', { oldPin: String(oldPin || ''), newPin: String(newPin || '') });
    },
    updateProfilePhoto: function (fotoBase64) {
      return request('updateProfilePhoto', { fotoBase64: String(fotoBase64 || '') }, { timeoutMs: 60000 });
    },
    getAdminDashboard: function (date, outlet) {
      return request('getAdminDashboard', { date: date || '', outlet: outlet || '' });
    },
    getLogs: function (filter) {
      return request('getLogs', filter || {});
    },
    exportLogs: function (filter) {
      return request('exportLogs', filter || {}, { timeoutMs: 60000 });
    },
    getMapPoints: function (filter) {
      return request('getMapPoints', filter || {});
    },
    getMasterData: function () {
      return request('getMasterData', {});
    },
    saveOutlet: function (payload) {
      return request('saveOutlet', payload);
    },
    saveDriver: function (payload) {
      return request('saveDriver', payload);
    },
    resetDriverPin: function (userId, newPin) {
      return request('resetDriverPin', { userId: userId, newPin: newPin });
    },
    saveArmada: function (payload) {
      return request('saveArmada', payload);
    }
  };
})(window);
