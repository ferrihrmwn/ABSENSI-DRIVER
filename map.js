/**
 * Modul GPS Geolocation, Haversine Distance & Leaflet Interactive Maps
 */
(function (window) {
  'use strict';

  var TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  var TILE_ATTR = '&copy; OpenStreetMap';
  var DEFAULT_CENTER = [-7.82898, 112.05333]; // Pusat visual Kediri (hanya fallback tampilan peta)

  var instances = Object.create(null);

  function haversineMeters(lat1, lon1, lat2, lon2) {
    var R = 6371000;
    var toRad = function (deg) { return (deg * Math.PI) / 180; };
    var dLat = toRad(lat2 - lat1);
    var dLon = toRad(lon2 - lon1);
    var a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function formatMeters(m) {
    if (m === '' || m === null || m === undefined || isNaN(Number(m))) return '-';
    var n = Math.round(Number(m));
    if (n >= 1000) {
      return (n / 1000).toFixed(2) + ' km';
    }
    return n + ' m';
  }

  function destroyMap(key) {
    if (instances[key] && instances[key].map) {
      try {
        instances[key].map.remove();
      } catch (e) {
        // abaikan
      }
    }
    delete instances[key];
  }

  function ensureLeaflet() {
    return typeof window.L !== 'undefined';
  }

  function getCurrentPosition(options) {
    var opts = options || {};
    return new Promise(function (resolve, reject) {
      if (!navigator.geolocation) {
        reject(new Error('Browser Anda tidak mendukung GPS Geolocation.'));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy ? Math.round(pos.coords.accuracy) : null
          });
        },
        function (err) {
          var msg = 'Gagal mengambil lokasi GPS.';
          if (err && err.code === 1) {
            msg = 'Izin lokasi ditolak. Aktifkan izin GPS pada browser lalu coba lagi.';
          } else if (err && err.code === 2) {
            msg = 'Sinyal GPS tidak tersedia. Pastikan GPS/Lokasi HP aktif.';
          } else if (err && err.code === 3) {
            msg = 'Waktu tunggu GPS habis. Coba pindah ke area terbuka lalu tekan Perbarui GPS.';
          }
          reject(new Error(msg));
        },
        {
          enableHighAccuracy: true,
          timeout: opts.timeout || 15000,
          maximumAge: 0
        }
      );
    });
  }

  function renderDriverMap(containerId, driverPos, outlet) {
    if (!ensureLeaflet()) return;
    var el = document.getElementById(containerId);
    if (!el) return;

    destroyMap('driver');

    var hasDriver = driverPos && isFinite(driverPos.latitude) && isFinite(driverPos.longitude);
    var hasOutlet = outlet && outlet.latitude !== null && outlet.longitude !== null && isFinite(outlet.latitude);
    var center = hasDriver
      ? [driverPos.latitude, driverPos.longitude]
      : (hasOutlet ? [outlet.latitude, outlet.longitude] : DEFAULT_CENTER);

    var map = window.L.map(el, { zoomControl: true }).setView(center, 16);
    window.L.tileLayer(TILE_URL, { attribution: TILE_ATTR, maxZoom: 19 }).addTo(map);

    var bounds = [];

    if (hasOutlet) {
      var rad = outlet.radiusMeter > 0 ? outlet.radiusMeter : 250;
      window.L.circle([outlet.latitude, outlet.longitude], {
        radius: rad,
        color: '#0D8A4E',
        fillColor: '#0D8A4E',
        fillOpacity: 0.14,
        weight: 2
      }).addTo(map).bindPopup(
        '<strong>' + escapeTxt(outlet.kode) + '</strong><br>' +
        escapeTxt(outlet.nama) + '<br>Radius: ' + rad + ' m'
      );
      window.L.circleMarker([outlet.latitude, outlet.longitude], {
        radius: 6,
        color: '#FFFFFF',
        fillColor: '#064E2C',
        fillOpacity: 1,
        weight: 2
      }).addTo(map);
      bounds.push([outlet.latitude, outlet.longitude]);
    }

    if (hasDriver) {
      var pinColor = '#0D8A4E';
      if (hasOutlet) {
        var dist = haversineMeters(driverPos.latitude, driverPos.longitude, outlet.latitude, outlet.longitude);
        var limit = outlet.radiusMeter > 0 ? outlet.radiusMeter : 250;
        if (dist > limit) pinColor = '#D97706';
      }
      window.L.circleMarker([driverPos.latitude, driverPos.longitude], {
        radius: 9,
        color: '#FFFFFF',
        fillColor: pinColor,
        fillOpacity: 1,
        weight: 3
      }).addTo(map).bindPopup('<strong>Posisi Anda Saat Ini</strong>').openPopup();

      if (driverPos.accuracy && driverPos.accuracy <= 500) {
        window.L.circle([driverPos.latitude, driverPos.longitude], {
          radius: driverPos.accuracy,
          color: '#2563EB',
          fillColor: '#3B82F6',
          fillOpacity: 0.08,
          weight: 1,
          dashArray: '4 4'
        }).addTo(map);
      }
      bounds.push([driverPos.latitude, driverPos.longitude]);
    }

    if (bounds.length >= 2) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 17 });
    } else if (bounds.length === 1) {
      map.setView(bounds[0], 16);
    }

    setTimeout(function () { map.invalidateSize(); }, 180);
    instances['driver'] = { map: map };
  }

  function renderAdminOverviewMap(containerId, points, outlets, onSelectPoint) {
    if (!ensureLeaflet()) return;
    var el = document.getElementById(containerId);
    if (!el) return;

    destroyMap('admin');

    var map = window.L.map(el, { zoomControl: true }).setView(DEFAULT_CENTER, 13);
    window.L.tileLayer(TILE_URL, { attribution: TILE_ATTR, maxZoom: 19 }).addTo(map);

    var bounds = [];

    if (Array.isArray(outlets)) {
      outlets.forEach(function (o) {
        if (o.latitude !== null && o.longitude !== null && isFinite(o.latitude)) {
          var rad = o.radiusMeter > 0 ? o.radiusMeter : 250;
          window.L.circle([o.latitude, o.longitude], {
            radius: rad,
            color: '#0D8A4E',
            fillColor: '#0D8A4E',
            fillOpacity: 0.12,
            weight: 2
          }).addTo(map).bindPopup(
            '<strong>Outlet ' + escapeTxt(o.kode) + '</strong><br>' +
            escapeTxt(o.nama) + '<br>Radius: ' + rad + ' m'
          );
          bounds.push([o.latitude, o.longitude]);
        }
      });
    }

    if (Array.isArray(points)) {
      points.forEach(function (pt) {
        if (pt.latitude === null || pt.longitude === null || !isFinite(pt.latitude)) return;
        var color = '#0D8A4E';
        if (pt.statusKetepatan === 'Terlambat') color = '#DC2626';
        else if (pt.statusLokasi === 'Di Luar Radius') color = '#D97706';

        var marker = window.L.circleMarker([pt.latitude, pt.longitude], {
          radius: 7,
          color: '#FFFFFF',
          fillColor: color,
          fillOpacity: 0.92,
          weight: 2
        }).addTo(map);

        var popupHtml =
          '<div style="font-family:inherit;font-size:12px;line-height:1.4;">' +
          '<strong>' + escapeTxt(pt.namaDriver) + '</strong><br>' +
          '<span>' + escapeTxt(pt.kodeOutlet) + ' • ' + escapeTxt(pt.jam) + '</span><br>' +
          '<span>' + escapeTxt(pt.jenisAbsensi) + '</span><br>' +
          '<span>Status: ' + escapeTxt(pt.statusKetepatan) +
          (pt.menitTerlambat > 0 ? ' (+' + pt.menitTerlambat + ' mnt)' : '') + '</span>' +
          '</div>';
        marker.bindPopup(popupHtml);

        if (typeof onSelectPoint === 'function') {
          marker.on('click', function () {
            onSelectPoint(pt);
          });
        }
        bounds.push([pt.latitude, pt.longitude]);
      });
    }

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 16 });
    }

    setTimeout(function () { map.invalidateSize(); }, 200);
    instances['admin'] = { map: map };
  }

  function renderDetailMiniMap(containerId, item, outlet) {
    if (!ensureLeaflet()) return;
    var el = document.getElementById(containerId);
    if (!el) return;

    destroyMap('detail');

    if (item.latitude === null || item.longitude === null || !isFinite(item.latitude)) {
      el.innerHTML = '<div class="empty-state">Koordinat GPS tidak tersedia.</div>';
      return;
    }

    var map = window.L.map(el, { zoomControl: true }).setView([item.latitude, item.longitude], 16);
    window.L.tileLayer(TILE_URL, { attribution: TILE_ATTR, maxZoom: 19 }).addTo(map);

    var bounds = [[item.latitude, item.longitude]];

    if (outlet && outlet.latitude !== null && outlet.longitude !== null) {
      window.L.circle([outlet.latitude, outlet.longitude], {
        radius: outlet.radiusMeter > 0 ? outlet.radiusMeter : 250,
        color: '#0D8A4E',
        fillColor: '#0D8A4E',
        fillOpacity: 0.14,
        weight: 2
      }).addTo(map).bindPopup('Titik Outlet ' + escapeTxt(outlet.kode));
      bounds.push([outlet.latitude, outlet.longitude]);
    }

    var pinColor = item.statusLokasi === 'Di Luar Radius' ? '#D97706' : '#0D8A4E';
    window.L.circleMarker([item.latitude, item.longitude], {
      radius: 9,
      color: '#FFFFFF',
      fillColor: pinColor,
      fillOpacity: 1,
      weight: 3
    }).addTo(map).bindPopup('<strong>Lokasi Absen</strong><br>' + escapeTxt(item.koordinat)).openPopup();

    if (bounds.length >= 2) {
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 17 });
    }
    setTimeout(function () { map.invalidateSize(); }, 220);
    instances['detail'] = { map: map };
  }

  function renderOutletPickerMap(containerId, lat, lng, radius, onPick) {
    if (!ensureLeaflet()) return;
    var el = document.getElementById(containerId);
    if (!el) return;

    destroyMap('picker');

    var hasCoords = lat !== null && lng !== null && isFinite(lat) && isFinite(lng);
    var startCenter = hasCoords ? [lat, lng] : DEFAULT_CENTER;

    var map = window.L.map(el, { zoomControl: true }).setView(startCenter, hasCoords ? 16 : 13);
    window.L.tileLayer(TILE_URL, { attribution: TILE_ATTR, maxZoom: 19 }).addTo(map);

    var marker = null;
    var circle = null;

    function updateVisual(newLat, newLng, newRad) {
      if (marker) marker.setLatLng([newLat, newLng]);
      else {
        marker = window.L.marker([newLat, newLng], { draggable: true }).addTo(map);
        marker.on('dragend', function () {
          var p = marker.getLatLng();
          updateVisual(p.lat, p.lng, newRad);
          if (typeof onPick === 'function') onPick(p.lat, p.lng);
        });
      }
      if (circle) {
        circle.setLatLng([newLat, newLng]);
        circle.setRadius(newRad);
      } else {
        circle = window.L.circle([newLat, newLng], {
          radius: newRad,
          color: '#0D8A4E',
          fillColor: '#0D8A4E',
          fillOpacity: 0.14,
          weight: 2
        }).addTo(map);
      }
    }

    if (hasCoords) {
      updateVisual(lat, lng, radius > 0 ? radius : 250);
    }

    map.on('click', function (ev) {
      var rInput = document.getElementById('outlet-radius-input');
      var rVal = rInput ? (parseInt(rInput.value, 10) || 250) : 250;
      updateVisual(ev.latlng.lat, ev.latlng.lng, rVal);
      if (typeof onPick === 'function') onPick(ev.latlng.lat, ev.latlng.lng);
    });

    setTimeout(function () { map.invalidateSize(); }, 220);
    instances['picker'] = {
      map: map,
      setPoint: function (newLat, newLng, newRad) {
        updateVisual(newLat, newLng, newRad > 0 ? newRad : 250);
        map.setView([newLat, newLng], 16);
      },
      setRadius: function (newRad) {
        if (circle) circle.setRadius(newRad > 0 ? newRad : 250);
      }
    };
  }

  function updatePickerPoint(lat, lng, radius) {
    if (instances['picker'] && instances['picker'].setPoint) {
      instances['picker'].setPoint(lat, lng, radius);
    }
  }

  function updatePickerRadius(radius) {
    if (instances['picker'] && instances['picker'].setRadius) {
      instances['picker'].setRadius(radius);
    }
  }

  function escapeTxt(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  window.AppMap = {
    haversineMeters: haversineMeters,
    formatMeters: formatMeters,
    getCurrentPosition: getCurrentPosition,
    renderDriverMap: renderDriverMap,
    renderAdminOverviewMap: renderAdminOverviewMap,
    renderDetailMiniMap: renderDetailMiniMap,
    renderOutletPickerMap: renderOutletPickerMap,
    updatePickerPoint: updatePickerPoint,
    updatePickerRadius: updatePickerRadius,
    destroyMap: destroyMap
  };
})(window);
