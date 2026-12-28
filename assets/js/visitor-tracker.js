/* ----------------------------------------------------
   OWNER-ONLY HIDDEN BOX (ONLY ACCEPTS "DrAg0n")
   VISITOR TRACKING SHEET & SITE BAN SYSTEM
   ---------------------------------------------------- */
(function() {
  const OWNER_SECRET_NAME = 'DrAg0n'; // Exact case-sensitive match only
  const VISITORS_STORAGE_KEY = 'drag0n_visitors_log';
  const BANS_STORAGE_KEY = 'drag0n_site_bans';
  const VISITOR_ID_KEY = 'drag0n_visitor_id';

  let hiddenBoxUnlocked = false;
  let typedBuffer = '';
  let cachedVisitors = {};
  let cachedBans = {};

  function isOwner() {
    return localStorage.getItem('drag0n_owner') === 'true';
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function getOrCreateVisitorId() {
    let vid = localStorage.getItem(VISITOR_ID_KEY);
    if (!vid) {
      vid = 'v_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
      localStorage.setItem(VISITOR_ID_KEY, vid);
    }
    return vid;
  }

  function getSafeKey(raw) {
    return String(raw || 'anon').toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  }

  function getDeviceLabel() {
    const ua = (navigator && navigator.userAgent) || 'Unknown';
    if (/mobile|android|iphone|ipad/i.test(ua)) return 'Mobile';
    if (/macintosh|mac os/i.test(ua)) return 'Mac';
    if (/windows/i.test(ua)) return 'Windows';
    if (/linux/i.test(ua)) return 'Linux';
    return 'Browser';
  }

  function getCurrentPageName() {
    const path = (window.location && window.location.pathname) || '/index.html';
    const parts = path.split('/').filter(Boolean);
    return parts.length > 0 ? parts[parts.length - 1] : 'index.html';
  }

  function loadLocalVisitors() {
    try {
      return JSON.parse(localStorage.getItem(VISITORS_STORAGE_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function saveLocalVisitors(map) {
    localStorage.setItem(VISITORS_STORAGE_KEY, JSON.stringify(map));
  }

  function loadLocalBans() {
    try {
      return JSON.parse(localStorage.getItem(BANS_STORAGE_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function saveLocalBans(map) {
    localStorage.setItem(BANS_STORAGE_KEY, JSON.stringify(map));
  }

  function getFirebaseDb() {
    try {
      if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0) {
        return firebase.database();
      }
    } catch (e) {}
    return null;
  }

  function recordCurrentVisit() {
    const visitorId = getOrCreateVisitorId();
    const username = localStorage.getItem('drag0n_user') || '';
    const avatar = localStorage.getItem('drag0n_avatar') || '👤';
    const ownerFlag = isOwner();
    const key = username ? 'u_' + getSafeKey(username) : visitorId;
    const now = Date.now();
    const page = getCurrentPageName();
    const device = getDeviceLabel();

    const localMap = loadLocalVisitors();
    const existing = localMap[key] || {
      key: key,
      visitorId: visitorId,
      username: username || 'Guest (' + visitorId.slice(-5).toUpperCase() + ')',
      avatar: avatar,
      isOwner: ownerFlag,
      device: device,
      firstVisit: now,
      lastVisit: now,
      visitCount: 0,
      lastPage: page,
      pagesVisited: []
    };

    existing.username = username || existing.username;
    existing.avatar = avatar || existing.avatar;
    existing.isOwner = existing.isOwner || ownerFlag;
    existing.device = device;
    existing.lastVisit = now;
    existing.lastPage = page;

    const visitFlagKey = 'drag0n_tracked_' + page;
    if (!sessionStorage.getItem(visitFlagKey)) {
      existing.visitCount = (existing.visitCount || 0) + 1;
      sessionStorage.setItem(visitFlagKey, '1');
    }

    const pages = Array.isArray(existing.pagesVisited) ? existing.pagesVisited : [];
    if (!pages.includes(page)) pages.push(page);
    existing.pagesVisited = pages.slice(-12);

    localMap[key] = existing;
    saveLocalVisitors(localMap);

    const db = getFirebaseDb();
    if (db) {
      try {
        db.ref('analytics/visitors/' + key).set(existing);
      } catch (e) {}
    }

    return existing;
  }

  function getBanRecordForCurrentUser(bansMap) {
    const bans = bansMap || loadLocalBans();
    const visitorId = getOrCreateVisitorId();
    const username = localStorage.getItem('drag0n_user') || '';
    const userKey = username ? 'u_' + getSafeKey(username) : null;
    const now = Date.now();

    const candidates = [visitorId];
    if (userKey) candidates.push(userKey);

    for (const k of candidates) {
      const b = bans[k];
      if (!b || !b.banned) continue;
      if (b.expiresAt && now >= b.expiresAt) {
        delete bans[k];
        saveLocalBans(bans);
        const db = getFirebaseDb();
        if (db) db.ref('bans/' + k).remove();
        continue;
      }
      return b;
    }
    return null;
  }

  function renderSiteBanOverlay(ban) {
    if (isOwner()) return;
    if (!document.body) return;
    if (document.getElementById('dragon-owner-ban-overlay')) return;

    const expiryText = ban.expiresAt
      ? 'Ban expires on: ' + new Date(ban.expiresAt).toLocaleString()
      : 'Ban duration: Permanent';

    const overlay = document.createElement('div');
    overlay.id = 'dragon-owner-ban-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999999;background:#07090f;display:flex;align-items:center;justify-content:center;padding:2rem;text-align:center;color:#f8fafc;';
    overlay.innerHTML = `
      <div style="max-width:520px;width:100%;background:rgba(18,24,38,0.95);border:2px solid #ef4444;border-radius:24px;padding:2.5rem 2rem;box-shadow:0 25px 60px rgba(239,68,68,0.35);">
        <div style="font-size:3.2rem;margin-bottom:0.8rem;">⛔</div>
        <h1 style="font-size:2rem;color:#f87171;margin-bottom:0.6rem;">Access Banned</h1>
        <p style="color:#cbd5e1;font-size:1rem;line-height:1.6;margin-bottom:1.2rem;">
          The site owner has banned your account/device from accessing <strong>DrAg0n</strong>.
        </p>
        <div style="background:rgba(0,0,0,0.45);border:1px solid rgba(239,68,68,0.35);border-radius:14px;padding:1rem;margin-bottom:1rem;font-size:0.9rem;">
          <div style="color:#fca5a5;font-weight:700;margin-bottom:4px;">Reason: ${esc(ban.reason || 'Banned by site owner')}</div>
          <div style="color:#94a3b8;font-size:0.82rem;">${esc(expiryText)}</div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
  }

  function checkAndEnforceBan() {
    if (isOwner()) return false;
    const localBan = getBanRecordForCurrentUser();
    if (localBan) {
      renderSiteBanOverlay(localBan);
      return true;
    }

    const db = getFirebaseDb();
    if (db) {
      try {
        db.ref('bans').once('value').then(snap => {
          const remoteBans = snap.val() || {};
          const merged = Object.assign({}, loadLocalBans(), remoteBans);
          saveLocalBans(merged);
          const active = getBanRecordForCurrentUser(merged);
          if (active) renderSiteBanOverlay(active);
        }).catch(() => {});
      } catch (e) {}
    }
    return false;
  }

  function banVisitor(key, username, reason, days) {
    if (!isOwner() && !hiddenBoxUnlocked) {
      alert('Access Denied. Enter exact owner name DrAg0n.');
      return false;
    }
    if (!key) return false;

    const now = Date.now();
    const numericDays = days ? parseInt(days, 10) : 0;
    const banRecord = {
      key: key,
      username: username || key,
      banned: true,
      reason: (reason || 'Banned by owner').trim(),
      bannedAt: now,
      expiresAt: numericDays > 0 ? now + numericDays * 24 * 60 * 60 * 1000 : null
    };

    const bans = loadLocalBans();
    bans[key] = banRecord;
    saveLocalBans(bans);

    const db = getFirebaseDb();
    if (db) {
      try {
        db.ref('bans/' + key).set(banRecord);
      } catch (e) {}
    }

    return true;
  }

  function unbanVisitor(key) {
    if (!isOwner() && !hiddenBoxUnlocked) {
      alert('Access Denied. Enter exact owner name DrAg0n.');
      return false;
    }
    const bans = loadLocalBans();
    delete bans[key];
    saveLocalBans(bans);

    const db = getFirebaseDb();
    if (db) {
      try {
        db.ref('bans/' + key).remove();
      } catch (e) {}
    }
    return true;
  }

  // ----------------------------------------------------
  // HIDDEN OWNER BOX (POP-UP OVERLAY — ONLY "DrAg0n")
  // ----------------------------------------------------
  function closeHiddenOwnerBox() {
    const el = document.getElementById('dragon-hidden-owner-box');
    if (el) el.remove();
  }

  function refreshHiddenSheetData() {
    cachedVisitors = loadLocalVisitors();
    cachedBans = loadLocalBans();
    renderHiddenSheetTable();

    const db = getFirebaseDb();
    if (db) {
      Promise.all([
        db.ref('analytics/visitors').once('value'),
        db.ref('bans').once('value')
      ]).then(([vSnap, bSnap]) => {
        cachedVisitors = Object.assign({}, cachedVisitors, vSnap.val() || {});
        cachedBans = Object.assign({}, cachedBans, bSnap.val() || {});
        saveLocalVisitors(cachedVisitors);
        saveLocalBans(cachedBans);
        renderHiddenSheetTable();
      }).catch(() => {});
    }
  }

  function renderHiddenSheetTable() {
    const tbody = document.getElementById('dhb-visitor-tbody');
    if (!tbody) return;

    const searchEl = document.getElementById('dhb-search');
    const query = (searchEl ? searchEl.value : '').toLowerCase().trim();
    const rows = Object.values(cachedVisitors).sort((a, b) => (b.lastVisit || 0) - (a.lastVisit || 0));
    const now = Date.now();

    let totalVisits = 0;
    let totalBanned = 0;
    rows.forEach(r => {
      totalVisits += (r.visitCount || 0);
      const b = cachedBans[r.key];
      if (b && b.banned && (!b.expiresAt || b.expiresAt > now)) totalBanned++;
    });

    const tv = document.getElementById('dhb-stat-visitors');
    const tp = document.getElementById('dhb-stat-visits');
    const tb = document.getElementById('dhb-stat-banned');
    if (tv) tv.textContent = rows.length;
    if (tp) tp.textContent = totalVisits;
    if (tb) tb.textContent = totalBanned;

    const holEl = document.getElementById('dhb-holiday-stat');
    if (holEl && window.DragonHolidays) {
      const h = window.DragonHolidays.getActiveHoliday();
      holEl.textContent = h ? `${h.name} (-20%)` : 'Inactive';
      holEl.style.color = h ? '#4ade80' : '#94a3b8';
    }

    const filtered = rows.filter(r => {
      if (!query) return true;
      return (r.username || '').toLowerCase().includes(query) ||
             (r.device || '').toLowerCase().includes(query) ||
             (r.lastPage || '').toLowerCase().includes(query) ||
             (r.key || '').toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:1.4rem;">No visitors found.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(v => {
      const b = cachedBans[v.key];
      const isBanned = b && b.banned && (!b.expiresAt || b.expiresAt > now);
      const statusHtml = v.isOwner
        ? `<span style="color:#fbbf24;font-weight:800;font-size:0.75rem;">OWNER</span>`
        : (isBanned
            ? `<span style="color:#f87171;font-weight:800;font-size:0.75rem;">BANNED${b.expiresAt ? ' (' + Math.ceil((b.expiresAt - now) / 86400000) + 'd)' : ''}</span>`
            : `<span style="color:#34d399;font-weight:800;font-size:0.75rem;">ACTIVE</span>`);

      const actionHtml = v.isOwner
        ? `<span style="color:#64748b;font-size:0.75rem;">Protected</span>`
        : (isBanned
            ? `<button onclick="window.DragonTracker._boxUnban('${esc(v.key)}','${esc(v.username)}')" style="padding:4px 10px;border-radius:8px;background:rgba(52,211,153,0.2);border:1px solid #34d399;color:#34d399;font-weight:800;font-size:0.74rem;cursor:pointer;">Unban</button>`
            : `<button onclick="window.DragonTracker._boxBan('${esc(v.key)}','${esc(v.username)}')" style="padding:4px 10px;border-radius:8px;background:rgba(239,68,68,0.2);border:1px solid #ef4444;color:#f87171;font-weight:800;font-size:0.74rem;cursor:pointer;">Ban</button>`);

      return `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
          <td style="padding:9px 10px;">
            <div style="font-weight:700;color:#fff;font-size:0.84rem;">${esc(v.username)}</div>
            <div style="font-size:0.7rem;color:#64748b;font-family:monospace;">${esc(v.key)}</div>
          </td>
          <td style="padding:9px 10px;color:#cbd5e1;font-size:0.8rem;">${esc(v.device || 'Browser')}</td>
          <td style="padding:9px 10px;color:#38bdf8;font-weight:700;font-size:0.82rem;">${v.visitCount || 1}</td>
          <td style="padding:9px 10px;color:#cbd5e1;font-size:0.76rem;">${v.lastVisit ? new Date(v.lastVisit).toLocaleString() : '-'}<br><span style="color:#64748b;">${esc(v.lastPage || '')}</span></td>
          <td style="padding:9px 10px;">${statusHtml}</td>
          <td style="padding:9px 10px;">${actionHtml}</td>
        </tr>
      `;
    }).join('');
  }

  function openHiddenOwnerBox(autoUnlocked) {
    if (!document.body) return;
    closeHiddenOwnerBox();

    if (autoUnlocked) {
      hiddenBoxUnlocked = true;
      localStorage.setItem('drag0n_owner', 'true');
    }

    const overlay = document.createElement('div');
    overlay.id = 'dragon-hidden-owner-box';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999990;background:rgba(5,7,13,0.82);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;padding:1rem;';

    if (!hiddenBoxUnlocked) {
      overlay.innerHTML = `
        <div style="width:100%;max-width:400px;background:rgba(15,23,42,0.96);border:1px solid rgba(56,189,248,0.45);border-radius:20px;padding:1.8rem;box-shadow:0 20px 60px rgba(0,0,0,0.65);text-align:center;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.8rem;">
            <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.1em;color:#38bdf8;">HIDDEN OWNER BOX</span>
            <button onclick="window.DragonTracker.closeHiddenOwnerBox()" style="background:transparent;border:none;color:#94a3b8;font-size:1.3rem;cursor:pointer;">&times;</button>
          </div>
          <h3 style="margin:0 0 0.4rem;color:#fff;font-size:1.35rem;">Verify Name</h3>
          <p style="font-size:0.84rem;color:#94a3b8;margin:0 0 1rem;">Only the exact owner name is accepted.</p>
          <input type="text" id="dhb-name-input" placeholder="Enter name..." autocomplete="off" style="width:100%;margin:0 0 0.7rem;padding:0.7rem 0.9rem;border-radius:10px;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.2);color:#fff;font-size:0.95rem;text-align:center;">
          <div id="dhb-name-error" style="display:none;color:#f87171;font-size:0.8rem;font-weight:700;margin-bottom:0.7rem;">Access Denied — Only DrAg0n is accepted!</div>
          <button onclick="window.DragonTracker.verifyHiddenOwnerName()" style="width:100%;padding:0.72rem;border-radius:10px;background:linear-gradient(135deg,#38bdf8,#818cf8);color:#0b0e17;font-weight:800;border:none;cursor:pointer;font-size:0.92rem;">Unlock</button>
        </div>
      `;
      document.body.appendChild(overlay);
      const inp = document.getElementById('dhb-name-input');
      if (inp) {
        inp.focus();
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') verifyHiddenOwnerName();
        });
      }
      return;
    }

    // Unlocked view: compact floating control box with Visitor Tracking Sheet & Bans
    overlay.innerHTML = `
      <div style="width:100%;max-width:860px;max-height:88vh;overflow-y:auto;background:rgba(15,23,42,0.97);border:1px solid rgba(56,189,248,0.45);border-radius:22px;padding:1.6rem;box-shadow:0 24px 70px rgba(0,0,0,0.75);color:#f8fafc;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1rem;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:0.8rem;">
          <div>
            <span style="font-size:0.7rem;font-weight:800;letter-spacing:0.1em;color:#fbbf24;">OWNER VERIFIED: DrAg0n</span>
            <h2 style="margin:0.15rem 0 0;font-size:1.45rem;color:#fff;">Hidden Visitor & Ban Sheet</h2>
          </div>
          <button onclick="window.DragonTracker.closeHiddenOwnerBox()" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);color:#fff;width:36px;height:36px;border-radius:10px;font-size:1.2rem;cursor:pointer;">&times;</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:0.7rem;margin-bottom:1rem;">
          <div style="background:rgba(0,0,0,0.35);padding:0.75rem 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.07);">
            <div style="font-size:0.68rem;color:#94a3b8;font-weight:800;">VISITORS</div>
            <div id="dhb-stat-visitors" style="font-size:1.4rem;font-weight:800;color:#38bdf8;">0</div>
          </div>
          <div style="background:rgba(0,0,0,0.35);padding:0.75rem 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.07);">
            <div style="font-size:0.68rem;color:#94a3b8;font-weight:800;">TOTAL VISITS</div>
            <div id="dhb-stat-visits" style="font-size:1.4rem;font-weight:800;color:#34d399;">0</div>
          </div>
          <div style="background:rgba(0,0,0,0.35);padding:0.75rem 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.07);">
            <div style="font-size:0.68rem;color:#94a3b8;font-weight:800;">BANNED</div>
            <div id="dhb-stat-banned" style="font-size:1.4rem;font-weight:800;color:#f87171;">0</div>
          </div>
          <div style="background:rgba(0,0,0,0.35);padding:0.75rem 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.07);">
            <div style="font-size:0.68rem;color:#94a3b8;font-weight:800;">HOLIDAY 20% OFF</div>
            <div id="dhb-holiday-stat" style="font-size:0.88rem;font-weight:800;color:#94a3b8;margin-top:4px;">Inactive</div>
          </div>
        </div>

        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.9rem;">
          <input type="text" id="dhb-search" oninput="window.DragonTracker.renderHiddenSheetTable()" placeholder="Search visitor, device, page..." style="flex:1;min-width:180px;margin:0;padding:0.5rem 0.85rem;border-radius:10px;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.16);color:#fff;font-size:0.84rem;">
          <button onclick="window.DragonTracker.refreshHiddenSheetData()" style="padding:0.5rem 0.9rem;border-radius:10px;background:rgba(56,189,248,0.18);border:1px solid #38bdf8;color:#38bdf8;font-weight:800;font-size:0.78rem;cursor:pointer;">Refresh</button>
          <button onclick="window.DragonTracker._boxExportCSV()" style="padding:0.5rem 0.9rem;border-radius:10px;background:rgba(52,211,153,0.18);border:1px solid #34d399;color:#34d399;font-weight:800;font-size:0.78rem;cursor:pointer;">Export CSV</button>
        </div>

        <div style="overflow-x:auto;border:1px solid rgba(255,255,255,0.08);border-radius:12px;">
          <table style="width:100%;border-collapse:collapse;min-width:600px;">
            <thead>
              <tr style="background:rgba(11,14,23,0.85);color:#94a3b8;font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;">
                <th style="padding:9px 10px;text-align:left;">Visitor</th>
                <th style="padding:9px 10px;text-align:left;">Device</th>
                <th style="padding:9px 10px;text-align:left;">Visits</th>
                <th style="padding:9px 10px;text-align:left;">Last Seen</th>
                <th style="padding:9px 10px;text-align:left;">Status</th>
                <th style="padding:9px 10px;text-align:left;">Action</th>
              </tr>
            </thead>
            <tbody id="dhb-visitor-tbody"></tbody>
          </table>
        </div>

        <div style="margin-top:0.9rem;padding:0.7rem 0.9rem;border-radius:10px;background:rgba(255,255,255,0.04);font-size:0.78rem;color:#94a3b8;line-height:1.5;">
          <strong style="color:#e2e8f0;">How Banning Works:</strong> Banning blocks that visitor's account/device ID with a red <em>Access Banned</em> overlay across every page (permanent or timed for X days). Unpaid 15-day Dragon Bank loans separately trigger an automatic 10-day <em>Game Ban</em> that blocks only the games. Your owner account (<code>DrAg0n</code>) is always protected.
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    refreshHiddenSheetData();
  }

  function verifyHiddenOwnerName() {
    const inp = document.getElementById('dhb-name-input');
    const err = document.getElementById('dhb-name-error');
    if (!inp) return;
    if (inp.value === OWNER_SECRET_NAME) {
      openHiddenOwnerBox(true);
    } else {
      if (err) err.style.display = 'block';
      inp.value = '';
      inp.focus();
    }
  }

  function _boxBan(key, username) {
    const daysStr = prompt(`Ban "${username}" for how many days?\nEnter 0 for PERMANENT ban, or a number (e.g. 10):`, '0');
    if (daysStr === null) return;
    const days = Math.max(0, parseInt(daysStr, 10) || 0);
    const reason = prompt('Reason for ban:', 'Banned by DrAg0n') || 'Banned by DrAg0n';
    if (banVisitor(key, username, reason, days)) {
      refreshHiddenSheetData();
      alert(`⛔ Banned ${username} (${days > 0 ? days + ' days' : 'Permanent'}).`);
    }
  }

  function _boxUnban(key, username) {
    if (!confirm(`Unban "${username}"?`)) return;
    if (unbanVisitor(key)) {
      refreshHiddenSheetData();
      alert(`✅ Unbanned ${username}.`);
    }
  }

  function _boxExportCSV() {
    const rows = Object.values(cachedVisitors);
    const lines = ['Key,Username,Device,VisitCount,LastVisit,LastPage,Banned'];
    rows.forEach(r => {
      const isBanned = cachedBans[r.key] && cachedBans[r.key].banned ? 'YES' : 'NO';
      lines.push([
        r.key,
        '"' + String(r.username || '').replace(/"/g, '""') + '"',
        r.device || '',
        r.visitCount || 1,
        r.lastVisit ? new Date(r.lastVisit).toISOString() : '',
        r.lastPage || '',
        isBanned
      ].join(','));
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'drag0n-visitors-sheet.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  // Hidden trigger: typing exact case-sensitive "DrAg0n" anywhere or inside a name input
  function attachHiddenTrigger() {
    document.addEventListener('keydown', (e) => {
      // Ignore modifiers and non-character keys
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
      // Ignore password inputs and already-open box name input
      const tgt = e.target;
      if (tgt && tgt.type === 'password') return;
      if (tgt && tgt.id === 'dhb-name-input') return;

      typedBuffer = (typedBuffer + e.key).slice(-OWNER_SECRET_NAME.length);
      if (typedBuffer === OWNER_SECRET_NAME) {
        typedBuffer = '';
        openHiddenOwnerBox(true);
      }
    });

    // Also trigger if someone types exact "DrAg0n" into a username field
    document.addEventListener('input', (e) => {
      const tgt = e.target;
      if (!tgt || tgt.tagName !== 'INPUT') return;
      if (tgt.id === 'username-input' && tgt.value === OWNER_SECRET_NAME) {
        openHiddenOwnerBox(true);
      }
    });
  }

  window.DragonTracker = {
    OWNER_SECRET_NAME,
    isOwner,
    recordCurrentVisit,
    loadLocalVisitors,
    loadLocalBans,
    checkAndEnforceBan,
    banVisitor,
    unbanVisitor,
    getFirebaseDb,
    openHiddenOwnerBox,
    closeHiddenOwnerBox,
    verifyHiddenOwnerName,
    refreshHiddenSheetData,
    renderHiddenSheetTable,
    _boxBan,
    _boxUnban,
    _boxExportCSV
  };

  function initTracker() {
    recordCurrentVisit();
    checkAndEnforceBan();
    attachHiddenTrigger();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTracker);
  } else {
    initTracker();
  }
})();
