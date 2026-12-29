/* INTERACTIVE DRAGON BOOK CLUB — Trivia • Book Wheel • Sprint Timer • Tracker */
(function() {
  const STATS_KEY = 'drag0n_bookclub_stats', CHECKS_KEY = 'drag0n_bookclub_chapters', POLL_KEY = 'drag0n_bookclub_poll';
  const $ = id => document.getElementById(id);
  const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || d); } catch { return JSON.parse(d); } };

  const TRIVIA = [
    ['Who created the famous detective Sherlock Holmes?',['Sir Arthur Conan Doyle','Bram Stoker','Mary Shelley','Jules Verne'],0,'Conan Doyle introduced Sherlock Holmes in "A Study in Scarlet" in 1887.'],
    ['In "The Hunger Games", which district is Katniss Everdeen from?',['District 1','District 4','District 12','District 11'],2,'District 12 is the coal-mining district in the Appalachian mountains.'],
    ['Which author wrote "Frankenstein" at only 18 years old?',['Jane Austen','Mary Shelley','Emily Brontë','Louisa May Alcott'],1,'Mary Shelley began writing Frankenstein during a rainy ghost-story contest in 1816!'],
    ['What is the name of the famous pirate captain in "Peter Pan"?',['Long John Silver','Captain Nemo','Captain Hook','Blackbeard'],2,'Captain James Hook fears only one thing: the ticking crocodile!'],
    ['Who wrote the epic adventure "The Count of Monte Cristo"?',['Alexandre Dumas','Victor Hugo','Charles Dickens','Robert Louis Stevenson'],0,'Dumas also wrote "The Three Musketeers" — both published in 1844.'],
    ['In "Alice in Wonderland", what animal is Alice chasing when she falls down the hole?',['A Cheshire Cat','A White Rabbit','A Dormouse','A March Hare'],1,'The White Rabbit is nervously checking his pocket watch because he is late!'],
    ['Which classic novel features a submarine called the Nautilus?',['Treasure Island','The Time Machine','20,000 Leagues Under the Seas','Moby-Dick'],2,'Jules Verne imagined advanced electric submarines decades before they became common.'],
    ['In "The Wizard of Oz", what color were Dorothy’s shoes in the original 1900 book?',['Ruby Red','Silver','Emerald Green','Gold'],1,'They were silver in the book, and changed to ruby red in the 1939 movie to show off Technicolor!'],
    ['Who wrote "Dracula", creating the most famous vampire story in history?',['Bram Stoker','Edgar Allan Poe','Oscar Wilde','H. G. Wells'],0,'Bram Stoker spent seven years researching European folklore for Dracula.'],
    ['What classic tale by R. L. Stevenson explores a scientist with a hidden dark side?',['Treasure Island','Dr. Jekyll & Mr. Hyde','The Odyssey','Dracula'],1,'Stevenson also wrote "Treasure Island" — two total classics!']
  ].map(([q, options, answer, fact]) => ({ q, options, answer, fact }));

  const WHEEL = [
    ['The Hunger Games','Suzanne Collins','Sci-Fi & Fantasy','🏹','High-stakes arena survival & rebellion.'],
    ['Sherlock Holmes','Arthur Conan Doyle','Mystery','🔍','Brilliant Victorian mysteries — free online!'],
    ['Percy Jackson & the Lightning Thief','Rick Riordan','Sci-Fi & Fantasy','⚡','Greek gods, quests & nonstop humor.'],
    ['Dracula','Bram Stoker','Thrill & Gothic','🧛','Classic suspense told through letters & diaries.'],
    ['The Hobbit','J. R. R. Tolkien','Adventure','🐉','One reluctant hero, dwarves, and a dragon!'],
    ['Treasure Island','R. L. Stevenson','Adventure','🏴‍☠️','Maps, mutiny & buried pirate gold.'],
    ['Frankenstein','Mary Shelley','Thrill & Gothic','⚙️','The original sci-fi story about creation & empathy.'],
    ['The Giver','Lois Lowry','Sci-Fi & Fantasy','🧠','A haunting society without color or memories.'],
    ['20,000 Leagues Under the Seas','Jules Verne','Adventure','🐙','Deep-sea voyages aboard the Nautilus!'],
    ['Alice in Wonderland','Lewis Carroll','Sci-Fi & Fantasy','🐇','Surreal riddles, tea parties & wonder.'],
    ['A Wrinkle in Time','Madeleine L’Engle','Sci-Fi & Fantasy','🌌','Travel across galaxies on a rescue mission.'],
    ['The Count of Monte Cristo','Alexandre Dumas','Mystery','🗡️','The ultimate escape & comeback story.']
  ].map(([title, author, genre, icon, note]) => ({ title, author, genre, icon, note }));

  const RANKS = [[0,'Page Turner','#94a3b8','📖'],[2,'Story Seeker','#38bdf8','✨'],[5,'Lore Keeper','#a855f7','🔮'],[9,'Archmage Scholar','#fbbf24','🏅'],[14,'Grand Librarian','#34d399','👑']];
  const loadStats = () => Object.assign({ bestQuiz: 0, sprintsDone: 0, booksSpun: 0, streakDays: 1, lastSprintDate: '' }, lsGet(STATS_KEY, '{}'));
  const saveStats = s => { localStorage.setItem(STATS_KEY, JSON.stringify(s)); renderStats(); };
  const award = (dc, xp) => { localStorage.setItem('drag0n_dc', String((parseInt(localStorage.getItem('drag0n_dc') || '0', 10)) + dc)); window.addXP?.(xp); window.updateProfileWidget?.(); };

  function renderStats() {
    const s = loadStats(), done = Object.values(lsGet(CHECKS_KEY, '{}')).filter(Boolean).length;
    const score = done + s.sprintsDone + Math.floor(s.bestQuiz / 2);
    const rank = RANKS.reduce((best, r) => score >= r[0] ? r : best, RANKS[0]);
    if ($('bc-stat-rank')) { $('bc-stat-rank').textContent = `${rank[3]} ${rank[1]}`; $('bc-stat-rank').style.color = rank[2]; }
    if ($('bc-stat-quiz')) $('bc-stat-quiz').textContent = `${s.bestQuiz}/${TRIVIA.length}`;
    if ($('bc-stat-sprints')) $('bc-stat-sprints').textContent = String(s.sprintsDone);
    if ($('bc-stat-chapters')) $('bc-stat-chapters').textContent = `${done}/4 Weeks`;
  }

  function renderChapters() {
    const st = lsGet(CHECKS_KEY, '{}'); let n = 0;
    for (let i = 1; i <= 4; i++) { if ($(`bc-week-${i}`)) $(`bc-week-${i}`).checked = !!st[i]; if (st[i]) n++; }
    if ($('bc-progress-fill')) $('bc-progress-fill').style.width = `${Math.round(n / 4 * 100)}%`;
    if ($('bc-progress-label')) $('bc-progress-label').textContent = `${Math.round(n / 4 * 100)}% Complete (${n}/4 Weeks)`;
    renderStats();
  }

  let qIdx = 0, qScore = 0, qLock = false;
  function renderQuiz() {
    const qText = $('quiz-question-text'), optBox = $('quiz-options-container'), msg = $('quiz-result-msg'), next = $('quiz-next-btn'), meta = $('quiz-progress-meta');
    if (!qText || !optBox) return;
    qLock = false; if (msg) { msg.style.display = 'none'; msg.textContent = ''; } if (next) next.style.display = 'none';
    if (qIdx >= TRIVIA.length) {
      const s = loadStats(); if (qScore > s.bestQuiz) { s.bestQuiz = qScore; saveStats(s); }
      const bonus = qScore >= 8 ? 50 : 15; award(bonus, qScore * 10);
      if (meta) meta.textContent = 'Completed!';
      qText.textContent = `🏆 Final Score: ${qScore} / ${TRIVIA.length}!`;
      optBox.innerHTML = `<div style="text-align:center;padding:1rem;background:rgba(52,211,153,.12);border:1px solid rgba(52,211,153,.35);border-radius:12px;">
        <div style="color:#34d399;font-weight:800;margin-bottom:.5rem;">+${bonus} Bonus DC & +${qScore * 10} XP Earned!</div>
        <button type="button" onclick="window.BookClub.restartQuiz()" style="padding:.6rem 1.4rem;border-radius:10px;background:linear-gradient(135deg,#38bdf8,#818cf8);color:#0b0e17;font-weight:800;border:none;cursor:pointer;">🔄 Play Again</button></div>`;
      return;
    }
    const q = TRIVIA[qIdx];
    if (meta) meta.textContent = `Question ${qIdx + 1} / ${TRIVIA.length} • Score: ${qScore}`;
    qText.textContent = q.q;
    optBox.innerHTML = q.options.map((o, i) => `<button type="button" class="bc-quiz-opt" onclick="window.BookClub.answerQuiz(${i})"><strong>${'ABCD'[i]})</strong> ${o}</button>`).join('');
  }

  function answerQuiz(i) {
    if (qLock || qIdx >= TRIVIA.length) return;
    qLock = true; const q = TRIVIA[qIdx], msg = $('quiz-result-msg'), next = $('quiz-next-btn');
    document.querySelectorAll('.bc-quiz-opt').forEach((b, bi) => {
      b.disabled = true;
      if (bi === q.answer) { b.style.borderColor = '#34d399'; b.style.background = 'rgba(52,211,153,.22)'; }
      else if (bi === i) { b.style.borderColor = '#ef4444'; b.style.background = 'rgba(239,68,68,.2)'; }
    });
    const ok = i === q.answer;
    if (ok) { qScore++; award(15, 20); }
    if (msg) { msg.style.display = 'block'; msg.style.color = ok ? '#34d399' : '#f87171'; msg.textContent = ok ? `✅ Correct! +15 DC — ${q.fact}` : `❌ Close! Answer: ${q.options[q.answer]}. ${q.fact}`; }
    if (next) { next.style.display = 'inline-block'; next.textContent = qIdx === TRIVIA.length - 1 ? 'See Final Score →' : 'Next Question →'; }
  }

  function spinBookWheel() {
    const res = $('bc-wheel-result'), btn = $('bc-wheel-btn'), g = $('bc-wheel-genre')?.value || 'All';
    if (!res) return;
    const pool = g === 'All' ? WHEEL : WHEEL.filter(b => b.genre === g), list = pool.length ? pool : WHEEL;
    if (btn) btn.disabled = true; let t = 0;
    const iv = setInterval(() => {
      const p = list[Math.floor(Math.random() * list.length)];
      res.innerHTML = `<div style="font-size:2rem;">${p.icon}</div><div style="font-weight:800;color:#fff;">${p.title}</div><div style="font-size:.8rem;color:#94a3b8;">${++t < 10 ? 'Spinning...' : ''}</div>`;
      if (t >= 10) {
        clearInterval(iv);
        res.innerHTML = `<div style="font-size:2.3rem;">${p.icon}</div><div style="font-size:.7rem;font-weight:800;color:#fbbf24;">${p.genre.toUpperCase()}</div>
          <div style="font-weight:800;font-size:1.2rem;color:#fff;">${p.title}</div><div style="font-size:.85rem;color:#38bdf8;font-weight:600;">by ${p.author}</div><div style="font-size:.84rem;color:#cbd5e1;">${p.note}</div>`;
        const s = loadStats(); s.booksSpun = (s.booksSpun || 0) + 1; saveStats(s);
        if (btn) btn.disabled = false;
      }
    }, 70);
  }

  let sec = 300, timerIv = null, running = false;
  const drawTimer = () => { if ($('bc-timer-display')) $('bc-timer-display').textContent = `${String(Math.floor(sec / 60)).padStart(2,'0')}:${String(sec % 60).padStart(2,'0')}`; };
  function setTimerMinutes(m) { clearInterval(timerIv); timerIv = null; running = false; sec = m * 60; if ($('bc-timer-toggle')) $('bc-timer-toggle').textContent = '▶ Start Sprint'; drawTimer(); }
  function toggleTimer() {
    const btn = $('bc-timer-toggle'), msg = $('bc-timer-msg');
    if (running) { clearInterval(timerIv); timerIv = null; running = false; if (btn) btn.textContent = '▶ Resume Sprint'; return; }
    if (sec <= 0) sec = 300; running = true; if (btn) btn.textContent = '⏸ Pause'; if (msg) msg.textContent = 'Cozy reading mode active — stay focused!';
    timerIv = setInterval(() => {
      sec--; drawTimer();
      if (sec <= 0) {
        clearInterval(timerIv); timerIv = null; running = false; if (btn) btn.textContent = '▶ Start Sprint';
        const s = loadStats(); s.sprintsDone = (s.sprintsDone || 0) + 1; saveStats(s); award(25, 30);
        if (msg) msg.textContent = '🎉 Sprint Complete! Earned +25 DC & +30 XP!';
      }
    }, 1000);
  }

  const DEFAULT_POLL = { 'Fantasy & Dragons': 12, 'Mystery & Detectives': 9, 'Sci-Fi Adventures': 8, 'Spooky Thrillers': 6 };
  const getPoll = () => { const p = lsGet(POLL_KEY, 'null'); return p?.counts ? p : { counts: { ...DEFAULT_POLL }, voted: null }; };
  function renderPoll() {
    const box = $('bc-poll-options'), d = getPoll(), tot = Object.values(d.counts).reduce((a, b) => a + b, 0) || 1;
    if (box) box.innerHTML = Object.entries(d.counts).map(([lbl, c]) => {
      const pct = Math.round(c / tot * 100), mine = d.voted === lbl;
      return `<button type="button" class="poll-btn" onclick="window.BookClub.votePoll('${lbl.replace(/'/g,"\\'")}')" style="position:relative;overflow:hidden;text-align:left;${mine ? 'border-color:#4ade80;' : ''}">
        <div style="position:absolute;inset:0;width:${d.voted ? pct : 0}%;background:linear-gradient(90deg,rgba(168,85,247,.35),rgba(56,189,248,.25));transition:width .4s;"></div>
        <div style="position:relative;z-index:1;display:flex;justify-content:space-between;"><span>${mine ? '✅ ' : ''}${lbl}</span>${d.voted ? `<strong style="color:#fde047;">${pct}% (${c})</strong>` : ''}</div></button>`;
    }).join('');
    if ($('poll-results') && d.voted) $('poll-results').style.display = 'flex';
  }

  window.BookClub = {
    toggleWeek: w => { const st = lsGet(CHECKS_KEY, '{}'); if (!st[w]) award(20, 25); st[w] = !st[w]; localStorage.setItem(CHECKS_KEY, JSON.stringify(st)); renderChapters(); },
    answerQuiz, nextQuizQuestion: () => { qIdx++; renderQuiz(); }, restartQuiz: () => { qIdx = 0; qScore = 0; renderQuiz(); },
    spinBookWheel, setTimerMinutes, toggleTimer,
    votePoll: ch => { const d = getPoll(); if (d.voted) return; d.counts[ch] = (d.counts[ch] || 0) + 1; d.voted = ch; localStorage.setItem(POLL_KEY, JSON.stringify(d)); award(10, 15); $('poll-container')?.classList.add('neon-voted'); renderPoll(); },
    renderStatsBar: renderStats, renderChapterChecklist: renderChapters, renderQuizQuestion: renderQuiz, renderPoll
  };
  window.answerBookQuiz = answerQuiz;
  const init = () => { renderStats(); renderChapters(); renderQuiz(); drawTimer(); renderPoll(); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
