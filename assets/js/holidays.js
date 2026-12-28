/* ----------------------------------------------------
   DRAGON HOLIDAY DETECTOR (20% OFF DRAGON STORE)
   ---------------------------------------------------- */
(function() {
  const DISCOUNT_RATE = 0.20; // 20% off on any holiday

  // Compute Western Easter Sunday (Meeus/Jones/Butcher algorithm)
  function getEasterDate(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31); // 3=March, 4=April
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return { month, day };
  }

  // Return Nth weekday of a given month (weekday: 0=Sun..6=Sat, n=1..5)
  function isNthWeekday(date, month, weekday, n) {
    if (date.getMonth() + 1 !== month || date.getDay() !== weekday) return false;
    return Math.ceil(date.getDate() / 7) === n;
  }

  // Return last weekday of a given month
  function isLastWeekday(date, month, weekday) {
    if (date.getMonth() + 1 !== month || date.getDay() !== weekday) return false;
    const nextWeek = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 7);
    return nextWeek.getMonth() !== date.getMonth();
  }

  const FIXED_HOLIDAYS = [
    { m: 1,  d: 1,  name: "New Year's Day",           icon: '🎆' },
    { m: 2,  d: 2,  name: 'Groundhog Day',            icon: '🐾' },
    { m: 2,  d: 14, name: "Valentine's Day",          icon: '💖' },
    { m: 3,  d: 17, name: "St. Patrick's Day",        icon: '🍀' },
    { m: 4,  d: 1,  name: "April Fools' Day",         icon: '🃏' },
    { m: 4,  d: 22, name: 'Earth Day',                icon: '🌍' },
    { m: 5,  d: 5,  name: 'Cinco de Mayo',            icon: '🎊' },
    { m: 6,  d: 19, name: 'Juneteenth',               icon: '✨' },
    { m: 7,  d: 4,  name: 'Independence Day',         icon: '🇺🇸' },
    { m: 10, d: 31, name: 'Halloween',                icon: '🎃' },
    { m: 11, d: 11, name: 'Veterans Day',             icon: '🎖️' },
    { m: 12, d: 24, name: 'Christmas Eve',            icon: '🎄' },
    { m: 12, d: 25, name: 'Christmas Day',            icon: '🎅' },
    { m: 12, d: 26, name: 'Boxing Day / Kwanzaa',     icon: '🎁' },
    { m: 12, d: 31, name: "New Year's Eve",           icon: '🥂' }
  ];

  function getManualHolidayOverride() {
    try {
      const raw = localStorage.getItem('drag0n_custom_holiday');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.enabled && parsed.name) {
        return { name: parsed.name, icon: parsed.icon || '🎉', isOverride: true, discount: DISCOUNT_RATE };
      }
    } catch (e) {}
    return null;
  }

  function setManualHolidayOverride(enabled, name, icon) {
    const data = enabled
      ? { enabled: true, name: (name || 'Special Holiday').trim(), icon: icon || '🎉', updatedAt: Date.now() }
      : { enabled: false, updatedAt: Date.now() };
    localStorage.setItem('drag0n_custom_holiday', JSON.stringify(data));
    try {
      if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0) {
        firebase.database().ref('store/holidayOverride').set(data);
      }
    } catch (e) {}
    return data;
  }

  function detectCalendarHoliday(date) {
    const d = date || new Date();
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    const day = d.getDate();

    // 1. Fixed holidays
    const fixed = FIXED_HOLIDAYS.find(h => h.m === month && h.d === day);
    if (fixed) return { name: fixed.name, icon: fixed.icon, discount: DISCOUNT_RATE };

    // 2. Floating holidays
    if (isNthWeekday(d, 1, 1, 3))  return { name: 'Martin Luther King Jr. Day', icon: '🕊️', discount: DISCOUNT_RATE };
    if (isNthWeekday(d, 2, 1, 3))  return { name: "Presidents' Day", icon: '🏛️', discount: DISCOUNT_RATE };
    if (isNthWeekday(d, 5, 0, 2))  return { name: "Mother's Day", icon: '💐', discount: DISCOUNT_RATE };
    if (isLastWeekday(d, 5, 1))    return { name: 'Memorial Day', icon: '🎗️', discount: DISCOUNT_RATE };
    if (isNthWeekday(d, 6, 0, 3))  return { name: "Father's Day", icon: '🏆', discount: DISCOUNT_RATE };
    if (isNthWeekday(d, 9, 1, 1))  return { name: 'Labor Day', icon: '🛠️', discount: DISCOUNT_RATE };
    if (isNthWeekday(d, 10, 1, 2)) return { name: "Indigenous Peoples' / Columbus Day", icon: '🧭', discount: DISCOUNT_RATE };
    if (isNthWeekday(d, 11, 4, 4)) return { name: 'Thanksgiving Day', icon: '🦃', discount: DISCOUNT_RATE };
    if (isNthWeekday(d, 11, 5, 4)) return { name: 'Black Friday', icon: '🛍️', discount: DISCOUNT_RATE };

    // 3. Easter Sunday
    const easter = getEasterDate(year);
    if (month === easter.month && day === easter.day) {
      return { name: 'Easter Sunday', icon: '🥚', discount: DISCOUNT_RATE };
    }

    // 4. Holiday season week (Dec 20 - Jan 2) check? Keep exact holidays + manual override
    return null;
  }

  function getActiveHoliday(date) {
    const override = getManualHolidayOverride();
    if (override) return override;
    return detectCalendarHoliday(date);
  }

  function getDiscountedPrice(basePrice, date) {
    const h = getActiveHoliday(date);
    if (!h) return basePrice;
    return Math.max(1, Math.round(basePrice * (1 - DISCOUNT_RATE)));
  }

  // Sync holiday override from Firebase if available
  try {
    if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0) {
      firebase.database().ref('store/holidayOverride').once('value').then(snap => {
        const val = snap.val();
        if (val) localStorage.setItem('drag0n_custom_holiday', JSON.stringify(val));
      }).catch(() => {});
    }
  } catch (e) {}

  window.DragonHolidays = {
    DISCOUNT_RATE,
    FIXED_HOLIDAYS,
    getActiveHoliday,
    detectCalendarHoliday,
    getManualHolidayOverride,
    setManualHolidayOverride,
    getDiscountedPrice
  };
})();
