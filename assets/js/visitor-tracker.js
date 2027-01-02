/* OWNER-ONLY HIDDEN BOX ("DrAg0n") • VISITOR TRACKER • SITE BANS */
(function() {
  const SECRET = 'DrAg0n', V_KEY = 'drag0n_visitors_log', B_KEY = 'drag0n_site_bans', ID_KEY = 'drag0n_visitor_id';
  const $ = id => document.getElementById(id);
  const esc = s => String(s || '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  const ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || d); } catch { return JSON.parse(d); } };
  const isOwner = () => localStorage.getItem('drag0n_owner') === 'true';
  const getDb = () => { try { return (typeof firebase !== 'undefined' && firebase.apps?.length) ? firebase.database() : null; } catch { return null; } };
  const safeKey = r => String(r || 'anon').toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  const getVid = () => { let v = localStorage.getItem(ID_KEY); if (!v) { v = 'v_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8); localStorage.setItem(ID_KEY, v); } return v; };
  const getDev = () => /mobile|android|iphone|ipad/i.test(navigator?.userAgent || '') ? 'Mobile' : /mac/i.test(navigator?.userAgent || '') ? 'Mac' : /win/i.test(navigator?.userAgent || '') ? 'Windows' : 'Browser';
  const getPage = () => (location?.pathname || '/index.html').split('/').filter(Boolean).pop() || 'index.html';

  let unlocked = false, buf = '', visitors = {}, bans = {};

  function showBoxMsg(msg, isErr) {
    const el = $('dhb-status-msg'); if (!el) return;
    el.textContent = msg;
    el.style.color = isErr ? '#f87171' : '#34d399';
    el.style.display = 'block';
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.display = 'none'; }, 3000);
  }

  function recordVisit() {
    const vid = getVid(), user = localStorage.getItem('drag0n_user') || '', key = user ? 'u_' + safeKey(user) : vid;
    const now = Date.now(), page = getPage(), map = ls(V_KEY, '{}');
    const cur = map[key] || { key, visitorId: vid, username: user || `Guest (${vid.slice(-5).toUpperCase()})`, device: getDev(), isOwner: isOwner(), firstVisit: now, lastVisit: now, visitCount: 0, lastPage: page, pagesVisited: [] };
    cur.username = user || cur.username; cur.isOwner = cur.isOwner || isOwner(); cur.device = getDev(); cur.lastVisit = now; cur.lastPage = page;
    const flag = 'drag0n_tracked_' + page;
    if (!sessionStorage.getItem(flag)) { cur.visitCount = (cur.visitCount || 0) + 1; sessionStorage.setItem(flag, '1'); }
    if (!cur.pagesVisited.includes(page)) cur.pagesVisited = [...cur.pagesVisited, page].slice(-12);
    map[key] = cur; localStorage.setItem(V_KEY, JSON.stringify(map));
    try { getDb()?.ref('analytics/visitors/' + key).set(cur); } catch {}
    return cur;
  }

  function findBan(map) {
    const bmap = map || ls(B_KEY, '{}'), user = (localStorage.getItem('drag0n_user') || '').trim();
    const userLower = user.toLowerCase(), userKey = user ? 'u_' + safeKey(user) : '', vid = getVid(), now = Date.now();
    for (const [k, b] of Object.entries(bmap)) {
      if (!b?.banned) continue;
      if (b.expiresAt && now >= b.expiresAt) {
        delete bmap[k]; localStorage.setItem(B_KEY, JSON.stringify(bmap));
        try { getDb()?.ref('bans/' + k).remove(); } catch {}
        continue;
      }
      const bKey = b.key || k;
      const bUserLower = String(b.username || '').trim().toLowerCase();
      if (bKey === vid || (user && (bKey === userKey || bKey === safeKey(user) || (bUserLower && bUserLower === userLower)))) {
        return b;
      }
    }
    return null;
  }

  function showBanOverlay(b) {
    if (isOwner() || !document.body || $('dragon-owner-ban-overlay')) return;
    const el = document.createElement('div'); el.id = 'dragon-owner-ban-overlay';
    el.style.cssText = 'position:fixed;inset:0;z-index:9999999;background:#07090f;display:flex;align-items:center;justify-content:center;padding:2rem;text-align:center;color:#f8fafc;';
    el.innerHTML = `<div style="max-width:520px;width:100%;background:rgba(18,24,38,.95);border:2px solid #ef4444;border-radius:24px;padding:2.5rem 2rem;box-shadow:0 25px 60px rgba(239,68,68,.35);">
      <div style="font-size:3rem;margin-bottom:.6rem;">⛔</div><h1 style="color:#f87171;margin-bottom:.5rem;">Access Banned</h1>
      <p style="color:#cbd5e1;margin-bottom:1rem;">You have been banned from <strong>DrAg0n</strong> by the site owner.</p>
      <div style="background:rgba(0,0,0,.45);border:1px solid rgba(239,68,68,.35);border-radius:14px;padding:1rem;font-size:.9rem;">
        <div style="color:#fca5a5;font-weight:700;">Reason: ${esc(b.reason || 'Banned by owner')}</div>
        <div style="color:#94a3b8;font-size:.82rem;">${b.expiresAt ? 'Expires: ' + new Date(b.expiresAt).toLocaleString() : 'Duration: Permanent'}</div></div></div>`;
    document.body.appendChild(el); document.body.style.overflow = 'hidden';
  }

  let liveBanAttached = false;
  function checkBan() {
    if (isOwner()) return false;
    const loc = findBan(); if (loc) { showBanOverlay(loc); return true; }
    try {
      const db = getDb();
      if (db && !liveBanAttached) {
        liveBanAttached = true;
        db.ref('bans').on('value', s => {
          const m = Object.assign({}, ls(B_KEY, '{}'), s.val() || {});
          localStorage.setItem(B_KEY, JSON.stringify(m));
          const a = findBan(m);
          if (a) showBanOverlay(a);
          else { $('dragon-owner-ban-overlay')?.remove(); if (document.body) document.body.style.overflow = ''; }
        });
      }
    } catch {}
    return false;
  }

  function banVisitor(key, username, reason, days) {
    if ((!isOwner() && !unlocked) || !key) return false;
    const cleanKey = key.startsWith('u_') || key.startsWith('v_') ? key : 'u_' + safeKey(key);
    const now = Date.now(), d = parseInt(days, 10) || 0;
    const rec = { key: cleanKey, username: username || key, banned: true, reason: (reason || 'Banned by DrAg0n').trim(), bannedAt: now, expiresAt: d > 0 ? now + d * 86400000 : null };
    const m = ls(B_KEY, '{}'); m[cleanKey] = rec; localStorage.setItem(B_KEY, JSON.stringify(m));
    bans = m;
    try { getDb()?.ref('bans/' + cleanKey).set(rec); } catch {}
    return true;
  }

  function unbanVisitor(key) {
    if ((!isOwner() && !unlocked) || !key) return false;
    const m = ls(B_KEY, '{}'); delete m[key]; localStorage.setItem(B_KEY, JSON.stringify(m));
    bans = m;
    try { getDb()?.ref('bans/' + key).remove(); } catch {}
    return true;
  }

  function renderTable() {
    const tb = $('dhb-visitor-tbody'); if (!tb) return;
    const q = ($('dhb-search')?.value || '').toLowerCase().trim(), now = Date.now();
    // Merge visitors + any manually banned users not yet in visitor log
    const merged = Object.assign({}, visitors);
    Object.values(bans).forEach(b => {
      if (b?.key && !merged[b.key]) {
        merged[b.key] = { key: b.key, username: b.username || b.key, device: 'Manual Ban', visitCount: 0, lastVisit: b.bannedAt || 0, lastPage: '-', isOwner: false };
      }
    });
    const rows = Object.values(merged).sort((a, b) => (b.lastVisit || 0) - (a.lastVisit || 0));
    let tv = 0, bannedCount = 0;
    rows.forEach(r => { tv += r.visitCount || 0; const b = bans[r.key]; if (b?.banned && (!b.expiresAt || b.expiresAt > now)) bannedCount++; });
    if ($('dhb-stat-visitors')) $('dhb-stat-visitors').textContent = rows.length;
    if ($('dhb-stat-visits')) $('dhb-stat-visits').textContent = tv;
    if ($('dhb-stat-banned')) $('dhb-stat-banned').textContent = bannedCount;
    if ($('dhb-holiday-stat') && window.DragonHolidays) { const h = window.DragonHolidays.getActiveHoliday(); $('dhb-holiday-stat').textContent = h ? `${h.name} (-20%)` : 'Inactive'; $('dhb-holiday-stat').style.color = h ? '#4ade80' : '#94a3b8'; }
    const f = rows.filter(r => !q || [r.username, r.device, r.lastPage, r.key].some(x => String(x || '').toLowerCase().includes(q)));
    tb.innerHTML = f.length ? f.map(v => {
      const b = bans[v.key], isB = b?.banned && (!b.expiresAt || b.expiresAt > now);
      return `<tr style="border-bottom:1px solid rgba(255,255,255,.06);">
        <td style="padding:8px 10px;"><div style="font-weight:700;color:#fff;font-size:.84rem;">${esc(v.username)}</div><div style="font-size:.7rem;color:#64748b;font-family:monospace;">${esc(v.key)}</div></td>
        <td style="padding:8px 10px;color:#cbd5e1;font-size:.8rem;">${esc(v.device)}</td>
        <td style="padding:8px 10px;color:#38bdf8;font-weight:700;">${v.visitCount || 0}</td>
        <td style="padding:8px 10px;color:#cbd5e1;font-size:.76rem;">${v.lastVisit ? new Date(v.lastVisit).toLocaleString() : '-'}<br><span style="color:#64748b;">${esc(v.lastPage)}</span></td>
        <td style="padding:8px 10px;font-weight:800;font-size:.75rem;color:${v.isOwner ? '#fbbf24' : (isB ? '#f87171' : '#34d399')};">${v.isOwner ? 'OWNER' : (isB ? 'BANNED' : 'ACTIVE')}</td>
        <td style="padding:8px 10px;">${v.isOwner ? '<span style="color:#64748b;font-size:.75rem;">Protected</span>' : `<button type="button" data-action="${isB ? 'unban' : 'ban'}" data-key="${esc(v.key)}" data-user="${esc(v.username)}" style="padding:4px 10px;border-radius:8px;font-size:.74rem;font-weight:800;cursor:pointer;background:rgba(${isB ? '52,211,153' : '239,68,68'},.2);border:1px solid ${isB ? '#34d399' : '#ef4444'};color:${isB ? '#34d399' : '#f87171'};">${isB ? 'Unban' : 'Ban'}</button>`}</td></tr>`;
    }).join('') : '<tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:1.4rem;">No visitors found.</td></tr>';
  }

  function refreshData() {
    visitors = ls(V_KEY, '{}'); bans = ls(B_KEY, '{}'); renderTable();
    const db = getDb();
    if (db) Promise.all([db.ref('analytics/visitors').once('value'), db.ref('bans').once('value')]).then(([vs, bs]) => {
      visitors = Object.assign({}, visitors, vs.val() || {}); bans = Object.assign({}, bans, bs.val() || {});
      localStorage.setItem(V_KEY, JSON.stringify(visitors)); localStorage.setItem(B_KEY, JSON.stringify(bans)); renderTable();
    }).catch(() => {});
  }

  function openHiddenOwnerBox(auto) {
    if (!document.body) return;
    $('dragon-hidden-owner-box')?.remove();
    if (auto) { unlocked = true; localStorage.setItem('drag0n_owner', 'true'); }
    const ov = document.createElement('div'); ov.id = 'dragon-hidden-owner-box';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999990;background:rgba(5,7,13,.86);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;padding:1rem;';
    ov.innerHTML = unlocked ? `
      <div style="width:100%;max-width:880px;max-height:88vh;overflow-y:auto;background:rgba(15,23,42,.97);border:1.5px solid rgba(56,189,248,.48);border-radius:22px;padding:1.5rem;color:#f8fafc;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,.08);padding-bottom:.7rem;margin-bottom:.9rem;">
          <div><div style="font-size:.7rem;font-weight:800;color:#fbbf24;">OWNER VERIFIED: DrAg0n</div><h2 style="margin:0;font-size:1.4rem;">Hidden Visitor & Ban Sheet</h2></div>
          <button type="button" id="dhb-close-btn" style="background:rgba(255,255,255,.08);color:#fff;width:34px;height:34px;padding:0;border-radius:10px;border:none;cursor:pointer;font-size:1.2rem;">&times;</button></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:.6rem;margin-bottom:.9rem;">
          <div style="background:rgba(0,0,0,.35);padding:.7rem .9rem;border-radius:12px;"><div style="font-size:.66rem;color:#94a3b8;font-weight:800;">VISITORS</div><div id="dhb-stat-visitors" style="font-size:1.35rem;font-weight:800;color:#38bdf8;">0</div></div>
          <div style="background:rgba(0,0,0,.35);padding:.7rem .9rem;border-radius:12px;"><div style="font-size:.66rem;color:#94a3b8;font-weight:800;">VISITS</div><div id="dhb-stat-visits" style="font-size:1.35rem;font-weight:800;color:#34d399;">0</div></div>
          <div style="background:rgba(0,0,0,.35);padding:.7rem .9rem;border-radius:12px;"><div style="font-size:.66rem;color:#94a3b8;font-weight:800;">BANNED</div><div id="dhb-stat-banned" style="font-size:1.35rem;font-weight:800;color:#f87171;">0</div></div>
          <div style="background:rgba(0,0,0,.35);padding:.7rem .9rem;border-radius:12px;"><div style="font-size:.66rem;color:#94a3b8;font-weight:800;">HOLIDAY SALE</div><div id="dhb-holiday-stat" style="font-size:.86rem;font-weight:800;color:#94a3b8;">Inactive</div></div></div>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap;background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.3);padding:.7rem;border-radius:12px;margin-bottom:.8rem;align-items:center;">
          <input id="dhb-ban-target" type="text" placeholder="Username or ID to ban..." style="flex:1;min-width:150px;margin:0;padding:.45rem .75rem;font-size:.82rem;">
          <input id="dhb-ban-reason" type="text" placeholder="Reason (optional)" style="flex:1;min-width:140px;margin:0;padding:.45rem .75rem;font-size:.82rem;">
          <select id="dhb-ban-days" style="margin:0;padding:.45rem .6rem;font-size:.82rem;border-radius:8px;background:#0f172a;color:#fff;border:1px solid rgba(255,255,255,.18);">
            <option value="0">Permanent</option><option value="1">1 Day</option><option value="7">7 Days</option><option value="30">30 Days</option>
          </select>
          <button type="button" id="dhb-manual-ban-btn" style="padding:.48rem 1rem;font-size:.8rem;font-weight:800;border-radius:8px;background:#ef4444;border:none;color:#fff;cursor:pointer;">Ban User</button>
        </div>
        <div id="dhb-status-msg" style="display:none;font-size:.82rem;font-weight:700;margin-bottom:.6rem;"></div>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.8rem;">
          <input id="dhb-search" type="text" placeholder="Search visitor, device, page..." style="flex:1;min-width:170px;margin:0;padding:.5rem .8rem;font-size:.84rem;">
          <button type="button" id="dhb-refresh-btn" style="padding:.45rem .9rem;font-size:.78rem;">Refresh</button>
          <button type="button" id="dhb-export-btn" style="padding:.45rem .9rem;font-size:.78rem;">Export CSV</button></div>
        <div style="overflow-x:auto;border:1px solid rgba(255,255,255,.08);border-radius:12px;"><table style="width:100%;border-collapse:collapse;min-width:580px;">
          <thead><tr style="background:rgba(11,14,23,.85);color:#94a3b8;font-size:.7rem;text-transform:uppercase;"><th style="padding:8px 10px;text-align:left;">Visitor</th><th style="padding:8px 10px;text-align:left;">Device</th><th style="padding:8px 10px;text-align:left;">Visits</th><th style="padding:8px 10px;text-align:left;">Last Seen</th><th style="padding:8px 10px;text-align:left;">Status</th><th style="padding:8px 10px;text-align:left;">Action</th></tr></thead>
          <tbody id="dhb-visitor-tbody"></tbody></table></div></div>`
    : `<div style="width:100%;max-width:380px;background:rgba(15,23,42,.96);border:1px solid rgba(56,189,248,.45);border-radius:20px;padding:1.6rem;text-align:center;">
        <h3 style="margin:0 0 .5rem;color:#fff;">Verify Owner Name</h3>
        <input id="dhb-name-input" type="text" placeholder="Enter name..." autocomplete="off" style="text-align:center;margin-bottom:.6rem;width:100%;">
        <div id="dhb-name-error" style="display:none;color:#f87171;font-size:.8rem;margin-bottom:.6rem;">Only DrAg0n is accepted!</div>
        <button type="button" id="dhb-unlock-btn" style="width:100%;">Unlock</button></div>`;
    document.body.appendChild(ov);

    if (unlocked) {
      $('dhb-close-btn').onclick = () => ov.remove();
      $('dhb-search').oninput = renderTable;
      $('dhb-refresh-btn').onclick = () => { refreshData(); showBoxMsg('Refreshed visitor & ban list.'); };
      $('dhb-export-btn').onclick = () => window.DragonTracker._boxExportCSV();
      $('dhb-manual-ban-btn').onclick = () => {
        const target = $('dhb-ban-target').value.trim();
        if (!target) return showBoxMsg('Enter a username or visitor ID first!', true);
        if (target === SECRET) return showBoxMsg('Cannot ban the owner!', true);
        const reason = $('dhb-ban-reason').value.trim() || 'Banned by DrAg0n';
        const days = $('dhb-ban-days').value;
        if (banVisitor(target, target, reason, days)) {
          $('dhb-ban-target').value = ''; $('dhb-ban-reason').value = '';
          renderTable();
          showBoxMsg(`Banned "${target}" (${days === '0' ? 'Permanent' : days + 'd'}).`);
        }
      };
      $('dhb-visitor-tbody').addEventListener('click', e => {
        const btn = e.target.closest('button[data-action]'); if (!btn) return;
        const k = btn.dataset.key, u = btn.dataset.user || k;
        if (btn.dataset.action === 'ban') {
          const reason = $('dhb-ban-reason')?.value.trim() || 'Banned by DrAg0n';
          const days = $('dhb-ban-days')?.value || '0';
          if (banVisitor(k, u, reason, days)) { renderTable(); showBoxMsg(`Banned "${u}" (${days === '0' ? 'Permanent' : days + 'd'}).`); }
        } else if (btn.dataset.action === 'unban') {
          if (unbanVisitor(k)) { renderTable(); showBoxMsg(`Unbanned "${u}".`); }
        }
      });
      refreshData();
    } else {
      const inp = $('dhb-name-input');
      $('dhb-unlock-btn').onclick = () => window.DragonTracker.verifyHiddenOwnerName();
      inp?.addEventListener('keydown', e => { if (e.key === 'Enter') window.DragonTracker.verifyHiddenOwnerName(); });
      inp?.focus();
    }
  }

  window.DragonTracker = {
    OWNER_SECRET_NAME: SECRET, isOwner, recordCurrentVisit: recordVisit, loadLocalVisitors: () => ls(V_KEY, '{}'), loadLocalBans: () => ls(B_KEY, '{}'),
    checkAndEnforceBan: checkBan, banVisitor, unbanVisitor, getFirebaseDb: getDb, openHiddenOwnerBox,
    closeHiddenOwnerBox: () => $('dragon-hidden-owner-box')?.remove(),
    verifyHiddenOwnerName: () => $('dhb-name-input')?.value === SECRET ? openHiddenOwnerBox(true) : ($('dhb-name-error').style.display = 'block'),
    refreshHiddenSheetData: refreshData, renderHiddenSheetTable: renderTable,
    _boxBan: (k, u) => { if (banVisitor(k, u, 'Banned by DrAg0n', 0)) renderTable(); },
    _boxUnban: (k) => { if (unbanVisitor(k)) renderTable(); },
    _boxExportCSV: () => {
      const lines = ['Key,Username,Device,Visits,LastVisit,LastPage,Banned', ...Object.values(visitors).map(r => [r.key, `"${String(r.username || '').replace(/"/g,'""')}"`, r.device || '', r.visitCount || 1, r.lastVisit ? new Date(r.lastVisit).toISOString() : '', r.lastPage || '', bans[r.key]?.banned ? 'YES' : 'NO'].join(','))];
      const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }));
      Object.assign(document.createElement('a'), { href: url, download: 'drag0n-visitors-sheet.csv' }).click();
      URL.revokeObjectURL(url);
    }
  };

  function init() {
    recordVisit(); checkBan();
    window.addEventListener('drag0n:user-changed', () => { recordVisit(); checkBan(); });
    window.addEventListener('storage', e => { if (e.key === B_KEY || e.key === 'drag0n_user') checkBan(); });
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || e.target?.type === 'password' || e.target?.id === 'dhb-name-input') return;
      buf = (buf + e.key).slice(-SECRET.length);
      if (buf === SECRET) { buf = ''; openHiddenOwnerBox(true); }
    });
    document.addEventListener('input', e => { if (e.target?.id === 'username-input' && e.target.value === SECRET) openHiddenOwnerBox(true); });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
