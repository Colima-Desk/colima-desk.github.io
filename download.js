// Download buttons: point them at the newest release on GitHub, for the visitor's system.
//
// - Reads https://api.github.com/repos/manlybeachlabs/colima-desk/releases/latest (no token) and
//   picks the files by name: Colima-Desk-<v>-macOS-Apple-silicon.dmg, -Ubuntu-Debian-x86_64.deb,
//   -Fedora-x86_64.rpm, -Linux-x86_64.AppImage (0.3.1 and earlier: the older names, still matched).
// - Mac visitors get "Download for Mac"; Linux visitors get "Download for Linux" with a small
//   chooser (.deb, .rpm, AppImage); anyone else (Windows, phones) sees both buttons.
// - Any failure leaves the page as it is: the buttons keep their link to the latest release.
// - updates/appcast.xml is the frozen Sparkle feed of the Swift app (0.2.x); this file does not read it.
(function () {
  var API = 'https://api.github.com/repos/manlybeachlabs/colima-desk/releases/latest';
  var DL = 'https://github.com/manlybeachlabs/colima-desk/releases/download/';
  var blocks = document.querySelectorAll('[data-dl]');
  if (!blocks.length) return;

  // Which system is the visitor on? 'mac', 'linux' or 'other'; and a hint for the Linux package.
  function detect() {
    var ua = navigator.userAgent || '';
    var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    var touch = navigator.maxTouchPoints > 1; // iPadOS says "Macintosh"
    if (/iPhone|iPad|iPod|Android|CrOS|Windows/.test(ua)) return { os: 'other' };
    if (/Mac/i.test(plat + ' ' + ua) && !touch) return { os: 'mac' };
    if (/Linux|X11/i.test(plat + ' ' + ua) && !/aarch64|armv|arm64/i.test(ua)) {
      var pkg = /Ubuntu|Debian|Mint|Pop!_OS/i.test(ua) ? 'deb' : /Fedora|Red Hat|CentOS|SUSE/i.test(ua) ? 'rpm' : 'appimage';
      return { os: 'linux', pkg: pkg };
    }
    return { os: 'other' };
  }

  function size(bytes) {
    return bytes ? ' · ' + Math.round(bytes / 1048576) + ' MB' : '';
  }

  function apply(release) {
    var tag = String(release.tag_name || '');
    var v = tag.replace(/^v/, '');
    if (!/^\d+\.\d+\.\d+([.-][0-9A-Za-z.]+)?$/.test(v)) return;

    var byName = {};
    (release.assets || []).forEach(function (a) {
      if (a && a.name && a.browser_download_url && a.browser_download_url.indexOf(DL) === 0) byName[a.name] = a;
    });
    var files = {
      // 0.3.2 and later name the system; 0.3.1 and earlier used the package tools' names.
      mac: byName['Colima-Desk-' + v + '-macOS-Apple-silicon.dmg'] || byName['Colima-Desk-' + v + '.dmg'],
      deb: byName['Colima-Desk-' + v + '-Ubuntu-Debian-x86_64.deb'] || byName['colima-desk_' + v + '_amd64.deb'],
      rpm: byName['Colima-Desk-' + v + '-Fedora-x86_64.rpm'] || byName['colima-desk-' + v + '-1.x86_64.rpm'],
      appimage: byName['Colima-Desk-' + v + '-Linux-x86_64.AppImage'] || byName['Colima-Desk-' + v + '-x86_64.AppImage']
    };
    var me = detect();

    // The version in the install commands.
    Array.prototype.forEach.call(document.querySelectorAll('[data-v]'), function (el) { el.textContent = v; });

    Array.prototype.forEach.call(blocks, function (block) {
      var mac = block.querySelector('[data-dl-mac]');
      var wrap = block.querySelector('[data-dl-linux-wrap]');
      var linux = block.querySelector('[data-dl-linux]');
      var menu = block.querySelector('[data-dl-menu]');
      var note = block.querySelector('[data-dl-note]');

      // The release tag goes with the Umami download event (data-umami-event on the buttons).
      if (files.mac) { mac.href = files.mac.browser_download_url; mac.setAttribute('data-umami-event-version', tag); }

      // Linux: the button opens a small chooser of the three packages that exist in this release.
      var shown = 0;
      Array.prototype.forEach.call(menu.querySelectorAll('[data-asset]'), function (a) {
        var f = files[a.getAttribute('data-asset')];
        if (!f) { a.hidden = true; return; }
        a.href = f.browser_download_url;
        a.setAttribute('data-umami-event-version', tag);
        a.querySelector('span').textContent += size(f.size);
        if (a.getAttribute('data-asset') === me.pkg) a.className = 'rec';
        shown++;
      });
      if (shown) {
        linux.setAttribute('role', 'button');
        var close = function () { menu.hidden = true; linux.setAttribute('aria-expanded', 'false'); };
        linux.addEventListener('click', function (e) {
          e.preventDefault();
          menu.hidden = !menu.hidden;
          linux.setAttribute('aria-expanded', String(!menu.hidden));
        });
        document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && !menu.hidden) { close(); linux.focus(); }
        });
        menu.addEventListener('click', close);
      }

      // The main button follows the system; the other one stays one link away.
      var other = null;
      if (me.os === 'mac') {
        wrap.hidden = true;
        other = { text: 'Looking for Linux?', href: '#install' };
        note.textContent = 'Version ' + v + ' · macOS 14 or later on Apple silicon · ';
      } else if (me.os === 'linux') {
        mac.hidden = true;
        other = { text: 'Looking for the Mac app?', href: files.mac ? files.mac.browser_download_url : mac.href };
        note.textContent = 'Version ' + v + ' · Ubuntu 22.04+, Debian 12+, Fedora 38+ and others, x86_64 · ';
      } else {
        note.textContent = 'Version ' + v + ' · Windows is not supported yet.';
      }
      if (other) {
        var a = document.createElement('a');
        a.href = other.href;
        a.textContent = other.text;
        note.appendChild(a);
      }
    });
  }

  function load() {
    try {
      var cached = sessionStorage.getItem('colima-desk-latest');
      if (cached) return Promise.resolve(JSON.parse(cached));
    } catch (e) {}
    return fetch(API, { headers: { Accept: 'application/vnd.github+json' } }).then(function (res) {
      if (!res.ok) throw new Error('github ' + res.status);
      return res.json();
    }).then(function (release) {
      // Keep only what is used, so the cache stays small.
      var slim = {
        tag_name: release.tag_name,
        assets: (release.assets || []).map(function (a) {
          return { name: a.name, size: a.size, browser_download_url: a.browser_download_url };
        })
      };
      try { sessionStorage.setItem('colima-desk-latest', JSON.stringify(slim)); } catch (e) {}
      return slim;
    });
  }

  load().then(apply).catch(function () {});
})();
