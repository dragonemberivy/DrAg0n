/* 3D BATTLE DRAW v2 — Smooth Weapon Pad • Slash Arcs • Shockwaves • Screen Shake • Smart AI • SFX */
(function() {
  const MAPS = [
    { id: 'colosseum', name: 'Colosseum Ring', mode: 'Ring-Out Brawl', icon: '🏛️', cost: 0, color: '#fbbf24', sky: 0x1a1528, fog: 0x3b2f4a, goal: 'Knock enemies out of the stone ring or KO their HP!' },
    { id: 'glacier', name: 'Ice Glacier Arena', mode: 'Low-Friction Ice', icon: '🧊', cost: 0, color: '#38bdf8', sky: 0x0c2d48, fog: 0x1d4e89, goal: 'Slippery ice physics multiply knockback & dash speed!' },
    { id: 'volcano', name: 'Volcano Pit', mode: 'Magma Geysers', icon: '🌋', cost: 200, color: '#f97316', sky: 0x240905, fog: 0x9a3412, goal: 'Dodge pulsing lava geysers & knock foes into magma!' },
    { id: 'skybridge', name: 'Skybridge Isles', mode: 'Multi-Island Duel', icon: '☁️', cost: 300, color: '#a855f7', sky: 0x172554, fog: 0x4c1d95, goal: 'Fight across 3 floating islands — bridge dashes win!' },
    { id: 'cyber', name: 'Cyber Laser Dome', mode: 'Laser Sweep + 2x DC', icon: '⚡', cost: 450, color: '#ec4899', sky: 0x0b041c, fog: 0x581c87, goal: 'Jump over rotating lasers! Fast Ink regen & 2x DC!' }
  ];

  const svg = b => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">${b}</svg>`);
  const WEAPONS = [
    { id: 'sword', name: 'Neon Blade', cost: 0, dmg: 26, range: 3.4, color: '#38bdf8', img: svg('<path d="M26 134 L126 34 L138 22 L126 46 L46 126Z" fill="#38bdf8" stroke="#0f172a" stroke-width="6"/><rect x="30" y="96" width="38" height="14" rx="6" transform="rotate(-45 49 103)" fill="#fbbf24" stroke="#0f172a" stroke-width="4"/><circle cx="28" cy="132" r="9" fill="#0f172a"/>') },
    { id: 'hammer', name: 'Mega Mallet', cost: 0, dmg: 36, range: 3.8, color: '#f97316', img: svg('<rect x="70" y="54" width="20" height="90" rx="8" fill="#92400e" stroke="#0f172a" stroke-width="6"/><rect x="26" y="20" width="108" height="52" rx="14" fill="#f97316" stroke="#0f172a" stroke-width="7"/><rect x="36" y="30" width="24" height="32" rx="6" fill="#fed7aa"/>') },
    { id: 'wand', name: 'Star Wand', cost: 150, dmg: 28, range: 6.5, ranged: true, color: '#c084fc', img: svg('<line x1="36" y1="132" x2="112" y2="56" stroke="#a855f7" stroke-width="14" stroke-linecap="round"/><polygon points="116,18 125,42 150,42 130,58 138,82 116,67 94,82 102,58 82,42 107,42" fill="#facc15" stroke="#0f172a" stroke-width="5"/>') },
    { id: 'axe', name: 'Dragon Axe', cost: 220, dmg: 44, range: 4.0, color: '#ef4444', img: svg('<rect x="72" y="28" width="16" height="118" rx="6" fill="#78350f" stroke="#0f172a" stroke-width="6"/><path d="M80 30 Q142 26 140 72 Q122 86 80 78Z" fill="#ef4444" stroke="#0f172a" stroke-width="6"/><path d="M80 36 Q38 40 42 74 Q58 82 80 76Z" fill="#f87171" stroke="#0f172a" stroke-width="5"/>') }
  ];

  // Smooth connected weapon drawing pad
  let wCanvas, wCtx, wDraw = false, wColor = '#ec4899', wHist = [], wLast = null;
  function initWeaponPad(el) {
    wCanvas = el; if (!el) return; wCtx = el.getContext('2d');
    const pt = e => { const r = el.getBoundingClientRect(), s = e.touches ? e.touches[0] : e; return { x: (s.clientX - r.left) * (el.width / r.width), y: (s.clientY - r.top) * (el.height / r.height) }; };
    el.onpointerdown = e => { e.preventDefault(); el.setPointerCapture?.(e.pointerId); wHist.push(wCtx.getImageData(0, 0, el.width, el.height)); wDraw = true; wLast = pt(e); window.SketchEngine.strokeLine(wCtx, wLast.x, wLast.y, wLast.x, wLast.y, wColor, 10, false, false); };
    el.onpointermove = e => { if (!wDraw || !wLast) return; e.preventDefault(); const p = pt(e); window.SketchEngine.strokeLine(wCtx, wLast.x, wLast.y, p.x, p.y, wColor, 10, false, false); wLast = p; };
    el.onpointerup = el.onpointercancel = el.onpointerleave = () => { wDraw = false; wLast = null; };
  }
  function captureWeapon() {
    if (!wCanvas || !wCtx) return null;
    const d = wCtx.getImageData(0, 0, wCanvas.width, wCanvas.height).data;
    let count = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 25) count++;
    if (count < 25) return null;
    const out = document.createElement('canvas'); out.width = 160; out.height = 160;
    const oc = out.getContext('2d'); oc.shadowColor = '#ffffff'; oc.shadowBlur = 8; oc.drawImage(wCanvas, 0, 0, 160, 160);
    return { id: 'w_' + Date.now().toString(36), name: 'Custom Weapon', dmg: Math.min(48, Math.max(24, Math.round(24 + count / 360))), range: 3.9, color: wColor, img: out.toDataURL('image/png') };
  }

  function build3DFighter(creature, weapon, teamColor) {
    const g = window.SketchEngine.build3DCreature(THREE, creature);
    const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 0.22), new THREE.MeshBasicMaterial({ color: 0x0f172a, side: THREE.DoubleSide }));
    hpBg.position.set(0, 1.4, 0.2);
    const hpFill = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 0.14), new THREE.MeshBasicMaterial({ color: teamColor, side: THREE.DoubleSide }));
    hpFill.position.set(0, 1.4, 0.22);
    g.add(hpBg, hpFill);

    const wpPivot = new THREE.Group(); wpPivot.position.set(0.75, -0.02, 0.2);
    if (weapon?.img) {
      const tex = new THREE.TextureLoader().load(weapon.img);
      const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.55), new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.08, side: THREE.DoubleSide }));
      wm.position.set(0.6, 0.35, 0); wpPivot.add(wm);
    }
    g.add(wpPivot);
    g.userData.hpFill = hpFill; g.userData.wpPivot = wpPivot;
    return g;
  }

  let renderer, scene, camera, rafId = null, running = false, activeMap = null, onHud = null, onEnd = null;
  let player = null, enemies = [], allies = [], projectiles = [], fx = [], islands = [], geysers = [], laserBeam = null, rings = [];
  let wave = 1, maxWaves = 3, score = 0, ink = 100, special = 0, shake = 0, lastTs = 0, elapsed = 0, keys = {}, facing = 1;

  function spawnFx(x, y, z, col, n = 8) {
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 1 }));
      m.position.set(x, y, z); m.userData = { vx: (Math.random() - 0.5) * 7, vy: 2 + Math.random() * 4.5, vz: (Math.random() - 0.5) * 7, life: 0.45 };
      scene.add(m); fx.push(m);
    }
  }
  function spawnRing(x, y, z, col, maxR = 4.2, dur = 0.28) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.14, 8, 28), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95 }));
    r.rotation.x = Math.PI / 2; r.position.set(x, y, z); r.userData = { t: 0, dur, maxR };
    scene.add(r); rings.push(r);
  }

  function buildArena(map) {
    scene = new THREE.Scene(); scene.background = new THREE.Color(map.sky);
    scene.fog = new THREE.FogExp2(map.fog, 0.018);
    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    islands = []; geysers = []; laserBeam = null; rings = [];

    if (map.id === 'skybridge') {
      [[-8.5, 0, 7, 7], [0, 0, 8.5, 8.5], [8.5, 0, 7, 7], [-4.2, 0, 3.4, 2.6], [4.2, 0, 3.4, 2.6]].forEach(([x, y, w, d], i) => {
        const plat = new THREE.Mesh(new THREE.BoxGeometry(w, 1.4, d), new THREE.MeshStandardMaterial({ color: i > 2 ? 0xa855f7 : 0xe0f2fe, roughness: 0.45 }));
        plat.position.set(x, y - 0.7, 0); plat.userData = { w, d }; scene.add(plat); islands.push(plat);
      });
    } else {
      const col = map.id === 'glacier' ? 0x7dd3fc : map.id === 'volcano' ? 0x44403c : map.id === 'cyber' ? 0x2e1065 : 0xd6d3d1;
      const floor = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 12.5, 1.6, 36), new THREE.MeshStandardMaterial({ color: col, emissive: map.id === 'cyber' ? 0x581c87 : 0, roughness: map.id === 'glacier' ? 0.1 : 0.6 }));
      floor.position.y = -0.8; scene.add(floor); islands.push(floor);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(11.7, 0.28, 10, 48), new THREE.MeshBasicMaterial({ color: map.color }));
      rim.rotation.x = Math.PI / 2; rim.position.y = 0.06; scene.add(rim);
    }
    if (map.id === 'volcano') {
      const lava = new THREE.Mesh(new THREE.CylinderGeometry(28, 28, 1, 24), new THREE.MeshBasicMaterial({ color: 0xff4500 }));
      lava.position.y = -2.2; scene.add(lava);
      for (let i = 0; i < 3; i++) {
        const g = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.2, 16), new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.55 }));
        const a = (i / 3) * Math.PI * 2; g.position.set(Math.cos(a) * 6, 0.08, Math.sin(a) * 6); scene.add(g); geysers.push(g);
      }
    }
    if (map.id === 'cyber') {
      laserBeam = new THREE.Mesh(new THREE.BoxGeometry(22.5, 0.45, 0.45), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
      laserBeam.position.set(0, 0.7, 0); scene.add(laserBeam);
    }
  }

  function spawnWave(w) {
    enemies.forEach(e => scene.remove(e.mesh)); enemies = [];
    const count = w === maxWaves ? 3 : 2 + w;
    for (let i = 0; i < count; i++) {
      const isBoss = w === maxWaves && i === 0;
      const base = window.SketchEngine.PRELOADED[(i + w) % window.SketchEngine.PRELOADED.length];
      const mesh = build3DFighter(base, WEAPONS[(i + 1) % WEAPONS.length], isBoss ? 0xec4899 : 0xef4444);
      mesh.scale.setScalar(isBoss ? 1.4 : 0.95);
      const a = (i / count) * Math.PI * 2;
      mesh.position.set(Math.cos(a) * 7.2, 1, Math.sin(a) * 7.2); scene.add(mesh);
      enemies.push({ mesh, x: mesh.position.x, y: 1, z: mesh.position.z, vx: 0, vz: 0, hp: isBoss ? 220 : 75 + w * 20, maxHp: isBoss ? 220 : 75 + w * 20, atkCd: 0.9 + Math.random() * 0.6, windup: 0, dmg: isBoss ? 12 : 6 + w * 2, isBoss });
    }
  }

  function playerAttack() {
    if (!running || !player || player.atkCd > 0) return;
    player.atkCd = 0.28; player.swingT = 0.22;
    const wp = player.weapon;
    window.SketchSFX?.hit();
    spawnRing(player.x + facing * 0.9, 0.85, player.z, wp?.color || '#38bdf8', wp?.range || 3.6, 0.22);
    if (wp?.ranged) {
      const tgt = enemies[0], ang = tgt ? Math.atan2(tgt.z - player.z, tgt.x - player.x) : (facing > 0 ? 0 : Math.PI);
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 10), new THREE.MeshBasicMaterial({ color: wp.color || '#c084fc' }));
      m.position.set(player.x, 1.1, player.z); scene.add(m);
      projectiles.push({ mesh: m, vx: Math.cos(ang) * 18, vz: Math.sin(ang) * 18, dmg: wp.dmg, life: 1.4 });
      return;
    }
    let hitAny = false;
    enemies.forEach(e => {
      const dx = e.x - player.x, dz = e.z - player.z, d = Math.hypot(dx, dz) || 1;
      if (d <= (wp?.range || 3.6)) {
        hitAny = true; e.hp -= (wp?.dmg || 26);
        const kb = activeMap.id === 'glacier' ? 15 : 10;
        e.vx += (dx / d) * kb; e.vz += (dz / d) * kb;
        special = Math.min(100, special + 20); score += 12;
        spawnFx(e.x, 1.1, e.z, wp?.color || '#38bdf8', 9);
      }
    });
    if (hitAny) shake = 0.35;
  }

  function playerSpecial() {
    if (!running || special < 100) return false;
    special = 0; shake = 0.7; window.SketchSFX?.special();
    spawnRing(player.x, 0.7, player.z, '#fbbf24', 7.5, 0.42);
    spawnFx(player.x, 1.2, player.z, player.creature.color || '#fbbf24', 24);
    enemies.forEach(e => {
      const dx = e.x - player.x, dz = e.z - player.z, d = Math.hypot(dx, dz) || 1;
      if (d <= 7.5) { e.hp -= 65; e.vx += (dx / d) * 18; e.vz += (dz / d) * 18; score += 40; }
    });
    return true;
  }

  function playerDash() {
    if (!running || player.dashCd > 0) return;
    player.dashCd = 0.72; window.SketchSFX?.dash();
    const dx = ((keys.ArrowRight || keys.KeyD) ? 1 : 0) - ((keys.ArrowLeft || keys.KeyA) ? 1 : 0);
    const dz = ((keys.ArrowDown || keys.KeyS) ? 1 : 0) - ((keys.ArrowUp || keys.KeyW) ? 1 : 0);
    const mag = Math.hypot(dx, dz) || 1;
    player.vx += (dx || dz ? dx / mag : facing) * 15; player.vz += (dx || dz ? dz / mag : 0) * 15;
    spawnFx(player.x, 0.8, player.z, '#fbbf24', 7);
  }

  function spawnDrawnAlly() {
    if (!running || ink < 35) return false;
    ink -= 35; window.SketchSFX?.coin();
    const mesh = build3DFighter(player.creature, player.weapon, 0x34d399); mesh.scale.setScalar(0.7);
    mesh.position.set(player.x + (Math.random() - 0.5) * 2.2, 0.8, player.z + (Math.random() - 0.5) * 2.2); scene.add(mesh);
    allies.push({ mesh, x: mesh.position.x, z: mesh.position.z, atkCd: 0.25, dmg: 14, life: 15 });
    spawnRing(mesh.position.x, 0.6, mesh.position.z, '#34d399', 2.4, 0.28);
    return true;
  }

  const onArena = (x, z) => activeMap.id === 'skybridge' ? islands.some(p => Math.abs(x - p.position.x) < p.userData.w / 2 + 0.45 && Math.abs(z - p.position.z) < p.userData.d / 2 + 0.45) : Math.hypot(x, z) < 12;

  function endBattle(won, reason) {
    if (!running) return; running = false; cancelAnimationFrame(rafId);
    won ? window.SketchSFX?.win() : window.SketchSFX?.lose();
    let dc = Math.floor(score / 4) + (won ? 120 : 30); if (activeMap.id === 'cyber') dc *= 2;
    if (won && window.DragonEconomy?.markMapCleared('bd_' + activeMap.id)) dc += 100;
    window.DragonEconomy?.addDC(dc, won ? 160 : 50);
    onEnd?.({ won, reason, score, dc, wave, map: activeMap });
  }

  function step(ts) {
    if (!running) return;
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016); lastTs = ts; elapsed += dt;
    const drag = activeMap.id === 'glacier' ? 0.96 : 0.84;
    ink = Math.min(100, ink + (activeMap.id === 'cyber' ? 18 : 10) * dt);

    const mx = ((keys.ArrowRight || keys.KeyD) ? 1 : 0) - ((keys.ArrowLeft || keys.KeyA) ? 1 : 0);
    const mz = ((keys.ArrowDown || keys.KeyS) ? 1 : 0) - ((keys.ArrowUp || keys.KeyW) ? 1 : 0);
    if (mx !== 0) facing = mx > 0 ? 1 : -1;
    const spd = (activeMap.id === 'glacier' ? 20 : 38) * (player.creature.traits?.speed || 1);
    player.vx = (player.vx + mx * spd * dt) * drag; player.vz = (player.vz + mz * spd * dt) * drag;
    player.x += player.vx * dt; player.z += player.vz * dt;
    if (player.atkCd > 0) player.atkCd -= dt; if (player.dashCd > 0) player.dashCd -= dt;
    if (keys.Space && player.grounded) { player.vy = 12; player.grounded = false; window.SketchSFX?.jump(); }
    player.vy -= 28 * dt; player.y += player.vy * dt;
    if (player.y <= 0.95 && onArena(player.x, player.z)) { player.y = 0.95; player.vy = 0; player.grounded = true; }
    if (player.y < -5) return endBattle(false, 'Knocked out of the arena!');

    if (activeMap.id === 'volcano') geysers.forEach(g => {
      const pulse = Math.sin(elapsed * 2.2) > 0.7; g.material.opacity = pulse ? 0.95 : 0.3;
      if (pulse && Math.hypot(player.x - g.position.x, player.z - g.position.z) < 1.3 && player.y < 2) { player.vy = 15.5; player.grounded = false; window.SketchSFX?.jump(); }
    });
    if (laserBeam) {
      laserBeam.rotation.y += dt * 0.95;
      const a = -laserBeam.rotation.y;
      if (Math.abs(player.x * Math.sin(a) + player.z * Math.cos(a)) < 0.48 && player.y < 1.45 && Math.hypot(player.x, player.z) < 11) player.hp -= 14 * dt;
    }

    player.mesh.position.set(player.x, player.y, player.z);
    player.mesh.scale.set(facing, 1, 1);
    player.mesh.rotation.z = -player.vx * 0.02;
    player.mesh.userData.hpFill.scale.x = Math.max(0.01, player.hp / player.maxHp);
    if (player.swingT > 0) { player.swingT -= dt; player.mesh.userData.wpPivot.rotation.z = -1.9 * Math.sin((player.swingT / 0.22) * Math.PI); }
    else player.mesh.userData.wpPivot.rotation.z = 0;

    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i]; p.life -= dt; p.mesh.position.x += p.vx * dt; p.mesh.position.z += p.vz * dt;
      enemies.forEach(e => { if (Math.hypot(e.x - p.mesh.position.x, e.z - p.mesh.position.z) < 1.5) { e.hp -= p.dmg; p.life = 0; score += 14; shake = 0.25; spawnFx(e.x, 1, e.z, '#c084fc', 6); } });
      if (p.life <= 0) { scene.remove(p.mesh); projectiles.splice(i, 1); }
    }
    for (let i = allies.length - 1; i >= 0; i--) {
      const a = allies[i]; a.life -= dt; a.atkCd -= dt;
      const tgt = enemies[0];
      if (tgt) {
        const dx = tgt.x - a.x, dz = tgt.z - a.z, d = Math.hypot(dx, dz) || 1;
        if (d > 2.1) { a.x += (dx / d) * 5.2 * dt; a.z += (dz / d) * 5.2 * dt; }
        else if (a.atkCd <= 0) { a.atkCd = 0.6; tgt.hp -= a.dmg; score += 8; spawnFx(tgt.x, 1, tgt.z, '#34d399', 5); }
      }
      a.mesh.position.set(a.x, 0.78, a.z);
      if (a.life <= 0) { scene.remove(a.mesh); allies.splice(i, 1); }
    }
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i]; e.atkCd -= dt;
      const dx = player.x - e.x, dz = player.z - e.z, d = Math.hypot(dx, dz) || 1;
      e.vx = (e.vx + (dx / d) * 14 * dt) * drag; e.vz = (e.vz + (dz / d) * 14 * dt) * drag;
      e.x += e.vx * dt; e.z += e.vz * dt;
      if (d < 2.3 && e.atkCd <= 0) { e.atkCd = 1.1; player.hp -= e.dmg; shake = 0.3; spawnFx(player.x, 1, player.z, '#ef4444', 6); }
      e.mesh.position.set(e.x, e.y, e.z);
      e.mesh.scale.set((dx > 0 ? 1 : -1) * (e.isBoss ? 1.4 : 0.95), e.isBoss ? 1.4 : 0.95, 1);
      e.mesh.userData.hpFill.scale.x = Math.max(0.01, e.hp / e.maxHp);
      if (e.hp <= 0 || !onArena(e.x, e.z)) { score += e.isBoss ? 200 : 70; spawnRing(e.x, 0.8, e.z, '#fbbf24', 3.4, 0.3); spawnFx(e.x, 1, e.z, '#fbbf24', 14); scene.remove(e.mesh); enemies.splice(i, 1); }
    }
    for (let i = fx.length - 1; i >= 0; i--) {
      const f = fx[i]; f.userData.life -= dt;
      f.position.x += f.userData.vx * dt; f.position.y += f.userData.vy * dt; f.position.z += f.userData.vz * dt;
      f.material.opacity = Math.max(0, f.userData.life * 2);
      if (f.userData.life <= 0) { scene.remove(f); fx.splice(i, 1); }
    }
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.userData.t += dt;
      const pct = r.userData.t / r.userData.dur;
      r.scale.setScalar(0.5 + pct * r.userData.maxR); r.material.opacity = Math.max(0, 1 - pct);
      if (pct >= 1) { scene.remove(r); rings.splice(i, 1); }
    }

    if (player.hp <= 0) return endBattle(false, 'Defeated in Wave ' + wave + '!');
    if (enemies.length === 0) {
      if (wave >= maxWaves) return endBattle(true, 'Champion of ' + activeMap.name + '!');
      wave++; player.hp = Math.min(player.maxHp, player.hp + 30); spawnWave(wave); window.SketchSFX?.coin();
    }

    shake = Math.max(0, shake - dt * 2.5);
    camera.position.set(player.x * 0.4 + (Math.random() - 0.5) * shake, 9.6 + (Math.random() - 0.5) * shake, 16.5 + player.z * 0.35);
    camera.lookAt(player.x * 0.5, 0.5, player.z * 0.35);
    onHud?.({ hp: Math.max(0, Math.round(player.hp)), maxHp: player.maxHp, ink: Math.round(ink), special: Math.round(special), wave, maxWaves, score, enemiesLeft: enemies.length });
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(step);
  }

  function start(container, mapId, creature, weapon, cbs = {}) {
    activeMap = MAPS.find(m => m.id === mapId) || MAPS[0]; onHud = cbs.onHud; onEnd = cbs.onEnd;
    wave = 1; score = 0; ink = 100; special = 0; shake = 0; elapsed = 0; keys = {}; allies = []; projectiles = []; fx = []; rings = []; facing = 1;
    container.innerHTML = '';
    const w = Math.max(320, container.clientWidth || 780), h = Math.min(520, Math.max(380, window.innerHeight * 0.56));
    renderer = new THREE.WebGLRenderer({ antialias: true }); renderer.setSize(w, h); container.appendChild(renderer.domElement);
    renderer.domElement.onclick = () => playerAttack();
    camera = new THREE.PerspectiveCamera(54, w / h, 0.1, 140);
    buildArena(activeMap);
    player = { creature, weapon, mesh: build3DFighter(creature, weapon, 0x38bdf8), x: 0, y: 0.95, z: 0, vx: 0, vy: 0, vz: 0, hp: 120, maxHp: 120, grounded: true, atkCd: 0, dashCd: 0, swingT: 0 };
    scene.add(player.mesh); spawnWave(1);
    running = true; lastTs = performance.now(); rafId = requestAnimationFrame(step);
  }

  document.addEventListener('keydown', e => {
    if (!running) return;
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
    keys[e.code] = true;
    if (e.code === 'KeyJ' || e.code === 'KeyF') playerAttack();
    if (e.code === 'KeyK' || e.code === 'ShiftLeft') playerDash();
    if (e.code === 'KeyE') spawnDrawnAlly();
    if (e.code === 'KeyQ') playerSpecial();
  });
  document.addEventListener('keyup', e => { keys[e.code] = false; });

  window.BattleDraw = {
    MAPS, WEAPONS, initWeaponPad, captureWeapon,
    setWeaponColor: c => { wColor = c; },
    undoWeapon: () => { if (wCtx && wHist.length) wCtx.putImageData(wHist.pop(), 0, 0); },
    clearWeapon: () => { if (wCtx) { wHist.push(wCtx.getImageData(0, 0, wCanvas.width, wCanvas.height)); wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height); } },
    start, stop: () => { running = false; if (rafId) cancelAnimationFrame(rafId); },
    attack: playerAttack, dash: playerDash, spawnAlly: spawnDrawnAlly, special: playerSpecial,
    setKey: (k, v) => { keys[k] = v; }
  };
})();
