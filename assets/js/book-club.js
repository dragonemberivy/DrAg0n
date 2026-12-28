/* ----------------------------------------------------
   INTERACTIVE DRAGON BOOK CLUB ENGINE
   Trivia Arena • Book Wheel • Reading Timer • Tracker
   ---------------------------------------------------- */
(function() {
  const STATS_KEY = 'drag0n_bookclub_stats';
  const CHECKS_KEY = 'drag0n_bookclub_chapters';
  const POLL_KEY = 'drag0n_bookclub_poll';

  const TRIVIA_QUESTIONS = [
    {
      q: 'Who created the famous detective Sherlock Holmes?',
      options: ['Sir Arthur Conan Doyle', 'Bram Stoker', 'Mary Shelley', 'Jules Verne'],
      answer: 0,
      fact: 'Conan Doyle introduced Sherlock Holmes in "A Study in Scarlet" in 1887.'
    },
    {
      q: 'In "The Hunger Games", which district is Katniss Everdeen from?',
      options: ['District 1', 'District 4', 'District 12', 'District 11'],
      answer: 2,
      fact: 'District 12 is the coal-mining district in the Appalachian mountains.'
    },
    {
      q: 'Which author wrote "Frankenstein" at only 18 years old?',
      options: ['Jane Austen', 'Mary Shelley', 'Emily Brontë', 'Louisa May Alcott'],
      answer: 1,
      fact: 'Mary Shelley began writing Frankenstein during a rainy ghost-story contest in 1816!'
    },
    {
      q: 'What is the name of the famous pirate captain in "Peter Pan"?',
      options: ['Long John Silver', 'Captain Nemo', 'Captain Hook', 'Blackbeard'],
      answer: 2,
      fact: 'Captain James Hook fears only one thing: the ticking crocodile!'
    },
    {
      q: 'Who wrote the epic adventure "The Count of Monte Cristo"?',
      options: ['Alexandre Dumas', 'Victor Hugo', 'Charles Dickens', 'Robert Louis Stevenson'],
      answer: 0,
      fact: 'Dumas also wrote "The Three Musketeers" — both published in 1844.'
    },
    {
      q: 'In "Alice in Wonderland", what animal is Alice chasing when she falls down the hole?',
      options: ['A Cheshire Cat', 'A White Rabbit', 'A Dormouse', 'A March Hare'],
      answer: 1,
      fact: 'The White Rabbit is nervously checking his pocket watch because he is late!'
    },
    {
      q: 'Which classic novel features a submarine called the Nautilus?',
      options: ['Treasure Island', 'The Time Machine', '20,000 Leagues Under the Seas', 'Moby-Dick'],
      answer: 2,
      fact: 'Jules Verne imagined advanced electric submarines decades before they became common.'
    },
    {
      q: 'In "The Wizard of Oz", what color were Dorothy’s shoes in the original 1900 book?',
      options: ['Ruby Red', 'Silver', 'Emerald Green', 'Gold'],
      answer: 1,
      fact: 'They were silver in the book, and changed to ruby red in the 1939 movie to show off Technicolor!'
    },
    {
      q: 'Who wrote "Dracula", creating the most famous vampire story in history?',
      options: ['Bram Stoker', 'Edgar Allan Poe', 'Oscar Wilde', 'H. G. Wells'],
      answer: 0,
      fact: 'Bram Stoker spent seven years researching European folklore for Dracula.'
    },
    {
      q: 'What classic tale by R. L. Stevenson explores a scientist with a hidden dark side?',
      options: ['Treasure Island', 'Dr. Jekyll & Mr. Hyde', 'The Odyssey', 'Dracula'],
      answer: 1,
      fact: 'Stevenson also wrote "Treasure Island" — two total classics!'
    }
  ];

  const BOOK_WHEEL_POOL = [
    { title: 'The Hunger Games', author: 'Suzanne Collins', genre: 'Sci-Fi & Fantasy', icon: '🏹', note: 'High-stakes arena survival & rebellion.' },
    { title: 'Sherlock Holmes', author: 'Arthur Conan Doyle', genre: 'Mystery', icon: '🔍', note: 'Brilliant Victorian mysteries — free online!' },
    { title: 'Percy Jackson & the Lightning Thief', author: 'Rick Riordan', genre: 'Sci-Fi & Fantasy', icon: '⚡', note: 'Greek gods, quests & nonstop humor.' },
    { title: 'Dracula', author: 'Bram Stoker', genre: 'Thrill & Gothic', icon: '🧛', note: 'Classic suspense told through letters & diaries.' },
    { title: 'The Hobbit', author: 'J. R. R. Tolkien', genre: 'Adventure', icon: '🐉', note: 'One reluctant hero, dwarves, and a dragon!' },
    { title: 'Treasure Island', author: 'R. L. Stevenson', genre: 'Adventure', icon: '🏴‍☠️', note: 'Maps, mutiny & buried pirate gold.' },
    { title: 'Frankenstein', author: 'Mary Shelley', genre: 'Thrill & Gothic', icon: '⚙️', note: 'The original sci-fi story about creation & empathy.' },
    { title: 'The Giver', author: 'Lois Lowry', genre: 'Sci-Fi & Fantasy', icon: '🧠', note: 'A haunting society without color or memories.' },
    { title: '20,000 Leagues Under the Seas', author: 'Jules Verne', genre: 'Adventure', icon: '🐙', note: 'Deep-sea voyages aboard the Nautilus!' },
    { title: 'Alice in Wonderland', author: 'Lewis Carroll', genre: 'Sci-Fi & Fantasy', icon: '🐇', note: 'Surreal riddles, tea parties & wonder.' },
    { title: 'A Wrinkle in Time', author: 'Madeleine L’Engle', genre: 'Sci-Fi & Fantasy', icon: '🌌', note: 'Travel across galaxies on a rescue mission.' },
    { title: 'The Count of Monte Cristo', author: 'Alexandre Dumas', genre: 'Mystery', icon: '🗡️', note: 'The ultimate escape & comeback story.' }
  ];

  const RANKS = [
    { min: 0,  name: 'Page Turner',      color: '#94a3b8', icon: '📖' },
    { min: 2,  name: 'Story Seeker',     color: '#38bdf8', icon: '✨' },
    { min: 5,  name: 'Lore Keeper',      color: '#a855f7', icon: '🔮' },
    { min: 9,  name: 'Archmage Scholar', color: '#fbbf24', icon: '🏅' },
    { min: 14, name: 'Grand Librarian',  color: '#34d399', icon: '👑' }
  ];

  function loadStats() {
    try {
      return Object.assign({
        bestQuiz: 0,
        sprintsDone: 0,
        booksSpun: 0,
        streakDays: 1,
        lastSprintDate: ''
      }, JSON.parse(localStorage.getItem(STATS_KEY) || '{}'));
    } catch (e) {
      return { bestQuiz: 0, sprintsDone: 0, booksSpun: 0, streakDays: 1, lastSprintDate: '' };
    }
  }

  function saveStats(s) {
    localStorage.setItem(STATS_KEY, JSON.stringify(s));
    renderStatsBar();
  }

  function getChaptersState() {
    try {
      return JSON.parse(localStorage.getItem(CHECKS_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function awardReward(dcAmount, xpAmount) {
    const curDC = parseInt(localStorage.getItem('drag0n_dc') || '0', 10);
    localStorage.setItem('drag0n_dc', String(curDC + dcAmount));
    if (window.addXP) window.addXP(xpAmount);
    if (window.updateProfileWidget) window.updateProfileWidget();
  }

  function renderStatsBar() {
    const stats = loadStats();
    const chapters = getChaptersState();
    const doneWeeks = Object.values(chapters).filter(Boolean).length;
    const score = doneWeeks + stats.sprintsDone + Math.floor(stats.bestQuiz / 2);

    let rank = RANKS[0];
    for (const r of RANKS) {
      if (score >= r.min) rank = r;
    }

    const elRank = document.getElementById('bc-stat-rank');
    const elQuiz = document.getElementById('bc-stat-quiz');
    const elSprints = document.getElementById('bc-stat-sprints');
    const elChapters = document.getElementById('bc-stat-chapters');
    if (elRank) {
      elRank.textContent = `${rank.icon} ${rank.name}`;
      elRank.style.color = rank.color;
    }
    if (elQuiz) elQuiz.textContent = `${stats.bestQuiz}/${TRIVIA_QUESTIONS.length}`;
    if (elSprints) elSprints.textContent = `${stats.sprintsDone}`;
    if (elChapters) elChapters.textContent = `${doneWeeks}/4 Weeks`;
  }

  // ---- 1. CHAPTER CHECKLIST & PROGRESS BAR ----
  function renderChapterChecklist() {
    const state = getChaptersState();
    let count = 0;
    for (let i = 1; i <= 4; i++) {
      const cb = document.getElementById(`bc-week-${i}`);
      if (cb) cb.checked = Boolean(state[i]);
      if (state[i]) count++;
    }
    const fill = document.getElementById('bc-progress-fill');
    const label = document.getElementById('bc-progress-label');
    const pct = Math.round((count / 4) * 100);
    if (fill) fill.style.width = pct + '%';
    if (label) label.textContent = `${pct}% Complete (${count}/4 Weeks)`;
    renderStatsBar();
  }

  function toggleWeek(weekNum) {
    const state = getChaptersState();
    const wasChecked = Boolean(state[weekNum]);
    state[weekNum] = !wasChecked;
    localStorage.setItem(CHECKS_KEY, JSON.stringify(state));
    if (!wasChecked) {
      awardReward(20, 25);
    }
    renderChapterChecklist();
  }

  // ---- 2. 10-QUESTION TRIVIA ARENA ----
  let quizIdx = 0;
  let quizScore = 0;
  let quizLocked = false;

  function renderQuizQuestion() {
    const qText = document.getElementById('quiz-question-text');
    const optBox = document.getElementById('quiz-options-container');
    const resMsg = document.getElementById('quiz-result-msg');
    const metaEl = document.getElementById('quiz-progress-meta');
    const nextBtn = document.getElementById('quiz-next-btn');
    if (!qText || !optBox) return;

    quizLocked = false;
    if (resMsg) {
      resMsg.style.display = 'none';
      resMsg.textContent = '';
    }
    if (nextBtn) nextBtn.style.display = 'none';

    if (quizIdx >= TRIVIA_QUESTIONS.length) {
      const stats = loadStats();
      if (quizScore > stats.bestQuiz) {
        stats.bestQuiz = quizScore;
        saveStats(stats);
      }
      const bonus = quizScore >= 8 ? 50 : 15;
      awardReward(bonus, quizScore * 10);
      if (metaEl) metaEl.textContent = 'Completed!';
      qText.textContent = `🏆 Final Score: ${quizScore} / ${TRIVIA_QUESTIONS.length}!`;
      optBox.innerHTML = `
        <div style="text-align:center; padding:1rem; background:rgba(52,211,153,0.12); border:1px solid rgba(52,211,153,0.35); border-radius:12px;">
          <div style="color:#34d399; font-weight:800; font-size:1rem; margin-bottom:0.5rem;">+${bonus} Bonus DC & +${quizScore * 10} XP Earned!</div>
          <p style="font-size:0.86rem; color:#cbd5e1; margin:0 0 0.8rem;">${quizScore >= 8 ? 'Amazing! You earned Master Scholar honors!' : 'Great run! Play again to beat your best score.'}</p>
          <button type="button" onclick="window.BookClub.restartQuiz()" style="padding:0.6rem 1.4rem; border-radius:10px; background:linear-gradient(135deg,#38bdf8,#818cf8); color:#0b0e17; font-weight:800; border:none; cursor:pointer;">🔄 Play Again</button>
        </div>
      `;
      return;
    }

    const q = TRIVIA_QUESTIONS[quizIdx];
    const letters = ['A', 'B', 'C', 'D'];
    if (metaEl) metaEl.textContent = `Question ${quizIdx + 1} / ${TRIVIA_QUESTIONS.length} • Score: ${quizScore}`;
    qText.textContent = q.q;
    optBox.innerHTML = q.options.map((opt, idx) => `
      <button type="button" class="bc-quiz-opt" onclick="window.BookClub.answerQuiz(${idx})">
        <strong>${letters[idx]})</strong> ${opt}
      </button>
    `).join('');
  }

  function answerQuiz(choiceIdx) {
    if (quizLocked || quizIdx >= TRIVIA_QUESTIONS.length) return;
    quizLocked = true;

    const q = TRIVIA_QUESTIONS[quizIdx];
    const resMsg = document.getElementById('quiz-result-msg');
    const nextBtn = document.getElementById('quiz-next-btn');
    const btns = document.querySelectorAll('.bc-quiz-opt');

    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) {
        b.style.borderColor = '#34d399';
        b.style.background = 'rgba(52,211,153,0.22)';
      } else if (i === choiceIdx) {
        b.style.borderColor = '#ef4444';
        b.style.background = 'rgba(239,68,68,0.2)';
      }
    });

    if (choiceIdx === q.answer) {
      quizScore++;
      awardReward(15, 20);
      if (resMsg) {
        resMsg.style.display = 'block';
        resMsg.style.color = '#34d399';
        resMsg.textContent = `✅ Correct! +15 DC — ${q.fact}`;
      }
    } else {
      if (resMsg) {
        resMsg.style.display = 'block';
        resMsg.style.color = '#f87171';
        resMsg.textContent = `❌ Close! Answer: ${q.options[q.answer]}. ${q.fact}`;
      }
    }
    if (nextBtn) {
      nextBtn.style.display = 'inline-block';
      nextBtn.textContent = quizIdx === TRIVIA_QUESTIONS.length - 1 ? 'See Final Score →' : 'Next Question →';
    }
  }

  function nextQuizQuestion() {
    quizIdx++;
    renderQuizQuestion();
  }

  function restartQuiz() {
    quizIdx = 0;
    quizScore = 0;
    renderQuizQuestion();
  }

  // ---- 3. SPIN-THE-BOOK WHEEL ----
  function spinBookWheel() {
    const genreSel = document.getElementById('bc-wheel-genre');
    const resultEl = document.getElementById('bc-wheel-result');
    const btn = document.getElementById('bc-wheel-btn');
    if (!resultEl) return;

    const genre = genreSel ? genreSel.value : 'All';
    const pool = genre === 'All' ? BOOK_WHEEL_POOL : BOOK_WHEEL_POOL.filter(b => b.genre === genre);
    const activePool = pool.length > 0 ? pool : BOOK_WHEEL_POOL;

    if (btn) btn.disabled = true;
    let ticks = 0;
    const interval = setInterval(() => {
      const pick = activePool[Math.floor(Math.random() * activePool.length)];
      resultEl.innerHTML = `<div style="font-size:2rem;">${pick.icon}</div><div style="font-weight:800;font-size:1.15rem;color:#fff;">${pick.title}</div><div style="font-size:0.82rem;color:#94a3b8;">Spinning...</div>`;
      ticks++;
      if (ticks >= 10) {
        clearInterval(interval);
        const finalPick = activePool[Math.floor(Math.random() * activePool.length)];
        resultEl.innerHTML = `
          <div style="font-size:2.4rem; margin-bottom:4px;">${finalPick.icon}</div>
          <div style="font-size:0.7rem; font-weight:800; color:#fbbf24; letter-spacing:0.08em; margin-bottom:3px;">${finalPick.genre.toUpperCase()}</div>
          <div style="font-weight:800; font-size:1.25rem; color:#fff;">${finalPick.title}</div>
          <div style="font-size:0.86rem; color:#38bdf8; font-weight:600; margin-bottom:6px;">by ${finalPick.author}</div>
          <div style="font-size:0.85rem; color:#cbd5e1;">${finalPick.note}</div>
        `;
        const stats = loadStats();
        stats.booksSpun = (stats.booksSpun || 0) + 1;
        saveStats(stats);
        if (btn) btn.disabled = false;
      }
    }, 70);
  }

  // ---- 4. COZY READING SPRINT TIMER ----
  let sprintSeconds = 300;
  let sprintInterval = null;
  let sprintRunning = false;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderTimer() {
    const el = document.getElementById('bc-timer-display');
    if (el) el.textContent = formatTime(sprintSeconds);
  }

  function setTimerMinutes(mins) {
    if (sprintInterval) {
      clearInterval(sprintInterval);
      sprintInterval = null;
    }
    sprintRunning = false;
    sprintSeconds = mins * 60;
    const btn = document.getElementById('bc-timer-toggle');
    if (btn) btn.textContent = '▶ Start Sprint';
    renderTimer();
  }

  function toggleTimer() {
    const btn = document.getElementById('bc-timer-toggle');
    const msg = document.getElementById('bc-timer-msg');
    if (sprintRunning) {
      clearInterval(sprintInterval);
      sprintInterval = null;
      sprintRunning = false;
      if (btn) btn.textContent = '▶ Resume Sprint';
      return;
    }
    if (sprintSeconds <= 0) sprintSeconds = 300;
    sprintRunning = true;
    if (btn) btn.textContent = '⏸ Pause';
    if (msg) msg.textContent = 'Cozy reading mode active — stay focused!';

    sprintInterval = setInterval(() => {
      sprintSeconds--;
      renderTimer();
      if (sprintSeconds <= 0) {
        clearInterval(sprintInterval);
        sprintInterval = null;
        sprintRunning = false;
        if (btn) btn.textContent = '▶ Start Sprint';
        const stats = loadStats();
        stats.sprintsDone = (stats.sprintsDone || 0) + 1;
        saveStats(stats);
        awardReward(25, 30);
        if (msg) msg.textContent = '🎉 Sprint Complete! Earned +25 DC & +30 XP!';
      }
    }, 1000);
  }

  // ---- 5. INTERACTIVE BOOK CLUB POLL WITH LIVE BARS ----
  const DEFAULT_POLL = {
    'Fantasy & Dragons': 12,
    'Mystery & Detectives': 9,
    'Sci-Fi Adventures': 8,
    'Spooky Thrillers': 6
  };

  function getPollData() {
    try {
      const saved = JSON.parse(localStorage.getItem(POLL_KEY) || 'null');
      if (saved && saved.counts) return saved;
    } catch (e) {}
    return { counts: Object.assign({}, DEFAULT_POLL), voted: null };
  }

  function renderPoll() {
    const box = document.getElementById('bc-poll-options');
    const results = document.getElementById('poll-results');
    const data = getPollData();
    if (!box) return;

    const total = Object.values(data.counts).reduce((a, b) => a + b, 0) || 1;
    box.innerHTML = Object.entries(data.counts).map(([label, count]) => {
      const pct = Math.round((count / total) * 100);
      const isMine = data.voted === label;
      return `
        <button type="button" class="poll-btn" onclick="window.BookClub.votePoll('${label.replace(/'/g, "\\'")}')" style="position:relative;overflow:hidden;text-align:left;${isMine ? 'border-color:#4ade80;' : ''}">
          <div style="position:absolute;inset:0;width:${data.voted ? pct : 0}%;background:linear-gradient(90deg,rgba(168,85,247,0.35),rgba(56,189,248,0.25));transition:width 0.4s ease;"></div>
          <div style="position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;">
            <span>${isMine ? '✅ ' : ''}${label}</span>
            ${data.voted ? `<strong style="color:#fde047;">${pct}% (${count})</strong>` : ''}
          </div>
        </button>
      `;
    }).join('');

    if (results && data.voted) {
      results.style.display = 'flex';
    }
  }

  function votePoll(choice) {
    const data = getPollData();
    if (data.voted) return;
    data.counts[choice] = (data.counts[choice] || 0) + 1;
    data.voted = choice;
    localStorage.setItem(POLL_KEY, JSON.stringify(data));
    awardReward(10, 15);
    const container = document.getElementById('poll-container');
    if (container) container.classList.add('neon-voted');
    renderPoll();
  }

  window.BookClub = {
    toggleWeek,
    answerQuiz,
    nextQuizQuestion,
    restartQuiz,
    spinBookWheel,
    setTimerMinutes,
    toggleTimer,
    votePoll,
    renderStatsBar,
    renderChapterChecklist,
    renderQuizQuestion,
    renderPoll
  };

  // Preserve compatibility with main.js inline hook
  window.answerBookQuiz = answerQuiz;

  function initBookClub() {
    renderStatsBar();
    renderChapterChecklist();
    renderQuizQuestion();
    renderTimer();
    renderPoll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBookClub);
  } else {
    initBookClub();
  }
})();
