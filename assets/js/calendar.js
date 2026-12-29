/* MOTIVATIONAL SCENIC CALENDAR — 12 Original Artworks • Famous Quotes • Google Calendar */
(function() {
  const LIC = 'Original Licensed Artwork — DrAg0n Studio (Free & Permitted Use)';
  const M = (i, name, theme, img, a, b, quote, author, reflection) => ({
    index: i, name, theme, image: `assets/images/calendar/${img}.jpg`, accent: a, accent2: b,
    gradient: `linear-gradient(135deg,${a},${b})`, quote, author, reflection, license: LIC
  });

  const MONTHS = [
    M(0,'January','Beginnings & Courage','01-january','#38bdf8','#fbbf24','You don’t have to see the whole staircase, just take the first step.','Martin Luther King Jr.','What is one bold promise you want to keep to yourself this month?'),
    M(1,'February','Wonder & Light','02-february','#34d399','#c084fc','Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that.','Martin Luther King Jr.','Where did you find unexpected beauty or kindness this week?'),
    M(2,'March','Growth & Renewal','03-march','#f472b6','#38bdf8','In the middle of every difficulty lies opportunity.','Albert Einstein','Which habit are you planting today that your future self will thank you for?'),
    M(3,'April','Flow & Resilience','04-april','#2dd4bf','#fbbf24','Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.','Marie Curie','What challenge can you meet with calm persistence instead of rushing?'),
    M(4,'May','Possibility & Joy','05-may','#facc15','#22c55e','Be a rainbow in someone else’s cloud.','Maya Angelou','Name three small wins or joyful moments worth celebrating right now.'),
    M(5,'June','Clarity & Freedom','06-june','#06b6d4','#3b82f6','You must be the change you wish to see in the world.','Mahatma Gandhi','What distraction can you let go of so you can focus on what truly matters?'),
    M(6,'July','Energy & Purpose','07-july','#f97316','#ec4899','Keep your face always toward the sunshine—and shadows will fall behind you.','Walt Whitman','What gives you the most energy and makes you feel truly alive?'),
    M(7,'August','Strength & Focus','08-august','#fb923c','#e11d48','It always seems impossible until it’s done.','Nelson Mandela','Where are you stronger today than you were six months ago?'),
    M(8,'September','Depth & Wisdom','09-september','#f59e0b','#0ea5e9','The only real mistake is the one from which we learn nothing.','Henry Ford','What important lesson did a recent mistake or detour teach you?'),
    M(9,'October','Change & Boldness','10-october','#ef4444','#fbbf24','The most effective way to do it, is to do it.','Amelia Earhart','What old doubt are you ready to leave behind this season?'),
    M(10,'November','Perspective & Gratitude','11-november','#a855f7','#fbbf24','We must find time to stop and thank the people who make a difference in our lives.','John F. Kennedy','Who in your life deserves a genuine thank-you message today?'),
    M(11,'December','Wonder & Legacy','12-december','#60a5fa','#c084fc','Remember to look up at the stars and not down at your feet.','Stephen Hawking','What moment from this year made you most proud of who you are becoming?')
  ];

  const DAILY_QUOTES = [
    ['The future belongs to those who believe in the beauty of their dreams.','Eleanor Roosevelt'],
    ['Imagination is more important than knowledge.','Albert Einstein'],
    ['I learned that courage was not the absence of fear, but the triumph over it.','Nelson Mandela'],
    ['One child, one teacher, one book, one pen can change the world.','Malala Yousafzai'],
    ['Do what you can, with what you have, where you are.','Theodore Roosevelt'],
    ['Success is not final, failure is not fatal: it is the courage to continue that counts.','Winston Churchill'],
    ['Tell me, what is it you plan to do with your one wild and precious life?','Mary Oliver'],
    ['I have not failed. I’ve just found 10,000 ways that won’t work.','Thomas Edison'],
    ['You miss 100% of the shots you don’t take.','Wayne Gretzky'],
    ['The way to get started is to quit talking and begin doing.','Walt Disney'],
    ['Life is what happens when you’re busy making other plans.','John Lennon'],
    ['We know what we are, but know not what we may be.','William Shakespeare'],
    ['No act of kindness, no matter how small, is ever wasted.','Aesop'],
    ['Believe you can and you’re halfway there.','Theodore Roosevelt'],
    ['The best way to predict the future is to create it.','Peter Drucker'],
    ['Act as if what you do makes a difference. It does.','William James'],
    ['Happiness is not something ready made. It comes from your own actions.','Dalai Lama'],
    ['What you do speaks so loudly that I cannot hear what you say.','Ralph Waldo Emerson'],
    ['Fall seven times, stand up eight.','Japanese Proverb'],
    ['It does not matter how slowly you go as long as you do not stop.','Confucius'],
    ['To thine own self be true.','William Shakespeare'],
    ['Start where you are. Use what you have. Do what you can.','Arthur Ashe'],
    ['The unexamined life is not worth living.','Socrates'],
    ['Education is the most powerful weapon which you can use to change the world.','Nelson Mandela'],
    ['Well done is better than well said.','Benjamin Franklin'],
    ['Somewhere, something incredible is waiting to be known.','Carl Sagan'],
    ['Float like a butterfly, sting like a bee.','Muhammad Ali'],
    ['I am not afraid of storms, for I am learning how to sail my ship.','Louisa May Alcott'],
    ['Try to be a rainbow in someone’s cloud.','Maya Angelou'],
    ['The only way to do great work is to love what you do.','Steve Jobs'],
    ['Every great dream begins with a dreamer.','Harriet Tubman']
  ].map(([text, author]) => ({ text, author }));

  const $ = id => document.getElementById(id), pad = n => String(n).padStart(2, '0');
  const NOTES_KEY = 'drag0n_calendar_notes', DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const now = new Date();
  let viewYear = now.getFullYear(), viewMonth = now.getMonth(), selectedDay = now.getDate();
  const loadNotes = () => { try { return JSON.parse(localStorage.getItem(NOTES_KEY) || '{}'); } catch { return {}; } };
  const dateKey = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
  const holFor = (y, m, d) => window.DragonHolidays?.detectCalendarHoliday?.(new Date(y, m, d)) || null;
  const esc = s => String(s || '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));

  function renderDaily() {
    const m = MONTHS[viewMonth], dq = DAILY_QUOTES[(selectedDay - 1) % DAILY_QUOTES.length];
    const key = dateKey(viewYear, viewMonth, selectedDay), notes = loadNotes(), h = holFor(viewYear, viewMonth, selectedDay);
    if ($('mc-daily-label')) $('mc-daily-label').textContent = `${m.name} ${selectedDay}, ${viewYear}`;
    if ($('mc-daily-holiday')) {
      $('mc-daily-holiday').style.display = h ? 'inline-flex' : 'none';
      if (h) $('mc-daily-holiday').textContent = `${h.icon || '🎉'} ${h.name} (20% Off in Dragon Store!)`;
    }
    if ($('mc-daily-quote')) $('mc-daily-quote').textContent = `“${dq.text}”`;
    if ($('mc-daily-author')) $('mc-daily-author').textContent = `— ${dq.author}`;
    if ($('mc-note-input')) $('mc-note-input').value = notes[key] || '';
    if ($('mc-note-status')) $('mc-note-status').textContent = notes[key] ? 'Saved for this day' : '';
  }

  function renderCalendar() {
    const m = MONTHS[viewMonth], root = $('mc-app');
    if (!root) return;
    root.style.setProperty('--mc-accent', m.accent);
    root.style.setProperty('--mc-accent2', m.accent2);
    if ($('mc-hero-img')) { $('mc-hero-img').src = m.image; $('mc-hero-img').alt = `${m.name} Scenic Motivational Artwork`; }
    if ($('mc-month-title')) Object.assign($('mc-month-title').style, { background: m.gradient, webkitBackgroundClip: 'text', backgroundClip: 'text', webkitTextFillColor: 'transparent' });
    if ($('mc-month-title')) $('mc-month-title').textContent = `${m.name} ${viewYear}`;
    if ($('mc-theme-badge')) { $('mc-theme-badge').textContent = m.theme.toUpperCase(); $('mc-theme-badge').style.borderColor = $('mc-theme-badge').style.color = m.accent; }
    if ($('mc-monthly-quote')) $('mc-monthly-quote').textContent = `“${m.quote}”`;
    if ($('mc-monthly-author')) $('mc-monthly-author').textContent = `— ${m.author}`;
    if ($('mc-reflection-text')) $('mc-reflection-text').textContent = m.reflection;
    if ($('mc-license-label')) $('mc-license-label').textContent = `Licensed Image: ${m.license}`;

    const grid = $('mc-days-grid'), first = new Date(viewYear, viewMonth, 1).getDay(), dim = new Date(viewYear, viewMonth + 1, 0).getDate();
    if (selectedDay > dim) selectedDay = dim;
    const t = new Date(), notes = loadNotes();
    if (grid) grid.innerHTML = DAY_NAMES.map(n => `<div class="mc-weekday">${n}</div>`).join('') +
      '<div class="mc-day mc-day-empty"></div>'.repeat(first) +
      Array.from({ length: dim }, (_, idx) => {
        const d = idx + 1, isT = d === t.getDate() && viewMonth === t.getMonth() && viewYear === t.getFullYear(), h = holFor(viewYear, viewMonth, d);
        return `<button type="button" class="mc-day ${isT ? 'mc-today' : ''} ${d === selectedDay ? 'mc-selected' : ''} ${h ? 'mc-holiday' : ''}" onclick="window.MotivationalCalendar.selectDay(${d})" title="${h ? esc(h.name) : `${m.name} ${d}`}">
          <span class="mc-day-num">${d}</span>${h ? `<span class="mc-day-dot" style="background:#fbbf24;"></span>` : ''}${notes[dateKey(viewYear, viewMonth, d)] ? `<span class="mc-day-dot" style="background:#34d399;"></span>` : ''}${isT ? '<span class="mc-today-pill">TODAY</span>' : ''}</button>`;
      }).join('');

    renderDaily();
    if ($('mc-month-strip')) $('mc-month-strip').innerHTML = MONTHS.map(x => `<button type="button" class="mc-thumb ${x.index === viewMonth ? 'mc-thumb-active' : ''}" onclick="window.MotivationalCalendar.goToMonth(${x.index})" style="--thumb-accent:${x.accent};">
      <img src="${x.image}" alt="${x.name}" loading="lazy"><div class="mc-thumb-overlay"><strong>${x.name.slice(0,3).toUpperCase()}</strong><span>${esc(x.theme.split('&')[0].trim())}</span></div></button>`).join('');
  }

  function addCurrentDayToGoogleCalendar() {
    const dq = DAILY_QUOTES[(selectedDay - 1) % DAILY_QUOTES.length], n = new Date(viewYear, viewMonth, selectedDay + 1);
    const dates = `${viewYear}${pad(viewMonth + 1)}${pad(selectedDay)}/${n.getFullYear()}${pad(n.getMonth() + 1)}${pad(n.getDate())}`;
    window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Quote: ' + dq.author)}&dates=${dates}&details=${encodeURIComponent(`"${dq.text}" — ${dq.author}`)}`, '_blank', 'noopener');
  }

  function exportToGoogleCalendarICS() {
    const e = s => String(s || '').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
    const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DrAg0n//Calendar//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:DrAg0n Quotes (' + viewYear + ')'];
    MONTHS.forEach((m, mi) => {
      const dim = new Date(viewYear, mi + 1, 0).getDate();
      lines.push('BEGIN:VEVENT',`UID:dm-${viewYear}-${mi}@drag0n`,`DTSTAMP:${viewYear}0101T000000Z`,`DTSTART;VALUE=DATE:${viewYear}${pad(mi+1)}01`,`DTEND;VALUE=DATE:${viewYear}${pad(mi+1)}02`,`SUMMARY:${e('Monthly Theme: '+m.theme+' — '+m.author)}`,`DESCRIPTION:${e('"'+m.quote+'" — '+m.author)}`,'END:VEVENT');
      for (let d = 1; d <= dim; d++) {
        const dq = DAILY_QUOTES[(d - 1) % DAILY_QUOTES.length], n = new Date(viewYear, mi, d + 1), s = `${viewYear}${pad(mi+1)}${pad(d)}`;
        lines.push('BEGIN:VEVENT',`UID:dq-${s}@drag0n`,`DTSTAMP:${viewYear}0101T000000Z`,`DTSTART;VALUE=DATE:${s}`,`DTEND;VALUE=DATE:${n.getFullYear()}${pad(n.getMonth()+1)}${pad(n.getDate())}`,`SUMMARY:${e('Quote: '+dq.author)}`,`DESCRIPTION:${e('"'+dq.text+'" — '+dq.author)}`,'END:VEVENT');
      }
    });
    lines.push('END:VCALENDAR');
    const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
    Object.assign(document.createElement('a'), { href: url, download: `drag0n-motivational-quotes-${viewYear}.ics` }).click();
    URL.revokeObjectURL(url);
  }

  window.MotivationalCalendar = {
    MONTHS, DAILY_QUOTES, renderCalendar, addCurrentDayToGoogleCalendar, exportToGoogleCalendarICS,
    selectDay: d => { selectedDay = d; renderCalendar(); },
    goToMonth: i => { viewMonth = i; renderCalendar(); },
    prevMonth: () => { if (--viewMonth < 0) { viewMonth = 11; viewYear--; } selectedDay = 1; renderCalendar(); },
    nextMonth: () => { if (++viewMonth > 11) { viewMonth = 0; viewYear++; } selectedDay = 1; renderCalendar(); },
    goToday: () => { const t = new Date(); viewYear = t.getFullYear(); viewMonth = t.getMonth(); selectedDay = t.getDate(); renderCalendar(); },
    handleSaveNote: () => {
      const inp = $('mc-note-input'), notes = loadNotes(), k = dateKey(viewYear, viewMonth, selectedDay);
      if (!inp) return;
      inp.value.trim() ? notes[k] = inp.value.trim() : delete notes[k];
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
      renderCalendar();
      if ($('mc-note-status')) { $('mc-note-status').textContent = inp.value.trim() ? '✅ Intention saved!' : 'Note cleared.'; $('mc-note-status').style.color = '#34d399'; }
    },
    copyDailyQuote: () => {
      const dq = DAILY_QUOTES[(selectedDay - 1) % DAILY_QUOTES.length], txt = `"${dq.text}" — ${dq.author}`;
      navigator.clipboard?.writeText(txt).then(() => { if ($('mc-note-status')) $('mc-note-status').textContent = '📋 Quote copied!'; }).catch(() => alert(txt));
    }
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', renderCalendar) : renderCalendar();
})();
