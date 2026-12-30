/**
 * Absensi Driver J&T Cargo — Main Frontend Controller (Modular ES5/ES6, No Nested Template Literals)
 */
(function (window, document) {
  'use strict';

  /* ==========================================================================
   * 1. IKON SVG INLINE (Bersih, Seragam, Anti-Emoji Berlebihan)
   * ========================================================================== */
  var SVG_PATHS = {
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle>',
    mapPin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',
    clock: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
    check: '<polyline points="20 6 9 17 4 12"></polyline>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',
    x: '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',
    refresh: '<polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>',
    logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
    truck: '<rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',
    list: '<line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>',
    search: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>',
    key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',
    eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>',
    settings: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>',
    rotate: '<polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="22" x2="9" y2="12"></line><line x1="15" y1="22" x2="15" y2="12"></line><line x1="9" y1="12" x2="15" y2="12"></line><line x1="8" y1="6" x2="8.01" y2="6"></line><line x1="12" y1="6" x2="12.01" y2="6"></line><line x1="16" y1="6" x2="16.01" y2="6"></line>',
    chevronLeft: '<polyline points="15 18 9 12 15 6"></polyline>',
    chevronRight: '<polyline points="9 18 15 12 9 6"></polyline>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>'
  };

  function icon(name, extraClass) {
    var body = SVG_PATHS[name] || '';
    var cls = 'icon' + (extraClass ? ' ' + extraClass : '');
    return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' + body + '</svg>';
  }

  /* ==========================================================================
   * 2. STATE APLIKASI
   * ========================================================================== */
  var state = {
    user: null,
    mode: 'login', // 'login' | 'driver' | 'admin'
    driverTab: 'absen', // 'absen' | 'riwayat' | 'profil'
    adminMenu: 'ringkasan', // 'ringkasan' | 'log' | 'peta' | 'master'
    masterTab: 'outlet', // 'outlet' | 'driver' | 'armada' | 'audit'
    bootstrap: null,
    // Form absen driver
    absenForm: {
      kodeOutlet: '',
      jenisAbsensi: 'Absen Incoming Pagi',
      idArmada: '',
      catatan: ''
    },
    gps: null, // { latitude, longitude, accuracy }
    gpsError: '',
    gpsLoading: false,
    photoDataUrl: '',
    cameraActive: false,
    lastSubmitResult: null,
    // Filter riwayat driver
    myLogsFilter: { dateFrom: '', dateTo: '', limit: 15, offset: 0 },
    // Filter Admin
    dashDate: '',
    dashOutlet: '',
    adminLogsFilter: {
      dateFrom: '',
      dateTo: '',
      outlet: '',
      jenis: '',
      statusKetepatan: '',
      statusLokasi: '',
      search: '',
      limit: 20,
      offset: 0
    },
    mapFilter: { dateFrom: '', dateTo: '', outlet: '', statusKetepatan: '' },
    outletsList: [],
    auditCount: 0,
    driverSearchMaster: '',
    armadaSearchMaster: '',
    clockTimer: null,
    modalMapItem: null
  };

  /* ==========================================================================
   * 3. HELPERS (ESCAPE, FORMAT, TOAST, MODAL, SHEET)
   * ========================================================================== */
  function escapeHtml(val) {
    return String(val === null || val === undefined ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initialsOf(name) {
    var parts = String(name || 'DR').trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    return String(parts[0] || 'DR').substring(0, 2).toUpperCase();
  }

  function todayWibKey() {
    try {
      var parts = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date());
      var map = {};
      for (var i = 0; i < parts.length; i++) map[parts[i].type] = parts[i].value;
      return map.year + '-' + map.month + '-' + map.day;
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
  }

  function currentWibTimeStr() {
    try {
      var parts = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).formatToParts(new Date());
      var map = {};
      for (var i = 0; i < parts.length; i++) map[parts[i].type] = parts[i].value;
      return map.hour + ':' + map.minute + ':' + map.second;
    } catch (e) {
      return new Date().toTimeString().slice(0, 8);
    }
  }

  function currentWibHour() {
    var str = currentWibTimeStr();
    return parseInt(str.slice(0, 2), 10) || 0;
  }

  function startLiveClock() {
    if (state.clockTimer) clearInterval(state.clockTimer);
    var update = function () {
      var nodes = document.querySelectorAll('[data-live-clock]');
      var txt = currentWibTimeStr() + ' WIB';
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].textContent = txt;
      }
    };
    update();
    state.clockTimer = setInterval(update, 1000);
  }

  function toast(message, type) {
    var box = document.getElementById('toast-container');
    if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' ' + type : '');
    var ic = type === 'error' ? 'alert' : (type === 'warn' ? 'alert' : 'checkCircle');
    el.innerHTML = icon(ic, 'icon-sm') + '<span>' + escapeHtml(message) + '</span>';
    box.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }, 3800);
  }

  function openModal(opts) {
    var root = document.getElementById('modal-root');
    if (!root) return;
    var maxW = opts.maxWidth ? ' style="max-width:' + opts.maxWidth + 'px;"' : '';
    var footerHtml = opts.footerHtml ? '<div class="modal-footer">' + opts.footerHtml + '</div>' : '';
    root.innerHTML =
      '<div class="modal-backdrop" id="active-modal-backdrop">' +
      '<div class="modal-card"' + maxW + ' role="dialog" aria-modal="true">' +
      '<div class="modal-header">' +
      '<h3>' + escapeHtml(opts.title || '') + '</h3>' +
      '<button type="button" class="btn btn-ghost btn-icon" data-close-modal aria-label="Tutup">' + icon('x') + '</button>' +
      '</div>' +
      '<div class="modal-body">' + (opts.bodyHtml || '') + '</div>' +
      footerHtml +
      '</div></div>';

    var closeBtns = root.querySelectorAll('[data-close-modal]');
    for (var i = 0; i < closeBtns.length; i++) {
      closeBtns[i].addEventListener('click', closeModal);
    }
    var backdrop = document.getElementById('active-modal-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function (ev) {
        if (ev.target === backdrop) closeModal();
      });
    }
    if (typeof opts.onMount === 'function') {
      opts.onMount(root);
    }
  }

  function closeModal() {
    window.AppMap.destroyMap('detail');
    window.AppMap.destroyMap('picker');
    var root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  function confirmModal(title, message, okText, isDanger) {
    return new Promise(function (resolve) {
      var settled = false;
      var finish = function (val) {
        if (settled) return;
        settled = true;
        closeModal();
        resolve(val);
      };
      openModal({
        title: title,
        maxWidth: 440,
        bodyHtml: '<p style="margin:0;color:var(--ink-secondary);line-height:1.55;">' + escapeHtml(message) + '</p>',
        footerHtml:
          '<button type="button" class="btn btn-secondary" id="cfm-cancel">Batal</button>' +
          '<button type="button" class="btn ' + (isDanger ? 'btn-danger' : 'btn-primary') + '" id="cfm-ok">' +
          escapeHtml(okText || 'Lanjutkan') + '</button>',
        onMount: function () {
          document.getElementById('cfm-cancel').addEventListener('click', function () { finish(false); });
          document.getElementById('cfm-ok').addEventListener('click', function () { finish(true); });
        }
      });
    });
  }

  function openSheet(innerHtml, onMount) {
    var root = document.getElementById('sheet-root');
    if (!root) return;
    root.innerHTML =
      '<div class="sheet-backdrop" id="active-sheet-backdrop">' +
      '<div class="sheet-panel">' +
      '<div class="sheet-handle"></div>' +
      innerHtml +
      '</div></div>';
    var bd = document.getElementById('active-sheet-backdrop');
    bd.addEventListener('click', function (ev) {
      if (ev.target === bd) closeSheet();
    });
    if (typeof onMount === 'function') onMount(root);
  }

  function closeSheet() {
    var root = document.getElementById('sheet-root');
    if (root) root.innerHTML = '';
  }

  function renderAvatar(user, large) {
    var cls = 'avatar' + (large ? ' avatar-lg' : '');
    if (user && user.fotoUrl) {
      return '<img class="' + cls + '" src="' + escapeHtml(user.fotoUrl) + '" alt="' + escapeHtml(user.nama) + '" referrerpolicy="no-referrer" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-flex\';">' +
        '<span class="' + cls + '" style="display:none;">' + escapeHtml(initialsOf(user.nama)) + '</span>';
    }
    return '<span class="' + cls + '">' + escapeHtml(initialsOf(user ? user.nama : '')) + '</span>';
  }

  function setButtonLoading(btn, loading, loadingText) {
    if (!btn) return;
    if (loading) {
      if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span><span>' + escapeHtml(loadingText || 'Memproses...') + '</span>';
    } else {
      btn.disabled = false;
      if (btn.dataset.origHtml) {
        btn.innerHTML = btn.dataset.origHtml;
      }
    }
  }

  function getSelectedOutletObj() {
    if (!state.bootstrap || !state.bootstrap.outlets) return null;
    var code = state.absenForm.kodeOutlet;
    for (var i = 0; i < state.bootstrap.outlets.length; i++) {
      if (state.bootstrap.outlets[i].kode === code) return state.bootstrap.outlets[i];
    }
    return null;
  }

  function computeLocationStatus() {
    var outlet = getSelectedOutletObj();
    if (!state.gps) {
      return { status: 'Menunggu GPS', distance: null, badgeClass: 'badge-neutral' };
    }
    if (!outlet || outlet.latitude === null || outlet.longitude === null) {
      return { status: 'Titik Outlet Belum Diset', distance: null, badgeClass: 'badge-neutral' };
    }
    var dist = Math.round(window.AppMap.haversineMeters(
      state.gps.latitude, state.gps.longitude,
      outlet.latitude, outlet.longitude
    ));
    var lim = outlet.radiusMeter > 0 ? outlet.radiusMeter : 250;
    if (dist <= lim) {
      return { status: 'Dalam Radius', distance: dist, limit: lim, badgeClass: 'badge-success' };
    }
    return { status: 'Di Luar Radius', distance: dist, limit: lim, badgeClass: 'badge-warn' };
  }

  function saveSession(token, user) {
    try {
      window.localStorage.setItem(window.APP_CONFIG.STORAGE_KEY_TOKEN, token);
      window.localStorage.setItem(window.APP_CONFIG.STORAGE_KEY_USER, JSON.stringify(user));
    } catch (e) {
      // abaikan
    }
    state.user = user;
  }

  function clearSession() {
    window.AppCamera.stopStream();
    window.AppMap.destroyMap('driver');
    window.AppMap.destroyMap('admin');
    window.AppCache.clear();
    try {
      window.localStorage.removeItem(window.APP_CONFIG.STORAGE_KEY_TOKEN);
      window.localStorage.removeItem(window.APP_CONFIG.STORAGE_KEY_USER);
    } catch (e) {
      // abaikan
    }
    state.user = null;
    state.bootstrap = null;
    state.photoDataUrl = '';
    state.gps = null;
    state.lastSubmitResult = null;
    state.mode = 'login';
  }

  window.onApiUnauthorized = function () {
    clearSession();
    toast('Sesi Anda telah berakhir. Silakan login kembali.', 'warn');
    renderLogin();
  };

  /* ==========================================================================
   * 4. PENGATURAN SERVER API (Tanpa Hardcode Secret / Dummy Data)
   * ========================================================================== */
  function openApiSettingsModal() {
    var currentUrl = window.APP_CONFIG.getApiUrl();
    openModal({
      title: 'Pengaturan Server Backend API',
      maxWidth: 500,
      bodyHtml:
        '<p class="text-sm muted" style="margin:0 0 12px;">Tempel URL hasil deploy Web App Google Apps Script Anda (akhiran <code>/exec</code>). Pengaturan ini disimpan di browser perangkat ini.</p>' +
        '<div class="field">' +
        '<label for="api-url-input">URL Web App Apps Script</label>' +
        '<input id="api-url-input" class="input" type="url" placeholder="https://script.google.com/macros/s/.../exec" value="' + escapeHtml(currentUrl) + '">' +
        '</div>' +
        '<div id="api-test-result" class="mt-3"></div>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" id="btn-test-api">' + icon('refresh', 'icon-sm') + '<span>Test Koneksi</span></button>' +
        '<button type="button" class="btn btn-primary" id="btn-save-api">' + icon('check', 'icon-sm') + '<span>Simpan URL</span></button>',
      onMount: function () {
        var inp = document.getElementById('api-url-input');
        var resBox = document.getElementById('api-test-result');
        var btnTest = document.getElementById('btn-test-api');
        var btnSave = document.getElementById('btn-save-api');

        btnTest.addEventListener('click', function () {
          var url = String(inp.value || '').trim();
          if (!url) {
            resBox.innerHTML = '<div class="alert alert-warn">' + icon('alert', 'icon-sm') + '<span>Masukkan URL terlebih dahulu.</span></div>';
            return;
          }
          setButtonLoading(btnTest, true, 'Menguji...');
          resBox.innerHTML = '';
          window.AppAPI.testHealth(url)
            .then(function (data) {
              resBox.innerHTML = '<div class="alert alert-success">' + icon('checkCircle', 'icon-sm') +
                '<div><strong>Terhubung!</strong><br>' + escapeHtml(data.service) + ' v' + escapeHtml(data.version) +
                ' • Server WIB: ' + escapeHtml(data.serverTime) + '</div></div>';
            })
            .catch(function (err) {
              resBox.innerHTML = '<div class="alert alert-danger">' + icon('alert', 'icon-sm') +
                '<span>' + escapeHtml(err.message) + '</span></div>';
            })
            .then(function () {
              setButtonLoading(btnTest, false);
            });
        });

        btnSave.addEventListener('click', function () {
          var url = String(inp.value || '').trim();
          window.APP_CONFIG.setApiUrl(url);
          closeModal();
          toast(url ? 'URL Server API disimpan.' : 'URL Server API dihapus.');
          if (state.mode === 'login') renderLogin();
        });
      }
    });
  }

  /* ==========================================================================
   * 5. LOGIN VIEW (Hero Truk Hijau J&T Cargo)
   * ========================================================================== */
  function renderLogin() {
    window.AppCamera.stopStream();
    window.AppMap.destroyMap('driver');
    window.AppMap.destroyMap('admin');
    state.mode = 'login';

    var hasApi = !!window.APP_CONFIG.getApiUrl();
    var app = document.getElementById('app');
    app.innerHTML =
      '<div class="login-screen">' +
      '<div class="login-hero">' +
      '<div class="brand-mark">' +
      '<span class="brand-badge brand-badge-light">J&amp;T</span>' +
      '<span class="brand-text"><strong>J&amp;T Cargo</strong><span>Area Kediri • Sistem Absensi</span></span>' +
      '</div>' +
      '<div class="login-hero-content">' +
      '<div class="login-hero-kicker"><span class="camera-live-dot"></span><span>Live Camera &amp; GPS Maps</span></div>' +
      '<h1>Absensi Driver Cepat &amp; Terverifikasi</h1>' +
      '<p>Foto langsung dari kamera dengan watermark otomatis, validasi titik lokasi real-time, dan rekap operasional terpusat.</p>' +
      '<div class="login-hero-meta">' +
      '<div class="hero-stat"><strong data-live-clock class="tabular">--:--:-- WIB</strong><span>Waktu Resmi WIB</span></div>' +
      '<div class="hero-stat"><strong>4 Outlet Kediri</strong><span>KDR003A • 005A • 006A • 016A</span></div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="login-panel">' +
      '<div class="login-card">' +
      '<h2>Masuk ke Akun</h2>' +
      '<p class="login-desc">Gunakan User ID dan PIN Anda untuk mulai absensi atau memantau operasional.</p>' +
      (!hasApi
        ? '<div class="alert alert-warn mb-3">' + icon('alert', 'icon-sm') +
          '<div><strong>Server API belum terhubung.</strong><br>Klik tombol <em>Pengaturan Server</em> di bawah lalu tempel URL Web App Apps Script Anda.</div></div>'
        : '') +
      '<form id="login-form" autocomplete="off">' +
      '<div class="field mb-3">' +
      '<label for="login-userid">User ID</label>' +
      '<input id="login-userid" class="input" type="text" placeholder="Contoh: JTCKDR3032" autocapitalize="characters" required>' +
      '</div>' +
      '<div class="field mb-4">' +
      '<label for="login-pin">PIN</label>' +
      '<div class="input-group">' +
      '<input id="login-pin" class="input tabular" type="password" inputmode="numeric" placeholder="Masukkan PIN 6 digit" required>' +
      '<button type="button" class="input-action" id="toggle-pin-btn" aria-label="Tampilkan PIN">' + icon('eye', 'icon-sm') + '</button>' +
      '</div>' +
      '</div>' +
      '<button type="submit" class="btn btn-primary btn-block btn-lg" id="login-submit-btn">' +
      '<span>Masuk Sekarang</span>' +
      '</button>' +
      '</form>' +
      '<div class="login-footer-row">' +
      '<span class="badge ' + (hasApi ? 'badge-success' : 'badge-warn') + '">' +
      '<span class="badge-dot"></span>' + (hasApi ? 'API Terhubung' : 'API Belum Diatur') +
      '</span>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="open-api-settings">' +
      icon('settings', 'icon-sm') + '<span>Pengaturan Server</span></button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';

    startLiveClock();

    document.getElementById('open-api-settings').addEventListener('click', openApiSettingsModal);

    var pinInp = document.getElementById('login-pin');
    var toggleBtn = document.getElementById('toggle-pin-btn');
    toggleBtn.addEventListener('click', function () {
      var isPwd = pinInp.type === 'password';
      pinInp.type = isPwd ? 'text' : 'password';
      toggleBtn.innerHTML = icon(isPwd ? 'eyeOff' : 'eye', 'icon-sm');
    });

    var uidInp = document.getElementById('login-userid');
    uidInp.addEventListener('input', function () {
      uidInp.value = uidInp.value.toUpperCase().replace(/\s+/g, '');
    });

    var form = document.getElementById('login-form');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var uid = String(uidInp.value || '').trim().toUpperCase();
      var pin = String(pinInp.value || '').trim();
      var btn = document.getElementById('login-submit-btn');

      if (!window.APP_CONFIG.getApiUrl()) {
        openApiSettingsModal();
        toast('Hubungkan URL Server Backend API terlebih dahulu.', 'warn');
        return;
      }

      setButtonLoading(btn, true, 'Memverifikasi...');
      window.AppAPI.login(uid, pin)
        .then(function (res) {
          saveSession(res.token, res.user);
          toast('Selamat datang, ' + res.user.nama + '!');
          if (res.hasDuplicateAccount) {
            toast('Catatan: ID Anda terdeteksi lebih dari 1 baris di master. Hubungi Admin bila outlet default tidak sesuai.', 'warn');
          }
          if (res.user.role === 'ADMIN') {
            state.mode = 'admin';
            state.adminMenu = 'ringkasan';
            renderAdminShell();
          } else {
            state.mode = 'driver';
            state.driverTab = 'absen';
            renderDriverShell();
          }
        })
        .catch(function (err) {
          toast(err.message || 'Gagal login.', 'error');
        })
        .then(function () {
          setButtonLoading(btn, false);
        });
    });
  }

  /* ==========================================================================
   * 6. DRIVER APP (Mobile-First: Absen, Riwayat, Profil)
   * ========================================================================== */
  function renderDriverShell() {
    window.AppMap.destroyMap('admin');
    var isAdmin = state.user && state.user.role === 'ADMIN';
    var app = document.getElementById('app');

    app.innerHTML =
      '<div class="app-shell">' +
      '<header class="topbar">' +
      '<div class="topbar-left">' +
      '<span class="brand-badge">J&amp;T</span>' +
      '<div>' +
      '<h1 class="topbar-title">Absensi Driver</h1>' +
      '<div class="topbar-sub">' + escapeHtml(state.user ? state.user.kodeOutlet || state.user.outletDefault || 'Area Kediri' : '') + '</div>' +
      '</div>' +
      '</div>' +
      '<div class="topbar-right">' +
      '<span class="clock-chip tabular" data-live-clock>--:--:-- WIB</span>' +
      '<button type="button" class="btn btn-ghost btn-icon" id="driver-refresh-btn" title="Refresh Data">' + icon('refresh', 'icon-sm') + '</button>' +
      '</div>' +
      '</header>' +
      '<nav class="top-nav-tabs" aria-label="Menu Driver">' +
      '<div class="top-nav-inner">' +
      '<button type="button" class="tnav-item' + (state.driverTab === 'absen' ? ' active' : '') + '" data-dtab="absen">' +
      icon('camera', 'icon-sm') + '<span>Absen</span></button>' +
      '<button type="button" class="tnav-item' + (state.driverTab === 'riwayat' ? ' active' : '') + '" data-dtab="riwayat">' +
      icon('list', 'icon-sm') + '<span>Riwayat</span></button>' +
      '<button type="button" class="tnav-item' + (state.driverTab === 'profil' ? ' active' : '') + '" data-dtab="profil">' +
      icon('user', 'icon-sm') + '<span>Profil</span></button>' +
      (isAdmin
        ? '<button type="button" class="tnav-item" id="back-to-admin-btn">' + icon('shield', 'icon-sm') + '<span>Admin</span></button>'
        : '') +
      '</div>' +
      '</nav>' +
      '<main class="app-content"><div class="driver-container" id="driver-view-body">' +
      '<div class="loading-inline"><div class="spinner spinner-dark"></div><span>Memuat data operasional...</span></div>' +
      '</div></main>' +
      '</div>';

    startLiveClock();

    var tabBtns = app.querySelectorAll('[data-dtab]');
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener('click', function () {
        var tab = this.getAttribute('data-dtab');
        if (tab === state.driverTab) return;
        if (state.driverTab === 'absen') window.AppCamera.stopStream();
        state.driverTab = tab;
        renderDriverShell();
      });
    }

    var backBtn = document.getElementById('back-to-admin-btn');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        window.AppCamera.stopStream();
        state.mode = 'admin';
        renderAdminShell();
      });
    }

    document.getElementById('driver-refresh-btn').addEventListener('click', function () {
      window.AppCache.invalidatePrefix('bootstrap');
      window.AppCache.invalidatePrefix('mylogs');
      toast('Memperbarui data dari server...');
      loadDriverBootstrap(true).then(function () {
        renderDriverTabContent();
      });
    });

    loadDriverBootstrap(false).then(function () {
      renderDriverTabContent();
    }).catch(function (err) {
      var body = document.getElementById('driver-view-body');
      if (body) {
        body.innerHTML = '<div class="alert alert-danger">' + icon('alert') +
          '<div><strong>Gagal memuat data.</strong><br>' + escapeHtml(err.message) + '</div></div>';
      }
    });
  }

  function loadDriverBootstrap(force) {
    if (!force) {
      var cached = window.AppCache.get('bootstrap', 5 * 60 * 1000);
      if (cached) {
        state.bootstrap = cached;
        initAbsenDefaults();
        return Promise.resolve(cached);
      }
    }
    return window.AppAPI.getBootstrap().then(function (data) {
      window.AppCache.set('bootstrap', data);
      state.bootstrap = data;
      if (data.user) {
        state.user = data.user;
        try {
          window.localStorage.setItem(window.APP_CONFIG.STORAGE_KEY_USER, JSON.stringify(data.user));
        } catch (e) {}
      }
      initAbsenDefaults();
      return data;
    });
  }

  function initAbsenDefaults() {
    if (!state.bootstrap) return;
    if (!state.absenForm.kodeOutlet) {
      var def = state.user && state.user.outletDefault ? state.user.outletDefault : '';
      var exists = state.bootstrap.outlets.some(function (o) { return o.kode === def; });
      state.absenForm.kodeOutlet = exists
        ? def
        : (state.bootstrap.outlets.length > 0 ? state.bootstrap.outlets[0].kode : '');
    }
    if (!state.absenForm.idArmada && state.bootstrap.armada.length > 0) {
      var preferred = state.bootstrap.armada.find(function (a) { return a.outlet === state.absenForm.kodeOutlet; });
      state.absenForm.idArmada = preferred ? preferred.id : state.bootstrap.armada[0].id;
    }
  }

  function renderDriverTabContent() {
    if (state.driverTab === 'absen') renderDriverAbsenView();
    else if (state.driverTab === 'riwayat') renderDriverRiwayatView();
    else renderDriverProfilView();
  }

  function renderDriverAbsenView() {
    var body = document.getElementById('driver-view-body');
    if (!body || !state.bootstrap) return;

    // Jika baru saja sukses submit absen, tampilkan kartu bukti sukses
    if (state.lastSubmitResult) {
      var r = state.lastSubmitResult;
      body.innerHTML =
        '<div class="card">' +
        '<div style="text-align:center;padding:8px 0 14px;">' +
        '<div style="width:58px;height:58px;border-radius:50%;background:var(--success-bg);color:var(--brand);display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;">' +
        icon('checkCircle', 'icon-lg') + '</div>' +
        '<h2 style="margin:0;font-size:20px;font-weight:800;">Absensi Berhasil Tercatat</h2>' +
        '<p class="muted text-sm" style="margin:4px 0 0;">Data &amp; foto ber-watermark sudah tersimpan ke sistem.</p>' +
        '</div>' +
        '<img class="detail-photo" src="' + escapeHtml(r.localPreview || r.fotoThumbUrl || r.fotoUrl) + '" referrerpolicy="no-referrer" alt="Bukti Absen">' +
        '<div class="detail-grid">' +
        '<div class="detail-kv"><span>ID Absensi</span><strong class="tabular">' + escapeHtml(r.idAbsensi) + '</strong></div>' +
        '<div class="detail-kv"><span>Tanggal &amp; Jam WIB</span><strong class="tabular">' + escapeHtml(r.tanggal + ' ' + r.jam) + '</strong></div>' +
        '<div class="detail-kv"><span>Outlet</span><strong>' + escapeHtml(r.kodeOutlet) + '</strong></div>' +
        '<div class="detail-kv"><span>Armada</span><strong>' + escapeHtml(r.platNomor) + '</strong></div>' +
        '<div class="detail-kv"><span>Jenis Absensi</span><strong>' + escapeHtml(r.jenisAbsensi) + '</strong></div>' +
        '<div class="detail-kv"><span>Ketepatan Waktu</span><strong>' + escapeHtml(r.statusKetepatan) +
        (r.menitTerlambat > 0 ? ' (+' + r.menitTerlambat + ' mnt)' : '') + '</strong></div>' +
        '<div class="detail-kv"><span>Status Lokasi</span><strong>' + escapeHtml(r.statusLokasi) +
        (r.jarakMeter !== '' ? ' (' + window.AppMap.formatMeters(r.jarakMeter) + ')' : '') + '</strong></div>' +
        '<div class="detail-kv"><span>Koordinat</span><strong class="tabular">' + escapeHtml(r.koordinat) + '</strong></div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;">' +
        '<a class="btn btn-secondary" style="flex:1;" href="' + escapeHtml(r.linkMaps) + '" target="_blank" rel="noopener">' + icon('external', 'icon-sm') + '<span>Buka Maps</span></a>' +
        '<button type="button" class="btn btn-primary" style="flex:1;" id="btn-new-absen">' + icon('camera', 'icon-sm') + '<span>Absen Lagi</span></button>' +
        '</div></div>';

      document.getElementById('btn-new-absen').addEventListener('click', function () {
        state.lastSubmitResult = null;
        state.photoDataUrl = '';
        state.absenForm.catatan = '';
        renderDriverAbsenView();
      });
      return;
    }

    var outlets = state.bootstrap.outlets || [];
    var armada = state.bootstrap.armada || [];
    var jenisList = state.bootstrap.jenisAbsensi || window.APP_CONFIG.JENIS_ABSENSI;
    var todayLogs = state.bootstrap.todayLogs || [];

    var outletOptions = '';
    for (var i = 0; i < outlets.length; i++) {
      var o = outlets[i];
      var sel = o.kode === state.absenForm.kodeOutlet ? ' selected' : '';
      outletOptions += '<option value="' + escapeHtml(o.kode) + '"' + sel + '>' +
        escapeHtml(o.kode + ' — ' + o.nama.replace(/^Outlet\s+\S+\s*-\s*/i, '')) +
        (o.batasMasuk ? ' (Batas ' + escapeHtml(o.batasMasuk) + ')' : '') + '</option>';
    }

    // Urutkan armada milik outlet terpilih di paling atas
    var sortedArmada = armada.slice().sort(function (a, b) {
      var aMatch = a.outlet === state.absenForm.kodeOutlet ? 0 : 1;
      var bMatch = b.outlet === state.absenForm.kodeOutlet ? 0 : 1;
      if (aMatch !== bMatch) return aMatch - bMatch;
      return a.plat < b.plat ? -1 : 1;
    });
    var armadaOptions = '';
    for (var j = 0; j < sortedArmada.length; j++) {
      var ar = sortedArmada[j];
      var aSel = ar.id === state.absenForm.idArmada ? ' selected' : '';
      armadaOptions += '<option value="' + escapeHtml(ar.id) + '"' + aSel + '>' +
        escapeHtml(ar.plat + ' — ' + ar.jenis + ' (' + ar.outlet + ')') + '</option>';
    }

    var jenisCards = '';
    for (var k = 0; k < jenisList.length; k++) {
      var jName = jenisList[k];
      var isSel = jName === state.absenForm.jenisAbsensi;
      jenisCards +=
        '<button type="button" class="jenis-btn' + (isSel ? ' selected' : '') + '" data-jenis="' + escapeHtml(jName) + '">' +
        '<span>' + escapeHtml(jName.replace(/^Absen\s+/i, '')) + '</span>' +
        '<span class="jenis-radio"></span>' +
        '</button>';
    }

    var locInfo = computeLocationStatus();
    var hasPhoto = !!state.photoDataUrl;

    body.innerHTML =
      '<div class="driver-hero-card mb-3">' +
      '<div style="display:flex;align-items:center;gap:12px;min-width:0;">' +
      renderAvatar(state.user, false) +
      '<div class="driver-hero-meta">' +
      '<h3>' + escapeHtml(state.user.nama) + '</h3>' +
      '<p class="tabular">' + escapeHtml(state.user.userId) + ' • Default: ' + escapeHtml(state.user.outletDefault) + '</p>' +
      '</div></div>' +
      '<div style="text-align:right;flex-shrink:0;">' +
      '<strong style="font-size:20px;display:block;line-height:1;" class="tabular">' + todayLogs.length + '</strong>' +
      '<span style="font-size:10.5px;opacity:0.86;">Absen Hari Ini</span>' +
      '</div></div>' +

      '<form id="absen-form">' +
      // LANGKAH 1: DETAIL TUGAS
      '<div class="card mb-3">' +
      '<div class="card-header">' +
      '<h2 class="card-title"><span class="step-tag">1</span><span>Detail Tugas &amp; Armada</span></h2>' +
      '</div>' +
      '<div class="form-grid-2 mb-3">' +
      '<div class="field">' +
      '<label for="absen-outlet">Outlet Tujuan</label>' +
      '<select id="absen-outlet" class="select" required>' + outletOptions + '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label for="absen-armada">Armada / Plat Nomor</label>' +
      '<select id="absen-armada" class="select" required>' + armadaOptions + '</select>' +
      '</div>' +
      '</div>' +
      '<div class="field">' +
      '<label>Jenis Absensi</label>' +
      '<div class="jenis-grid">' + jenisCards + '</div>' +
      '</div>' +
      '</div>' +

      // LANGKAH 2: LOKASI GPS & MAPS
      '<div class="card mb-3">' +
      '<div class="card-header">' +
      '<div>' +
      '<h2 class="card-title"><span class="step-tag">2</span><span>Lokasi GPS &amp; Peta</span></h2>' +
      '<p class="card-subtitle">Lokasi terdeteksi otomatis sebelum mengirim absensi.</p>' +
      '</div>' +
      '<button type="button" class="btn btn-soft btn-sm" id="btn-refresh-gps">' + icon('mapPin', 'icon-sm') + '<span>Perbarui GPS</span></button>' +
      '</div>' +
      '<div id="driver-map" class="map-box"></div>' +
      '<div class="gps-summary" id="gps-summary-bar">' +
      '<span class="badge ' + locInfo.badgeClass + '"><span class="badge-dot"></span>' + escapeHtml(locInfo.status) +
      (locInfo.distance !== null ? ' (' + window.AppMap.formatMeters(locInfo.distance) + ')' : '') + '</span>' +
      '<span class="tabular muted">' + (state.gps
        ? escapeHtml(state.gps.latitude.toFixed(6) + ', ' + state.gps.longitude.toFixed(6)) +
          (state.gps.accuracy ? ' • ±' + state.gps.accuracy + 'm' : '')
        : (state.gpsLoading ? 'Mencari sinyal GPS...' : (state.gpsError || 'Belum ada lokasi GPS'))) + '</span>' +
      '</div>' +
      (locInfo.status === 'Di Luar Radius'
        ? '<div class="alert alert-warn mt-2">' + icon('alert', 'icon-sm') +
          '<span>Posisi Anda di luar radius outlet (' + window.AppMap.formatMeters(locInfo.distance) + ' dari batas ' + locInfo.limit + ' m). Anda tetap bisa absen, namun status akan ditandai untuk Admin.</span></div>'
        : '') +
      '</div>' +

      // LANGKAH 3: KAMERA LIVE + WATERMARK
      '<div class="card mb-3">' +
      '<div class="card-header">' +
      '<div>' +
      '<h2 class="card-title"><span class="step-tag">3</span><span>Foto Langsung Kamera</span></h2>' +
      '<p class="card-subtitle">Watermark waktu, driver, plat &amp; GPS tercetak otomatis.</p>' +
      '</div>' +
      (hasPhoto ? '<span class="badge badge-success"><span class="badge-dot"></span>Foto Siap</span>' : '') +
      '</div>' +
      '<div class="camera-frame" id="camera-frame">' +
      (hasPhoto
        ? '<img id="photo-preview" src="' + state.photoDataUrl + '" alt="Preview Foto Absensi">'
        : '<video id="camera-video" autoplay playsinline muted></video>' +
          '<div class="camera-overlay-guide"></div>' +
          '<div class="camera-hud-top">' +
          '<span class="camera-pill"><span class="camera-live-dot"></span><span>LIVE</span></span>' +
          '<span class="camera-pill tabular" data-live-clock>--:--:-- WIB</span>' +
          '</div>' +
          '<div class="camera-placeholder hidden" id="camera-fallback-msg">Kamera live tidak tersedia. Gunakan tombol Kamera HP di bawah.</div>') +
      '</div>' +
      '<div class="camera-controls">' +
      (hasPhoto
        ? '<button type="button" class="btn btn-secondary btn-block" id="btn-retake-photo">' + icon('rotate', 'icon-sm') + '<span>Ulangi Foto</span></button>'
        : '<button type="button" class="btn btn-primary btn-capture" id="btn-capture-photo">' + icon('camera', 'icon-sm') + '<span>Ambil Foto</span></button>' +
          '<button type="button" class="btn btn-secondary" id="btn-switch-cam" title="Ganti Kamera">' + icon('rotate', 'icon-sm') + '<span>Balik</span></button>' +
          '<label class="btn btn-soft" style="margin:0;cursor:pointer;" for="native-camera-input">' + icon('upload', 'icon-sm') + '<span>Kamera HP</span></label>' +
          '<input type="file" id="native-camera-input" accept="image/*" capture="user" style="display:none;">') +
      '</div>' +
      '</div>' +

      // CATATAN & KIRIM
      '<div class="card">' +
      '<div class="field mb-3">' +
      '<label for="absen-catatan">Catatan Opsional <span class="muted text-xs">(mis. alasan terlambat / di luar radius)</span></label>' +
      '<textarea id="absen-catatan" class="textarea" maxlength="300" placeholder="Tulis keterangan jika diperlukan...">' + escapeHtml(state.absenForm.catatan) + '</textarea>' +
      '</div>' +
      '<button type="submit" class="btn btn-primary btn-block btn-lg" id="btn-submit-absen">' +
      icon('checkCircle', 'icon-sm') + '<span>Kirim Absensi Sekarang</span></button>' +
      '</div>' +
      '</form>';

    startLiveClock();

    // Event bindings Langkah 1
    var outletSel = document.getElementById('absen-outlet');
    outletSel.addEventListener('change', function () {
      state.absenForm.kodeOutlet = outletSel.value;
      updateGpsVisual();
    });

    var armadaSel = document.getElementById('absen-armada');
    armadaSel.addEventListener('change', function () {
      state.absenForm.idArmada = armadaSel.value;
    });

    var catatanEl = document.getElementById('absen-catatan');
    catatanEl.addEventListener('input', function () {
      state.absenForm.catatan = catatanEl.value;
    });

    var jenisBtns = body.querySelectorAll('[data-jenis]');
    for (var m = 0; m < jenisBtns.length; m++) {
      jenisBtns[m].addEventListener('click', function () {
        state.absenForm.jenisAbsensi = this.getAttribute('data-jenis');
        for (var n = 0; n < jenisBtns.length; n++) {
          jenisBtns[n].classList.toggle('selected', jenisBtns[n] === this);
        }
      });
    }

    // Event bindings GPS & Peta
    document.getElementById('btn-refresh-gps').addEventListener('click', function () {
      fetchDriverGps(true);
    });
    window.AppMap.renderDriverMap('driver-map', state.gps, getSelectedOutletObj());
    if (!state.gps && !state.gpsLoading) {
      fetchDriverGps(false);
    }

    // Event bindings Kamera
    if (hasPhoto) {
      document.getElementById('btn-retake-photo').addEventListener('click', function () {
        state.photoDataUrl = '';
        renderDriverAbsenView();
      });
    } else {
      startDriverCamera();
      document.getElementById('btn-switch-cam').addEventListener('click', function () {
        var videoEl = document.getElementById('camera-video');
        window.AppCamera.switchCamera(videoEl).catch(function (err) {
          toast(err.message, 'warn');
        });
      });
      document.getElementById('btn-capture-photo').addEventListener('click', function () {
        var videoEl = document.getElementById('camera-video');
        if (!videoEl || !videoEl.srcObject || videoEl.videoWidth === 0) {
          toast('Kamera belum siap. Tunggu sebentar atau gunakan tombol Kamera HP.', 'warn');
          return;
        }
        var meta = buildWatermarkMeta();
        var isMirror = window.AppCamera.getFacingMode() === 'user';
        state.photoDataUrl = window.AppCamera.captureWithWatermark(videoEl, meta, isMirror);
        window.AppCamera.stopStream();
        renderDriverAbsenView();
      });
      document.getElementById('native-camera-input').addEventListener('change', function (ev) {
        var file = ev.target.files && ev.target.files[0];
        if (!file) return;
        window.AppCamera.processFileWithWatermark(file, buildWatermarkMeta())
          .then(function (dataUrl) {
            state.photoDataUrl = dataUrl;
            window.AppCamera.stopStream();
            renderDriverAbsenView();
          })
          .catch(function (err) {
            toast(err.message, 'error');
          });
      });
    }

    // Submit Absensi
    document.getElementById('absen-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      handleDriverSubmitAbsensi();
    });
  }

  function buildWatermarkMeta() {
    var armadaList = state.bootstrap ? state.bootstrap.armada : [];
    var ar = armadaList.find(function (a) { return a.id === state.absenForm.idArmada; });
    var loc = computeLocationStatus();
    return {
      namaDriver: state.user ? state.user.nama : '',
      userId: state.user ? state.user.userId : '',
      kodeOutlet: state.absenForm.kodeOutlet,
      jenisAbsensi: state.absenForm.jenisAbsensi,
      platNomor: ar ? ar.plat : '-',
      koordinat: state.gps ? (state.gps.latitude.toFixed(6) + ', ' + state.gps.longitude.toFixed(6)) : 'GPS belum siap',
      statusLokasi: loc.status
    };
  }

  function startDriverCamera() {
    var videoEl = document.getElementById('camera-video');
    var fallbackMsg = document.getElementById('camera-fallback-msg');
    if (!videoEl) return;

    window.AppCamera.startStream(videoEl, window.AppCamera.getFacingMode() || 'user')
      .then(function () {
        state.cameraActive = true;
        if (fallbackMsg) fallbackMsg.classList.add('hidden');
      })
      .catch(function (err) {
        state.cameraActive = false;
        if (fallbackMsg) {
          fallbackMsg.textContent = err.message;
          fallbackMsg.classList.remove('hidden');
        }
      });
  }

  function fetchDriverGps(showToast) {
    state.gpsLoading = true;
    state.gpsError = '';
    var bar = document.getElementById('gps-summary-bar');
    if (bar) {
      bar.innerHTML = '<span class="badge badge-neutral">Mencari GPS...</span><span class="muted">Mengambil koordinat akurat...</span>';
    }
    window.AppMap.getCurrentPosition()
      .then(function (pos) {
        state.gps = pos;
        state.gpsError = '';
        state.gpsLoading = false;
        updateGpsVisual();
        if (showToast) toast('Lokasi GPS berhasil diperbarui (±' + (pos.accuracy || '?') + ' m).');
      })
      .catch(function (err) {
        state.gpsLoading = false;
        state.gpsError = err.message;
        updateGpsVisual();
        toast(err.message, 'warn');
      });
  }

  function updateGpsVisual() {
    if (state.mode !== 'driver' || state.driverTab !== 'absen') return;
    window.AppMap.renderDriverMap('driver-map', state.gps, getSelectedOutletObj());
    var bar = document.getElementById('gps-summary-bar');
    if (bar) {
      var locInfo = computeLocationStatus();
      bar.innerHTML =
        '<span class="badge ' + locInfo.badgeClass + '"><span class="badge-dot"></span>' + escapeHtml(locInfo.status) +
        (locInfo.distance !== null ? ' (' + window.AppMap.formatMeters(locInfo.distance) + ')' : '') + '</span>' +
        '<span class="tabular muted">' + (state.gps
          ? escapeHtml(state.gps.latitude.toFixed(6) + ', ' + state.gps.longitude.toFixed(6)) +
            (state.gps.accuracy ? ' • ±' + state.gps.accuracy + 'm' : '')
          : (state.gpsError || 'Belum ada lokasi GPS')) + '</span>';
    }
  }

  function handleDriverSubmitAbsensi() {
    if (!state.gps) {
      toast('Lokasi GPS belum didapat. Tekan "Perbarui GPS" dan pastikan izin lokasi aktif.', 'warn');
      return;
    }
    if (!state.photoDataUrl) {
      toast('Silakan ambil foto kamera terlebih dahulu.', 'warn');
      return;
    }

    var doSend = function () {
      var btn = document.getElementById('btn-submit-absen');
      setButtonLoading(btn, true, 'Mengirim foto & lokasi...');

      var payload = {
        kodeOutlet: String(state.absenForm.kodeOutlet || ''),
        jenisAbsensi: String(state.absenForm.jenisAbsensi || ''),
        idArmada: String(state.absenForm.idArmada || ''),
        latitude: Number(state.gps.latitude),
        longitude: Number(state.gps.longitude),
        accuracy: state.gps.accuracy,
        fotoBase64: String(state.photoDataUrl),
        catatan: String(state.absenForm.catatan || '').trim()
      };

      window.AppAPI.submitAbsensi(payload)
        .then(function (res) {
          var item = res.item;
          item.localPreview = state.photoDataUrl;
          state.lastSubmitResult = item;

          // Optimistic update cache & invalidasi dashboard/log admin
          if (state.bootstrap && Array.isArray(state.bootstrap.todayLogs)) {
            state.bootstrap.todayLogs.unshift(item);
            window.AppCache.set('bootstrap', state.bootstrap);
          }
          window.AppCache.invalidatePrefix('mylogs');
          window.AppCache.invalidatePrefix('admin');

          toast('Absensi berhasil dikirim!');
          renderDriverAbsenView();
        })
        .catch(function (err) {
          toast(err.message || 'Gagal mengirim absensi.', 'error');
          setButtonLoading(btn, false);
        });
    };

    // Pengingat anti salah klik jenis absensi (misal pilih Incoming Pagi di sore/malam hari)
    var hour = currentWibHour();
    if (state.absenForm.jenisAbsensi === 'Absen Incoming Pagi' && hour >= 12) {
      confirmModal(
        'Konfirmasi Jenis Absensi',
        'Saat ini sudah pukul ' + currentWibTimeStr() + ' WIB, namun Anda memilih "Absen Incoming Pagi". Apakah sudah benar atau seharusnya memilih Ritase Kedua / Outgoing Malam?',
        'Tetap Kirim Incoming Pagi',
        false
      ).then(function (ok) {
        if (ok) doSend();
      });
    } else {
      doSend();
    }
  }

  function renderDriverRiwayatView() {
    var body = document.getElementById('driver-view-body');
    if (!body) return;
    body.innerHTML =
      '<div class="card mb-3">' +
      '<div class="card-header"><h2 class="card-title">' + icon('list', 'icon-sm') + '<span>Riwayat Absensi Saya</span></h2></div>' +
      '<div class="form-grid-2">' +
      '<div class="field"><label for="mylog-from">Dari Tanggal</label><input id="mylog-from" class="input" type="date" value="' + escapeHtml(state.myLogsFilter.dateFrom) + '"></div>' +
      '<div class="field"><label for="mylog-to">Sampai Tanggal</label><input id="mylog-to" class="input" type="date" value="' + escapeHtml(state.myLogsFilter.dateTo) + '"></div>' +
      '</div>' +
      '<button type="button" class="btn btn-primary btn-sm mt-3" id="mylog-apply-btn">' + icon('search', 'icon-sm') + '<span>Terapkan Filter</span></button>' +
      '</div>' +
      '<div id="mylog-list-container"><div class="loading-inline"><div class="spinner spinner-dark"></div><span>Memuat riwayat...</span></div></div>';

    document.getElementById('mylog-apply-btn').addEventListener('click', function () {
      state.myLogsFilter.dateFrom = document.getElementById('mylog-from').value;
      state.myLogsFilter.dateTo = document.getElementById('mylog-to').value;
      state.myLogsFilter.offset = 0;
      fetchMyLogs(true);
    });

    fetchMyLogs(false);
  }

  function fetchMyLogs(force) {
    var container = document.getElementById('mylog-list-container');
    if (!container) return;
    var key = 'mylogs_' + JSON.stringify(state.myLogsFilter);
    var renderList = function (data) {
      if (!data.items || data.items.length === 0) {
        container.innerHTML = '<div class="card empty-state">Belum ada riwayat absensi pada periode ini.</div>';
        return;
      }
      var html = '<div style="display:flex;flex-direction:column;gap:9px;">';
      for (var i = 0; i < data.items.length; i++) {
        var it = data.items[i];
        var timeBadge = it.statusKetepatan === 'Terlambat'
          ? '<span class="badge badge-danger">Terlambat +' + it.menitTerlambat + 'm</span>'
          : '<span class="badge badge-success">Tepat Waktu</span>';
        var locBadge = it.statusLokasi === 'Di Luar Radius'
          ? '<span class="badge badge-warn">Di Luar Radius</span>'
          : '';
        html +=
          '<div class="log-card" data-log-idx="' + i + '">' +
          '<img class="log-card-img" src="' + escapeHtml(it.fotoThumbUrl || it.fotoUrl) + '" alt="Foto" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.visibility=\'hidden\';">' +
          '<div class="log-card-body">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">' +
          '<strong class="text-sm tabular">' + escapeHtml(it.tanggal + ' • ' + it.jam) + '</strong>' +
          timeBadge + '</div>' +
          '<div class="fw-600 mt-1" style="font-size:13px;">' + escapeHtml(it.jenisAbsensi) + '</div>' +
          '<div class="text-xs muted mt-1">' + escapeHtml(it.kodeOutlet + ' • ' + it.platNomor + ' • ' + it.idAbsensi) + '</div>' +
          (locBadge ? '<div class="mt-1">' + locBadge + '</div>' : '') +
          '</div></div>';
      }
      html += '</div>';

      var totalPages = Math.max(1, Math.ceil(data.total / data.limit));
      var curPage = Math.floor(data.offset / data.limit) + 1;
      html +=
        '<div class="pagination">' +
        '<span>Halaman ' + curPage + ' / ' + totalPages + ' (' + data.total + ' data)</span>' +
        '<div style="display:flex;gap:6px;">' +
        '<button type="button" class="btn btn-secondary btn-sm" id="mylog-prev"' + (curPage <= 1 ? ' disabled' : '') + '>' + icon('chevronLeft', 'icon-sm') + '</button>' +
        '<button type="button" class="btn btn-secondary btn-sm" id="mylog-next"' + (curPage >= totalPages ? ' disabled' : '') + '>' + icon('chevronRight', 'icon-sm') + '</button>' +
        '</div></div>';

      container.innerHTML = html;

      var cards = container.querySelectorAll('[data-log-idx]');
      for (var c = 0; c < cards.length; c++) {
        cards[c].addEventListener('click', function () {
          var idx = parseInt(this.getAttribute('data-log-idx'), 10);
          openDetailModal(data.items[idx]);
        });
      }
      document.getElementById('mylog-prev').addEventListener('click', function () {
        state.myLogsFilter.offset = Math.max(0, state.myLogsFilter.offset - state.myLogsFilter.limit);
        fetchMyLogs(false);
      });
      document.getElementById('mylog-next').addEventListener('click', function () {
        state.myLogsFilter.offset += state.myLogsFilter.limit;
        fetchMyLogs(false);
      });
    };

    if (!force) {
      var cached = window.AppCache.get(key, 2 * 60 * 1000);
      if (cached) {
        renderList(cached);
        return;
      }
    }
    container.innerHTML = '<div class="loading-inline"><div class="spinner spinner-dark"></div><span>Memuat riwayat...</span></div>';
    window.AppAPI.getMyLogs(state.myLogsFilter)
      .then(function (data) {
        window.AppCache.set(key, data);
        renderList(data);
      })
      .catch(function (err) {
        container.innerHTML = '<div class="alert alert-danger">' + icon('alert', 'icon-sm') + '<span>' + escapeHtml(err.message) + '</span></div>';
      });
  }

  function renderDriverProfilView() {
    var body = document.getElementById('driver-view-body');
    if (!body) return;
    var u = state.user || {};
    body.innerHTML =
      '<div class="card mb-3">' +
      '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">' +
      '<div class="avatar-upload-wrap">' +
      renderAvatar(u, true) +
      '<label for="profile-photo-input" class="avatar-cam-btn" title="Ubah Foto Profil" aria-label="Ubah Foto Profil">' +
      icon('camera', 'icon-sm') +
      '</label>' +
      '<input type="file" id="profile-photo-input" accept="image/*" style="display:none;">' +
      '</div>' +
      '<div style="flex:1;min-width:160px;">' +
      '<h2 style="margin:0;font-size:17px;font-weight:800;">' + escapeHtml(u.nama) + '</h2>' +
      '<div class="text-sm muted tabular mt-1">' + escapeHtml(u.userId) + ' • ' + escapeHtml(u.role) + '</div>' +
      '<div class="mt-2" style="display:flex;gap:6px;flex-wrap:wrap;">' +
      '<span class="badge badge-success">Outlet: ' + escapeHtml(u.outletDefault || '-') + '</span>' +
      (u.noHp ? '<span class="badge badge-neutral tabular">' + escapeHtml(u.noHp) + '</span>' : '') +
      '</div>' +
      '<label for="profile-photo-input" class="btn btn-soft btn-sm mt-3" id="btn-upload-profile" style="cursor:pointer;">' +
      icon('camera', 'icon-sm') + '<span>' + (u.fotoUrl ? 'Ganti Foto Profil' : 'Pasang Foto Profil') + '</span>' +
      '</label>' +
      '</div></div></div>' +

      '<div class="card mb-3">' +
      '<div class="card-header"><h2 class="card-title">' + icon('key', 'icon-sm') + '<span>Ganti PIN Keamanan</span></h2></div>' +
      '<form id="change-pin-form">' +
      '<div class="form-grid-2">' +
      '<div class="field"><label for="old-pin">PIN Lama</label><input id="old-pin" class="input tabular" type="password" inputmode="numeric" required></div>' +
      '<div class="field"><label for="new-pin">PIN Baru (4–8 digit)</label><input id="new-pin" class="input tabular" type="password" inputmode="numeric" required></div>' +
      '</div>' +
      '<button type="submit" class="btn btn-primary btn-sm mt-3" id="btn-change-pin">' + icon('check', 'icon-sm') + '<span>Simpan PIN Baru</span></button>' +
      '</form></div>' +

      '<div class="card">' +
      '<button type="button" class="btn btn-danger btn-block" id="btn-driver-logout">' +
      icon('logOut', 'icon-sm') + '<span>Keluar dari Akun</span></button></div>';

    var photoInput = document.getElementById('profile-photo-input');
    var uploadLabel = document.getElementById('btn-upload-profile');
    photoInput.addEventListener('change', function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var origHtml = uploadLabel.innerHTML;
      uploadLabel.style.pointerEvents = 'none';
      uploadLabel.innerHTML = '<span class="spinner spinner-dark"></span><span>Mengunggah...</span>';
      window.AppCamera.cropSquareAvatar(file, 400)
        .then(function (dataUrl) {
          return window.AppAPI.updateProfilePhoto(dataUrl);
        })
        .then(function (res) {
          if (state.user) {
            state.user.fotoUrl = res.fotoUrl;
            try {
              window.localStorage.setItem(window.APP_CONFIG.STORAGE_KEY_USER, JSON.stringify(state.user));
            } catch (e) {}
          }
          if (state.bootstrap && state.bootstrap.user) {
            state.bootstrap.user.fotoUrl = res.fotoUrl;
            window.AppCache.set('bootstrap', state.bootstrap);
          }
          window.AppCache.invalidatePrefix('master');
          toast(res.message || 'Foto profil berhasil diperbarui.');
          renderDriverProfilView();
        })
        .catch(function (err) {
          toast(err.message || 'Gagal mengunggah foto profil.', 'error');
          uploadLabel.style.pointerEvents = '';
          uploadLabel.innerHTML = origHtml;
          photoInput.value = '';
        });
    });

    document.getElementById('change-pin-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var oldPin = document.getElementById('old-pin').value;
      var newPin = document.getElementById('new-pin').value;
      var btn = document.getElementById('btn-change-pin');
      setButtonLoading(btn, true, 'Menyimpan...');
      window.AppAPI.changePin(oldPin, newPin)
        .then(function (res) {
          toast(res.message || 'PIN berhasil diubah.');
          document.getElementById('old-pin').value = '';
          document.getElementById('new-pin').value = '';
        })
        .catch(function (err) {
          toast(err.message, 'error');
        })
        .then(function () {
          setButtonLoading(btn, false);
        });
    });

    document.getElementById('btn-driver-logout').addEventListener('click', function () {
      confirmModal('Keluar dari Aplikasi', 'Apakah Anda yakin ingin keluar dari akun ini?', 'Keluar', true)
        .then(function (ok) {
          if (ok) {
            clearSession();
            renderLogin();
          }
        });
    });
  }

  /* ==========================================================================
   * 7. ADMIN DASHBOARD (PC Sidebar + Mobile Bottom Nav & Overflow Drawer)
   * ========================================================================== */
  function renderAdminShell() {
    window.AppCamera.stopStream();
    window.AppMap.destroyMap('driver');
    if (!state.dashDate) state.dashDate = todayWibKey();
    if (!state.adminLogsFilter.dateFrom) state.adminLogsFilter.dateFrom = todayWibKey();
    if (!state.adminLogsFilter.dateTo) state.adminLogsFilter.dateTo = todayWibKey();
    if (!state.mapFilter.dateFrom) state.mapFilter.dateFrom = todayWibKey();
    if (!state.mapFilter.dateTo) state.mapFilter.dateTo = todayWibKey();

    var menuTitles = {
      ringkasan: 'Ringkasan Hari Ini',
      log: 'Monitoring Log Absensi',
      peta: 'Peta Sebaran Lokasi',
      master: 'Kelola Data Master'
    };

    var auditPill = state.auditCount > 0 ? '<span class="side-pill">' + state.auditCount + '</span>' : '';
    var tnavBadge = state.auditCount > 0 ? '<span class="tnav-badge">' + state.auditCount + '</span>' : '';

    var app = document.getElementById('app');
    app.innerHTML =
      '<div class="app-shell has-sidebar">' +
      '<aside class="sidebar">' +
      '<div class="brand-mark">' +
      '<span class="brand-badge">J&amp;T</span>' +
      '<span class="brand-text"><strong>J&amp;T Cargo</strong><span>Panel Admin Kediri</span></span>' +
      '</div>' +
      '<nav class="sidebar-nav">' +
      '<button type="button" class="side-item' + (state.adminMenu === 'ringkasan' ? ' active' : '') + '" data-amenu="ringkasan"><span class="side-item-left">' + icon('home') + '<span>Ringkasan</span></span></button>' +
      '<button type="button" class="side-item' + (state.adminMenu === 'log' ? ' active' : '') + '" data-amenu="log"><span class="side-item-left">' + icon('list') + '<span>Log Absensi</span></span></button>' +
      '<button type="button" class="side-item' + (state.adminMenu === 'peta' ? ' active' : '') + '" data-amenu="peta"><span class="side-item-left">' + icon('map') + '<span>Peta Lokasi</span></span></button>' +
      '<button type="button" class="side-item' + (state.adminMenu === 'master' ? ' active' : '') + '" data-amenu="master"><span class="side-item-left">' + icon('database') + '<span>Master Data</span></span>' + auditPill + '</button>' +
      '</nav>' +
      '<div class="sidebar-footer">' +
      '<button type="button" class="side-item" id="admin-to-driver-btn"><span class="side-item-left">' + icon('camera') + '<span>Mode Absen Saya</span></span></button>' +
      '<button type="button" class="side-item" id="admin-logout-btn" style="color:var(--danger);"><span class="side-item-left">' + icon('logOut') + '<span>Keluar</span></span></button>' +
      '</div>' +
      '</aside>' +
      '<div class="app-main">' +
      '<header class="topbar">' +
      '<div class="topbar-left">' +
      '<div>' +
      '<h1 class="topbar-title">' + escapeHtml(menuTitles[state.adminMenu] || 'Dashboard Admin') + '</h1>' +
      '<div class="topbar-sub">' + escapeHtml(state.user ? state.user.nama + ' (' + state.user.userId + ')' : '') + '</div>' +
      '</div>' +
      '</div>' +
      '<div class="topbar-right">' +
      '<span class="clock-chip tabular" data-live-clock>--:--:-- WIB</span>' +
      '<button type="button" class="btn btn-soft btn-sm" id="admin-refresh-btn">' + icon('refresh', 'icon-sm') + '<span class="hidden-sm">Refresh</span></button>' +
      '</div>' +
      '</header>' +
      '<nav class="top-nav-tabs" aria-label="Menu Admin">' +
      '<button type="button" class="tnav-item' + (state.adminMenu === 'ringkasan' ? ' active' : '') + '" data-amenu="ringkasan">' + icon('home', 'icon-sm') + '<span>Ringkasan</span></button>' +
      '<button type="button" class="tnav-item' + (state.adminMenu === 'log' ? ' active' : '') + '" data-amenu="log">' + icon('list', 'icon-sm') + '<span>Log</span></button>' +
      '<button type="button" class="tnav-item' + (state.adminMenu === 'peta' ? ' active' : '') + '" data-amenu="peta">' + icon('map', 'icon-sm') + '<span>Peta</span></button>' +
      '<button type="button" class="tnav-item' + (state.adminMenu === 'master' ? ' active' : '') + '" id="admin-more-btn">' + icon('menu', 'icon-sm') + '<span>Lainnya</span>' + tnavBadge + '</button>' +
      '</nav>' +
      '<main class="app-content" id="admin-view-body">' +
      '<div class="loading-inline"><div class="spinner spinner-dark"></div><span>Memuat data...</span></div>' +
      '</main>' +
      '</div>' +
      '</div>';

    startLiveClock();

    var menuBtns = app.querySelectorAll('[data-amenu]');
    for (var i = 0; i < menuBtns.length; i++) {
      menuBtns[i].addEventListener('click', function () {
        state.adminMenu = this.getAttribute('data-amenu');
        renderAdminShell();
      });
    }

    document.getElementById('admin-to-driver-btn').addEventListener('click', function () {
      state.mode = 'driver';
      state.driverTab = 'absen';
      renderDriverShell();
    });

    document.getElementById('admin-logout-btn').addEventListener('click', confirmAdminLogout);

    document.getElementById('admin-refresh-btn').addEventListener('click', function () {
      window.AppCache.invalidatePrefix('admin');
      window.AppCache.invalidatePrefix('master');
      toast('Menyinkronkan data terbaru...');
      renderAdminMenuContent(true);
    });

    document.getElementById('admin-more-btn').addEventListener('click', function () {
      openSheet(
        '<button type="button" class="sheet-item" id="sh-master"><span class="sheet-item-left">' + icon('database') + '<span>Kelola Master Data</span></span>' + (state.auditCount > 0 ? '<span class="side-pill">' + state.auditCount + ' audit</span>' : '') + '</button>' +
        '<button type="button" class="sheet-item" id="sh-driver"><span class="sheet-item-left">' + icon('camera') + '<span>Mode Absen Saya</span></span></button>' +
        '<button type="button" class="sheet-item" id="sh-api"><span class="sheet-item-left">' + icon('settings') + '<span>Pengaturan Server API</span></span></button>' +
        '<button type="button" class="sheet-item" id="sh-logout" style="color:var(--danger);"><span class="sheet-item-left">' + icon('logOut') + '<span>Keluar</span></span></button>',
        function () {
          document.getElementById('sh-master').addEventListener('click', function () {
            closeSheet();
            state.adminMenu = 'master';
            renderAdminShell();
          });
          document.getElementById('sh-driver').addEventListener('click', function () {
            closeSheet();
            state.mode = 'driver';
            state.driverTab = 'absen';
            renderDriverShell();
          });
          document.getElementById('sh-api').addEventListener('click', function () {
            closeSheet();
            openApiSettingsModal();
          });
          document.getElementById('sh-logout').addEventListener('click', function () {
            closeSheet();
            confirmAdminLogout();
          });
        }
      );
    });

    renderAdminMenuContent(false);
  }

  function confirmAdminLogout() {
    confirmModal('Keluar dari Panel Admin', 'Apakah Anda yakin ingin keluar?', 'Keluar', true).then(function (ok) {
      if (ok) {
        clearSession();
        renderLogin();
      }
    });
  }

  function renderAdminMenuContent(force) {
    if (state.adminMenu === 'ringkasan') renderAdminRingkasan(force);
    else if (state.adminMenu === 'log') renderAdminLogs(force);
    else if (state.adminMenu === 'peta') renderAdminMap(force);
    else renderAdminMaster(force);
  }

  /* ---------- ADMIN: RINGKASAN ---------- */
  function renderAdminRingkasan(force) {
    var body = document.getElementById('admin-view-body');
    if (!body) return;

    var key = 'admin_dash_' + state.dashDate + '_' + state.dashOutlet;
    var showData = function (d) {
      state.auditCount = d.auditCount || 0;
      if (Array.isArray(d.outlets) && d.outlets.length > 0) {
        state.outletsList = d.outlets;
      }
      var k = d.kpi;
      var outletOpts = '<option value="">Semua Outlet</option>';
      for (var i = 0; i < d.outlets.length; i++) {
        var o = d.outlets[i];
        outletOpts += '<option value="' + escapeHtml(o.kode) + '"' + (o.kode === state.dashOutlet ? ' selected' : '') + '>' + escapeHtml(o.kode) + '</option>';
      }

      var outletRows = '';
      var maxOut = Math.max(1, d.byOutlet.reduce(function (m, x) { return Math.max(m, x.total); }, 1));
      for (var j = 0; j < d.byOutlet.length; j++) {
        var bo = d.byOutlet[j];
        var pct = Math.round((bo.total / maxOut) * 100);
        outletRows +=
          '<div class="outlet-row">' +
          '<div class="outlet-row-top">' +
          '<strong>' + escapeHtml(bo.kode) + (bo.batasMasuk ? ' <span class="muted text-xs">(Batas ' + escapeHtml(bo.batasMasuk) + ')</span>' : '') + '</strong>' +
          '<span class="tabular">' + bo.total + ' absen' + (bo.terlambat > 0 ? ' • <span style="color:var(--danger);font-weight:700;">' + bo.terlambat + ' telat</span>' : '') + '</span>' +
          '</div>' +
          '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%;"></div></div>' +
          '</div>';
      }

      var recentHtml = '';
      if (!d.recentLogs || d.recentLogs.length === 0) {
        recentHtml = '<div class="empty-state">Belum ada absensi pada tanggal ini.</div>';
      } else {
        recentHtml = '<div style="display:flex;flex-direction:column;gap:8px;">';
        for (var r = 0; r < d.recentLogs.length; r++) {
          var rl = d.recentLogs[r];
          recentHtml +=
            '<div class="log-card" data-recent-idx="' + r + '">' +
            '<img class="log-card-img" src="' + escapeHtml(rl.fotoThumbUrl || rl.fotoUrl) + '" alt="Foto" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.visibility=\'hidden\';">' +
            '<div class="log-card-body">' +
            '<div style="display:flex;justify-content:space-between;gap:6px;align-items:center;flex-wrap:wrap;">' +
            '<strong class="text-sm">' + escapeHtml(rl.namaDriver) + '</strong>' +
            '<span class="badge ' + (rl.statusKetepatan === 'Terlambat' ? 'badge-danger' : 'badge-success') + '">' +
            escapeHtml(rl.statusKetepatan) + (rl.menitTerlambat > 0 ? ' +' + rl.menitTerlambat + 'm' : '') + '</span>' +
            '</div>' +
            '<div class="text-xs muted mt-1 tabular">' + escapeHtml(rl.kodeOutlet + ' • ' + rl.jam + ' • ' + rl.platNomor) + '</div>' +
            '<div class="text-xs mt-1">' + escapeHtml(rl.jenisAbsensi) +
            (rl.statusLokasi === 'Di Luar Radius' ? ' • <span style="color:var(--warn);font-weight:700;">Di Luar Radius</span>' : '') +
            '</div></div></div>';
        }
        recentHtml += '</div>';
      }

      body.innerHTML =
        '<div class="card mb-3" style="display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;">' +
        '<div class="field" style="flex:1;min-width:150px;"><label for="dash-date">Tanggal Monitoring</label><input id="dash-date" class="input" type="date" value="' + escapeHtml(state.dashDate) + '"></div>' +
        '<div class="field" style="flex:1;min-width:150px;"><label for="dash-outlet">Filter Outlet</label><select id="dash-outlet" class="select">' + outletOpts + '</select></div>' +
        '<button type="button" class="btn btn-primary" id="dash-apply-btn">' + icon('search', 'icon-sm') + '<span>Tampilkan</span></button>' +
        '</div>' +

        (state.auditCount > 0
          ? '<div class="alert alert-warn mb-3" style="align-items:center;justify-content:space-between;flex-wrap:wrap;">' +
            '<div style="display:flex;align-items:center;gap:8px;">' + icon('alert', 'icon-sm') +
            '<span>Ditemukan <strong>' + state.auditCount + ' catatan audit data</strong> (duplikat ID/plat atau outlet belum diset koordinat GPS).</span></div>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="btn-go-audit">Lihat Audit Data</button>' +
            '</div>'
          : '') +

        '<div class="kpi-grid">' +
        kpiCard('Total Absen', k.totalAbsen, 'camera', '') +
        kpiCard('Tepat Waktu', k.tepatWaktu, 'checkCircle', '') +
        kpiCard('Terlambat', k.terlambat, 'clock', 'danger') +
        kpiCard('Di Luar Radius', k.diLuarRadius, 'mapPin', 'warn') +
        kpiCard('Driver Aktif', k.driverAktif, 'users', 'info') +
        kpiCard('Armada Tersedia', k.armadaTersedia, 'truck', '') +
        '</div>' +

        '<div class="dash-split">' +
        '<div class="card">' +
        '<div class="card-header"><div><h2 class="card-title">Tren 7 Hari Terakhir</h2><p class="card-subtitle">Total absensi harian &amp; proporsi terlambat</p></div></div>' +
        '<div class="chart-box">' + buildTrendChartSvg(d.trend || []) + '</div>' +
        '</div>' +
        '<div class="card">' +
        '<div class="card-header"><h2 class="card-title">Absensi Per Outlet</h2></div>' +
        (outletRows || '<div class="empty-state">Tidak ada data outlet.</div>') +
        '</div>' +
        '</div>' +

        '<div class="card mt-3">' +
        '<div class="card-header"><h2 class="card-title">Absensi Terbaru (' + escapeHtml(d.targetDate) + ')</h2>' +
        '<button type="button" class="btn btn-soft btn-sm" id="btn-see-all-logs">Lihat Semua Log</button></div>' +
        recentHtml +
        '</div>';

      document.getElementById('dash-apply-btn').addEventListener('click', function () {
        state.dashDate = document.getElementById('dash-date').value;
        state.dashOutlet = document.getElementById('dash-outlet').value;
        renderAdminRingkasan(false);
      });
      var auditBtn = document.getElementById('btn-go-audit');
      if (auditBtn) {
        auditBtn.addEventListener('click', function () {
          state.adminMenu = 'master';
          state.masterTab = 'audit';
          renderAdminShell();
        });
      }
      document.getElementById('btn-see-all-logs').addEventListener('click', function () {
        state.adminLogsFilter.dateFrom = state.dashDate;
        state.adminLogsFilter.dateTo = state.dashDate;
        state.adminLogsFilter.outlet = state.dashOutlet;
        state.adminLogsFilter.offset = 0;
        state.adminMenu = 'log';
        renderAdminShell();
      });
      var cards = body.querySelectorAll('[data-recent-idx]');
      for (var c = 0; c < cards.length; c++) {
        cards[c].addEventListener('click', function () {
          openDetailModal(d.recentLogs[parseInt(this.getAttribute('data-recent-idx'), 10)]);
        });
      }
    };

    if (!force) {
      var cached = window.AppCache.get(key, 2 * 60 * 1000);
      if (cached) {
        showData(cached);
        return;
      }
    }
    body.innerHTML = '<div class="loading-inline"><div class="spinner spinner-dark"></div><span>Memuat ringkasan dashboard...</span></div>';
    window.AppAPI.getAdminDashboard(state.dashDate, state.dashOutlet)
      .then(function (data) {
        window.AppCache.set(key, data);
        showData(data);
      })
      .catch(function (err) {
        body.innerHTML = '<div class="alert alert-danger">' + icon('alert') + '<span>' + escapeHtml(err.message) + '</span></div>';
      });
  }

  function kpiCard(label, value, iconName, tone) {
    return (
      '<div class="kpi-card">' +
      '<div class="kpi-top"><span class="kpi-label">' + escapeHtml(label) + '</span>' +
      '<span class="kpi-icon' + (tone ? ' ' + tone : '') + '">' + icon(iconName, 'icon-sm') + '</span></div>' +
      '<div class="kpi-value tabular">' + escapeHtml(value) + '</div>' +
      '</div>'
    );
  }

  function buildTrendChartSvg(trend) {
    if (!trend || trend.length === 0) return '<div class="empty-state">Tidak ada data tren.</div>';
    var w = 520;
    var h = 210;
    var padL = 28;
    var padR = 14;
    var padT = 22;
    var padB = 34;
    var chartW = w - padL - padR;
    var chartH = h - padT - padB;
    var maxVal = Math.max(1, trend.reduce(function (m, t) { return Math.max(m, t.total); }, 1));
    var slotW = chartW / trend.length;
    var barW = Math.min(38, slotW * 0.56);

    var svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;display:block;">';
    // gridlines
    for (var g = 0; g <= 2; g++) {
      var gy = padT + (chartH * g) / 2;
      svg += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (w - padR) + '" y2="' + gy + '" stroke="#E4EBE7" stroke-dasharray="3 3"/>';
    }
    for (var i = 0; i < trend.length; i++) {
      var t = trend[i];
      var cx = padL + i * slotW + slotW / 2;
      var bx = cx - barW / 2;
      var totalH = (t.total / maxVal) * chartH;
      var lateH = (t.terlambat / maxVal) * chartH;
      var by = padT + chartH - totalH;
      var ly = padT + chartH - lateH;

      svg += '<rect x="' + bx + '" y="' + by + '" width="' + barW + '" height="' + Math.max(0, totalH) + '" rx="6" fill="#0D8A4E" opacity="0.88"/>';
      if (t.terlambat > 0) {
        svg += '<rect x="' + bx + '" y="' + ly + '" width="' + barW + '" height="' + Math.max(0, lateH) + '" rx="4" fill="#DC2626"/>';
      }
      svg += '<text x="' + cx + '" y="' + (by - 6) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#0F1F18">' + t.total + '</text>';
      svg += '<text x="' + cx + '" y="' + (h - 12) + '" text-anchor="middle" font-size="11" fill="#6C7F76">' + escapeHtml(t.label) + '</text>';
    }
    svg += '</svg>';
    svg += '<div style="display:flex;gap:14px;font-size:11.5px;color:var(--ink-muted);margin-top:6px;">' +
      '<span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:10px;height:10px;border-radius:3px;background:#0D8A4E;"></span>Tepat Waktu</span>' +
      '<span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:10px;height:10px;border-radius:3px;background:#DC2626;"></span>Terlambat</span>' +
      '</div>';
    return svg;
  }

  function buildOutletFilterOptions(selectedKode) {
    var list = state.outletsList && state.outletsList.length > 0
      ? state.outletsList
      : (state.bootstrap && state.bootstrap.outlets ? state.bootstrap.outlets : []);
    var opts = '<option value="">Semua Outlet</option>';
    for (var i = 0; i < list.length; i++) {
      var code = list[i].kode;
      opts += '<option value="' + escapeHtml(code) + '"' + (selectedKode === code ? ' selected' : '') + '>' + escapeHtml(code) + '</option>';
    }
    return opts;
  }

  /* ---------- ADMIN: LOG ABSENSI (Backend Search, Filter, Pagination, CSV & Print) ---------- */
  function renderAdminLogs(force) {
    var body = document.getElementById('admin-view-body');
    if (!body) return;
    var f = state.adminLogsFilter;
    var jenisOpts = '<option value="">Semua Jenis</option>';
    for (var i = 0; i < window.APP_CONFIG.JENIS_ABSENSI.length; i++) {
      var j = window.APP_CONFIG.JENIS_ABSENSI[i];
      jenisOpts += '<option value="' + escapeHtml(j) + '"' + (f.jenis === j ? ' selected' : '') + '>' + escapeHtml(j) + '</option>';
    }

    body.innerHTML =
      '<div class="print-only"><h2 style="margin:0;">Laporan Absensi Driver J&amp;T Cargo Kediri</h2>' +
      '<p style="margin:4px 0 0;font-size:11px;">Periode: ' + escapeHtml(f.dateFrom || 'Semua') + ' s/d ' + escapeHtml(f.dateTo || 'Semua') + '</p></div>' +
      '<div class="card mb-3 no-print">' +
      '<div class="filter-bar">' +
      '<div class="field span-2"><label for="lf-search">Cari Nama / ID / Plat</label><input id="lf-search" class="input" type="search" placeholder="Ketik kata kunci..." value="' + escapeHtml(f.search) + '"></div>' +
      '<div class="field"><label for="lf-from">Dari Tanggal</label><input id="lf-from" class="input" type="date" value="' + escapeHtml(f.dateFrom) + '"></div>' +
      '<div class="field"><label for="lf-to">Sampai Tanggal</label><input id="lf-to" class="input" type="date" value="' + escapeHtml(f.dateTo) + '"></div>' +
      '<div class="field"><label for="lf-outlet">Outlet</label><select id="lf-outlet" class="select">' + buildOutletFilterOptions(f.outlet) + '</select></div>' +
      '<div class="field"><label for="lf-status">Ketepatan</label><select id="lf-status" class="select">' +
      '<option value="">Semua</option>' +
      '<option value="Tepat Waktu"' + (f.statusKetepatan === 'Tepat Waktu' ? ' selected' : '') + '>Tepat Waktu</option>' +
      '<option value="Terlambat"' + (f.statusKetepatan === 'Terlambat' ? ' selected' : '') + '>Terlambat</option>' +
      '</select></div>' +
      '<div class="field"><label for="lf-lokasi">Status Lokasi</label><select id="lf-lokasi" class="select">' +
      '<option value="">Semua</option>' +
      '<option value="Dalam Radius"' + (f.statusLokasi === 'Dalam Radius' ? ' selected' : '') + '>Dalam Radius</option>' +
      '<option value="Di Luar Radius"' + (f.statusLokasi === 'Di Luar Radius' ? ' selected' : '') + '>Di Luar Radius</option>' +
      '</select></div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:10px;">' +
      '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
      '<select id="lf-jenis" class="select" style="width:auto;min-height:36px;font-size:12.5px;">' + jenisOpts + '</select>' +
      '<button type="button" class="btn btn-primary btn-sm" id="lf-apply">' + icon('search', 'icon-sm') + '<span>Terapkan</span></button>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="lf-reset">Reset</button>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-soft btn-sm" id="lf-export">' + icon('download', 'icon-sm') + '<span>Export CSV</span></button>' +
      '<button type="button" class="btn btn-secondary btn-sm" id="lf-print">' + icon('printer', 'icon-sm') + '<span>Cetak</span></button>' +
      '</div></div></div>' +
      '<div id="admin-logs-table-box"><div class="loading-inline"><div class="spinner spinner-dark"></div><span>Memuat log absensi...</span></div></div>';

    var readFilters = function () {
      state.adminLogsFilter.search = document.getElementById('lf-search').value.trim();
      state.adminLogsFilter.dateFrom = document.getElementById('lf-from').value;
      state.adminLogsFilter.dateTo = document.getElementById('lf-to').value;
      state.adminLogsFilter.outlet = document.getElementById('lf-outlet').value;
      state.adminLogsFilter.statusKetepatan = document.getElementById('lf-status').value;
      state.adminLogsFilter.statusLokasi = document.getElementById('lf-lokasi').value;
      state.adminLogsFilter.jenis = document.getElementById('lf-jenis').value;
      state.adminLogsFilter.offset = 0;
    };

    document.getElementById('lf-apply').addEventListener('click', function () {
      readFilters();
      fetchAdminLogs(true);
    });
    document.getElementById('lf-search').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        readFilters();
        fetchAdminLogs(true);
      }
    });
    document.getElementById('lf-reset').addEventListener('click', function () {
      state.adminLogsFilter = {
        dateFrom: '', dateTo: '', outlet: '', jenis: '',
        statusKetepatan: '', statusLokasi: '', search: '', limit: 20, offset: 0
      };
      renderAdminLogs(true);
    });
    document.getElementById('lf-print').addEventListener('click', function () { window.print(); });
    document.getElementById('lf-export').addEventListener('click', function () {
      var btn = this;
      setButtonLoading(btn, true, 'Menyiapkan...');
      window.AppAPI.exportLogs(state.adminLogsFilter)
        .then(function (data) {
          downloadLogsCsv(data.items || []);
          toast('File CSV (' + (data.items ? data.items.length : 0) + ' baris) berhasil diunduh.');
        })
        .catch(function (err) {
          toast(err.message, 'error');
        })
        .then(function () {
          setButtonLoading(btn, false);
        });
    });

    fetchAdminLogs(force);
  }

  function fetchAdminLogs(force) {
    var box = document.getElementById('admin-logs-table-box');
    if (!box) return;
    var key = 'admin_logs_' + JSON.stringify(state.adminLogsFilter);

    var renderTable = function (data) {
      if (!data.items || data.items.length === 0) {
        box.innerHTML = '<div class="card empty-state">Tidak ada data absensi yang cocok dengan filter ini.</div>';
        return;
      }
      var rows = '';
      for (var i = 0; i < data.items.length; i++) {
        var r = data.items[i];
        rows +=
          '<tr class="clickable" data-row-idx="' + i + '">' +
          '<td class="no-print"><img class="thumb-mini" src="' + escapeHtml(r.fotoThumbUrl || r.fotoUrl) + '" alt="Foto" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.visibility=\'hidden\';"></td>' +
          '<td><strong class="tabular">' + escapeHtml(r.idAbsensi) + '</strong><br><span class="muted text-xs tabular">' + escapeHtml(r.tanggal + ' ' + r.jam) + '</span></td>' +
          '<td><strong>' + escapeHtml(r.namaDriver) + '</strong><br><span class="muted text-xs tabular">' + escapeHtml(r.userId) + '</span></td>' +
          '<td><strong>' + escapeHtml(r.kodeOutlet) + '</strong><br><span class="muted text-xs">' + escapeHtml(r.platNomor) + '</span></td>' +
          '<td>' + escapeHtml(r.jenisAbsensi) + '</td>' +
          '<td><span class="badge ' + (r.statusKetepatan === 'Terlambat' ? 'badge-danger' : 'badge-success') + '">' +
          escapeHtml(r.statusKetepatan) + (r.menitTerlambat > 0 ? ' (+' + r.menitTerlambat + 'm)' : '') + '</span></td>' +
          '<td><span class="badge ' + (r.statusLokasi === 'Di Luar Radius' ? 'badge-warn' : (r.statusLokasi === 'Dalam Radius' ? 'badge-success' : 'badge-neutral')) + '">' +
          escapeHtml(r.statusLokasi) + (r.jarakMeter !== '' ? ' (' + window.AppMap.formatMeters(r.jarakMeter) + ')' : '') + '</span></td>' +
          '</tr>';
      }

      var totalPages = Math.max(1, Math.ceil(data.total / data.limit));
      var curPage = Math.floor(data.offset / data.limit) + 1;

      box.innerHTML =
        '<div class="table-wrap"><table class="data-table">' +
        '<thead><tr><th class="no-print">Foto</th><th>ID &amp; Waktu</th><th>Driver</th><th>Outlet / Armada</th><th>Jenis Absensi</th><th>Ketepatan</th><th>Lokasi</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div>' +
        '<div class="pagination no-print">' +
        '<span>Menampilkan ' + (data.offset + 1) + '–' + Math.min(data.total, data.offset + data.items.length) + ' dari <strong>' + data.total + '</strong> data</span>' +
        '<div style="display:flex;align-items:center;gap:6px;">' +
        '<button type="button" class="btn btn-secondary btn-sm" id="alog-prev"' + (curPage <= 1 ? ' disabled' : '') + '>' + icon('chevronLeft', 'icon-sm') + '<span>Sebelumnya</span></button>' +
        '<span class="tabular fw-600">' + curPage + ' / ' + totalPages + '</span>' +
        '<button type="button" class="btn btn-secondary btn-sm" id="alog-next"' + (curPage >= totalPages ? ' disabled' : '') + '><span>Berikutnya</span>' + icon('chevronRight', 'icon-sm') + '</button>' +
        '</div></div>';

      var trs = box.querySelectorAll('[data-row-idx]');
      for (var t = 0; t < trs.length; t++) {
        trs[t].addEventListener('click', function () {
          openDetailModal(data.items[parseInt(this.getAttribute('data-row-idx'), 10)]);
        });
      }
      document.getElementById('alog-prev').addEventListener('click', function () {
        state.adminLogsFilter.offset = Math.max(0, state.adminLogsFilter.offset - state.adminLogsFilter.limit);
        fetchAdminLogs(false);
      });
      document.getElementById('alog-next').addEventListener('click', function () {
        state.adminLogsFilter.offset += state.adminLogsFilter.limit;
        fetchAdminLogs(false);
      });
    };

    if (!force) {
      var cached = window.AppCache.get(key, 90 * 1000);
      if (cached) {
        renderTable(cached);
        return;
      }
    }
    box.innerHTML = '<div class="loading-inline"><div class="spinner spinner-dark"></div><span>Memuat log absensi...</span></div>';
    window.AppAPI.getLogs(state.adminLogsFilter)
      .then(function (data) {
        window.AppCache.set(key, data);
        renderTable(data);
      })
      .catch(function (err) {
        box.innerHTML = '<div class="alert alert-danger">' + icon('alert', 'icon-sm') + '<span>' + escapeHtml(err.message) + '</span></div>';
      });
  }

  function downloadLogsCsv(items) {
    var headers = [
      'ID_Absensi', 'Tanggal', 'Jam_Absen', 'User_ID', 'Nama_Driver', 'Kode_Outlet',
      'Jenis_Absensi', 'Jenis_Armada', 'Plat_Nomor', 'Status_Ketepatan', 'Menit_Terlambat',
      'Status_Lokasi', 'Jarak_Meter', 'Koordinat_GPS', 'Link_Maps', 'Foto_Selfie_URL', 'Catatan'
    ];
    var esc = function (v) {
      var s = String(v === null || v === undefined ? '' : v);
      return '"' + s.replace(/"/g, '""') + '"';
    };
    var lines = [headers.join(',')];
    for (var i = 0; i < items.length; i++) {
      var r = items[i];
      lines.push([
        r.idAbsensi, r.tanggal, r.jam, r.userId, r.namaDriver, r.kodeOutlet,
        r.jenisAbsensi, r.jenisArmada, r.platNomor, r.statusKetepatan, r.menitTerlambat,
        r.statusLokasi, r.jarakMeter, r.koordinat, r.linkMaps, r.fotoUrl, r.catatan
      ].map(esc).join(','));
    }
    var csvContent = '\uFEFF' + lines.join('\r\n');
    var blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'Rekap_Absensi_JT_Cargo_' + (state.adminLogsFilter.dateFrom || 'all') + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /* ---------- ADMIN: PETA SEBARAN LOKASI ---------- */
  function renderAdminMap(force) {
    var body = document.getElementById('admin-view-body');
    if (!body) return;
    var f = state.mapFilter;

    body.innerHTML =
      '<div class="card mb-3">' +
      '<div class="filter-bar">' +
      '<div class="field"><label for="mp-from">Dari Tanggal</label><input id="mp-from" class="input" type="date" value="' + escapeHtml(f.dateFrom) + '"></div>' +
      '<div class="field"><label for="mp-to">Sampai Tanggal</label><input id="mp-to" class="input" type="date" value="' + escapeHtml(f.dateTo) + '"></div>' +
      '<div class="field"><label for="mp-outlet">Outlet</label><select id="mp-outlet" class="select">' + buildOutletFilterOptions(f.outlet) + '</select></div>' +
      '<div class="field" style="justify-content:flex-end;"><button type="button" class="btn btn-primary" id="mp-apply">' + icon('search', 'icon-sm') + '<span>Muat Peta</span></button></div>' +
      '</div></div>' +
      '<div class="card mb-3">' +
      '<div class="card-header"><h2 class="card-title">' + icon('mapPin', 'icon-sm') + '<span>Sebaran Koordinat Absensi</span></h2>' +
      '<div style="display:flex;gap:10px;font-size:11.5px;flex-wrap:wrap;">' +
      '<span class="badge badge-success">Tepat Waktu</span>' +
      '<span class="badge badge-warn">Di Luar Radius</span>' +
      '<span class="badge badge-danger">Terlambat</span>' +
      '</div></div>' +
      '<div id="admin-overview-map" class="map-box map-box-lg"></div>' +
      '<div id="admin-map-summary" class="mt-2 text-sm muted"></div>' +
      '</div>' +
      '<div id="admin-hotspot-box"></div>';

    document.getElementById('mp-apply').addEventListener('click', function () {
      state.mapFilter.dateFrom = document.getElementById('mp-from').value;
      state.mapFilter.dateTo = document.getElementById('mp-to').value;
      state.mapFilter.outlet = document.getElementById('mp-outlet').value;
      fetchMapPoints(true);
    });
    fetchMapPoints(force);
  }

  function fetchMapPoints(force) {
    var sumEl = document.getElementById('admin-map-summary');
    var hotEl = document.getElementById('admin-hotspot-box');
    var key = 'admin_map_' + JSON.stringify(state.mapFilter);

    var renderPts = function (data) {
      if (Array.isArray(data.outlets) && data.outlets.length > 0) {
        state.outletsList = data.outlets;
      }
      window.AppMap.renderAdminOverviewMap('admin-overview-map', data.points, data.outlets, function (pt) {
        openDetailModal(pt);
      });
      if (sumEl) {
        sumEl.textContent = 'Menampilkan ' + data.points.length + ' titik lokasi' + (data.total > data.points.length ? ' (maks 500 terbaru dari ' + data.total + ' data)' : '') + '. Klik titik pin untuk melihat foto & detail.';
      }
      if (hotEl) {
        if (!data.hotspots || data.hotspots.length === 0) {
          hotEl.innerHTML = '';
        } else {
          var hs = '<div class="card"><div class="card-header"><h2 class="card-title">' + icon('alert', 'icon-sm') + '<span>Deteksi Titik Koordinat Berulang (&ge;3 Absensi Identik)</span></h2></div>';
          for (var i = 0; i < data.hotspots.length; i++) {
            var h = data.hotspots[i];
            hs += '<div class="outlet-row"><div class="outlet-row-top">' +
              '<span class="tabular fw-600">' + escapeHtml(h.koordinat) + '</span>' +
              '<span class="badge badge-warn">' + h.count + ' kali dipakai persis</span>' +
              '</div></div>';
          }
          hs += '<p class="text-xs muted mt-2" style="margin-bottom:0;">Koordinat identik hingga 6 desimal berulang kali dapat menandakan titik Wi-Fi kantor/gudang tetap atau indikasi GPS tidak diperbarui.</p></div>';
          hotEl.innerHTML = hs;
        }
      }
    };

    if (!force) {
      var cached = window.AppCache.get(key, 2 * 60 * 1000);
      if (cached) {
        renderPts(cached);
        return;
      }
    }
    window.AppAPI.getMapPoints(state.mapFilter)
      .then(function (data) {
        window.AppCache.set(key, data);
        renderPts(data);
      })
      .catch(function (err) {
        if (sumEl) sumEl.textContent = 'Gagal memuat peta: ' + err.message;
      });
  }

  /* ---------- ADMIN: MASTER DATA & AUDIT ---------- */
  function renderAdminMaster(force) {
    var body = document.getElementById('admin-view-body');
    if (!body) return;

    var key = 'master_data';
    var renderAll = function (data) {
      state.auditCount = data.audit ? data.audit.totalIssues : 0;
      if (Array.isArray(data.outlets) && data.outlets.length > 0) {
        state.outletsList = data.outlets;
      }
      var a = data.audit || { duplicateUserIds: [], duplicateNamesDifferentId: [], duplicatePlates: [], outletsMissingGps: [], totalIssues: 0 };

      var html =
        '<div class="tabs">' +
        '<button type="button" class="tab-btn' + (state.masterTab === 'outlet' ? ' active' : '') + '" data-mtab="outlet">Outlet (' + data.outlets.length + ')</button>' +
        '<button type="button" class="tab-btn' + (state.masterTab === 'driver' ? ' active' : '') + '" data-mtab="driver">Driver (' + data.drivers.length + ')</button>' +
        '<button type="button" class="tab-btn' + (state.masterTab === 'armada' ? ' active' : '') + '" data-mtab="armada">Armada (' + data.armada.length + ')</button>' +
        '<button type="button" class="tab-btn' + (state.masterTab === 'audit' ? ' active' : '') + '" data-mtab="audit">Audit Data' + (a.totalIssues > 0 ? ' <span class="side-pill">' + a.totalIssues + '</span>' : '') + '</button>' +
        '</div>' +
        '<div id="master-tab-body"></div>';
      body.innerHTML = html;

      var tabs = body.querySelectorAll('[data-mtab]');
      for (var t = 0; t < tabs.length; t++) {
        tabs[t].addEventListener('click', function () {
          state.masterTab = this.getAttribute('data-mtab');
          renderAll(data);
        });
      }

      var mBody = document.getElementById('master-tab-body');
      if (state.masterTab === 'outlet') renderMasterOutlet(mBody, data.outlets);
      else if (state.masterTab === 'driver') renderMasterDriver(mBody, data.drivers, data.outlets, a);
      else if (state.masterTab === 'armada') renderMasterArmada(mBody, data.armada, data.outlets, a);
      else renderMasterAudit(mBody, a, data);
    };

    if (!force) {
      var cached = window.AppCache.get(key, 3 * 60 * 1000);
      if (cached) {
        renderAll(cached);
        return;
      }
    }
    body.innerHTML = '<div class="loading-inline"><div class="spinner spinner-dark"></div><span>Memuat data master...</span></div>';
    window.AppAPI.getMasterData()
      .then(function (data) {
        window.AppCache.set(key, data);
        renderAll(data);
      })
      .catch(function (err) {
        body.innerHTML = '<div class="alert alert-danger">' + icon('alert') + '<span>' + escapeHtml(err.message) + '</span></div>';
      });
  }

  function renderMasterOutlet(box, outlets) {
    var rows = '';
    for (var i = 0; i < outlets.length; i++) {
      var o = outlets[i];
      var hasGps = o.latitude !== null && o.longitude !== null;
      rows +=
        '<tr>' +
        '<td><strong>' + escapeHtml(o.kode) + '</strong></td>' +
        '<td>' + escapeHtml(o.nama) + '<br><span class="text-xs muted">' + escapeHtml(o.alamat) + '</span></td>' +
        '<td class="tabular fw-600">' + escapeHtml(o.batasMasuk || '-') + '</td>' +
        '<td>' + (hasGps
          ? '<span class="badge badge-success tabular">' + o.latitude.toFixed(5) + ', ' + o.longitude.toFixed(5) + '</span><br><span class="text-xs muted">Radius ' + o.radiusMeter + ' m</span>'
          : '<span class="badge badge-warn">Belum Diset</span>') + '</td>' +
        '<td><span class="badge ' + (o.status === 'AKTIF' ? 'badge-success' : 'badge-neutral') + '">' + escapeHtml(o.status) + '</span></td>' +
        '<td><button type="button" class="btn btn-soft btn-sm" data-edit-outlet="' + i + '">' + icon('edit', 'icon-sm') + '<span>Atur</span></button></td>' +
        '</tr>';
    }
    box.innerHTML =
      '<div class="card">' +
      '<div class="card-header"><h2 class="card-title">Daftar Outlet &amp; Titik Radius GPS</h2>' +
      '<button type="button" class="btn btn-primary btn-sm" id="btn-add-outlet">' + icon('plus', 'icon-sm') + '<span>Tambah Outlet</span></button></div>' +
      '<div class="table-wrap"><table class="data-table">' +
      '<thead><tr><th>Kode</th><th>Nama &amp; Alamat</th><th>Batas Masuk</th><th>Titik GPS / Radius</th><th>Status</th><th>Aksi</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div></div>';

    document.getElementById('btn-add-outlet').addEventListener('click', function () {
      openOutletModal(null);
    });
    var edits = box.querySelectorAll('[data-edit-outlet]');
    for (var j = 0; j < edits.length; j++) {
      edits[j].addEventListener('click', function () {
        openOutletModal(outlets[parseInt(this.getAttribute('data-edit-outlet'), 10)]);
      });
    }
  }

  function openOutletModal(outlet) {
    var o = outlet || { kode: '', nama: '', batasMasuk: '06:50', alamat: '', status: 'AKTIF', latitude: null, longitude: null, radiusMeter: 250 };
    var isEdit = !!outlet;
    openModal({
      title: isEdit ? ('Atur Outlet ' + o.kode) : 'Tambah Outlet Baru',
      maxWidth: 640,
      bodyHtml:
        '<form id="outlet-form">' +
        '<div class="form-grid-2 mb-3">' +
        '<div class="field"><label>Kode Outlet</label><input id="out-kode" class="input" value="' + escapeHtml(o.kode) + '"' + (isEdit ? ' readonly' : ' required') + '></div>' +
        '<div class="field"><label>Batas Jam Masuk (WIB)</label><input id="out-batas" class="input tabular" placeholder="06:50" value="' + escapeHtml(o.batasMasuk) + '"></div>' +
        '</div>' +
        '<div class="field mb-3"><label>Nama Outlet</label><input id="out-nama" class="input" value="' + escapeHtml(o.nama) + '" required></div>' +
        '<div class="field mb-3"><label>Alamat Outlet</label><input id="out-alamat" class="input" value="' + escapeHtml(o.alamat) + '"></div>' +
        '<div class="form-grid-2 mb-3">' +
        '<div class="field"><label>Latitude</label><input id="out-lat" class="input tabular" type="number" step="any" placeholder="-7.828980" value="' + (o.latitude !== null ? o.latitude : '') + '"></div>' +
        '<div class="field"><label>Longitude</label><input id="out-lng" class="input tabular" type="number" step="any" placeholder="112.053330" value="' + (o.longitude !== null ? o.longitude : '') + '"></div>' +
        '</div>' +
        '<div class="form-grid-2 mb-2">' +
        '<div class="field"><label>Radius Toleransi (meter)</label><input id="outlet-radius-input" class="input tabular" type="number" min="20" max="5000" value="' + (o.radiusMeter || 250) + '"></div>' +
        '<div class="field"><label>Status</label><select id="out-status" class="select">' +
        '<option value="AKTIF"' + (o.status === 'AKTIF' ? ' selected' : '') + '>AKTIF</option>' +
        '<option value="NONAKTIF"' + (o.status === 'NONAKTIF' ? ' selected' : '') + '>NONAKTIF</option>' +
        '</select></div></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:10px 0 6px;flex-wrap:wrap;">' +
        '<span class="text-xs muted">Klik peta untuk menentukan titik koordinat outlet/hub.</span>' +
        '<button type="button" class="btn btn-soft btn-sm" id="btn-outlet-mygps">' + icon('mapPin', 'icon-sm') + '<span>Pakai GPS Saya</span></button>' +
        '</div>' +
        '<div id="outlet-picker-map" class="map-box map-box-picker"></div>' +
        '</form>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" data-close-modal>Batal</button>' +
        '<button type="button" class="btn btn-primary" id="btn-save-outlet">' + icon('check', 'icon-sm') + '<span>Simpan Outlet</span></button>',
      onMount: function () {
        var latEl = document.getElementById('out-lat');
        var lngEl = document.getElementById('out-lng');
        var radEl = document.getElementById('outlet-radius-input');

        window.AppMap.renderOutletPickerMap('outlet-picker-map', o.latitude, o.longitude, o.radiusMeter || 250, function (newLat, newLng) {
          latEl.value = newLat.toFixed(6);
          lngEl.value = newLng.toFixed(6);
        });
        radEl.addEventListener('input', function () {
          window.AppMap.updatePickerRadius(parseInt(radEl.value, 10) || 250);
        });
        document.getElementById('btn-outlet-mygps').addEventListener('click', function () {
          window.AppMap.getCurrentPosition()
            .then(function (pos) {
              latEl.value = pos.latitude.toFixed(6);
              lngEl.value = pos.longitude.toFixed(6);
              window.AppMap.updatePickerPoint(pos.latitude, pos.longitude, parseInt(radEl.value, 10) || 250);
              toast('Koordinat GPS Anda diterapkan.');
            })
            .catch(function (err) { toast(err.message, 'warn'); });
        });
        document.getElementById('btn-save-outlet').addEventListener('click', function () {
          var btn = this;
          setButtonLoading(btn, true, 'Menyimpan...');
          window.AppAPI.saveOutlet({
            kode: document.getElementById('out-kode').value.trim().toUpperCase(),
            nama: document.getElementById('out-nama').value.trim(),
            batasMasuk: document.getElementById('out-batas').value.trim(),
            alamat: document.getElementById('out-alamat').value.trim(),
            latitude: latEl.value.trim(),
            longitude: lngEl.value.trim(),
            radiusMeter: parseInt(radEl.value, 10) || 250,
            status: document.getElementById('out-status').value
          }).then(function (res) {
            window.AppCache.invalidatePrefix('master');
            window.AppCache.invalidatePrefix('bootstrap');
            window.AppCache.invalidatePrefix('admin');
            closeModal();
            toast(res.message);
            renderAdminMaster(true);
          }).catch(function (err) {
            toast(err.message, 'error');
            setButtonLoading(btn, false);
          });
        });
      }
    });
  }

  function renderMasterDriver(box, drivers, outlets, audit) {
    var dupMap = {};
    if (audit && audit.duplicateUserIds) {
      for (var d = 0; d < audit.duplicateUserIds.length; d++) {
        dupMap[audit.duplicateUserIds[d].userId] = true;
      }
    }
    var q = state.driverSearchMaster.toLowerCase();
    var filtered = drivers.filter(function (x) {
      if (!q) return true;
      return (x.userId + ' ' + x.nama + ' ' + x.outletDefault + ' ' + x.noHp).toLowerCase().indexOf(q) > -1;
    });
    var rows = '';
    for (var i = 0; i < filtered.length; i++) {
      var dr = filtered[i];
      var isDup = !!dupMap[dr.userId.toUpperCase()];
      rows +=
        '<tr>' +
        '<td><strong class="tabular">' + escapeHtml(dr.userId) + '</strong>' + (isDup ? ' <span class="badge badge-warn">Duplikat</span>' : '') +
        '<br><span class="text-xs muted">Baris ' + dr.rowIndex + '</span></td>' +
        '<td><strong>' + escapeHtml(dr.nama) + '</strong><br><span class="text-xs muted tabular">' + escapeHtml(dr.noHp || '-') + '</span></td>' +
        '<td>' + escapeHtml(dr.outletDefault) + '</td>' +
        '<td><span class="badge ' + (dr.role === 'ADMIN' ? 'badge-info' : 'badge-neutral') + '">' + escapeHtml(dr.role) + '</span></td>' +
        '<td><span class="badge ' + (dr.status === 'AKTIF' ? 'badge-success' : 'badge-neutral') + '">' + escapeHtml(dr.status) + '</span></td>' +
        '<td><div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-soft btn-sm" data-edit-drv="' + i + '">' + icon('edit', 'icon-sm') + '</button>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-reset-pin="' + escapeHtml(dr.userId) + '" title="Reset PIN">' + icon('key', 'icon-sm') + '</button>' +
        '</div></td></tr>';
    }
    box.innerHTML =
      '<div class="card">' +
      '<div class="card-header">' +
      '<input id="drv-search-inp" class="input" style="max-width:260px;min-height:36px;" placeholder="Cari nama / ID driver..." value="' + escapeHtml(state.driverSearchMaster) + '">' +
      '<button type="button" class="btn btn-primary btn-sm" id="btn-add-drv">' + icon('plus', 'icon-sm') + '<span>Tambah Driver</span></button>' +
      '</div>' +
      '<div class="table-wrap"><table class="data-table">' +
      '<thead><tr><th>User ID</th><th>Nama &amp; HP</th><th>Outlet</th><th>Role</th><th>Status</th><th>Aksi</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div></div>';

    document.getElementById('drv-search-inp').addEventListener('input', function () {
      state.driverSearchMaster = this.value;
      renderMasterDriver(box, drivers, outlets, audit);
      var newInp = document.getElementById('drv-search-inp');
      if (newInp) {
        newInp.focus();
        newInp.setSelectionRange(newInp.value.length, newInp.value.length);
      }
    });
    document.getElementById('btn-add-drv').addEventListener('click', function () {
      openDriverModal(null, outlets);
    });
    var editBtns = box.querySelectorAll('[data-edit-drv]');
    for (var j = 0; j < editBtns.length; j++) {
      editBtns[j].addEventListener('click', function () {
        openDriverModal(filtered[parseInt(this.getAttribute('data-edit-drv'), 10)], outlets);
      });
    }
    var pinBtns = box.querySelectorAll('[data-reset-pin]');
    for (var p = 0; p < pinBtns.length; p++) {
      pinBtns[p].addEventListener('click', function () {
        var uid = this.getAttribute('data-reset-pin');
        confirmModal('Reset PIN Driver', 'Reset PIN untuk akun ' + uid + ' kembali ke 123456?', 'Reset ke 123456', false)
          .then(function (ok) {
            if (!ok) return;
            window.AppAPI.resetDriverPin(uid, '123456')
              .then(function (res) { toast(res.message); })
              .catch(function (err) { toast(err.message, 'error'); });
          });
      });
    }
  }

  function openDriverModal(driver, outlets) {
    var dr = driver || { rowIndex: 0, userId: '', nama: '', outletDefault: 'KDR003A', role: 'DRIVER', noHp: '', status: 'AKTIF', fotoUrl: '' };
    var isEdit = !!driver;
    var outOpts = '<option value="PUSAT"' + (dr.outletDefault === 'PUSAT' ? ' selected' : '') + '>PUSAT</option>';
    for (var i = 0; i < outlets.length; i++) {
      outOpts += '<option value="' + escapeHtml(outlets[i].kode) + '"' + (dr.outletDefault === outlets[i].kode ? ' selected' : '') + '>' + escapeHtml(outlets[i].kode) + '</option>';
    }
    openModal({
      title: isEdit ? ('Edit Driver ' + dr.userId + ' (Baris ' + dr.rowIndex + ')') : 'Tambah Driver Baru',
      maxWidth: 520,
      bodyHtml:
        '<div class="form-grid-2 mb-3">' +
        '<div class="field"><label>User ID</label><input id="dr-id" class="input" value="' + escapeHtml(dr.userId) + '" required></div>' +
        '<div class="field"><label>Outlet Default</label><select id="dr-out" class="select">' + outOpts + '</select></div>' +
        '</div>' +
        '<div class="field mb-3"><label>Nama Lengkap</label><input id="dr-nama" class="input" value="' + escapeHtml(dr.nama) + '" required></div>' +
        '<div class="form-grid-2 mb-3">' +
        '<div class="field"><label>No HP</label><input id="dr-hp" class="input tabular" value="' + escapeHtml(dr.noHp) + '"></div>' +
        '<div class="field"><label>PIN ' + (isEdit ? '(kosongkan jika tetap)' : '(default 123456)') + '</label><input id="dr-pin" class="input tabular" placeholder="' + (isEdit ? 'Biarkan kosong' : '123456') + '"></div>' +
        '</div>' +
        '<div class="form-grid-2 mb-3">' +
        '<div class="field"><label>Role</label><select id="dr-role" class="select"><option value="DRIVER"' + (dr.role === 'DRIVER' ? ' selected' : '') + '>DRIVER</option><option value="ADMIN"' + (dr.role === 'ADMIN' ? ' selected' : '') + '>ADMIN</option></select></div>' +
        '<div class="field"><label>Status</label><select id="dr-status" class="select"><option value="AKTIF"' + (dr.status === 'AKTIF' ? ' selected' : '') + '>AKTIF</option><option value="NONAKTIF"' + (dr.status === 'NONAKTIF' ? ' selected' : '') + '>NONAKTIF</option></select></div>' +
        '</div>' +
        '<div class="field"><label>URL Foto Profil (Opsional)</label><input id="dr-foto" class="input" value="' + escapeHtml(dr.fotoUrl) + '"></div>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" data-close-modal>Batal</button>' +
        '<button type="button" class="btn btn-primary" id="btn-save-drv">' + icon('check', 'icon-sm') + '<span>Simpan</span></button>',
      onMount: function () {
        document.getElementById('btn-save-drv').addEventListener('click', function () {
          var btn = this;
          setButtonLoading(btn, true, 'Menyimpan...');
          window.AppAPI.saveDriver({
            rowIndex: dr.rowIndex || 0,
            userId: document.getElementById('dr-id').value.trim().toUpperCase(),
            nama: document.getElementById('dr-nama').value.trim().toUpperCase(),
            outletDefault: document.getElementById('dr-out').value,
            noHp: document.getElementById('dr-hp').value.trim(),
            pin: document.getElementById('dr-pin').value.trim(),
            role: document.getElementById('dr-role').value,
            status: document.getElementById('dr-status').value,
            fotoUrl: document.getElementById('dr-foto').value.trim()
          }).then(function (res) {
            window.AppCache.invalidatePrefix('master');
            window.AppCache.invalidatePrefix('admin');
            closeModal();
            toast(res.message);
            renderAdminMaster(true);
          }).catch(function (err) {
            toast(err.message, 'error');
            setButtonLoading(btn, false);
          });
        });
      }
    });
  }

  function renderMasterArmada(box, armada, outlets, audit) {
    var dupPlat = {};
    if (audit && audit.duplicatePlates) {
      for (var d = 0; d < audit.duplicatePlates.length; d++) {
        dupPlat[audit.duplicatePlates[d].platNorm] = true;
      }
    }
    var q = state.armadaSearchMaster.toLowerCase();
    var filtered = armada.filter(function (a) {
      if (!q) return true;
      return (a.id + ' ' + a.jenis + ' ' + a.plat + ' ' + a.outlet).toLowerCase().indexOf(q) > -1;
    });
    var rows = '';
    for (var i = 0; i < filtered.length; i++) {
      var a = filtered[i];
      var isDup = !!dupPlat[a.plat.toUpperCase().replace(/\s+/g, '')];
      rows +=
        '<tr>' +
        '<td class="tabular fw-600">' + escapeHtml(a.id) + '</td>' +
        '<td><strong>' + escapeHtml(a.plat) + '</strong>' + (isDup ? ' <span class="badge badge-warn">Plat Ganda</span>' : '') + '</td>' +
        '<td>' + escapeHtml(a.jenis) + '</td>' +
        '<td>' + escapeHtml(a.outlet) + '</td>' +
        '<td><span class="badge ' + (a.status === 'TERSEDIA' ? 'badge-success' : (a.status === 'PERAWATAN' ? 'badge-warn' : 'badge-neutral')) + '">' + escapeHtml(a.status) + '</span></td>' +
        '<td><button type="button" class="btn btn-soft btn-sm" data-edit-arm="' + i + '">' + icon('edit', 'icon-sm') + '<span>Edit</span></button></td>' +
        '</tr>';
    }
    box.innerHTML =
      '<div class="card">' +
      '<div class="card-header">' +
      '<input id="arm-search-inp" class="input" style="max-width:260px;min-height:36px;" placeholder="Cari plat / jenis armada..." value="' + escapeHtml(state.armadaSearchMaster) + '">' +
      '<button type="button" class="btn btn-primary btn-sm" id="btn-add-arm">' + icon('plus', 'icon-sm') + '<span>Tambah Armada</span></button>' +
      '</div>' +
      '<div class="table-wrap"><table class="data-table">' +
      '<thead><tr><th>ID</th><th>Plat Nomor</th><th>Jenis Armada</th><th>Outlet</th><th>Status</th><th>Aksi</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div></div>';

    document.getElementById('arm-search-inp').addEventListener('input', function () {
      state.armadaSearchMaster = this.value;
      renderMasterArmada(box, armada, outlets, audit);
      var newInp = document.getElementById('arm-search-inp');
      if (newInp) {
        newInp.focus();
        newInp.setSelectionRange(newInp.value.length, newInp.value.length);
      }
    });
    document.getElementById('btn-add-arm').addEventListener('click', function () {
      openArmadaModal(null, outlets);
    });
    var editBtns = box.querySelectorAll('[data-edit-arm]');
    for (var j = 0; j < editBtns.length; j++) {
      editBtns[j].addEventListener('click', function () {
        openArmadaModal(filtered[parseInt(this.getAttribute('data-edit-arm'), 10)], outlets);
      });
    }
  }

  function openArmadaModal(armada, outlets) {
    var a = armada || { id: '', jenis: '', plat: '', outlet: 'KDR003A', status: 'TERSEDIA' };
    var outOpts = '';
    for (var i = 0; i < outlets.length; i++) {
      outOpts += '<option value="' + escapeHtml(outlets[i].kode) + '"' + (a.outlet === outlets[i].kode ? ' selected' : '') + '>' + escapeHtml(outlets[i].kode) + '</option>';
    }
    openModal({
      title: armada ? ('Edit Armada ' + a.id) : 'Tambah Armada Baru (ID Otomatis)',
      maxWidth: 460,
      bodyHtml:
        '<div class="field mb-3"><label>Jenis Armada</label><input id="ar-jenis" class="input" placeholder="Contoh: GM BLINVAN / CDD / ISUZU NMR" value="' + escapeHtml(a.jenis) + '" required></div>' +
        '<div class="field mb-3"><label>Plat Nomor</label><input id="ar-plat" class="input" placeholder="Contoh: AG 8722 VL" value="' + escapeHtml(a.plat) + '" required></div>' +
        '<div class="form-grid-2">' +
        '<div class="field"><label>Outlet</label><select id="ar-out" class="select">' + outOpts + '</select></div>' +
        '<div class="field"><label>Status</label><select id="ar-status" class="select">' +
        '<option value="TERSEDIA"' + (a.status === 'TERSEDIA' ? ' selected' : '') + '>TERSEDIA</option>' +
        '<option value="PERAWATAN"' + (a.status === 'PERAWATAN' ? ' selected' : '') + '>PERAWATAN</option>' +
        '<option value="NONAKTIF"' + (a.status === 'NONAKTIF' ? ' selected' : '') + '>NONAKTIF</option>' +
        '</select></div></div>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" data-close-modal>Batal</button>' +
        '<button type="button" class="btn btn-primary" id="btn-save-arm">' + icon('check', 'icon-sm') + '<span>Simpan</span></button>',
      onMount: function () {
        document.getElementById('btn-save-arm').addEventListener('click', function () {
          var btn = this;
          setButtonLoading(btn, true, 'Menyimpan...');
          window.AppAPI.saveArmada({
            id: a.id,
            jenis: document.getElementById('ar-jenis').value.trim().toUpperCase(),
            plat: document.getElementById('ar-plat').value.trim().toUpperCase(),
            outlet: document.getElementById('ar-out').value,
            status: document.getElementById('ar-status').value
          }).then(function (res) {
            window.AppCache.invalidatePrefix('master');
            window.AppCache.invalidatePrefix('bootstrap');
            closeModal();
            toast(res.message);
            renderAdminMaster(true);
          }).catch(function (err) {
            toast(err.message, 'error');
            setButtonLoading(btn, false);
          });
        });
      }
    });
  }

  function renderMasterAudit(box, audit, data) {
    if (!audit || audit.totalIssues === 0) {
      box.innerHTML = '<div class="card alert alert-success">' + icon('checkCircle') + '<span>Database bersih! Tidak ditemukan duplikat ID, plat ganda, atau outlet tanpa koordinat GPS.</span></div>';
      return;
    }
    var html = '<div style="display:flex;flex-direction:column;gap:12px;">';

    if (audit.outletsMissingGps.length > 0) {
      html += '<div class="card"><div class="card-header"><h2 class="card-title">' + icon('mapPin', 'icon-sm') + '<span>Outlet Belum Diset Titik GPS (' + audit.outletsMissingGps.length + ')</span></h2></div>' +
        '<p class="text-sm muted" style="margin:0 0 8px;">Selama koordinat belum diisi, absensi tetap diterima dengan status "Titik Outlet Belum Diset".</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        audit.outletsMissingGps.map(function (code) {
          return '<button type="button" class="btn btn-soft btn-sm" data-audit-outlet="' + escapeHtml(code) + '">Atur GPS ' + escapeHtml(code) + '</button>';
        }).join('') + '</div></div>';
    }

    if (audit.duplicateUserIds.length > 0) {
      html += '<div class="card"><div class="card-header"><h2 class="card-title">' + icon('alert', 'icon-sm') + '<span>Duplikat User_ID di Master_Driver (' + audit.duplicateUserIds.length + ')</span></h2></div>' +
        '<p class="text-sm muted" style="margin:0 0 8px;">Data tidak dihapus otomatis. Anda dapat menonaktifkan baris duplikat lewat tab Driver atau merapikannya di Google Sheets.</p>';
      for (var i = 0; i < audit.duplicateUserIds.length; i++) {
        var du = audit.duplicateUserIds[i];
        var detailRows = du.rows.map(function (rr) { return 'Baris ' + rr.rowIndex + ' (' + rr.outlet + ', ' + rr.status + ')'; }).join(' • ');
        html += '<div class="outlet-row"><div class="outlet-row-top"><strong>' + escapeHtml(du.userId) + ' — ' + escapeHtml(du.rows[0].nama) + '</strong><span class="badge badge-warn">' + du.count + ' baris</span></div>' +
          '<div class="text-xs muted mt-1">' + escapeHtml(detailRows) + '</div></div>';
      }
      html += '</div>';
    }

    if (audit.duplicateNamesDifferentId.length > 0) {
      html += '<div class="card"><div class="card-header"><h2 class="card-title">' + icon('users', 'icon-sm') + '<span>Nama Driver Sama dengan ID Berbeda (' + audit.duplicateNamesDifferentId.length + ')</span></h2></div>';
      for (var n = 0; n < audit.duplicateNamesDifferentId.length; n++) {
        var dn = audit.duplicateNamesDifferentId[n];
        html += '<div class="outlet-row"><div class="outlet-row-top"><strong>' + escapeHtml(dn.nama) + '</strong><span class="tabular text-xs">' + escapeHtml(dn.userIds.join(', ')) + '</span></div></div>';
      }
      html += '</div>';
    }

    if (audit.duplicatePlates.length > 0) {
      html += '<div class="card"><div class="card-header"><h2 class="card-title">' + icon('truck', 'icon-sm') + '<span>Plat Nomor Ganda di Master_Armada (' + audit.duplicatePlates.length + ')</span></h2></div>';
      for (var p = 0; p < audit.duplicatePlates.length; p++) {
        var dp = audit.duplicatePlates[p];
        var desc = dp.items.map(function (it) { return it.id + ' (' + it.jenis + ', ' + it.outlet + ')'; }).join(' • ');
        html += '<div class="outlet-row"><div class="outlet-row-top"><strong>' + escapeHtml(dp.items[0].plat) + '</strong><span class="badge badge-warn">' + dp.count + ' unit</span></div>' +
          '<div class="text-xs muted mt-1">' + escapeHtml(desc) + '</div></div>';
      }
      html += '</div>';
    }

    html += '</div>';
    box.innerHTML = html;

    var oBtns = box.querySelectorAll('[data-audit-outlet]');
    for (var b = 0; b < oBtns.length; b++) {
      oBtns[b].addEventListener('click', function () {
        var code = this.getAttribute('data-audit-outlet');
        var found = data.outlets.find(function (o) { return o.kode === code; });
        if (found) openOutletModal(found);
      });
    }
  }

  /* ==========================================================================
   * 8. MODAL DETAIL ABSENSI (Foto Besar + Mini Peta + Info Lengkap)
   * ========================================================================== */
  function openDetailModal(item) {
    if (!item) return;
    var outlet = null;
    if (state.bootstrap && state.bootstrap.outlets) {
      outlet = state.bootstrap.outlets.find(function (o) { return o.kode === item.kodeOutlet; });
    } else {
      var cachedMaster = window.AppCache.get('master_data');
      if (cachedMaster && cachedMaster.outlets) {
        outlet = cachedMaster.outlets.find(function (o) { return o.kode === item.kodeOutlet; });
      }
    }

    openModal({
      title: 'Detail Absensi ' + item.idAbsensi,
      maxWidth: 640,
      bodyHtml:
        '<img class="detail-photo" src="' + escapeHtml(item.fotoThumbUrl || item.fotoUrl) + '" referrerpolicy="no-referrer" alt="Foto Selfie Driver" onerror="this.alt=\'Foto Drive perlu dibuka lewat tombol di bawah\';">' +
        '<div class="detail-grid">' +
        '<div class="detail-kv"><span>Driver</span><strong>' + escapeHtml(item.namaDriver) + '</strong></div>' +
        '<div class="detail-kv"><span>User ID</span><strong class="tabular">' + escapeHtml(item.userId) + '</strong></div>' +
        '<div class="detail-kv"><span>Tanggal &amp; Jam</span><strong class="tabular">' + escapeHtml(item.tanggal + ' ' + item.jam) + '</strong></div>' +
        '<div class="detail-kv"><span>Outlet</span><strong>' + escapeHtml(item.kodeOutlet) + '</strong></div>' +
        '<div class="detail-kv"><span>Jenis Absensi</span><strong>' + escapeHtml(item.jenisAbsensi) + '</strong></div>' +
        '<div class="detail-kv"><span>Armada</span><strong>' + escapeHtml(item.platNomor + ' (' + item.jenisArmada + ')') + '</strong></div>' +
        '<div class="detail-kv"><span>Ketepatan Waktu</span><strong>' + escapeHtml(item.statusKetepatan) + (item.menitTerlambat > 0 ? ' (+' + item.menitTerlambat + ' menit)' : '') + '</strong></div>' +
        '<div class="detail-kv"><span>Status Lokasi</span><strong>' + escapeHtml(item.statusLokasi) + (item.jarakMeter !== '' ? ' (' + window.AppMap.formatMeters(item.jarakMeter) + ')' : '') + '</strong></div>' +
        '<div class="detail-kv" style="grid-column:span 2;"><span>Koordinat GPS</span><strong class="tabular">' + escapeHtml(item.koordinat || '-') + (item.akurasiGps !== '' ? ' (akurasi ±' + item.akurasiGps + ' m)' : '') + '</strong></div>' +
        (item.catatan ? '<div class="detail-kv" style="grid-column:span 2;"><span>Catatan Driver</span><strong>' + escapeHtml(item.catatan) + '</strong></div>' : '') +
        '</div>' +
        '<div id="detail-mini-map" class="map-box mt-3"></div>',
      footerHtml:
        (item.fotoUrl ? '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(item.fotoUrl) + '" target="_blank" rel="noopener">' + icon('external', 'icon-sm') + '<span>Buka Foto Asli</span></a>' : '') +
        (item.linkMaps ? '<a class="btn btn-soft btn-sm" href="' + escapeHtml(item.linkMaps) + '" target="_blank" rel="noopener">' + icon('mapPin', 'icon-sm') + '<span>Google Maps</span></a>' : '') +
        '<button type="button" class="btn btn-primary btn-sm" data-close-modal>Tutup</button>',
      onMount: function () {
        window.AppMap.renderDetailMiniMap('detail-mini-map', item, outlet);
      }
    });
  }

  /* ==========================================================================
   * 9. BOOTSTRAP AWAL APLIKASI
   * ========================================================================== */
  function init() {
    var savedToken = '';
    var savedUser = null;
    try {
      savedToken = window.localStorage.getItem(window.APP_CONFIG.STORAGE_KEY_TOKEN) || '';
      var rawUser = window.localStorage.getItem(window.APP_CONFIG.STORAGE_KEY_USER);
      if (rawUser) savedUser = JSON.parse(rawUser);
    } catch (e) {
      savedToken = '';
      savedUser = null;
    }

    if (savedToken && savedUser && window.APP_CONFIG.getApiUrl()) {
      state.user = savedUser;
      if (savedUser.role === 'ADMIN') {
        state.mode = 'admin';
        renderAdminShell();
      } else {
        state.mode = 'driver';
        renderDriverShell();
      }
    } else {
      renderLogin();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window, document);
