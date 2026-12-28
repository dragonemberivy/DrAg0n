/* ----------------------------------------------------
   DRAG0N MURDER MYSTERY — DETECTIVE DEDUCTION ENGINE
   3 Complete Cases • Clues • Interrogations • Accusation
   ---------------------------------------------------- */
(function() {
  const CASES = [
    {
      id: 'conservatory',
      title: 'The Midnight Conservatory',
      setting: 'Vance Manor — Rainy Autumn Night',
      difficulty: 'ROOKIE',
      color: '#38bdf8',
      rewardDC: 150,
      rewardXP: 180,
      victim: 'Lord Alistair Vance',
      summary: 'At 11:45 PM, Lord Vance collapsed beside the glass fountain in his locked conservatory. Four guests were inside the manor. Search every room, interrogate each suspect, and expose the killer.',
      solution: {
        culprit: 'evelyn',
        weapon: 'Silver Letter Opener',
        motive: 'Hidden Debt & Will Forgery'
      },
      weapons: ['Silver Letter Opener', 'Bitter Nightshade Tea', 'Bronze Candlestick', 'Silk Scarf'],
      motives: ['Hidden Debt & Will Forgery', 'Stolen Family Necklace', 'Rival Business Deal', 'Old Childhood Grudge'],
      clues: [
        { id: 'c1', room: 'Glass Conservatory', icon: '🌿', title: 'Muddy Conservatory Print', detail: 'Size 7 heel print pressed into fresh soil beside a shattered orchid pot. A trace of crimson ink clings to the edge.', linksTo: 'evelyn' },
        { id: 'c2', room: 'Study Desk', icon: '📜', title: 'Shredded Will Draft', detail: 'Half-burned paper in the grate reads: “I revoke all estate rights from Evelyn Sterling effective tomorrow morning.”', linksTo: 'evelyn' },
        { id: 'c3', room: 'Silver Pantry', icon: '🗡️', title: 'Missing Letter Opener', detail: 'The velvet case is empty. A faint metallic smudge sits on the doorframe facing the servant’s corridor.', linksTo: 'evelyn' },
        { id: 'c4', room: 'Tea Parlor', icon: '🍵', title: 'Warm Herbal Teacup', detail: 'Smells strongly of chamomile and honey. Lab test shows NO poison — Lord Vance drank it safely at 10:30 PM.', linksTo: 'marcus' },
        { id: 'c5', room: 'Library Balcony', icon: '🕰️', title: 'Stopped Pocket Watch', detail: 'Cracked on the marble floor at exactly 11:42 PM. Beside it lies a torn cufflink engraved with “V”.', linksTo: 'julian' },
        { id: 'c6', room: 'Fireplace Hall', icon: '✉️', title: 'Gambling Notice', detail: 'An overdue ledger stamped in crimson ink demands 50,000 crowns from E. Sterling by midnight.', linksTo: 'evelyn' }
      ],
      suspects: [
        {
          id: 'evelyn',
          name: 'Evelyn Sterling',
          role: 'The Business Partner',
          icon: '👩‍💼',
          color: '#ec4899',
          alibi: '“I stayed in the Fireplace Hall all evening writing letters. I never stepped near the conservatory or touched Lord Vance’s will.”',
          breakClue: 'c2',
          confession: '“Fine! He was going to cut me out and ruin me over those debts! I took the silver letter opener from the pantry and confronted him in the conservatory at 11:40!”'
        },
        {
          id: 'marcus',
          name: 'Dr. Marcus Hale',
          role: 'The Family Physician',
          icon: '👨‍⚕️',
          color: '#34d399',
          alibi: '“I brewed him chamomile tea at 10:30 PM to help him sleep, then retired to the study until the scream.”',
          breakClue: 'c4',
          confession: '“The tea was completely harmless—just chamomile and honey. Test it yourself! I have nothing to hide.”'
        },
        {
          id: 'julian',
          name: 'Julian Vance',
          role: 'The Nephew',
          icon: '🧑‍🎨',
          color: '#fbbf24',
          alibi: '“I was arguing with my uncle earlier about painting the gallery, yes—I dropped my cufflink leaving at 11:00 PM, not 11:42.”',
          breakClue: 'c5',
          confession: '“Look, we argued over money, and my watch snapped on the balcony rail—but I swear I left him alive and furious!”'
        },
        {
          id: 'clara',
          name: 'Clara Beaumont',
          role: 'The Head Gardener',
          icon: '👩‍🌾',
          color: '#a855f7',
          alibi: '“I locked the greenhouse shed at 9:30 PM and slept above the stables. Only heels could leave a size 7 mark in my soil.”',
          breakClue: 'c1',
          confession: '“Those aren’t my boots! Only Evelyn wears crimson-inked heels around this manor!”'
        }
      ]
    },
    {
      id: 'express',
      title: 'The Starlight Express',
      setting: 'Midnight Alpine Sleeper Train',
      difficulty: 'DETECTIVE',
      color: '#c084fc',
      rewardDC: 200,
      rewardXP: 240,
      victim: 'Conductor Victor Moretti',
      summary: 'A blizzard traps the Starlight Express between snowy peaks. Inside Car 4, Conductor Moretti is found slumped over his desk. Uncover the killer before dawn breaks at the border station!',
      solution: {
        culprit: 'dante',
        weapon: 'Poisoned Espresso',
        motive: 'Smuggled Painting Exposed'
      },
      weapons: ['Poisoned Espresso', 'Steel Wrench', 'Heavy Luggage Strap', 'Glass Decanter'],
      motives: ['Smuggled Painting Exposed', 'Ticket Refund Dispute', 'Inherited Rail Shares', 'Missed Connection'],
      clues: [
        { id: 'e1', room: 'Dining Car', icon: '☕', title: 'Bitter Espresso Cup', detail: 'Half-empty cup on Victor’s tray leaves a pale violet residue along the porcelain rim.', linksTo: 'dante' },
        { id: 'e2', room: 'Baggage Vault', icon: '🖼️', title: 'Rolled Canvas Tube', detail: 'A priceless stolen landscape is tucked beneath Dante’s monogrammed leather coat.', linksTo: 'dante' },
        { id: 'e3', room: 'Sleeper Car 2', icon: '🧪', title: 'Empty Violet Vial', detail: 'Hidden inside a hollow chess king inside Dante’s luggage compartment.', linksTo: 'dante' },
        { id: 'e4', room: 'Engine Cab', icon: '🔧', title: 'Oiled Steel Wrench', detail: 'Covered cleanly in soot and grease—no blood, no prints outside the engineer’s gloves.', linksTo: 'tomas' },
        { id: 'e5', room: 'Conductor Desk', icon: '📋', title: 'Customs Inspection Note', detail: 'Victor wrote: “Alert border police at dawn—suspect art thief in Sleeper Car 2.”', linksTo: 'dante' },
        { id: 'e6', room: 'Observation Deck', icon: '🎟️', title: 'Forged Ticket Stub', detail: 'Issued to “D. Russo” with smudged ink—clearly printed to board under a fake name.', linksTo: 'dante' }
      ],
      suspects: [
        {
          id: 'dante',
          name: 'Dante Russo',
          role: 'The Art Collector',
          icon: '🕴️',
          color: '#a855f7',
          alibi: '“I bought espresso for myself only, and I have no idea what is inside the Baggage Vault. I am traveling under my real name.”',
          breakClue: 'e3',
          confession: '“Moretti caught me with the stolen painting and planned to hand me to border police at dawn! I slipped the vial into his espresso while the lights flickered!”'
        },
        {
          id: 'nadia',
          name: 'Nadia Chen',
          role: 'The Journalist',
          icon: '👩‍💻',
          color: '#38bdf8',
          alibi: '“I was interviewing passengers in the Observation Deck when I spotted a man rushing toward Sleeper Car 2 with a dark coat.”',
          breakClue: 'e6',
          confession: '“I noticed Russo’s ticket looked off—his boarding pass didn’t match the passenger ledger!”'
        },
        {
          id: 'tomas',
          name: 'Tomas Novak',
          role: 'The Chief Engineer',
          icon: '👷',
          color: '#fbbf24',
          alibi: '“We hit a snowdrift at 11:30. I stayed in the Engine Cab fixing the brake valve with my steel wrench.”',
          breakClue: 'e4',
          confession: '“My wrench hasn’t left the engine cab all night. Check the coal dust!”'
        },
        {
          id: 'sofia',
          name: 'Sofia Laurent',
          role: 'The Violinist',
          icon: '🎻',
          color: '#f472b6',
          alibi: '“I locked my cabin after rehearsing at 10:00 PM. I smelled bitter almonds near the Dining Car around 11:45.”',
          breakClue: 'e1',
          confession: '“I saw that exact porcelain espresso cup being carried by Dante toward Car 4!”'
        }
      ]
    },
    {
      id: 'arcade',
      title: 'Shadows of the Obsidian Arcade',
      setting: 'DrAg0n Cyber Tournament Arena',
      difficulty: 'MASTER',
      color: '#ec4899',
      rewardDC: 250,
      rewardXP: 320,
      victim: 'Champion Kairos',
      summary: 'Moments before the neon Grand Finals, the power blacks out and Champion Kairos is knocked out cold beside the trophy vault. Four finalists remain inside. Crack the case to claim the Master bounty!',
      solution: {
        culprit: 'vex',
        weapon: 'Overclocked EMP Gauntlet',
        motive: 'Rigged Tournament Bracket'
      },
      weapons: ['Overclocked EMP Gauntlet', 'Carbon Trophy Stand', 'Loose Power Cable', 'Laser Pointer Rig'],
      motives: ['Rigged Tournament Bracket', 'Unpaid Prize Split', 'Deleted Save File', 'Stolen Neon Hoodie'],
      clues: [
        { id: 'a1', room: 'Main Stage', icon: '⚡', title: 'Scorched Stage Floor', detail: 'Radial burn marks radiate outward—created by a handheld EMP pulse device, not a loose wire.', linksTo: 'vex' },
        { id: 'a2', room: 'Control Booth', icon: '💾', title: 'Altered Bracket Log', detail: 'Admin log at 9:58 PM shows user “VEX_09” rewrote the Finals bracket to force an unfair matchup.', linksTo: 'vex' },
        { id: 'a3', room: 'Locker Room', icon: '🧤', title: 'Charred Circuit Glove', detail: 'Stuffed inside locker #9—matches the exact scorch radius found on the Main Stage.', linksTo: 'vex' },
        { id: 'a4', room: 'Trophy Vault', icon: '🏆', title: 'Intact Trophy Stand', detail: 'Heavy and untouched. Dust layer is unbroken—not used as a weapon.', linksTo: 'nyx' },
        { id: 'a5', room: 'Snack Lounge', icon: '🧋', title: 'Receipt Timestamp', detail: 'Shows Mia bought two boba teas at 9:57 PM across the building—solid alibi.', linksTo: 'mia' },
        { id: 'a6', room: 'Server Rack', icon: '🔑', title: 'Cloned Keycard', detail: 'Taped behind the router with a note from Kairos: “Found Vex cheating—reporting after Finals.”', linksTo: 'vex' }
      ],
      suspects: [
        {
          id: 'vex',
          name: 'Vex Kuro',
          role: 'The Rival Finalist',
          icon: '🕶️',
          color: '#ec4899',
          alibi: '“I never touched the bracket logs and I don’t even own any EMP tech. My locker has nothing but controllers.”',
          breakClue: 'a3',
          confession: '“Alright! Kairos discovered I rigged the bracket! I triggered my overclocked EMP glove during the blackout to stop him from reporting me!”'
        },
        {
          id: 'mia',
          name: 'Mia Volt',
          role: 'The Stream Host',
          icon: '🎧',
          color: '#38bdf8',
          alibi: '“I was in the Snack Lounge grabbing boba when the lights died—check the printed receipt!”',
          breakClue: 'a5',
          confession: '“9:57 PM sharp! I even tipped the barista!”'
        },
        {
          id: 'nyx',
          name: 'Nyx Sterling',
          role: 'The Security Lead',
          icon: '🛡️',
          color: '#34d399',
          alibi: '“I locked the Trophy Vault right after the opening ceremony. Nobody touched the trophy stand.”',
          breakClue: 'a4',
          confession: '“See that unbroken dust? The vault was completely secure.”'
        },
        {
          id: 'orion',
          name: 'Orion Flux',
          role: 'The Sound Tech',
          icon: '🎛️',
          color: '#fbbf24',
          alibi: '“I was rewiring subwoofers behind the booth. I heard the EMP snap right before the breakers tripped.”',
          breakClue: 'a1',
          confession: '“A normal cable wouldn’t leave a radial scorch mark like that—that’s custom EMP gear!”'
        }
      ]
    }
  ];

  const SOLVED_KEY = 'drag0n_mystery_solved';
  let activeCase = null;
  let foundClues = new Set();
  let questioned = new Set();
  let presentedClues = new Set();
  let mistakesLeft = 3;
  let caseSolved = false;
  let selectedSuspectId = null;

  function loadSolvedCases() {
    try {
      return JSON.parse(localStorage.getItem(SOLVED_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function markCaseSolved(caseId) {
    const solved = loadSolvedCases();
    if (!solved.includes(caseId)) {
      solved.push(caseId);
      localStorage.setItem(SOLVED_KEY, JSON.stringify(solved));
    }
  }

  function awardDCAndXP(dc, xp) {
    const curDC = parseInt(localStorage.getItem('drag0n_dc') || '0', 10);
    localStorage.setItem('drag0n_dc', String(curDC + dc));
    if (window.addXP) window.addXP(xp);
    if (window.updateProfileWidget) window.updateProfileWidget();
  }

  function renderCaseSelector() {
    const grid = document.getElementById('mm-case-selector');
    const board = document.getElementById('mm-game-board');
    if (board) board.style.display = 'none';
    if (!grid) return;
    grid.style.display = 'grid';

    const solved = loadSolvedCases();
    grid.innerHTML = CASES.map(c => {
      const isDone = solved.includes(c.id);
      return `
        <div class="glass-card" style="border-color:${c.color}88; display:flex; flex-direction:column; justify-content:space-between; padding:1.7rem;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.8rem;">
              <span style="background:${c.color}28; color:${c.color}; padding:4px 12px; border-radius:9999px; font-size:0.72rem; font-weight:800; letter-spacing:0.08em;">${c.difficulty}</span>
              ${isDone
                ? `<span style="background:rgba(52,211,153,0.22); color:#34d399; padding:4px 10px; border-radius:9999px; font-size:0.72rem; font-weight:800;">✅ SOLVED</span>`
                : `<span style="color:#fbbf24; font-weight:800; font-size:0.82rem;">+${c.rewardDC} DC</span>`}
            </div>
            <h3 style="font-size:1.55rem; color:#fff; margin-bottom:0.3rem;">${c.title}</h3>
            <div style="font-size:0.82rem; color:${c.color}; font-weight:700; margin-bottom:0.8rem;">${c.setting}</div>
            <p style="font-size:0.9rem; color:#cbd5e1; line-height:1.55;">${c.summary}</p>
          </div>
          <button type="button" onclick="window.MurderMystery.startCase('${c.id}')" style="width:100%; margin-top:1rem; padding:0.85rem;">
            ${isDone ? '🔎 Replay Case' : '🕵️ Investigate Case'}
          </button>
        </div>
      `;
    }).join('');
  }

  function startCase(caseId) {
    activeCase = CASES.find(c => c.id === caseId);
    if (!activeCase) return;

    foundClues = new Set();
    questioned = new Set();
    presentedClues = new Set();
    mistakesLeft = 3;
    caseSolved = false;
    selectedSuspectId = activeCase.suspects[0].id;

    document.getElementById('mm-case-selector').style.display = 'none';
    document.getElementById('mm-game-board').style.display = 'block';
    document.getElementById('mm-active-title').textContent = activeCase.title;
    document.getElementById('mm-active-sub').textContent = `${activeCase.setting} • Victim: ${activeCase.victim}`;
    document.getElementById('mm-active-summary').textContent = activeCase.summary;
    document.getElementById('mm-feedback').style.display = 'none';

    const noteEl = document.getElementById('mm-notebook');
    if (noteEl) noteEl.value = localStorage.getItem('drag0n_mm_note_' + activeCase.id) || '';

    populateAccusationForm();
    renderBoard();
  }

  function renderBoard() {
    if (!activeCase) return;

    document.getElementById('mm-stat-clues').textContent = `${foundClues.size}/${activeCase.clues.length}`;
    document.getElementById('mm-stat-suspects').textContent = `${questioned.size}/${activeCase.suspects.length}`;
    document.getElementById('mm-stat-tries').textContent = '❤️'.repeat(Math.max(0, mistakesLeft));

    // Render Rooms / Evidence Grid
    const cluesGrid = document.getElementById('mm-clues-grid');
    cluesGrid.innerHTML = activeCase.clues.map(clue => {
      const discovered = foundClues.has(clue.id);
      return `
        <button type="button" onclick="window.MurderMystery.inspectRoom('${clue.id}')" style="text-align:left; border-radius:16px; padding:1rem; background:${discovered ? 'rgba(56,189,248,0.14)' : 'rgba(11,14,23,0.7)'}; border:1.5px solid ${discovered ? '#38bdf8' : 'rgba(255,255,255,0.12)'}; color:#fff; cursor:pointer; display:flex; flex-direction:column; gap:0.35rem; box-shadow:none; animation:none;">
          <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
            <span style="font-size:1.5rem;">${discovered ? clue.icon : '🚪'}</span>
            <span style="font-size:0.68rem; font-weight:800; color:${discovered ? '#34d399' : '#fbbf24'};">${discovered ? 'CLUE LOGGED' : 'SEARCH ROOM'}</span>
          </div>
          <div style="font-weight:800; font-size:0.95rem; color:#fff;">${clue.room}</div>
          <div style="font-size:0.8rem; color:#cbd5e1; line-height:1.4;">
            ${discovered ? `<strong>${clue.title}:</strong> ${clue.detail}` : 'Click to inspect this location for physical evidence.'}
          </div>
        </button>
      `;
    }).join('');

    // Render Suspect Buttons
    const susList = document.getElementById('mm-suspects-list');
    susList.innerHTML = activeCase.suspects.map(s => {
      const isActive = s.id === selectedSuspectId;
      const isQ = questioned.has(s.id);
      const isBroken = presentedClues.has(s.id);
      return `
        <button type="button" onclick="window.MurderMystery.selectSuspect('${s.id}')" style="width:100%; justify-content:flex-start; text-align:left; padding:0.75rem 1rem; border-radius:14px; background:${isActive ? `${s.color}28` : 'rgba(11,14,23,0.65)'}; border:1.5px solid ${isActive ? s.color : 'rgba(255,255,255,0.12)'}; color:#fff; box-shadow:none; animation:none;">
          <span style="font-size:1.6rem;">${s.icon}</span>
          <div style="flex:1;">
            <div style="font-weight:800; font-size:0.94rem;">${s.name}</div>
            <div style="font-size:0.74rem; color:#cbd5e1;">${s.role}</div>
          </div>
          <span style="font-size:0.68rem; font-weight:800; color:${isBroken ? '#f87171' : (isQ ? '#34d399' : '#94a3b8')};">
            ${isBroken ? 'EXPOSED!' : (isQ ? 'INTERROGATED' : 'ASK')}
          </span>
        </button>
      `;
    }).join('');

    // Render Active Suspect Interrogation Transcript
    const panel = document.getElementById('mm-interrogation-panel');
    const sus = activeCase.suspects.find(x => x.id === selectedSuspectId);
    if (sus && panel) {
      const hasBreakClue = foundClues.has(sus.breakClue);
      const isBroken = presentedClues.has(sus.id);
      const breakObj = activeCase.clues.find(cl => cl.id === sus.breakClue);
      panel.innerHTML = `
        <div style="display:flex; align-items:center; gap:0.8rem; margin-bottom:0.8rem;">
          <span style="font-size:2.2rem;">${sus.icon}</span>
          <div>
            <div style="font-weight:800; font-size:1.15rem; color:${sus.color};">${sus.name}</div>
            <div style="font-size:0.8rem; color:#94a3b8;">${sus.role}</div>
          </div>
        </div>
        <div style="background:rgba(0,0,0,0.42); border-left:3px solid ${sus.color}; padding:0.9rem 1rem; border-radius:10px; font-size:0.92rem; color:#e2e8f0; line-height:1.5; margin-bottom:0.9rem;">
          ${sus.alibi}
        </div>
        ${isBroken
          ? `<div style="background:rgba(239,68,68,0.16); border:1px solid #ef4444; padding:0.9rem 1rem; border-radius:10px; font-size:0.9rem; color:#fecaca; line-height:1.5;">
               <strong>🔥 Evidence Presented (${breakObj ? breakObj.title : 'Clue'}):</strong><br>${sus.confession}
             </div>`
          : (hasBreakClue
              ? `<button type="button" onclick="window.MurderMystery.presentEvidence('${sus.id}')" style="width:100%; background:linear-gradient(135deg,#ec4899,#fbbf24); color:#0b0e17; font-weight:800;">
                   ⚡ Present Evidence: "${breakObj ? breakObj.title : 'Clue'}"
                 </button>`
              : `<div style="font-size:0.8rem; color:#94a3b8;">Search more rooms to uncover evidence that tests this suspect’s alibi!</div>`
            )
        }
      `;
    }
  }

  function inspectRoom(clueId) {
    foundClues.add(clueId);
    renderBoard();
  }

  function selectSuspect(suspectId) {
    selectedSuspectId = suspectId;
    questioned.add(suspectId);
    renderBoard();
  }

  function presentEvidence(suspectId) {
    presentedClues.add(suspectId);
    questioned.add(suspectId);
    renderBoard();
  }

  function saveNotes() {
    if (!activeCase) return;
    const noteEl = document.getElementById('mm-notebook');
    if (noteEl) localStorage.setItem('drag0n_mm_note_' + activeCase.id, noteEl.value);
  }

  function populateAccusationForm() {
    const culSel = document.getElementById('mm-accuse-culprit');
    const wepSel = document.getElementById('mm-accuse-weapon');
    const motSel = document.getElementById('mm-accuse-motive');
    if (culSel) culSel.innerHTML = activeCase.suspects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    if (wepSel) wepSel.innerHTML = activeCase.weapons.map(w => `<option value="${w}">${w}</option>`).join('');
    if (motSel) motSel.innerHTML = activeCase.motives.map(m => `<option value="${m}">${m}</option>`).join('');
  }

  function submitAccusation() {
    if (!activeCase || caseSolved || mistakesLeft <= 0) return;

    const culprit = document.getElementById('mm-accuse-culprit').value;
    const weapon = document.getElementById('mm-accuse-weapon').value;
    const motive = document.getElementById('mm-accuse-motive').value;
    const fb = document.getElementById('mm-feedback');

    const sol = activeCase.solution;
    const correctCount =
      (culprit === sol.culprit ? 1 : 0) +
      (weapon === sol.weapon ? 1 : 0) +
      (motive === sol.motive ? 1 : 0);

    fb.style.display = 'block';

    if (correctCount === 3) {
      caseSolved = true;
      markCaseSolved(activeCase.id);
      awardDCAndXP(activeCase.rewardDC, activeCase.rewardXP);
      const killer = activeCase.suspects.find(s => s.id === sol.culprit);
      fb.style.background = 'rgba(52,211,153,0.18)';
      fb.style.border = '2px solid #34d399';
      fb.innerHTML = `
        <h3 style="color:#34d399; margin:0 0 0.4rem;">🏆 CASE CLOSED! YOU SOLVED IT!</h3>
        <p style="color:#e2e8f0; margin:0 0 0.5rem;">
          It was <strong>${killer.name}</strong> with the <strong>${sol.weapon}</strong> for <strong>${sol.motive}</strong>!
        </p>
        <p style="color:#fde047; font-weight:800; margin:0;">Reward Claimed: +${activeCase.rewardDC} Dragon Coins & +${activeCase.rewardXP} XP!</p>
      `;
    } else {
      mistakesLeft--;
      if (mistakesLeft <= 0) {
        const killer = activeCase.suspects.find(s => s.id === sol.culprit);
        fb.style.background = 'rgba(239,68,68,0.18)';
        fb.style.border = '2px solid #ef4444';
        fb.innerHTML = `
          <h3 style="color:#f87171; margin:0 0 0.4rem;">❌ The Killer Escaped!</h3>
          <p style="color:#e2e8f0; margin:0 0 0.6rem;">
            Truth revealed: <strong>${killer.name}</strong> using the <strong>${sol.weapon}</strong> (${sol.motive}).
          </p>
          <button type="button" onclick="window.MurderMystery.startCase('${activeCase.id}')">🔄 Retry Case</button>
        `;
      } else {
        fb.style.background = 'rgba(251,191,36,0.16)';
        fb.style.border = '2px solid #fbbf24';
        fb.innerHTML = `
          <strong style="color:#fde047;">⚠️ Not quite right — ${correctCount}/3 parts match the truth!</strong>
          <div style="color:#e2e8f0; font-size:0.88rem; margin-top:4px;">Check the evidence again and present clues to expose contradictions. (${mistakesLeft} tries remaining)</div>
        `;
      }
      renderBoard();
    }
  }

  window.MurderMystery = {
    CASES,
    renderCaseSelector,
    startCase,
    inspectRoom,
    selectSuspect,
    presentEvidence,
    saveNotes,
    submitAccusation
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCaseSelector);
  } else {
    renderCaseSelector();
  }
})();
