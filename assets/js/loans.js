/* ----------------------------------------------------
   DRAGON BANK & LOAN SYSTEM (15-DAY TERM / 10-DAY GAME BAN)
   ---------------------------------------------------- */
(function() {
  const LOAN_TERM_MS = 15 * 24 * 60 * 60 * 1000; // 15 Days to repay
  const BAN_DURATION_MS = 10 * 24 * 60 * 60 * 1000; // 10-Day Game Ban on default

  const LOAN_PLANS = [
    {
      id: 'hatchling',
      name: 'Hatchling Micro-Loan',
      tier: 'STARTER',
      icon: '🥚',
      color: '#38bdf8',
      principal: 150,
      interestRate: 0.10,
      repayAmount: 165,
      desc: 'Quick pocket coins for starter toys, chat perks, or unlocking a Guardian card.'
    },
    {
      id: 'drake',
      name: 'Drake Credit Line',
      tier: 'STANDARD',
      icon: '🦎',
      color: '#34d399',
      principal: 400,
      interestRate: 0.15,
      repayAmount: 460,
      desc: 'Balanced credit package for playground furniture, arcade upgrades, or multiple cards.'
    },
    {
      id: 'wyvern',
      name: 'Wyvern Venture Loan',
      tier: 'ADVANCED',
      icon: '🦇',
      color: '#a855f7',
      principal: 1000,
      interestRate: 0.20,
      repayAmount: 1200,
      desc: 'Substantial Dragon Coins to adopt a Pet Dragon, Robot companion, or VIP Crown.'
    },
    {
      id: 'elder',
      name: 'Elder Hoard Advance',
      tier: 'HIGH STAKES',
      icon: '🔥',
      color: '#f59e0b',
      principal: 2500,
      interestRate: 0.25,
      repayAmount: 3125,
      desc: 'Massive capital injection to found your own Clan and unlock top-tier Guardians.'
    },
    {
      id: 'sovereign',
      name: 'Astral Sovereign Treasury',
      tier: 'MYTHIC',
      icon: '👑',
      color: '#ec4899',
      principal: 5000,
      interestRate: 0.30,
      repayAmount: 6500,
      desc: 'The ultimate Dragon Treasury vault loan. Maximum purchasing power—do not miss the deadline!'
    },
    {
      id: 'custom',
      name: 'Custom Flexible Loan',
      tier: 'FLEXIBLE',
      icon: '⚖️',
      color: '#fbbf24',
      principal: 0, // User-chosen (100 - 4000 DC)
      interestRate: 0.20,
      repayAmount: 0,
      isCustom: true,
      desc: 'Choose your exact loan amount between 100 DC and 4,000 DC at a flat 20% interest rate.'
    }
  ];

  // Game pages restricted during a 10-day Game Ban
  const GAME_PAGES = [
    'games.html',
    'aether-siege.html',
    'chess.html',
    'space-game.html',
    'fc24-squad-builder.html',
    'murder-mystery.html'
  ];

  function getDC() {
    return parseInt(localStorage.getItem('drag0n_dc') || '0', 10);
  }

  function setDC(val) {
    const clean = Math.max(0, Math.floor(val));
    localStorage.setItem('drag0n_dc', String(clean));
    if (typeof window.updateProfileWidget === 'function') window.updateProfileWidget();
    if (typeof window.updateShopBalance === 'function') window.updateShopBalance();
    const deckDc = document.getElementById('deck-dc-balance');
    if (deckDc) deckDc.innerText = clean + ' DC';
    syncBankToFirebase();
  }

  function getActiveLoan() {
    try {
      return JSON.parse(localStorage.getItem('drag0n_active_loan') || 'null');
    } catch (e) {
      return null;
    }
  }

  function saveActiveLoan(loan) {
    if (loan) {
      localStorage.setItem('drag0n_active_loan', JSON.stringify(loan));
    } else {
      localStorage.removeItem('drag0n_active_loan');
    }
    syncBankToFirebase();
  }

  function getLoanHistory() {
    try {
      return JSON.parse(localStorage.getItem('drag0n_loan_history') || '[]');
    } catch (e) {
      return [];
    }
  }

  function pushLoanHistory(entry) {
    const hist = getLoanHistory();
    hist.unshift(entry);
    localStorage.setItem('drag0n_loan_history', JSON.stringify(hist.slice(0, 20)));
    syncBankToFirebase();
  }

  function getBanUntil() {
    return parseInt(localStorage.getItem('drag0n_game_ban_until') || '0', 10);
  }

  function setBanUntil(ts) {
    if (ts && ts > 0) {
      localStorage.setItem('drag0n_game_ban_until', String(ts));
    } else {
      localStorage.removeItem('drag0n_game_ban_until');
    }
    syncBankToFirebase();
  }

  function syncBankToFirebase() {
    try {
      const user = localStorage.getItem('drag0n_user');
      if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0 && user) {
        const ref = firebase.database().ref('users/' + user.toLowerCase());
        ref.update({
          dc: getDC(),
          activeLoan: getActiveLoan(),
          gameBanUntil: getBanUntil() || null
        });
      }
    } catch (e) {
      // Ignore offline/mock errors
    }
  }

  function formatDuration(ms) {
    if (ms <= 0) return '0m 0s';
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (days > 0) return `${days}d ${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h ${mins}m ${secs}s`;
    return `${mins}m ${secs}s`;
  }

  function isCurrentPageGame() {
    const path = (window.location && window.location.pathname || '').toLowerCase();
    const href = (window.location && window.location.href || '').toLowerCase();
    return GAME_PAGES.some(p => path.endsWith('/' + p) || path.endsWith(p) || href.includes(p));
  }

  // Evaluate overdue loans & trigger 10-day game ban if 15 days expired
  function evaluateLoanAndBanStatus() {
    const now = Date.now();
    const activeLoan = getActiveLoan();

    if (activeLoan && activeLoan.remaining > 0 && now > activeLoan.dueAt) {
      // Loan defaulted after 15 days! Issue 10-day game ban from dueAt (or now if overdue)
      const banStart = now;
      const banEnd = banStart + BAN_DURATION_MS;

      pushLoanHistory({
        planName: activeLoan.planName,
        principal: activeLoan.principal,
        totalOwed: activeLoan.totalOwed,
        paidAmount: activeLoan.paidAmount || 0,
        status: 'DEFAULTED (10-Day Game Ban)',
        timestamp: now
      });

      // Clear defaulted loan and apply the 10-day game ban
      localStorage.removeItem('drag0n_active_loan');
      setBanUntil(banEnd);
    }

    const banUntil = getBanUntil();
    if (banUntil && now >= banUntil) {
      // Ban expired naturally
      setBanUntil(0);
      removeGameBanOverlay();
      return { isBanned: false, banUntil: 0 };
    }

    if (banUntil && now < banUntil) {
      if (isCurrentPageGame()) {
        renderGameBanOverlay(banUntil);
      }
      return { isBanned: true, banUntil: banUntil };
    }

    return { isBanned: false, banUntil: 0 };
  }

  function removeGameBanOverlay() {
    const existing = document.getElementById('dragon-game-ban-overlay');
    if (existing) existing.remove();
  }

  function renderGameBanOverlay(banUntil) {
    // Stop running game loops / canvases where possible
    if (!document.body) return;

    let overlay = document.getElementById('dragon-game-ban-overlay');
    const remainingMs = Math.max(0, banUntil - Date.now());
    const formattedLeft = formatDuration(remainingMs);
    const liftDate = new Date(banUntil).toLocaleString();

    if (overlay) {
      const timerEl = document.getElementById('dragon-ban-countdown');
      if (timerEl) timerEl.textContent = formattedLeft;
      return;
    }

    overlay = document.createElement('div');
    overlay.id = 'dragon-game-ban-overlay';
    overlay.style.cssText = [
      'position: fixed',
      'inset: 0',
      'z-index: 999999',
      'background: radial-gradient(circle at center, rgba(69, 10, 10, 0.96) 0%, rgba(9, 11, 19, 0.99) 100%)',
      'backdrop-filter: blur(18px)',
      '-webkit-backdrop-filter: blur(18px)',
      'display: flex',
      'align-items: center',
      'justify-content: center',
      'padding: 1.5rem',
      'text-align: center',
      'color: #f8fafc'
    ].join(';');

    overlay.innerHTML = `
      <div style="max-width: 560px; width: 100%; background: rgba(18, 24, 38, 0.92); border: 2px solid #ef4444; border-radius: 24px; padding: 2.5rem 2rem; box-shadow: 0 25px 60px rgba(239, 68, 68, 0.35);">
        <div style="width: 76px; height: 76px; margin: 0 auto 1.2rem; border-radius: 50%; background: rgba(239, 68, 68, 0.18); border: 2px solid #ef4444; display: flex; align-items: center; justify-content: center; font-size: 2.4rem;">
          🚫
        </div>
        <div style="display: inline-block; background: rgba(239, 68, 68, 0.2); color: #fca5a5; font-size: 0.75rem; font-weight: 800; letter-spacing: 0.1em; padding: 4px 14px; border-radius: 9999px; margin-bottom: 0.9rem;">
          DRAGON TREASURY ENFORCEMENT
        </div>
        <h2 style="font-size: 2rem; color: #ffffff; margin-bottom: 0.6rem;">10-Day Game Ban Active</h2>
        <p style="color: #cbd5e1; font-size: 0.98rem; line-height: 1.6; margin-bottom: 1.5rem;">
          Your Dragon Bank loan was not paid off within the <strong>15-day repayment window</strong>. Access to all Arcade & Battle games is suspended for 10 days.
        </p>

        <div style="background: rgba(0, 0, 0, 0.45); border: 1px solid rgba(239, 68, 68, 0.35); border-radius: 16px; padding: 1.1rem; margin-bottom: 1.6rem;">
          <div style="font-size: 0.75rem; color: #94a3b8; font-weight: 800; letter-spacing: 0.08em; margin-bottom: 4px;">TIME REMAINING ON GAME BAN</div>
          <div id="dragon-ban-countdown" style="font-size: 1.9rem; font-weight: 800; color: #f87171; font-family: monospace;">${formattedLeft}</div>
          <div style="font-size: 0.78rem; color: #94a3b8; margin-top: 4px;">Lifts on: ${liftDate}</div>
        </div>

        <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 1.4rem;">
          You may still visit Home, Book Club, Animal Chat, Pet Room, and Dragon Bank while serving your game suspension.
        </p>

        <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap;">
          <a href="index.html" style="text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 12px; background: linear-gradient(135deg, #38bdf8, #818cf8); color: #0b0e17; font-weight: 800; font-size: 0.92rem;">
            Return Home
          </a>
          <a href="bank.html" style="text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 12px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); color: #ffffff; font-weight: 700; font-size: 0.92rem;">
            View Dragon Bank
          </a>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
  }

  function takeLoan(planId, customAmount) {
    evaluateLoanAndBanStatus();

    const banUntil = getBanUntil();
    if (banUntil && Date.now() < banUntil) {
      alert('🚫 You cannot take out a new loan while under an active 10-day Game Ban!');
      return false;
    }

    const existing = getActiveLoan();
    if (existing && existing.remaining > 0) {
      alert(`⚠️ You already have an active loan (${existing.planName} — ${existing.remaining} DC remaining). Pay it off before taking another loan!`);
      return false;
    }

    const plan = LOAN_PLANS.find(p => p.id === planId);
    if (!plan) return false;

    let principal = plan.principal;
    let interestRate = plan.interestRate;

    if (plan.isCustom) {
      const parsed = parseInt(customAmount, 10);
      if (isNaN(parsed) || parsed < 100 || parsed > 4000) {
        alert('Please enter a valid custom loan amount between 100 DC and 4,000 DC.');
        return false;
      }
      principal = parsed;
    }

    const totalOwed = Math.ceil(principal * (1 + interestRate));
    const now = Date.now();
    const dueAt = now + LOAN_TERM_MS;

    const confirmMsg =
      `🐉 DRAGON BANK LOAN AGREEMENT\n\n` +
      `Plan: ${plan.name}\n` +
      `Receive Now: +${principal} DC\n` +
      `Interest (${Math.round(interestRate * 100)}%): +${totalOwed - principal} DC\n` +
      `Total to Repay: ${totalOwed} DC\n` +
      `Deadline: 15 Days (${new Date(dueAt).toLocaleDateString()})\n\n` +
      `⚠️ WARNING: Failure to repay the full ${totalOwed} DC within 15 days results in an automatic 10-DAY GAME BAN!\n\n` +
      `Accept these terms and receive ${principal} DC?`;

    if (!confirm(confirmMsg)) return false;

    const loanRecord = {
      id: 'loan_' + now,
      planId: plan.id,
      planName: plan.name,
      icon: plan.icon,
      principal: principal,
      interestRate: interestRate,
      totalOwed: totalOwed,
      paidAmount: 0,
      remaining: totalOwed,
      takenAt: now,
      dueAt: dueAt
    };

    saveActiveLoan(loanRecord);
    setDC(getDC() + principal);
    renderBankUI();
    alert(`✅ Approved! +${principal} DC has been deposited into your balance. Remember to repay ${totalOwed} DC within 15 days!`);
    return true;
  }

  function repayLoan(amount) {
    evaluateLoanAndBanStatus();
    const loan = getActiveLoan();
    if (!loan || loan.remaining <= 0) {
      alert('You do not have an active loan to repay!');
      return false;
    }

    const curDC = getDC();
    let payVal = amount === 'full' ? loan.remaining : parseInt(amount, 10);

    if (isNaN(payVal) || payVal <= 0) {
      alert('Enter a valid DC amount to repay.');
      return false;
    }

    if (payVal > loan.remaining) {
      payVal = loan.remaining;
    }

    if (curDC < payVal) {
      alert(`⚠️ Insufficient Dragon Coins! You tried to pay ${payVal} DC, but your balance is ${curDC} DC.`);
      return false;
    }

    setDC(curDC - payVal);
    loan.paidAmount = (loan.paidAmount || 0) + payVal;
    loan.remaining = Math.max(0, loan.totalOwed - loan.paidAmount);

    if (loan.remaining === 0) {
      pushLoanHistory({
        planName: loan.planName,
        principal: loan.principal,
        totalOwed: loan.totalOwed,
        paidAmount: loan.paidAmount,
        status: 'PAID IN FULL',
        timestamp: Date.now()
      });
      saveActiveLoan(null);
      renderBankUI();
      alert(`🎉 Congratulations! You paid off your ${loan.planName} in full and avoided the 10-day game ban!`);
    } else {
      saveActiveLoan(loan);
      renderBankUI();
      alert(`✅ Payment of ${payVal} DC received! Remaining loan balance: ${loan.remaining} DC.`);
    }
    return true;
  }

  // Render full Dragon Bank UI if bank containers exist on the current page
  function renderBankUI() {
    const root = document.getElementById('dragon-bank-app');
    const shopBanner = document.getElementById('shop-loan-status-banner');

    const status = evaluateLoanAndBanStatus();
    const loan = getActiveLoan();
    const curDC = getDC();

    const bankBalanceEl = document.getElementById('bank-dc-balance');
    if (bankBalanceEl) bankBalanceEl.textContent = `${curDC} DC`;

    // Mini status widget inside shop.html if present
    if (shopBanner) {
      if (status.isBanned) {
        shopBanner.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; background:rgba(239,68,68,0.12); border:1px solid rgba(239,68,68,0.45); padding:1rem 1.4rem; border-radius:16px;">
            <div>
              <strong style="color:#f87171;">🚫 10-Day Game Ban Active</strong>
              <div style="font-size:0.86rem; color:#cbd5e1;">Defaulted 15-day loan penalty — ${formatDuration(status.banUntil - Date.now())} remaining.</div>
            </div>
            <a href="bank.html" style="text-decoration:none; padding:8px 18px; border-radius:12px; background:#ef4444; color:#fff; font-weight:800; font-size:0.85rem;">View Bank Status</a>
          </div>
        `;
      } else if (loan) {
        const leftMs = Math.max(0, loan.dueAt - Date.now());
        shopBanner.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.4); padding:1rem 1.4rem; border-radius:16px;">
            <div>
              <strong style="color:#fbbf24;">🏦 Active Loan: ${loan.planName} (${loan.remaining} DC owed)</strong>
              <div style="font-size:0.86rem; color:#cbd5e1;">Due in <strong>${formatDuration(leftMs)}</strong> — Pay on time to avoid a 10-day game ban!</div>
            </div>
            <div style="display:flex; gap:8px;">
              <button onclick="window.DragonBank.repayLoan('full')" style="padding:8px 16px; border-radius:12px; background:linear-gradient(135deg,#34d399,#10b981); color:#0b0e17; font-weight:800; border:none; cursor:pointer; font-size:0.85rem;">Pay Full (${loan.remaining} DC)</button>
              <a href="bank.html" style="text-decoration:none; padding:8px 16px; border-radius:12px; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15); color:#fff; font-weight:700; font-size:0.85rem;">Manage Loan</a>
            </div>
          </div>
        `;
      } else {
        shopBanner.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; background:linear-gradient(135deg, rgba(56,189,248,0.1), rgba(234,179,8,0.1)); border:1px solid rgba(234,179,8,0.35); padding:1rem 1.4rem; border-radius:16px;">
            <div>
              <strong style="color:#fbbf24;">🏦 Need Dragon Coins Now? Visit the Dragon Bank!</strong>
              <div style="font-size:0.86rem; color:#cbd5e1;">Choose from 6 instant DC loan options (150 DC up to 5,000 DC). Repay within 15 days or face a 10-day game ban!</div>
            </div>
            <a href="bank.html" style="text-decoration:none; padding:9px 20px; border-radius:12px; background:linear-gradient(135deg,#fbbf24,#f59e0b); color:#0f172a; font-weight:800; font-size:0.88rem; box-shadow:0 4px 14px rgba(234,179,8,0.3);">Open Dragon Bank →</a>
          </div>
        `;
      }
    }

    if (!root) return;

    // 1. Render Active Status / Ban / Repayment Dashboard
    const statusContainer = document.getElementById('bank-active-status');
    if (statusContainer) {
      if (status.isBanned) {
        const rem = formatDuration(status.banUntil - Date.now());
        statusContainer.innerHTML = `
          <div class="glass-card" style="border-color:#ef4444; background:linear-gradient(135deg, rgba(239,68,68,0.16), rgba(15,23,42,0.9)); margin-bottom:2rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
              <div>
                <span style="background:rgba(239,68,68,0.25); color:#fca5a5; padding:4px 12px; border-radius:9999px; font-size:0.75rem; font-weight:800;">ACCOUNT PENALTY ACTIVE</span>
                <h2 style="color:#f87171; font-size:1.8rem; margin:0.5rem 0 0.3rem;">🚫 10-Day Game Ban In Effect</h2>
                <p style="color:#cbd5e1; margin:0; font-size:0.95rem;">You failed to repay your loan within 15 days. All games and new loans are locked until the ban expires.</p>
              </div>
              <div style="background:rgba(0,0,0,0.45); padding:1rem 1.5rem; border-radius:16px; border:1px solid rgba(239,68,68,0.4); text-align:center;">
                <div style="font-size:0.72rem; color:#94a3b8; font-weight:800;">BAN EXPIRES IN</div>
                <div id="bank-ban-live-timer" style="font-size:1.6rem; font-weight:800; color:#f87171; font-family:monospace;">${rem}</div>
              </div>
            </div>
          </div>
        `;
      } else if (loan) {
        const leftMs = Math.max(0, loan.dueAt - Date.now());
        const pctPaid = Math.min(100, Math.round(((loan.paidAmount || 0) / loan.totalOwed) * 100));
        const isUrgent = leftMs < 3 * 24 * 60 * 60 * 1000;

        statusContainer.innerHTML = `
          <div class="glass-card" style="border-color:${isUrgent ? '#ef4444' : '#fbbf24'}; background:linear-gradient(135deg, rgba(245,158,11,0.12), rgba(15,23,42,0.9)); margin-bottom:2.2rem;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1.2rem; margin-bottom:1.2rem;">
              <div>
                <span style="background:rgba(251,191,36,0.2); color:#fbbf24; padding:4px 12px; border-radius:9999px; font-size:0.75rem; font-weight:800;">ACTIVE 15-DAY LOAN CONTRACT</span>
                <h2 style="font-size:1.85rem; margin:0.5rem 0 0.2rem; color:#fff;">${loan.icon || '🏦'} ${loan.planName}</h2>
                <p style="color:#cbd5e1; margin:0; font-size:0.9rem;">
                  Borrowed: <strong>${loan.principal} DC</strong> • Total w/ Interest: <strong>${loan.totalOwed} DC</strong> • Paid so far: <strong style="color:#34d399;">${loan.paidAmount || 0} DC</strong>
                </p>
              </div>
              <div style="display:flex; gap:1rem; flex-wrap:wrap;">
                <div style="background:rgba(0,0,0,0.45); padding:0.85rem 1.3rem; border-radius:14px; border:1px solid rgba(251,191,36,0.3); text-align:center;">
                  <div style="font-size:0.7rem; color:#94a3b8; font-weight:800;">REMAINING DEBT</div>
                  <div style="font-size:1.5rem; font-weight:800; color:#fbbf24;">${loan.remaining} DC</div>
                </div>
                <div style="background:rgba(0,0,0,0.45); padding:0.85rem 1.3rem; border-radius:14px; border:1px solid ${isUrgent ? '#ef4444' : 'rgba(56,189,248,0.3)'}; text-align:center;">
                  <div style="font-size:0.7rem; color:#94a3b8; font-weight:800;">15-DAY DEADLINE</div>
                  <div id="bank-due-live-timer" style="font-size:1.5rem; font-weight:800; color:${isUrgent ? '#f87171' : '#38bdf8'}; font-family:monospace;">${formatDuration(leftMs)}</div>
                </div>
              </div>
            </div>

            <!-- Repayment Progress Bar -->
            <div style="background:rgba(0,0,0,0.5); height:12px; border-radius:999px; overflow:hidden; margin-bottom:1.2rem; border:1px solid rgba(255,255,255,0.08);">
              <div style="width:${pctPaid}%; height:100%; background:linear-gradient(90deg, #34d399, #38bdf8); transition:width 0.3s ease;"></div>
            </div>

            <!-- Repayment Controls -->
            <div style="display:flex; gap:0.8rem; align-items:center; flex-wrap:wrap;">
              <button onclick="window.DragonBank.repayLoan('full')" style="padding:0.75rem 1.5rem; border-radius:12px; background:linear-gradient(135deg, #34d399, #10b981); color:#0b0e17; font-weight:800; border:none; cursor:pointer; font-size:0.92rem;">
                ✅ Pay Off Full Balance (${loan.remaining} DC)
              </button>
              <div style="display:flex; gap:0.5rem; align-items:center; flex:1; min-width:230px;">
                <input type="number" id="bank-partial-repay-input" min="1" max="${loan.remaining}" placeholder="Partial DC amount..." style="margin:0; padding:0.7rem 1rem; border-radius:12px; background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.18); color:#fff; width:180px;">
                <button onclick="window.DragonBank.repayLoan(document.getElementById('bank-partial-repay-input').value)" style="padding:0.72rem 1.2rem; border-radius:12px; background:rgba(56,189,248,0.2); border:1px solid #38bdf8; color:#38bdf8; font-weight:800; cursor:pointer; font-size:0.9rem;">
                  Make Partial Payment
                </button>
              </div>
            </div>
            <div style="margin-top:0.9rem; font-size:0.8rem; color:#fca5a5;">
              ⚠️ Warning: If the balance reaches 0s remaining after 15 days without full repayment, a <strong>10-day Game Ban</strong> is automatically enforced.
            </div>
          </div>
        `;
      } else {
        statusContainer.innerHTML = `
          <div class="glass-card" style="border-color:rgba(52,211,153,0.35); margin-bottom:2rem; padding:1.4rem 1.8rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
              <div>
                <span style="color:#34d399; font-weight:800; font-size:0.82rem; letter-spacing:0.06em;">GOOD STANDING • NO ACTIVE DEBT</span>
                <h3 style="margin:0.25rem 0 0; font-size:1.35rem; color:#fff;">Select any loan package below to receive instant Dragon Coins</h3>
              </div>
              <div style="font-size:0.85rem; color:var(--text-muted);">
                Repayment Window: <strong style="color:#38bdf8;">15 Days</strong> • Default Penalty: <strong style="color:#f87171;">10-Day Game Ban</strong>
              </div>
            </div>
          </div>
        `;
      }
    }

    // 2. Render All 6 Loan Options Grid
    const plansGrid = document.getElementById('bank-plans-grid');
    if (plansGrid) {
      const disableBorrow = Boolean(loan) || status.isBanned;
      plansGrid.innerHTML = LOAN_PLANS.map(plan => {
        if (plan.isCustom) {
          return `
            <div class="glass-card" style="border-color:${plan.color}55; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.8rem;">
                  <span style="font-size:2.2rem;">${plan.icon}</span>
                  <span style="background:${plan.color}22; color:${plan.color}; padding:3px 10px; border-radius:9999px; font-size:0.72rem; font-weight:800;">${plan.tier} • 20% APR</span>
                </div>
                <h3 style="font-size:1.35rem; color:#fff; margin-bottom:0.4rem;">${plan.name}</h3>
                <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:1rem;">${plan.desc}</p>
                <div style="background:rgba(0,0,0,0.4); padding:0.9rem; border-radius:12px; border:1px solid rgba(255,255,255,0.08); margin-bottom:1rem;">
                  <label style="font-size:0.75rem; font-weight:800; color:#94a3b8; display:block; margin-bottom:6px;">ENTER AMOUNT (100 - 4,000 DC)</label>
                  <input type="number" id="custom-loan-amount" min="100" max="4000" step="50" value="600" oninput="window.DragonBank.updateCustomPreview(this.value)" style="width:100%; margin:0 0 8px 0; padding:8px 10px; border-radius:8px; background:rgba(15,23,42,0.9); border:1px solid ${plan.color}; color:#fff; font-weight:700;">
                  <div id="custom-loan-preview" style="font-size:0.82rem; color:#cbd5e1;">
                    Repay <strong style="color:#fbbf24;">720 DC</strong> within <strong>15 days</strong>
                  </div>
                </div>
              </div>
              <button ${disableBorrow ? 'disabled' : ''} onclick="window.DragonBank.takeLoan('custom', document.getElementById('custom-loan-amount').value)" style="width:100%; padding:0.8rem; border-radius:12px; background:linear-gradient(135deg, ${plan.color}, #f59e0b); color:#0b0e17; font-weight:800; border:none; cursor:${disableBorrow ? 'not-allowed' : 'pointer'}; opacity:${disableBorrow ? '0.45' : '1'};">
                ${disableBorrow ? (status.isBanned ? 'Locked (Game Ban)' : 'Active Loan In Progress') : 'Borrow Custom DC'}
              </button>
            </div>
          `;
        }

        return `
          <div class="glass-card" style="border-color:${plan.color}55; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.8rem;">
                <span style="font-size:2.2rem;">${plan.icon}</span>
                <span style="background:${plan.color}22; color:${plan.color}; padding:3px 10px; border-radius:9999px; font-size:0.72rem; font-weight:800;">${plan.tier} • ${Math.round(plan.interestRate * 100)}% FEE</span>
              </div>
              <h3 style="font-size:1.35rem; color:#fff; margin-bottom:0.4rem;">${plan.name}</h3>
              <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:1rem;">${plan.desc}</p>

              <div style="background:rgba(0,0,0,0.4); padding:0.9rem 1rem; border-radius:12px; border:1px solid rgba(255,255,255,0.08); margin-bottom:1.1rem; font-size:0.86rem;">
                <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                  <span style="color:#94a3b8;">Instant Payout:</span>
                  <strong style="color:#34d399;">+${plan.principal} DC</strong>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                  <span style="color:#94a3b8;">Total Repayment:</span>
                  <strong style="color:#fbbf24;">${plan.repayAmount} DC</strong>
                </div>
                <div style="display:flex; justify-content:space-between;">
                  <span style="color:#94a3b8;">Term / Penalty:</span>
                  <strong style="color:#f87171;">15 Days / 10d Ban</strong>
                </div>
              </div>
            </div>

            <button ${disableBorrow ? 'disabled' : ''} onclick="window.DragonBank.takeLoan('${plan.id}')" style="width:100%; padding:0.8rem; border-radius:12px; background:${plan.color}; color:#0b0e17; font-weight:800; border:none; cursor:${disableBorrow ? 'not-allowed' : 'pointer'}; opacity:${disableBorrow ? '0.45' : '1'};">
              ${disableBorrow ? (status.isBanned ? 'Locked (Game Ban)' : 'Active Loan In Progress') : `Borrow +${plan.principal} DC`}
            </button>
          </div>
        `;
      }).join('');
    }

    // 3. Render Loan History Ledger
    const historyEl = document.getElementById('bank-history-list');
    if (historyEl) {
      const hist = getLoanHistory();
      if (hist.length === 0) {
        historyEl.innerHTML = `<div style="color:var(--text-muted); font-size:0.9rem; text-align:center; padding:1.2rem;">No completed or defaulted loans yet.</div>`;
      } else {
        historyEl.innerHTML = hist.map(h => {
          const isDefault = String(h.status).includes('DEFAULTED');
          return `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding:0.75rem 1rem; background:rgba(0,0,0,0.35); border-radius:10px; border:1px solid rgba(255,255,255,0.06);">
              <div>
                <strong style="color:#fff;">${h.planName}</strong>
                <span style="color:#94a3b8; font-size:0.82rem; margin-left:8px;">Principal: ${h.principal} DC • Total: ${h.totalOwed} DC</span>
              </div>
              <div style="display:flex; align-items:center; gap:10px;">
                <span style="font-size:0.75rem; color:#64748b;">${new Date(h.timestamp).toLocaleDateString()}</span>
                <span style="padding:3px 10px; border-radius:9999px; font-size:0.72rem; font-weight:800; background:${isDefault ? 'rgba(239,68,68,0.2)' : 'rgba(52,211,153,0.2)'}; color:${isDefault ? '#f87171' : '#34d399'};">
                  ${h.status}
                </span>
              </div>
            </div>
          `;
        }).join('');
      }
    }
  }

  function updateCustomPreview(val) {
    const preview = document.getElementById('custom-loan-preview');
    if (!preview) return;
    const num = parseInt(val, 10);
    if (isNaN(num) || num < 100 || num > 4000) {
      preview.innerHTML = `<span style="color:#f87171;">Enter between 100 and 4,000 DC</span>`;
      return;
    }
    const owed = Math.ceil(num * 1.20);
    preview.innerHTML = `Repay <strong style="color:#fbbf24;">${owed} DC</strong> within <strong>15 days</strong>`;
  }

  // Inject quick "Bank" pill next to Shop in top navigation across pages if not present
  function injectBankNavPill() {
    const navActions = document.querySelector('.top-nav-actions');
    if (navActions && !navActions.querySelector('a[href="bank.html"]')) {
      const bankLink = document.createElement('a');
      bankLink.href = 'bank.html';
      const activeLoan = getActiveLoan();
      const banUntil = getBanUntil();
      const isBanned = banUntil && Date.now() < banUntil;
      bankLink.style.cssText = isBanned
        ? 'background: rgba(239, 68, 68, 0.2); border: 1px solid #ef4444; padding: 6px 14px; border-radius: 20px; font-weight: 800; color: #f87171; text-decoration: none; font-size: 0.82rem;'
        : (activeLoan
            ? 'background: rgba(56, 189, 248, 0.16); border: 1px solid rgba(56, 189, 248, 0.45); padding: 6px 14px; border-radius: 20px; font-weight: 800; color: #38bdf8; text-decoration: none; font-size: 0.82rem;'
            : 'background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.15); padding: 6px 14px; border-radius: 20px; font-weight: 800; color: #e2e8f0; text-decoration: none; font-size: 0.82rem;');
      bankLink.textContent = isBanned ? '🚫 Banned' : (activeLoan ? `🏦 ${activeLoan.remaining} DC` : '🏦 Bank');
      navActions.insertBefore(bankLink, navActions.firstChild);
    }
  }

  window.DragonBank = {
    LOAN_PLANS,
    LOAN_TERM_MS,
    BAN_DURATION_MS,
    takeLoan,
    repayLoan,
    getActiveLoan,
    getBanUntil,
    evaluateLoanAndBanStatus,
    renderBankUI,
    updateCustomPreview
  };

  function initDragonBank() {
    evaluateLoanAndBanStatus();
    injectBankNavPill();
    renderBankUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDragonBank);
  } else {
    initDragonBank();
  }

  // Live 1-second ticker to update countdowns & enforce instant expiration
  setInterval(() => {
    const status = evaluateLoanAndBanStatus();
    const loan = getActiveLoan();

    const dueTimer = document.getElementById('bank-due-live-timer');
    if (dueTimer && loan) {
      dueTimer.textContent = formatDuration(Math.max(0, loan.dueAt - Date.now()));
    }

    const banTimer = document.getElementById('bank-ban-live-timer');
    if (banTimer && status.isBanned) {
      banTimer.textContent = formatDuration(Math.max(0, status.banUntil - Date.now()));
    }
  }, 1000);
})();
