/* DRAGON BANK & LOANS — 15-Day Term • 10-Day Game Ban on Default */
(function() {
  const TERM_MS = 15 * 86400000, BAN_MS = 10 * 86400000;
  const $ = id => document.getElementById(id), ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || d); } catch { return JSON.parse(d); } };
  const GAME_PAGES = ['games.html','aether-siege.html','chess.html','space-game.html','fc24-squad-builder.html','murder-mystery.html','sketch-arena.html','battle-draw.html'];
  const LOAN_PLANS = [
    ['hatchling','Hatchling Micro-Loan','STARTER','🥚','#38bdf8',150,0.10,165,'Quick pocket coins for starter toys, chat perks, or unlocking a Guardian card.'],
    ['drake','Drake Credit Line','STANDARD','🦎','#34d399',400,0.15,460,'Balanced credit package for playground furniture, arcade upgrades, or multiple cards.'],
    ['wyvern','Wyvern Venture Loan','ADVANCED','🦇','#a855f7',1000,0.20,1200,'Substantial Dragon Coins to adopt a Pet Dragon, Robot companion, or VIP Crown.'],
    ['elder','Elder Hoard Advance','HIGH STAKES','🔥','#f59e0b',2500,0.25,3125,'Massive capital injection to found your own Clan and unlock top-tier Guardians.'],
    ['sovereign','Astral Sovereign Treasury','MYTHIC','👑','#ec4899',5000,0.30,6500,'The ultimate Dragon Treasury vault loan. Maximum purchasing power—do not miss the deadline!'],
    ['custom','Custom Flexible Loan','FLEXIBLE','⚖️','#fbbf24',0,0.20,0,'Choose your exact loan amount between 100 DC and 4,000 DC at a flat 20% interest rate.',true]
  ].map(([id, name, tier, icon, color, principal, interestRate, repayAmount, desc, isCustom]) => ({ id, name, tier, icon, color, principal, interestRate, repayAmount, desc, isCustom: !!isCustom }));

  const getDC = () => parseInt(localStorage.getItem('drag0n_dc') || '0', 10);
  const getLoan = () => ls('drag0n_active_loan', 'null');
  const getHist = () => ls('drag0n_loan_history', '[]');
  const getBan = () => parseInt(localStorage.getItem('drag0n_game_ban_until') || '0', 10);
  const sync = () => { try { const u = localStorage.getItem('drag0n_user'); if (typeof firebase !== 'undefined' && firebase.apps?.length && u) firebase.database().ref('users/' + u.toLowerCase()).update({ dc: getDC(), activeLoan: getLoan(), gameBanUntil: getBan() || null }); } catch {} };
  const setDC = v => { const c = Math.max(0, Math.floor(v)); localStorage.setItem('drag0n_dc', String(c)); window.updateProfileWidget?.(); window.updateShopBalance?.(); if ($('deck-dc-balance')) $('deck-dc-balance').innerText = c + ' DC'; sync(); };
  const setLoan = l => { l ? localStorage.setItem('drag0n_active_loan', JSON.stringify(l)) : localStorage.removeItem('drag0n_active_loan'); sync(); };
  const setBan = ts => { ts > 0 ? localStorage.setItem('drag0n_game_ban_until', String(ts)) : localStorage.removeItem('drag0n_game_ban_until'); sync(); };
  const addHist = e => { localStorage.setItem('drag0n_loan_history', JSON.stringify([e, ...getHist()].slice(0, 20))); sync(); };
  const fmt = ms => { if (ms <= 0) return '0m 0s'; const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60); return d > 0 ? `${d}d ${h}h ${m}m` : `${h}h ${m}m ${s % 60}s`; };
  const onGame = () => GAME_PAGES.some(p => (location?.pathname || '').toLowerCase().endsWith(p) || (location?.href || '').toLowerCase().includes(p));

  function showGameBan(until) {
    if (!document.body) return;
    const t = $('dragon-ban-countdown');
    if (t) { t.textContent = fmt(until - Date.now()); return; }
    const ov = document.createElement('div'); ov.id = 'dragon-game-ban-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:999999;background:radial-gradient(circle,rgba(69,10,10,.96),rgba(9,11,19,.99));backdrop-filter:blur(18px);display:flex;align-items:center;justify-content:center;padding:1.5rem;text-align:center;color:#f8fafc;';
    ov.innerHTML = `<div style="max-width:540px;width:100%;background:rgba(18,24,38,.92);border:2px solid #ef4444;border-radius:24px;padding:2.2rem 1.8rem;">
      <div style="font-size:2.8rem;">🚫</div><h2 style="color:#fff;margin:.4rem 0;">10-Day Game Ban Active</h2>
      <p style="color:#cbd5e1;font-size:.95rem;">Your Dragon Bank loan was unpaid past <strong>15 days</strong>. All games are suspended for 10 days.</p>
      <div style="background:rgba(0,0,0,.45);border:1px solid rgba(239,68,68,.35);border-radius:14px;padding:1rem;margin:1.2rem 0;">
        <div id="dragon-ban-countdown" style="font-size:1.8rem;font-weight:800;color:#f87171;font-family:monospace;">${fmt(until - Date.now())}</div>
        <div style="font-size:.78rem;color:#94a3b8;">Lifts on: ${new Date(until).toLocaleString()}</div></div>
      <a href="index.html" style="text-decoration:none;padding:.7rem 1.4rem;border-radius:12px;background:#38bdf8;color:#0b0e17;font-weight:800;margin-right:8px;">Home</a>
      <a href="bank.html" style="text-decoration:none;padding:.7rem 1.4rem;border-radius:12px;background:rgba(255,255,255,.1);color:#fff;font-weight:700;">Dragon Bank</a></div>`;
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  }

  function evaluate() {
    const now = Date.now(), loan = getLoan();
    if (loan?.remaining > 0 && now > loan.dueAt) {
      addHist({ planName: loan.planName, principal: loan.principal, totalOwed: loan.totalOwed, paidAmount: loan.paidAmount || 0, status: 'DEFAULTED (10-Day Game Ban)', timestamp: now });
      localStorage.removeItem('drag0n_active_loan'); setBan(now + BAN_MS);
    }
    const b = getBan();
    if (b && now >= b) { setBan(0); $('dragon-game-ban-overlay')?.remove(); return { isBanned: false, banUntil: 0 }; }
    if (b && now < b) { if (onGame()) showGameBan(b); return { isBanned: true, banUntil: b }; }
    return { isBanned: false, banUntil: 0 };
  }

  function takeLoan(planId, customAmt) {
    evaluate();
    if (getBan() > Date.now()) { alert('🚫 Cannot borrow during an active 10-day Game Ban!'); return false; }
    if (getLoan()?.remaining > 0) { alert('⚠️ Pay off your current loan before taking another!'); return false; }
    const p = LOAN_PLANS.find(x => x.id === planId); if (!p) return false;
    const principal = p.isCustom ? parseInt(customAmt, 10) : p.principal;
    if (isNaN(principal) || (p.isCustom && (principal < 100 || principal > 4000))) { alert('Enter a custom loan between 100 DC and 4,000 DC.'); return false; }
    const totalOwed = Math.ceil(principal * (1 + p.interestRate)), now = Date.now(), dueAt = now + TERM_MS;
    if (!confirm(`Borrow +${principal} DC?\nRepay: ${totalOwed} DC within 15 days (${new Date(dueAt).toLocaleDateString()}).\nUnpaid loans trigger a 10-DAY GAME BAN!`)) return false;
    setLoan({ id: 'loan_' + now, planId: p.id, planName: p.name, icon: p.icon, principal, interestRate: p.interestRate, totalOwed, paidAmount: 0, remaining: totalOwed, takenAt: now, dueAt });
    setDC(getDC() + principal); renderBankUI();
    alert(`✅ +${principal} DC deposited! Repay ${totalOwed} DC within 15 days.`);
    return true;
  }

  function repayLoan(amt) {
    evaluate(); const loan = getLoan(); if (!loan?.remaining) return alert('No active loan!'), false;
    let pay = Math.min(loan.remaining, amt === 'full' ? loan.remaining : parseInt(amt, 10));
    if (isNaN(pay) || pay <= 0 || getDC() < pay) { alert('Invalid amount or insufficient DC!'); return false; }
    setDC(getDC() - pay); loan.paidAmount = (loan.paidAmount || 0) + pay; loan.remaining = Math.max(0, loan.totalOwed - loan.paidAmount);
    if (loan.remaining === 0) { addHist({ planName: loan.planName, principal: loan.principal, totalOwed: loan.totalOwed, paidAmount: loan.paidAmount, status: 'PAID IN FULL', timestamp: Date.now() }); setLoan(null); alert(`🎉 Paid off ${loan.planName} in full!`); }
    else { setLoan(loan); alert(`✅ Paid ${pay} DC! Remaining: ${loan.remaining} DC.`); }
    renderBankUI(); return true;
  }

  function renderBankUI() {
    const st = evaluate(), loan = getLoan();
    if ($('bank-dc-balance')) $('bank-dc-balance').textContent = `${getDC()} DC`;
    if ($('shop-loan-status-banner')) {
      $('shop-loan-status-banner').innerHTML = st.isBanned
        ? `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:rgba(239,68,68,.12);border:1px solid #ef4444;padding:1rem 1.3rem;border-radius:16px;"><strong style="color:#f87171;">🚫 10-Day Game Ban (${fmt(st.banUntil - Date.now())} left)</strong><a href="bank.html" style="color:#fff;font-weight:800;">View Bank →</a></div>`
        : loan
          ? `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:rgba(245,158,11,.12);border:1px solid #fbbf24;padding:1rem 1.3rem;border-radius:16px;"><strong style="color:#fbbf24;">🏦 Active Loan: ${loan.remaining} DC owed — Due in ${fmt(loan.dueAt - Date.now())}</strong><button onclick="window.DragonBank.repayLoan('full')">Pay Full</button></div>`
          : `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:rgba(234,179,8,.1);border:1px solid rgba(234,179,8,.35);padding:1rem 1.3rem;border-radius:16px;"><strong style="color:#fbbf24;">🏦 Need DC? Borrow 150–5,000 DC (15-day term / 10-day game ban)</strong><a href="bank.html" style="text-decoration:none;padding:8px 16px;border-radius:12px;background:#fbbf24;color:#0f172a;font-weight:800;">Dragon Bank →</a></div>`;
    }
    if (!$('dragon-bank-app')) return;
    if ($('bank-active-status')) $('bank-active-status').innerHTML = st.isBanned
      ? `<div class="glass-card" style="border-color:#ef4444;margin-bottom:2rem;"><h2 style="color:#f87171;">🚫 10-Day Game Ban In Effect</h2><div id="bank-ban-live-timer" style="font-size:1.6rem;font-weight:800;color:#f87171;font-family:monospace;">${fmt(st.banUntil - Date.now())}</div></div>`
      : loan
        ? `<div class="glass-card" style="border-color:#fbbf24;margin-bottom:2rem;"><h2 style="color:#fff;margin-bottom:.4rem;">${loan.icon || '🏦'} ${loan.planName} — ${loan.remaining} DC Owed</h2>
           <p style="color:#cbd5e1;">Borrowed ${loan.principal} DC • Total ${loan.totalOwed} DC • Paid ${loan.paidAmount || 0} DC • Due in <strong id="bank-due-live-timer" style="color:#38bdf8;font-family:monospace;">${fmt(loan.dueAt - Date.now())}</strong></p>
           <div style="background:rgba(0,0,0,.5);height:10px;border-radius:999px;overflow:hidden;margin:.8rem 0;"><div style="width:${Math.min(100,Math.round((loan.paidAmount||0)/loan.totalOwed*100))}%;height:100%;background:linear-gradient(90deg,#34d399,#38bdf8);"></div></div>
           <div style="display:flex;gap:.7rem;flex-wrap:wrap;align-items:center;"><button onclick="window.DragonBank.repayLoan('full')">✅ Pay Off Full (${loan.remaining} DC)</button>
           <input type="number" id="bank-partial-repay-input" min="1" max="${loan.remaining}" placeholder="Partial DC" style="width:150px;margin:0;"><button onclick="window.DragonBank.repayLoan(document.getElementById('bank-partial-repay-input').value)">Pay Partial</button></div></div>`
        : `<div class="glass-card" style="border-color:rgba(52,211,153,.35);margin-bottom:2rem;"><strong style="color:#34d399;">GOOD STANDING</strong> — Pick any loan below (15 days to repay • 10-day Game Ban on default).</div>`;
    const dis = !!loan || st.isBanned;
    if ($('bank-plans-grid')) $('bank-plans-grid').innerHTML = LOAN_PLANS.map(p => `<div class="glass-card" style="border-color:${p.color}55;display:flex;flex-direction:column;justify-content:space-between;">
      <div><div style="display:flex;justify-content:space-between;margin-bottom:.6rem;"><span style="font-size:2rem;">${p.icon}</span><span style="color:${p.color};font-size:.72rem;font-weight:800;">${p.tier} • ${Math.round(p.interestRate*100)}% FEE</span></div>
      <h3 style="color:#fff;margin-bottom:.3rem;">${p.name}</h3><p style="font-size:.86rem;">${p.desc}</p>
      ${p.isCustom ? `<input type="number" id="custom-loan-amount" min="100" max="4000" step="50" value="600" oninput="window.DragonBank.updateCustomPreview(this.value)"><div id="custom-loan-preview" style="font-size:.82rem;color:#cbd5e1;margin-bottom:.8rem;">Repay <strong style="color:#fbbf24;">720 DC</strong> in 15 days</div>`
        : `<div style="font-size:.85rem;color:#cbd5e1;margin-bottom:.9rem;">Get <strong style="color:#34d399;">+${p.principal} DC</strong> • Repay <strong style="color:#fbbf24;">${p.repayAmount} DC</strong> • 15d</div>`}</div>
      <button ${dis ? 'disabled' : ''} onclick="window.DragonBank.takeLoan('${p.id}'${p.isCustom ? ",document.getElementById('custom-loan-amount').value" : ''})" style="width:100%;">${dis ? (st.isBanned ? 'Locked (Game Ban)' : 'Active Loan') : (p.isCustom ? 'Borrow Custom DC' : `Borrow +${p.principal} DC`)}</button></div>`).join('');
    if ($('bank-history-list')) {
      const h = getHist();
      $('bank-history-list').innerHTML = h.length ? h.map(x => `<div style="display:flex;justify-content:space-between;padding:.65rem .9rem;background:rgba(0,0,0,.35);border-radius:10px;font-size:.84rem;"><span><strong>${x.planName}</strong> (${x.principal} DC)</span><span style="font-weight:800;color:${String(x.status).includes('DEFAULT') ? '#f87171' : '#34d399'};">${x.status}</span></div>`).join('') : '<div style="color:#94a3b8;text-align:center;padding:1rem;">No loan history yet.</div>';
    }
  }

  window.DragonBank = {
    LOAN_PLANS, LOAN_TERM_MS: TERM_MS, BAN_DURATION_MS: BAN_MS, takeLoan, repayLoan, getActiveLoan: getLoan, getBanUntil: getBan, evaluateLoanAndBanStatus: evaluate, renderBankUI,
    updateCustomPreview: v => { const n = parseInt(v, 10); if ($('custom-loan-preview')) $('custom-loan-preview').innerHTML = (isNaN(n) || n < 100 || n > 4000) ? '<span style="color:#f87171;">Enter 100–4,000 DC</span>' : `Repay <strong style="color:#fbbf24;">${Math.ceil(n * 1.2)} DC</strong> in 15 days`; }
  };

  const init = () => {
    evaluate();
    const nav = document.querySelector('.top-nav-actions');
    if (nav && !nav.querySelector('a[href="bank.html"]')) {
      const a = document.createElement('a'), l = getLoan(), banned = getBan() > Date.now();
      a.href = 'bank.html'; a.textContent = banned ? '🚫 Banned' : (l ? `🏦 ${l.remaining} DC` : '🏦 Bank');
      a.style.cssText = 'padding:6px 14px;border-radius:20px;font-weight:800;text-decoration:none;font-size:.82rem;border:1px solid rgba(255,255,255,.15);color:' + (banned ? '#f87171' : (l ? '#38bdf8' : '#e2e8f0')) + ';background:rgba(255,255,255,.07);';
      nav.insertBefore(a, nav.firstChild);
    }
    renderBankUI();
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
  setInterval(() => {
    const s = evaluate(), l = getLoan();
    if ($('bank-due-live-timer') && l) $('bank-due-live-timer').textContent = fmt(Math.max(0, l.dueAt - Date.now()));
    if ($('bank-ban-live-timer') && s.isBanned) $('bank-ban-live-timer').textContent = fmt(Math.max(0, s.banUntil - Date.now()));
  }, 1000);
})();
