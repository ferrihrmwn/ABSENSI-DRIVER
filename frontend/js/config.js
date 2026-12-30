/**
 * Konfigurasi Endpoint Backend API (Google Apps Script Web App)
 *
 * CARA MENGHUBUNGKAN:
 * 1. Deploy backend/code.gs sebagai Web App di Google Apps Script
 *    (Execute as: Me | Who has access: Anyone).
 * 2. Tempel URL hasil deploy (akhiran /exec) pada DEFAULT_API_URL di bawah ini,
 *    ATAU isi lewat tombol "Pengaturan Server" di halaman Login aplikasi.
 */
(function (window) {
  'use strict';

  var STORAGE_KEY_API = 'jtc_absensi_api_url';
  var STORAGE_KEY_TOKEN = 'jtc_absensi_token';
  var STORAGE_KEY_USER = 'jtc_absensi_user';

  // URL Web App Apps Script (sudah terhubung):
  var DEFAULT_API_URL = 'https://script.google.com/macros/s/AKfycbw00ybOBNlOtN8CGDKPFNMONabtHobUbDS5iGRMwF9myYLe-WSZOzqgEAe5YbDV6sm_eA/exec';

  window.APP_CONFIG = {
    APP_NAME: 'Absensi Driver J&T Cargo',
    AREA_LABEL: 'Area Kediri',
    TIMEZONE: 'Asia/Jakarta',
    DEFAULT_API_URL: DEFAULT_API_URL,
    STORAGE_KEY_API: STORAGE_KEY_API,
    STORAGE_KEY_TOKEN: STORAGE_KEY_TOKEN,
    STORAGE_KEY_USER: STORAGE_KEY_USER,
    JENIS_ABSENSI: [
      'Absen Incoming Pagi',
      'Absen Incoming Dorongan Pagi',
      'Absen Ritase Kedua Incoming',
      'Absen Outgoing Malam',
      'Absen Outgoing Dorongan Malam'
    ],
    getApiUrl: function () {
      var saved = '';
      try {
        saved = window.localStorage.getItem(STORAGE_KEY_API) || '';
      } catch (e) {
        saved = '';
      }
      return (saved || DEFAULT_API_URL || '').trim();
    },
    setApiUrl: function (url) {
      var clean = String(url || '').trim();
      try {
        if (clean) {
          window.localStorage.setItem(STORAGE_KEY_API, clean);
        } else {
          window.localStorage.removeItem(STORAGE_KEY_API);
        }
      } catch (e) {
        // abaikan jika storage diblokir
      }
      return clean;
    }
  };
})(window);
