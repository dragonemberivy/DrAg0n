/* DRAGON HOLIDAY DETECTOR — 20% OFF DRAGON STORE */
(function() {
  const DISCOUNT_RATE = 0.20;
  const FIXED_HOLIDAYS = [
    [1,1,"New Year's Day",'🎆'],[2,2,'Groundhog Day','🐾'],[2,14,"Valentine's Day",'💖'],[3,17,"St. Patrick's Day",'🍀'],
    [4,1,"April Fools' Day",'🃏'],[4,22,'Earth Day','🌍'],[5,5,'Cinco de Mayo','🎊'],[6,19,'Juneteenth','✨'],
    [7,4,'Independence Day','🇺🇸'],[10,31,'Halloween','🎃'],[11,11,'Veterans Day','🎖️'],[12,24,'Christmas Eve','🎄'],
    [12,25,'Christmas Day','🎅'],[12,26,'Boxing Day / Kwanzaa','🎁'],[12,31,"New Year's Eve",'🥂']
  ].map(([m, d, name, icon]) => ({ m, d, name, icon }));

  const nth = (d, m, wd, n) => d.getMonth() + 1 === m && d.getDay() === wd && Math.ceil(d.getDate() / 7) === n;
  const last = (d, m, wd) => d.getMonth() + 1 === m && d.getDay() === wd && new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7).getMonth() !== d.getMonth();
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return { month: Math.floor((h + l - 7 * m + 114) / 31), day: ((h + l - 7 * m + 114) % 31) + 1 };
  }

  function detectCalendarHoliday(date) {
    const d = date || new Date(), m = d.getMonth() + 1, day = d.getDate(), hit = FIXED_HOLIDAYS.find(h => h.m === m && h.d === day);
    if (hit) return { name: hit.name, icon: hit.icon, discount: DISCOUNT_RATE };
    const rules = [
      [nth(d,1,1,3),'Martin Luther King Jr. Day','🕊️'],[nth(d,2,1,3),"Presidents' Day",'🏛️'],
      [nth(d,5,0,2),"Mother's Day",'💐'],[last(d,5,1),'Memorial Day','🎗️'],[nth(d,6,0,3),"Father's Day",'🏆'],
      [nth(d,9,1,1),'Labor Day','🛠️'],[nth(d,10,1,2),"Indigenous Peoples' / Columbus Day",'🧭'],
      [nth(d,11,4,4),'Thanksgiving Day','🦃'],[nth(d,11,5,4),'Black Friday','🛍️']
    ];
    for (const [ok, name, icon] of rules) if (ok) return { name, icon, discount: DISCOUNT_RATE };
    const ea = easter(d.getFullYear());
    return (m === ea.month && day === ea.day) ? { name: 'Easter Sunday', icon: '🥚', discount: DISCOUNT_RATE } : null;
  }

  function getManualHolidayOverride() {
    try { const p = JSON.parse(localStorage.getItem('drag0n_custom_holiday') || 'null'); return p?.enabled && p.name ? { name: p.name, icon: p.icon || '🎉', isOverride: true, discount: DISCOUNT_RATE } : null; } catch { return null; }
  }
  function setManualHolidayOverride(enabled, name, icon) {
    const data = enabled ? { enabled: true, name: (name || 'Special Holiday').trim(), icon: icon || '🎉', updatedAt: Date.now() } : { enabled: false, updatedAt: Date.now() };
    localStorage.setItem('drag0n_custom_holiday', JSON.stringify(data));
    try { if (typeof firebase !== 'undefined' && firebase.apps?.length) firebase.database().ref('store/holidayOverride').set(data); } catch {}
    return data;
  }
  const getActiveHoliday = d => getManualHolidayOverride() || detectCalendarHoliday(d);
  const getDiscountedPrice = (p, d) => getActiveHoliday(d) ? Math.max(1, Math.round(p * (1 - DISCOUNT_RATE))) : p;
  try { if (typeof firebase !== 'undefined' && firebase.apps?.length) firebase.database().ref('store/holidayOverride').once('value').then(s => s.val() && localStorage.setItem('drag0n_custom_holiday', JSON.stringify(s.val()))).catch(() => {}); } catch {}
  window.DragonHolidays = { DISCOUNT_RATE, FIXED_HOLIDAYS, getActiveHoliday, detectCalendarHoliday, getManualHolidayOverride, setManualHolidayOverride, getDiscountedPrice };
})();
