/**
 * Modul Kamera Live Viewfinder + Watermark Otomatis J&T Cargo
 * - Menggunakan getUserMedia (kamera langsung depan/belakang).
 * - Kompresi JPEG (max width 960px, quality 0.78) agar ringan di jaringan lapangan.
 * - Fallback otomatis ke kamera bawaan HP (<input capture="user">) bila getUserMedia ditolak.
 */
(function (window) {
  'use strict';

  var activeStream = null;
  var currentFacing = 'user'; // 'user' (depan) atau 'environment' (belakang)

  function stopStream() {
    if (activeStream) {
      try {
        var tracks = activeStream.getTracks();
        for (var i = 0; i < tracks.length; i++) {
          tracks[i].stop();
        }
      } catch (e) {
        // abaikan
      }
      activeStream = null;
    }
  }

  function isLiveSupported() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }

  function startStream(videoEl, facingMode) {
    stopStream();
    currentFacing = facingMode || currentFacing || 'user';

    if (!isLiveSupported()) {
      return Promise.reject(new Error('Browser tidak mendukung kamera live. Gunakan tombol Kamera HP.'));
    }

    var constraints = {
      video: {
        facingMode: { ideal: currentFacing },
        width: { ideal: 1280 },
        height: { ideal: 960 }
      },
      audio: false
    };

    return navigator.mediaDevices.getUserMedia(constraints)
      .then(function (stream) {
        activeStream = stream;
        if (videoEl) {
          videoEl.srcObject = stream;
          if (currentFacing === 'user') {
            videoEl.classList.add('mirrored');
          } else {
            videoEl.classList.remove('mirrored');
          }
          var p = videoEl.play();
          if (p && typeof p.catch === 'function') {
            p.catch(function () {});
          }
        }
        return { stream: stream, facingMode: currentFacing };
      })
      .catch(function (err) {
        var msg = 'Kamera live tidak dapat dibuka. Pastikan izin kamera aktif atau gunakan tombol Kamera HP.';
        if (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) {
          msg = 'Izin kamera ditolak oleh browser. Izinkan akses kamera atau gunakan tombol Kamera HP.';
        } else if (err && err.name === 'NotFoundError') {
          msg = 'Perangkat kamera tidak ditemukan.';
        }
        throw new Error(msg);
      });
  }

  function switchCamera(videoEl) {
    var nextFacing = currentFacing === 'user' ? 'environment' : 'user';
    return startStream(videoEl, nextFacing);
  }

  function getFacingMode() {
    return currentFacing;
  }

  /**
   * Mengambil frame dari <video> atau <img>/Image lalu menempelkan watermark resmi.
   * Mengembalikan Data URL JPEG terkompresi.
   */
  function captureWithWatermark(sourceEl, meta, mirrorHorizontal) {
    var srcW = sourceEl.videoWidth || sourceEl.naturalWidth || sourceEl.width || 800;
    var srcH = sourceEl.videoHeight || sourceEl.naturalHeight || sourceEl.height || 600;

    var maxW = 960;
    var scale = srcW > maxW ? (maxW / srcW) : 1;
    var outW = Math.round(srcW * scale);
    var outH = Math.round(srcH * scale);

    var canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    var ctx = canvas.getContext('2d');

    ctx.save();
    if (mirrorHorizontal) {
      ctx.translate(outW, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(sourceEl, 0, 0, outW, outH);
    ctx.restore();

    drawWatermark(ctx, outW, outH, meta || {});

    return canvas.toDataURL('image/jpeg', 0.78);
  }

  /**
   * Memproses File dari input kamera bawaan HP (fallback) lalu beri watermark.
   */
  function processFileWithWatermark(file, meta) {
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error('File foto tidak ditemukan.'));
        return;
      }
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          try {
            var dataUrl = captureWithWatermark(img, meta, false);
            resolve(dataUrl);
          } catch (e) {
            reject(e);
          }
        };
        img.onerror = function () {
          reject(new Error('Gagal membaca gambar dari kamera.'));
        };
        img.src = ev.target.result;
      };
      reader.onerror = function () {
        reject(new Error('Gagal membuka file foto.'));
      };
      reader.readAsDataURL(file);
    });
  }

  function drawWatermark(ctx, w, h, meta) {
    var pad = Math.max(14, Math.round(w * 0.025));
    var fontBase = Math.max(12, Math.round(w * 0.02));
    var bandH = Math.round(fontBase * 7.1 + pad * 1.4);

    // Strip gradien hijau-gelap di bawah foto agar watermark selalu terbaca tajam
    var grad = ctx.createLinearGradient(0, h - bandH - 30, 0, h);
    grad.addColorStop(0, 'rgba(6, 40, 24, 0)');
    grad.addColorStop(0.28, 'rgba(6, 40, 24, 0.72)');
    grad.addColorStop(1, 'rgba(6, 40, 24, 0.92)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, h - bandH - 30, w, bandH + 30);

    // Aksen garis vertikal emerald di kiri blok info
    ctx.fillStyle = '#22C55E';
    ctx.fillRect(pad, h - bandH + 4, 4, bandH - pad * 0.95);

    var textX = pad + 14;
    var y = h - bandH + 4 + fontBase;

    // Header brand & waktu
    ctx.fillStyle = '#86EFAC';
    ctx.font = '700 ' + Math.round(fontBase * 0.92) + 'px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('J&T CARGO  •  ABSENSI DRIVER', textX, y);

    var dateTimeStr = (meta.timestamp || formatNowWib()) + ' WIB';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 ' + Math.round(fontBase * 1.05) + 'px "Plus Jakarta Sans", Arial, sans-serif';
    y += fontBase * 1.38;
    ctx.fillText(dateTimeStr, textX, y);

    // Nama Driver & ID
    ctx.fillStyle = '#F0FDF4';
    ctx.font = '700 ' + Math.round(fontBase * 1.0) + 'px "Plus Jakarta Sans", Arial, sans-serif';
    y += fontBase * 1.32;
    ctx.fillText((meta.namaDriver || '-') + ' (' + (meta.userId || '-') + ')', textX, y);

    // Outlet, Jenis & Armada
    ctx.fillStyle = 'rgba(255, 255, 255, 0.90)';
    ctx.font = '500 ' + Math.round(fontBase * 0.88) + 'px "Plus Jakarta Sans", Arial, sans-serif';
    y += fontBase * 1.25;
    ctx.fillText(
      (meta.kodeOutlet || '-') + '  |  ' + (meta.jenisAbsensi || '-') + '  |  ' + (meta.platNomor || '-'),
      textX,
      y
    );

    // GPS & Status Lokasi
    var gpsLine = 'GPS: ' + (meta.koordinat || '-') + (meta.statusLokasi ? '  [' + meta.statusLokasi + ']' : '');
    ctx.fillStyle = 'rgba(220, 252, 231, 0.92)';
    ctx.font = '500 ' + Math.round(fontBase * 0.84) + 'px "Plus Jakarta Sans", Arial, sans-serif';
    y += fontBase * 1.22;
    ctx.fillText(gpsLine, textX, y);

    // Badge kecil di kanan atas
    var badgeText = 'VERIFIED LIVE';
    ctx.font = '700 ' + Math.round(fontBase * 0.72) + 'px "Plus Jakarta Sans", Arial, sans-serif';
    var tw = ctx.measureText(badgeText).width;
    var bx = w - tw - pad - 18;
    var by = pad;
    ctx.fillStyle = 'rgba(13, 138, 78, 0.88)';
    roundRect(ctx, bx, by, tw + 18, Math.round(fontBase * 1.45), 999);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(badgeText, bx + 9, by + Math.round(fontBase * 1.02));
  }

  function roundRect(ctx, x, y, width, height, radius) {
    var r = Math.min(radius, height / 2, width / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function formatNowWib() {
    try {
      var d = new Date();
      var parts = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).formatToParts(d);
      var map = {};
      for (var i = 0; i < parts.length; i++) {
        map[parts[i].type] = parts[i].value;
      }
      return map.day + '/' + map.month + '/' + map.year + ' ' + map.hour + ':' + map.minute + ':' + map.second;
    } catch (e) {
      return new Date().toLocaleString('id-ID');
    }
  }

  function cropSquareAvatar(file, targetSize) {
    var size = targetSize || 400;
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error('Pilih file gambar terlebih dahulu.'));
        return;
      }
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          try {
            var sw = img.naturalWidth || img.width;
            var sh = img.naturalHeight || img.height;
            var side = Math.min(sw, sh);
            var sx = Math.round((sw - side) / 2);
            var sy = Math.round((sh - side) / 2);
            var canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            var ctx = canvas.getContext('2d');
            ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
            resolve(canvas.toDataURL('image/jpeg', 0.82));
          } catch (e) {
            reject(e);
          }
        };
        img.onerror = function () {
          reject(new Error('File bukan gambar yang valid.'));
        };
        img.src = ev.target.result;
      };
      reader.onerror = function () {
        reject(new Error('Gagal membaca file gambar.'));
      };
      reader.readAsDataURL(file);
    });
  }

  window.AppCamera = {
    isLiveSupported: isLiveSupported,
    startStream: startStream,
    switchCamera: switchCamera,
    stopStream: stopStream,
    getFacingMode: getFacingMode,
    captureWithWatermark: captureWithWatermark,
    processFileWithWatermark: processFileWithWatermark,
    cropSquareAvatar: cropSquareAvatar
  };
})(window);
