/* ----------------------------------------------------
   MOTIVATIONAL SCENIC CALENDAR ENGINE
   12 Original Licensed Artworks • Bold & Bright Themes
   ---------------------------------------------------- */
(function() {
  const MONTHS = [
    {
      index: 0,
      name: 'January',
      theme: 'Beginnings & Courage',
      image: 'assets/images/calendar/01-january.jpg',
      accent: '#38bdf8',
      accent2: '#fbbf24',
      gradient: 'linear-gradient(135deg, #0ea5e9, #fbbf24)',
      quote: 'You don’t have to see the whole staircase, just take the first step.',
      author: 'Martin Luther King Jr.',
      reflection: 'What is one bold promise you want to keep to yourself this month?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 1,
      name: 'February',
      theme: 'Wonder & Light',
      image: 'assets/images/calendar/02-february.jpg',
      accent: '#34d399',
      accent2: '#c084fc',
      gradient: 'linear-gradient(135deg, #10b981, #a855f7)',
      quote: 'Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that.',
      author: 'Martin Luther King Jr.',
      reflection: 'Where did you find unexpected beauty or kindness this week?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 2,
      name: 'March',
      theme: 'Growth & Renewal',
      image: 'assets/images/calendar/03-march.jpg',
      accent: '#f472b6',
      accent2: '#38bdf8',
      gradient: 'linear-gradient(135deg, #ec4899, #38bdf8)',
      quote: 'In the middle of every difficulty lies opportunity.',
      author: 'Albert Einstein',
      reflection: 'Which habit are you planting today that your future self will thank you for?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 3,
      name: 'April',
      theme: 'Flow & Resilience',
      image: 'assets/images/calendar/04-april.jpg',
      accent: '#2dd4bf',
      accent2: '#fbbf24',
      gradient: 'linear-gradient(135deg, #14b8a6, #f59e0b)',
      quote: 'Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.',
      author: 'Marie Curie',
      reflection: 'What challenge can you meet with calm persistence instead of rushing?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 4,
      name: 'May',
      theme: 'Possibility & Joy',
      image: 'assets/images/calendar/05-may.jpg',
      accent: '#facc15',
      accent2: '#22c55e',
      gradient: 'linear-gradient(135deg, #eab308, #22c55e)',
      quote: 'Be a rainbow in someone else’s cloud.',
      author: 'Maya Angelou',
      reflection: 'Name three small wins or joyful moments worth celebrating right now.',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 5,
      name: 'June',
      theme: 'Clarity & Freedom',
      image: 'assets/images/calendar/06-june.jpg',
      accent: '#06b6d4',
      accent2: '#3b82f6',
      gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
      quote: 'You must be the change you wish to see in the world.',
      author: 'Mahatma Gandhi',
      reflection: 'What distraction can you let go of so you can focus on what truly matters?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 6,
      name: 'July',
      theme: 'Energy & Purpose',
      image: 'assets/images/calendar/07-july.jpg',
      accent: '#f97316',
      accent2: '#ec4899',
      gradient: 'linear-gradient(135deg, #f97316, #ec4899)',
      quote: 'Keep your face always toward the sunshine—and shadows will fall behind you.',
      author: 'Walt Whitman',
      reflection: 'What gives you the most energy and makes you feel truly alive?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 7,
      name: 'August',
      theme: 'Strength & Focus',
      image: 'assets/images/calendar/08-august.jpg',
      accent: '#fb923c',
      accent2: '#e11d48',
      gradient: 'linear-gradient(135deg, #f97316, #e11d48)',
      quote: 'It always seems impossible until it’s done.',
      author: 'Nelson Mandela',
      reflection: 'Where are you stronger today than you were six months ago?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 8,
      name: 'September',
      theme: 'Depth & Wisdom',
      image: 'assets/images/calendar/09-september.jpg',
      accent: '#f59e0b',
      accent2: '#0ea5e9',
      gradient: 'linear-gradient(135deg, #d97706, #0ea5e9)',
      quote: 'The only real mistake is the one from which we learn nothing.',
      author: 'Henry Ford',
      reflection: 'What important lesson did a recent mistake or detour teach you?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 9,
      name: 'October',
      theme: 'Change & Boldness',
      image: 'assets/images/calendar/10-october.jpg',
      accent: '#ef4444',
      accent2: '#fbbf24',
      gradient: 'linear-gradient(135deg, #ef4444, #f59e0b)',
      quote: 'The most effective way to do it, is to do it.',
      author: 'Amelia Earhart',
      reflection: 'What old doubt are you ready to leave behind this season?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 10,
      name: 'November',
      theme: 'Perspective & Gratitude',
      image: 'assets/images/calendar/11-november.jpg',
      accent: '#a855f7',
      accent2: '#fbbf24',
      gradient: 'linear-gradient(135deg, #9333ea, #f59e0b)',
      quote: 'We must find time to stop and thank the people who make a difference in our lives.',
      author: 'John F. Kennedy',
      reflection: 'Who in your life deserves a genuine thank-you message today?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    },
    {
      index: 11,
      name: 'December',
      theme: 'Wonder & Legacy',
      image: 'assets/images/calendar/12-december.jpg',
      accent: '#60a5fa',
      accent2: '#c084fc',
      gradient: 'linear-gradient(135deg, #3b82f6, #a855f7)',
      quote: 'Remember to look up at the stars and not down at your feet.',
      author: 'Stephen Hawking',
      reflection: 'What moment from this year made you most proud of who you are becoming?',
      license: 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)'
    }
  ];

  // 31 Meaningful Daily Quotes from Famous, Influential People
  const DAILY_QUOTES = [
    { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
    { text: 'Imagination is more important than knowledge.', author: 'Albert Einstein' },
    { text: 'I learned that courage was not the absence of fear, but the triumph over it.', author: 'Nelson Mandela' },
    { text: 'One child, one teacher, one book, one pen can change the world.', author: 'Malala Yousafzai' },
    { text: 'Do what you can, with what you have, where you are.', author: 'Theodore Roosevelt' },
    { text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill' },
    { text: 'Tell me, what is it you plan to do with your one wild and precious life?', author: 'Mary Oliver' },
    { text: 'I have not failed. I’ve just found 10,000 ways that won’t work.', author: 'Thomas Edison' },
    { text: 'You miss 100% of the shots you don’t take.', author: 'Wayne Gretzky' },
    { text: 'The way to get started is to quit talking and begin doing.', author: 'Walt Disney' },
    { text: 'Life is what happens when you’re busy making other plans.', author: 'John Lennon' },
    { text: 'We know what we are, but know not what we may be.', author: 'William Shakespeare' },
    { text: 'No act of kindness, no matter how small, is ever wasted.', author: 'Aesop' },
    { text: 'Believe you can and you’re halfway there.', author: 'Theodore Roosevelt' },
    { text: 'The best way to predict the future is to create it.', author: 'Peter Drucker' },
    { text: 'Act as if what you do makes a difference. It does.', author: 'William James' },
    { text: 'Happiness is not something ready made. It comes from your own actions.', author: 'Dalai Lama' },
    { text: 'What you do speaks so loudly that I cannot hear what you say.', author: 'Ralph Waldo Emerson' },
    { text: 'Fall seven times, stand up eight.', author: 'Japanese Proverb' },
    { text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
    { text: 'To thine own self be true.', author: 'William Shakespeare' },
    { text: 'Start where you are. Use what you have. Do what you can.', author: 'Arthur Ashe' },
    { text: 'The unexamined life is not worth living.', author: 'Socrates' },
    { text: 'Education is the most powerful weapon which you can use to change the world.', author: 'Nelson Mandela' },
    { text: 'Well done is better than well said.', author: 'Benjamin Franklin' },
    { text: 'Somewhere, something incredible is waiting to be known.', author: 'Carl Sagan' },
    { text: 'Float like a butterfly, sting like a bee.', author: 'Muhammad Ali' },
    { text: 'I am not afraid of storms, for I am learning how to sail my ship.', author: 'Louisa May Alcott' },
    { text: 'Try to be a rainbow in someone’s cloud.', author: 'Maya Angelou' },
    { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
    { text: 'Every great dream begins with a dreamer.', author: 'Harriet Tubman' }
  ];

  const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const NOTES_KEY = 'drag0n_calendar_notes';

  const now = new Date();
  let viewYear = now.getFullYear();
  let viewMonth = now.getMonth();
  let selectedDay = now.getDate();

  function loadNotes() {
    try {
      return JSON.parse(localStorage.getItem(NOTES_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function saveNote(dateKey, text) {
    const notes = loadNotes();
    const trimmed = String(text || '').trim();
    if (trimmed) {
      notes[dateKey] = trimmed;
    } else {
      delete notes[dateKey];
    }
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }

  function getDateKey(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function getHolidayForDate(y, m, d) {
    if (window.DragonHolidays && typeof window.DragonHolidays.detectCalendarHoliday === 'function') {
      return window.DragonHolidays.detectCalendarHoliday(new Date(y, m, d));
    }
    return null;
  }

  function renderCalendar() {
    const monthData = MONTHS[viewMonth];
    const root = document.getElementById('mc-app');
    if (!root) return;

    // Update page CSS accent variables dynamically for each bold monthly theme
    root.style.setProperty('--mc-accent', monthData.accent);
    root.style.setProperty('--mc-accent2', monthData.accent2);

    // 1. Scenic Hero Card
    const heroImg = document.getElementById('mc-hero-img');
    if (heroImg) {
      heroImg.src = monthData.image;
      heroImg.alt = `${monthData.name} Scenic Motivational Artwork`;
    }
    const heroTitle = document.getElementById('mc-month-title');
    if (heroTitle) {
      heroTitle.textContent = `${monthData.name} ${viewYear}`;
      heroTitle.style.background = monthData.gradient;
      heroTitle.style.webkitBackgroundClip = 'text';
      heroTitle.style.backgroundClip = 'text';
      heroTitle.style.webkitTextFillColor = 'transparent';
    }
    const themeBadge = document.getElementById('mc-theme-badge');
    if (themeBadge) {
      themeBadge.textContent = monthData.theme.toUpperCase();
      themeBadge.style.borderColor = monthData.accent;
      themeBadge.style.color = monthData.accent;
    }
    const quoteEl = document.getElementById('mc-monthly-quote');
    if (quoteEl) quoteEl.textContent = `“${monthData.quote}”`;

    const authorEl = document.getElementById('mc-monthly-author');
    if (authorEl) authorEl.textContent = `— ${monthData.author}`;

    const reflEl = document.getElementById('mc-reflection-text');
    if (reflEl) reflEl.textContent = monthData.reflection;

    const licEl = document.getElementById('mc-license-label');
    if (licEl) licEl.textContent = `Licensed Image: ${monthData.license}`;

    // 2. Calendar Days Grid
    const grid = document.getElementById('mc-days-grid');
    if (!grid) return;

    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    if (selectedDay > daysInMonth) selectedDay = daysInMonth;

    const today = new Date();
    const notes = loadNotes();

    let html = DAY_NAMES.map(name => `<div class="mc-weekday">${name}</div>`).join('');

    for (let i = 0; i < firstDay; i++) {
      html += `<div class="mc-day mc-day-empty"></div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = (d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear());
      const isSelected = (d === selectedDay);
      const dateKey = getDateKey(viewYear, viewMonth, d);
      const hasNote = Boolean(notes[dateKey]);
      const holiday = getHolidayForDate(viewYear, viewMonth, d);

      const classes = ['mc-day'];
      if (isToday) classes.push('mc-today');
      if (isSelected) classes.push('mc-selected');
      if (holiday) classes.push('mc-holiday');

      html += `
        <button type="button" class="${classes.join(' ')}" onclick="window.MotivationalCalendar.selectDay(${d})" title="${holiday ? esc(holiday.name) : `${monthData.name} ${d}`}">
          <span class="mc-day-num">${d}</span>
          ${holiday ? `<span class="mc-day-dot" style="background:#fbbf24;" title="${esc(holiday.name)}"></span>` : ''}
          ${hasNote ? `<span class="mc-day-dot" style="background:#34d399;" title="Saved intention"></span>` : ''}
          ${isToday ? `<span class="mc-today-pill">TODAY</span>` : ''}
        </button>
      `;
    }

    grid.innerHTML = html;

    // 3. Daily Spotlight Card
    renderDailySpotlight();

    // 4. 12-Month Scenic Thumbnail Strip
    renderMonthStrip();
  }

  function renderDailySpotlight() {
    const monthData = MONTHS[viewMonth];
    const dq = DAILY_QUOTES[(selectedDay - 1) % DAILY_QUOTES.length];
    const dateKey = getDateKey(viewYear, viewMonth, selectedDay);
    const notes = loadNotes();
    const holiday = getHolidayForDate(viewYear, viewMonth, selectedDay);

    const labelEl = document.getElementById('mc-daily-label');
    if (labelEl) labelEl.textContent = `${monthData.name} ${selectedDay}, ${viewYear}`;

    const holEl = document.getElementById('mc-daily-holiday');
    if (holEl) {
      if (holiday) {
        holEl.style.display = 'inline-flex';
        holEl.textContent = `${holiday.icon || '🎉'} ${holiday.name} (20% Off in Dragon Store!)`;
      } else {
        holEl.style.display = 'none';
      }
    }

    const qEl = document.getElementById('mc-daily-quote');
    if (qEl) qEl.textContent = `“${dq.text}”`;

    const aEl = document.getElementById('mc-daily-author');
    if (aEl) aEl.textContent = `— ${dq.author}`;

    const noteInp = document.getElementById('mc-note-input');
    if (noteInp) noteInp.value = notes[dateKey] || '';

    const noteStatus = document.getElementById('mc-note-status');
    if (noteStatus) noteStatus.textContent = notes[dateKey] ? 'Saved for this day' : '';
  }

  function renderMonthStrip() {
    const strip = document.getElementById('mc-month-strip');
    if (!strip) return;
    strip.innerHTML = MONTHS.map(m => `
      <button type="button" class="mc-thumb ${m.index === viewMonth ? 'mc-thumb-active' : ''}" onclick="window.MotivationalCalendar.goToMonth(${m.index})" style="--thumb-accent:${m.accent};">
        <img src="${m.image}" alt="${m.name} scenic artwork" loading="lazy">
        <div class="mc-thumb-overlay">
          <strong>${m.name.slice(0, 3).toUpperCase()}</strong>
          <span>${esc(m.theme.split('&')[0].trim())}</span>
        </div>
      </button>
    `).join('');
  }

  function selectDay(day) {
    selectedDay = day;
    renderCalendar();
  }

  function goToMonth(mIdx) {
    viewMonth = mIdx;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    if (selectedDay > daysInMonth) selectedDay = daysInMonth;
    renderCalendar();
  }

  function prevMonth() {
    viewMonth--;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear--;
    }
    selectedDay = 1;
    renderCalendar();
  }

  function nextMonth() {
    viewMonth++;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear++;
    }
    selectedDay = 1;
    renderCalendar();
  }

  function goToday() {
    const t = new Date();
    viewYear = t.getFullYear();
    viewMonth = t.getMonth();
    selectedDay = t.getDate();
    renderCalendar();
  }

  function handleSaveNote() {
    const inp = document.getElementById('mc-note-input');
    const status = document.getElementById('mc-note-status');
    if (!inp) return;
    const key = getDateKey(viewYear, viewMonth, selectedDay);
    saveNote(key, inp.value);
    if (status) {
      status.textContent = inp.value.trim() ? '✅ Intention saved!' : 'Note cleared.';
      status.style.color = '#34d399';
    }
    renderCalendar();
  }

  function copyDailyQuote() {
    const dq = DAILY_QUOTES[(selectedDay - 1) % DAILY_QUOTES.length];
    const txt = `"${dq.text}" — ${dq.author}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        const status = document.getElementById('mc-note-status');
        if (status) {
          status.textContent = '📋 Quote copied!';
          status.style.color = '#38bdf8';
        }
      }).catch(() => alert(txt));
    } else {
      alert(txt);
    }
  }

  window.MotivationalCalendar = {
    MONTHS,
    DAILY_QUOTES,
    renderCalendar,
    selectDay,
    goToMonth,
    prevMonth,
    nextMonth,
    goToday,
    handleSaveNote,
    copyDailyQuote
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCalendar);
  } else {
    renderCalendar();
  }
})();
