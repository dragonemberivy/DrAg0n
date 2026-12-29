/* UNIFIED DRAGON COIN & PROGRESSION ECONOMY */
(function() {
  const UNLOCKS_KEY = 'drag0n_sa_unlocks';
  const getDC = () => parseInt(localStorage.getItem('drag0n_dc') || '0', 10);
  const getUnlocks = () => {
    try { return Object.assign({ chars: [], maps: [], inks: [], extraSlots: 0, clearedMaps: [] }, JSON.parse(localStorage.getItem(UNLOCKS_KEY) || '{}')); }
    catch { return { chars: [], maps: [], inks: [], extraSlots: 0, clearedMaps: [] }; }
  };
  const saveUnlocks = u => { localStorage.setItem(UNLOCKS_KEY, JSON.stringify(u)); sync(); };
  const sync = () => {
    try {
      const user = localStorage.getItem('drag0n_user');
      if (typeof firebase !== 'undefined' && firebase.apps?.length && user) {
        firebase.database().ref('users/' + user.toLowerCase()).update({ dc: getDC(), xp: parseInt(localStorage.getItem('drag0n_xp') || '0', 10), saUnlocks: getUnlocks() });
      }
    } catch {}
  };
  const refreshUI = () => {
    const dc = getDC();
    window.updateProfileWidget?.();
    window.updateShopBalance?.();
    document.querySelectorAll('[data-dc-balance]').forEach(el => { el.textContent = dc + ' DC'; });
    const deckDc = document.getElementById('deck-dc-balance');
    if (deckDc) deckDc.textContent = dc + ' DC';
  };
  const addDC = (amt, xp = 0) => {
    const n = Math.max(0, Math.round(amt));
    localStorage.setItem('drag0n_dc', String(getDC() + n));
    if (xp > 0) window.addXP?.(xp);
    refreshUI(); sync();
    return getDC();
  };
  const spendDC = (cost, label) => {
    const dc = getDC();
    if (dc < cost) { alert(`Need ${cost} DC${label ? ' for ' + label : ''}! You have ${dc} DC. Play any map or visit Dragon Bank!`); return false; }
    localStorage.setItem('drag0n_dc', String(dc - cost));
    refreshUI(); sync();
    return true;
  };
  const unlockItem = (cat, id, cost, name) => {
    const u = getUnlocks();
    if (u[cat]?.includes(id)) return true;
    if (!confirm(`Unlock ${name} for ${cost} DC?`)) return false;
    if (!spendDC(cost, name)) return false;
    u[cat] = [...(u[cat] || []), id];
    saveUnlocks(u); refreshUI();
    return true;
  };
  const buySlot = (cost = 100) => {
    if (!confirm(`Buy +1 Creature Roster Slot for ${cost} DC?`)) return false;
    if (!spendDC(cost, 'extra slot')) return false;
    const u = getUnlocks(); u.extraSlots = (u.extraSlots || 0) + 1; saveUnlocks(u);
    return true;
  };
  const markMapCleared = mapId => {
    const u = getUnlocks();
    if (!u.clearedMaps.includes(mapId)) { u.clearedMaps.push(mapId); saveUnlocks(u); return true; }
    return false;
  };
  window.DragonEconomy = { getDC, addDC, spendDC, getUnlocks, saveUnlocks, unlockItem, buySlot, markMapCleared, refreshUI };
})();
