/* SAIL FORTH — Core 3D Game Loop, Tutorial, Combat, Bosses & Shipwright */
(function() {
  const TUTORIAL_STEPS = [
    { id: 'sail', title: 'Step 1 of 6 • Raise the Sails', body: 'Hold <b>W</b> (or <b>↑</b>) to unfurl your canvas sails and start gliding across the waves!' },
    { id: 'steer', title: 'Step 2 of 6 • Steer the Rudder', body: 'Hold <b>A</b> or <b>D</b> (or <b>← / →</b>) to turn your Sloop into open water.' },
    { id: 'trim', title: 'Step 3 of 6 • Catch the Green Zone', body: 'Trim your sails with <b>Q / E</b> until they glow green — or click <b>Auto-Sail</b> for instant boost!' },
    { id: 'fire', title: 'Step 4 of 6 • Fire a Broadside', body: 'Press <b>SPACE</b> (or <b>click the ocean</b>) to unleash cannonballs with splash physics!' },
    { id: 'salvage', title: 'Step 5 of 6 • Grab a Salvage Crate', body: 'Sail over the glowing <b>gold Salvage Crate</b> floating just ahead of your bow!' },
    { id: 'order', title: 'Step 6 of 6 • Fleet Order & Port', body: 'Press <b>1–4</b> to set your fleet order (Escort / Attack / Hold / Ceasefire). Complete this for <b>+50 DC</b>!' }
  ];

  // Lightweight zero-asset Web Audio ocean & cannon SFX
  let audioCtx = null, muted = false;
  function sfx(type) {
    if (muted) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const t = audioCtx.currentTime;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.connect(g); g.connect(audioCtx.destination);
      if (type === 'cannon') { o.type = 'sawtooth'; o.frequency.setValueAtTime(135, t); o.frequency.exponentialRampToValueAtTime(34, t + 0.28); g.gain.setValueAtTime(0.22, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3); }
      else if (type === 'splash') { o.type = 'triangle'; o.frequency.setValueAtTime(380, t); o.frequency.exponentialRampToValueAtTime(120, t + 0.14); g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); }
      else if (type === 'hit') { o.type = 'square'; o.frequency.setValueAtTime(210, t); o.frequency.exponentialRampToValueAtTime(75, t + 0.12); g.gain.setValueAtTime(0.11, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.13); }
      else if (type === 'coin') { o.type = 'sine'; o.frequency.setValueAtTime(740, t); o.frequency.exponentialRampToValueAtTime(1180, t + 0.16); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.19); }
      else if (type === 'beam') { o.type = 'sawtooth'; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(980, t + 0.24); g.gain.setValueAtTime(0.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.28); }
      else if (type === 'horn') { o.type = 'triangle'; o.frequency.setValueAtTime(196, t); o.frequency.setValueAtTime(247, t + 0.16); g.gain.setValueAtTime(0.14, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.45); }
      o.start(t); o.stop(t + 0.48);
    } catch {}
  }

  let state = null, rafId = null, containerEl = null, callbacks = {};
  const keys = {};

  function onKeyDown(e) {
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) {
      if (state && !state.portOpen) e.preventDefault();
    }
    keys[e.code] = true;
    if (!state) return;
    if (e.code === 'Escape' && state.portOpen) closePort();
    if (e.code === 'Space' && !state.portOpen) firePlayerBroadside();
    if (e.code === 'KeyF' && !state.portOpen) fireSpecial();
    if (e.code === 'KeyC') toggleCamera();
    if (e.code === 'KeyP') togglePhotoMode();
    if (e.code === 'KeyE' && state.nearPort) openPort();
    if (e.code === 'KeyG' && state.nearFish) castFishingLine();
    if (e.code === 'Digit1') setOrder('escort');
    if (e.code === 'Digit2') setOrder('attack');
    if (e.code === 'Digit3') setOrder('hold');
    if (e.code === 'Digit4') setOrder('ceasefire');
  }
  function onKeyUp(e) { keys[e.code] = false; }

  function spawnProjectile(x, y, z, vx, vy, vz, dmg, fromPlayer, kind = 'cannon') {
    const color = kind === 'mortar' ? 0xfb923c : fromPlayer ? 0xfde047 : 0xf87171;
    const rad = kind === 'mortar' ? 0.55 : 0.34;
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(rad, 8, 8), new THREE.MeshBasicMaterial({ color }));
    mesh.position.set(x, y, z);
    state.scene.add(mesh);
    state.projectiles.push({ x, y, z, vx, vy, vz, dmg, fromPlayer, kind, mesh, life: 3.6 });
  }

  function spawnBurst(x, y, z, color, count = 8, speed = 7) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.4, 0.4),
        new THREE.MeshBasicMaterial({ color })
      );
      m.position.set(x, y, z);
      state.scene.add(m);
      const a = Math.random() * Math.PI * 2, up = 2 + Math.random() * speed;
      state.particles.push({ m, vx: Math.cos(a) * speed * (0.4 + Math.random() * 0.8), vy: up, vz: Math.sin(a) * speed * (0.4 + Math.random() * 0.8), life: 0.55 + Math.random() * 0.35 });
    }
  }

  function spawnPickup(x, z, type = 'crate', value = 20) {
    const color = type === 'crate' ? 0xfbbf24 : 0x38bdf8;
    const mesh = new THREE.Group();
    if (type === 'crate') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.3, 1.5), new THREE.MeshStandardMaterial({ color, emissive: 0x78350f, emissiveIntensity: 0.45, flatShading: true }));
      mesh.add(box);
      const beacon = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.2, 18), new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide, transparent: true, opacity: 0.75 }));
      beacon.rotation.x = -Math.PI / 2; beacon.position.y = -0.35; mesh.add(beacon);
    } else {
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.0, 2.8, 22), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
      ring.rotation.x = -Math.PI / 2; mesh.add(ring);
    }
    mesh.position.set(x, 0.6, z);
    state.scene.add(mesh);
    state.pickups.push({ x, z, type, value, mesh });
  }

  function spawnEnemy(classId, x, z) {
    const cls = SailFleet.getShipStats(classId, state.save, true);
    const mesh = SailFleet.buildShipMesh(classId, { isEnemy: true });
    state.scene.add(mesh);
    state.enemies.push({
      classId, x, z, heading: Math.random() * Math.PI * 2,
      sail: 0.75, sailTrim: 0, speed: 0,
      maxSpeed: cls.maxSpeed * 0.68, turnRate: cls.turnRate * 0.85,
      hp: Math.round(cls.maxHp * state.biome.mult * 0.75),
      maxHp: Math.round(cls.maxHp * state.biome.mult * 0.75),
      reload: 1.5 + Math.random() * 1.5, reloadTime: cls.reloadTime * 1.85,
      damage: Math.round(cls.damage * 0.55 * state.biome.mult),
      radius: cls.radius, clsScale: cls.scale, mesh, inGreenZone: false
    });
  }

  function spawnBoss() {
    if (state.boss) return;
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(5.5, 12, 10), new THREE.MeshStandardMaterial({ color: 0x0f766e, emissive: 0x134e4a, flatShading: true }));
    body.position.y = 2.0; g.add(body);
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.9, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
    eyeL.position.set(-2.0, 3.6, 4.4); g.add(eyeL);
    const eyeR = eyeL.clone(); eyeR.position.x = 2.0; g.add(eyeR);
    const tentacles = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const tMesh = new THREE.Mesh(new THREE.ConeGeometry(1.1, 10, 6), new THREE.MeshStandardMaterial({ color: 0x2dd4bf, flatShading: true }));
      tMesh.position.set(Math.cos(a) * 8.2, 2.5, Math.sin(a) * 8.2);
      g.add(tMesh);
      tentacles.push(tMesh);
    }
    const bx = 0, bz = 112;
    g.position.set(bx, 0, bz);
    state.scene.add(g);
    state.boss = { name: 'Reef Kraken', x: bx, z: bz, hp: 520, maxHp: 520, mesh: g, tentacles, timer: 2.5, radius: 7.5 };
    toast('🦑 The Reef Kraken rises in The Deepwake!');
    sfx('horn');
  }

  function rebuildPlayerFleet() {
    if (state.player?.mesh) state.scene.remove(state.player.mesh);
    state.allies.forEach(a => a.mesh && state.scene.remove(a.mesh));
    state.allies = [];

    const active = state.save.active.length ? state.save.active : ['sloop'];
    const pStats = SailFleet.getShipStats(active[0], state.save);
    const hullC = state.save.hullColor != null ? state.save.hullColor : null;
    const sailC = state.save.sailColor != null ? state.save.sailColor : null;

    const pMesh = SailFleet.buildShipMesh(active[0], { isPlayer: true, hullColor: hullC, sailColor: sailC });
    state.scene.add(pMesh);
    const oldP = state.player;
    state.player = {
      classId: active[0], x: oldP ? oldP.x : 0, z: oldP ? oldP.z : 6,
      heading: oldP ? oldP.heading : 0, sail: oldP ? oldP.sail : 0, sailTrim: 0,
      speed: 0, maxSpeed: pStats.maxSpeed, turnRate: pStats.turnRate,
      hp: pStats.maxHp, maxHp: pStats.maxHp, damage: pStats.damage,
      reloadTime: pStats.reloadTime, cooldown: 0, specialCd: 0,
      cannons: pStats.cannons, weapon: pStats.weapon,
      radius: pStats.radius, clsScale: pStats.scale, mesh: pMesh, inGreenZone: false
    };

    for (let i = 1; i < Math.min(3, active.length); i++) {
      const cls = SailFleet.getShipStats(active[i], state.save);
      const aMesh = SailFleet.buildShipMesh(active[i], { hullColor: hullC, sailColor: sailC });
      state.scene.add(aMesh);
      const side = i === 1 ? -1 : 1;
      state.allies.push({
        classId: active[i], x: state.player.x + side * 12, z: state.player.z - 8,
        heading: state.player.heading, sail: 0.7, sailTrim: 0, speed: 0,
        maxSpeed: cls.maxSpeed, turnRate: cls.turnRate, hp: cls.maxHp, maxHp: cls.maxHp,
        damage: cls.damage, reloadTime: cls.reloadTime * 1.2, cooldown: 1.0,
        radius: cls.radius, clsScale: cls.scale, mesh: aMesh, side, inGreenZone: false
      });
    }
  }

  function firePlayerBroadside() {
    if (!state || state.player.cooldown > 0) return;
    const p = state.player;
    p.cooldown = p.reloadTime;
    const rightX = Math.cos(p.heading), rightZ = -Math.sin(p.heading);
    const fwdX = Math.sin(p.heading), fwdZ = Math.cos(p.heading);
    const speed = p.weapon === 'mortar' ? 28 : 44;
    const vy = p.weapon === 'mortar' ? 22 : 7.5;
    const volleys = Math.min(2, p.cannons);

    [-1, 1].forEach(side => {
      for (let i = 0; i < volleys; i++) {
        const off = (i - (volleys - 1) / 2) * 1.6;
        spawnProjectile(
          p.x + rightX * side * 2.2 + fwdX * off, 1.4, p.z + rightZ * side * 2.2 + fwdZ * off,
          rightX * side * speed + fwdX * (p.speed * 0.4), vy, rightZ * side * speed + fwdZ * (p.speed * 0.4),
          p.damage, true, p.weapon
        );
      }
    });
    // Bonus bow shot for nimble feel
    spawnProjectile(p.x + fwdX * 3.0, 1.4, p.z + fwdZ * 3.0, fwdX * (speed + 4), 6.2, fwdZ * (speed + 4), p.damage, true, p.weapon);
    p.rollKick = 0.14;
    state.shake = Math.max(state.shake, 0.35);
    sfx('cannon');
    advanceTutorial('fire');
  }

  function fireSpecial() {
    if (!state || state.player.specialCd > 0) return;
    const p = state.player;
    p.specialCd = 7;
    const fwdX = Math.sin(p.heading), fwdZ = Math.cos(p.heading);
    // Sun Lance beam / radial salvo
    for (let i = -3; i <= 3; i++) {
      const a = p.heading + i * 0.16;
      spawnProjectile(p.x, 1.7, p.z, Math.sin(a) * 52, 5.5, Math.cos(a) * 52, p.damage * 1.45, true, 'mortar');
    }
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.9, 44, 8),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.9 })
    );
    beam.rotation.x = Math.PI / 2;
    beam.position.set(p.x + fwdX * 22, 1.6, p.z + fwdZ * 22);
    beam.rotation.z = -p.heading;
    state.scene.add(beam);
    state.particles.push({ m: beam, vx: 0, vy: 0, vz: 0, life: 0.32 });
    state.shake = 0.55;
    sfx('beam');
    toast('☀️ Sun Lance Barrage!');
  }

  function toast(msg) {
    callbacks.onToast?.(msg);
  }

  function setOrder(ord) {
    if (!state) return;
    state.order = ord;
    toast(`Fleet Order: ${ord.toUpperCase()}`);
    advanceTutorial('order');
    callbacks.onOrder?.(ord);
  }

  function toggleAutoSail() {
    if (!state) return;
    state.autoSail = !state.autoSail;
    if (state.autoSail && state.player.sail > 0.2) advanceTutorial('trim');
    callbacks.onAutoSail?.(state.autoSail);
  }

  function toggleCamera() {
    if (!state) return;
    state.camMode = state.camMode === 'follow' ? 'overhead' : 'follow';
    toast(state.camMode === 'follow' ? '🎥 3rd-Person Follow Cam' : '🗺️ Overhead Tactical Cam');
  }

  function togglePhotoMode() {
    if (!state) return;
    state.photoMode = !state.photoMode;
    callbacks.onPhoto?.(state.photoMode);
  }

  function toggleMute() { muted = !muted; return muted; }

  function castFishingLine() {
    if (!state || !state.nearFish) return;
    const f = state.nearFish;
    state.scene.remove(f.mesh);
    state.pickups = state.pickups.filter(x => x !== f);
    const reward = Math.round((18 + Math.random() * 24) * state.biome.mult);
    DragonEconomy.addDC(reward, 15);
    state.save.fishCaught = (state.save.fishCaught || 0) + 1;
    state.save.salvage += 4;
    SailFleet.writeSave(state.save);
    sfx('coin');
    toast(`🎣 Reeled in a rare catch! +${reward} DC & +4 Salvage`);
  }

  function advanceTutorial(id) {
    if (!state || state.tutDone || state.tutIdx < 0) return;
    if (TUTORIAL_STEPS[state.tutIdx]?.id !== id) return;
    state.tutIdx++;
    sfx('coin');
    if (state.tutIdx >= TUTORIAL_STEPS.length) {
      state.tutDone = true;
      state.save.tutorialDone = true;
      SailFleet.writeSave(state.save);
      DragonEconomy.addDC(50, 40);
      toast('🎓 Tutorial Complete! +50 Dragon Coins!');
      callbacks.onTutorial?.(null);
    } else {
      callbacks.onTutorial?.(TUTORIAL_STEPS[state.tutIdx]);
    }
  }

  function skipTutorial() {
    if (!state) return;
    state.tutDone = true;
    state.save.tutorialDone = true;
    SailFleet.writeSave(state.save);
    callbacks.onTutorial?.(null);
  }

  function replayTutorial() {
    if (!state) return;
    state.tutDone = false;
    state.tutIdx = 0;
    spawnPickup(state.player.x + Math.sin(state.player.heading) * 20, state.player.z + Math.cos(state.player.heading) * 20, 'crate', 20);
    callbacks.onTutorial?.(TUTORIAL_STEPS[0]);
    toast('🧭 Tutorial restarted!');
  }

  function openPort() {
    if (!state) return;
    state.portOpen = true;
    callbacks.onPort?.(true, state.save);
  }
  function closePort() {
    if (!state) return;
    state.portOpen = false;
    callbacks.onPort?.(false, state.save);
  }

  function repairFleet() {
    if (!state) return;
    state.player.hp = state.player.maxHp;
    state.allies.forEach(a => a.hp = a.maxHp);
    sfx('horn');
    toast('🔧 Fleet fully repaired at Port!');
  }

  function buyOrEquipShip(classId) {
    if (!state) return;
    const cls = SailFleet.SHIP_CLASSES[classId];
    if (!cls) return;
    if (!state.save.owned.includes(classId)) {
      if (!DragonEconomy.spendDC(cls.cost, cls.name)) return;
      state.save.owned.push(classId);
      toast(`🚢 Purchased ${cls.name}!`);
    }
    if (!state.save.active.includes(classId)) {
      if (state.save.active.length >= 3) state.save.active.shift();
      state.save.active.push(classId);
    } else {
      // Promote to flagship
      state.save.active = [classId, ...state.save.active.filter(x => x !== classId)];
    }
    SailFleet.writeSave(state.save);
    rebuildPlayerFleet();
    sfx('horn');
    callbacks.onPort?.(true, state.save);
  }

  function buyUpgrade(key) {
    if (!state) return;
    const lvl = state.save.upgrades[key] || 0;
    if (lvl >= 5) return toast('Max level reached!');
    const cost = 60 + lvl * 75;
    if (!DragonEconomy.spendDC(cost, `${key} upgrade`)) return;
    state.save.upgrades[key] = lvl + 1;
    SailFleet.writeSave(state.save);
    rebuildPlayerFleet();
    sfx('coin');
    toast(`⬆️ Upgraded ${key.toUpperCase()} to Lv.${lvl + 1}!`);
    callbacks.onPort?.(true, state.save);
  }

  function setPaint(kind, num) {
    if (!state) return;
    state.save[kind] = num;
    SailFleet.writeSave(state.save);
    rebuildPlayerFleet();
    callbacks.onPort?.(true, state.save);
  }

  function loadBiome(biomeId) {
    if (!state) return;
    const biome = SailWorld.getBiome(biomeId);
    if (!state.save.unlockedBiomes.includes(biome.id)) {
      if (biome.cost > 0 && !DragonEconomy.spendDC(biome.cost, biome.name)) return;
      state.save.unlockedBiomes.push(biome.id);
      SailFleet.writeSave(state.save);
    }
    state.biome = biome;
    state.scene.background = new THREE.Color(biome.sky);
    state.scene.fog = new THREE.Fog(biome.fog, biome.fogNear, biome.fogFar);
    state.ocean.mat.color.setHex(biome.water);
    if (state.worldGroup) state.scene.remove(state.worldGroup);
    state.enemies.forEach(e => state.scene.remove(e.mesh)); state.enemies = [];
    state.pickups.forEach(p => state.scene.remove(p.mesh)); state.pickups = [];
    state.projectiles.forEach(p => state.scene.remove(p.mesh)); state.projectiles = [];
    if (state.boss) { state.scene.remove(state.boss.mesh); state.boss = null; }

    const pop = SailWorld.populateBiome(state.scene, biome);
    state.worldGroup = pop.group;
    state.islands = pop.islands;
    state.port = pop.port;
    state.weather = pop.weather;
    state.wind = SailPhysics.createWind(biome.windKnots);

    state.player.x = 0; state.player.z = 8; state.player.heading = 0; state.player.speed = 0;
    state.allies.forEach((a, i) => { a.x = (i === 0 ? -12 : 12); a.z = 0; });

    // Tutorial crate directly ahead
    spawnPickup(0, 28, 'crate', 20);
    for (let i = 0; i < 4; i++) {
      const a = Math.random() * Math.PI * 2, d = 38 + Math.random() * 82;
      spawnPickup(Math.cos(a) * d, Math.sin(a) * d, i < 2 ? 'crate' : 'fish', 20);
    }
    for (let i = 0; i < biome.enemyCount; i++) {
      const a = (i / biome.enemyCount) * Math.PI * 2 + 0.4, d = 62 + Math.random() * 68;
      const cls = i % 3 === 0 ? 'brig' : i % 2 === 0 ? 'skiff' : 'sloop';
      spawnEnemy(cls, Math.cos(a) * d, Math.sin(a) * d);
    }
    if (biome.boss === 'kraken') spawnBoss();
    toast(`${biome.icon} Entered ${biome.name} (${biome.mult}× DC)`);
    callbacks.onBiome?.(biome);
    if (state.portOpen) callbacks.onPort?.(true, state.save);
  }

  function start(el, opts = {}) {
    stop();
    containerEl = el;
    callbacks = opts;
    const save = SailFleet.loadSave();
    const w = Math.max(320, el.clientWidth || 960), h = Math.max(420, el.clientHeight || 540);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    el.innerHTML = '';
    el.appendChild(renderer.domElement);
    renderer.domElement.addEventListener('pointerdown', () => { if (!state?.portOpen) firePlayerBroadside(); });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(56, w / h, 0.5, 450);
    scene.add(new THREE.HemisphereLight(0xf0f9ff, 0x0c4a6e, 0.95));
    const sun = new THREE.DirectionalLight(0xfffbeb, 1.05);
    sun.position.set(45, 78, 35);
    scene.add(sun);

    const biome = SailWorld.getBiome('emerald');
    const ocean = SailWorld.createOcean(scene, biome);

    state = {
      renderer, scene, camera, ocean, biome, save,
      worldGroup: null, islands: [], port: null, weather: null,
      wind: SailPhysics.createWind(biome.windKnots),
      player: null, allies: [], enemies: [], projectiles: [], pickups: [], particles: [], boss: null,
      autoSail: false, order: 'escort', camMode: 'follow', photoMode: false, portOpen: false,
      nearPort: false, nearFish: null, shake: 0, time: 0, lastT: performance.now(),
      tutDone: !!save.tutorialDone, tutIdx: save.tutorialDone ? -1 : 0, steerTime: 0
    };

    rebuildPlayerFleet();
    loadBiome('emerald');
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize);
    if (typeof ResizeObserver !== 'undefined') {
      state.ro = new ResizeObserver(onResize);
      state.ro.observe(el);
    }

    if (!state.tutDone) callbacks.onTutorial?.(TUTORIAL_STEPS[0]);
    loop();
  }

  function onResize() {
    if (!state || !containerEl) return;
    const w = Math.max(320, containerEl.clientWidth || 960), h = Math.max(300, containerEl.clientHeight || 540);
    state.camera.aspect = w / h;
    state.camera.updateProjectionMatrix();
    state.renderer.setSize(w, h);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    if (state?.ro) state.ro.disconnect();
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('resize', onResize);
    state = null;
  }

  function loop() {
    if (!state) return;
    rafId = requestAnimationFrame(loop);
    const now = performance.now();
    const dt = Math.min(0.05, (now - state.lastT) / 1000);
    state.lastT = now;
    if (!state.portOpen) state.time += dt;
    const t = state.time;

    SailWorld.animateOcean(state.ocean, t, state.biome.waveAmp);
    SailPhysics.updateWind(state.wind, dt, state.biome.gust);
    SailWorld.updateWeather(state.weather, state.player.x, state.player.z, dt, t);

    const p = state.player;
    const input = {
      up: keys.KeyW || keys.ArrowUp,
      down: keys.KeyS || keys.ArrowDown,
      left: keys.KeyA || keys.ArrowLeft,
      right: keys.KeyD || keys.ArrowRight,
      trimLeft: keys.KeyQ,
      trimRight: keys.KeyE && !state.nearPort,
      row: keys.KeyR,
      autoSail: state.autoSail
    };

    if (!state.portOpen) {
      SailPhysics.stepShipPhysics(p, input, state.wind, dt, state.islands);
      if (p.cooldown > 0) p.cooldown = Math.max(0, p.cooldown - dt);
      if (p.specialCd > 0) p.specialCd = Math.max(0, p.specialCd - dt);

      // Tutorial progress checks
      if (p.sail > 0.35) advanceTutorial('sail');
      if (input.left || input.right) { state.steerTime += dt; if (state.steerTime > 0.55) advanceTutorial('steer'); }
      if (p.inGreenZone) advanceTutorial('trim');

      // Port proximity check
      state.nearPort = state.port ? Math.hypot(p.x - state.port.x, p.z - state.port.z) < state.port.radius + 14 : false;
      // Fishing spot check
      state.nearFish = state.pickups.find(pk => pk.type === 'fish' && Math.hypot(p.x - pk.x, p.z - pk.z) < 9.5) || null;

      // Update pickups
      for (let i = state.pickups.length - 1; i >= 0; i--) {
        const pk = state.pickups[i];
        pk.mesh.position.y = SailPhysics.waveHeight(pk.x, pk.z, t, state.biome.waveAmp) + 0.65;
        if (pk.type === 'crate') pk.mesh.rotation.y += dt * 1.4;
        if (pk.type === 'crate' && Math.hypot(p.x - pk.x, p.z - pk.z) < p.radius + 3.2) {
          state.scene.remove(pk.mesh);
          state.pickups.splice(i, 1);
          const reward = Math.round(pk.value * state.biome.mult);
          DragonEconomy.addDC(reward, 12);
          state.save.salvage += 5;
          SailFleet.writeSave(state.save);
          sfx('coin');
          toast(`📦 Salvaged +${reward} DC & +5 Wood!`);
          advanceTutorial('salvage');
        }
      }

      // AI Allies
      state.allies.forEach(a => {
        let tx = p.x + Math.cos(p.heading) * a.side * 12 - Math.sin(p.heading) * 8;
        let tz = p.z - Math.sin(p.heading) * a.side * 12 - Math.cos(p.heading) * 8;
        const target = state.enemies[0] || state.boss;
        if (state.order === 'attack' && target) { tx = target.x + a.side * 16; tz = target.z; }
        const hold = state.order === 'hold';
        const dx = tx - a.x, dz = tz - a.z, dist = Math.hypot(dx, dz);
        const wantAng = Math.atan2(dx, dz);
        const diff = SailPhysics.normAngle(wantAng - a.heading);
        SailPhysics.stepShipPhysics(a, { left: diff > 0.12 && !hold, right: diff < -0.12 && !hold, up: dist > 6 && !hold, down: hold || dist < 4, autoSail: true }, state.wind, dt, state.islands);
        a.cooldown -= dt;
        if (state.order !== 'ceasefire' && target && a.cooldown <= 0 && Math.hypot(target.x - a.x, target.z - a.z) < 42) {
          a.cooldown = a.reloadTime;
          const ang = Math.atan2(target.x - a.x, target.z - a.z);
          spawnProjectile(a.x, 1.4, a.z, Math.sin(ang) * 40, 6.5, Math.cos(ang) * 40, a.damage, true);
        }
        SailFleet.updateShipVisuals(a, t, state.biome.waveAmp);
      });

      // Enemies (hold fire while player is completing Tutorial or inside safe Lighthouse Port)
      const safeHarbor = !state.tutDone || state.nearPort;
      for (let i = state.enemies.length - 1; i >= 0; i--) {
        const e = state.enemies[i];
        const dx = p.x - e.x, dz = p.z - e.z, dist = Math.hypot(dx, dz);
        const want = Math.atan2(dx, dz) + (dist < (safeHarbor ? 55 : 22) ? Math.PI * 0.52 : 0);
        const diff = SailPhysics.normAngle(want - e.heading);
        SailPhysics.stepShipPhysics(e, { left: diff > 0.15, right: diff < -0.15, up: dist > (safeHarbor ? 48 : 16), down: dist < 14, autoSail: true }, state.wind, dt, state.islands);
        e.reload -= dt;
        if (!safeHarbor && e.reload <= 0 && dist < 44) {
          e.reload = e.reloadTime;
          const ang = Math.atan2(p.x - e.x, p.z - e.z);
          spawnProjectile(e.x, 1.4, e.z, Math.sin(ang) * 32, 6.2, Math.cos(ang) * 32, e.damage, false);
        }
        SailFleet.updateShipVisuals(e, t, state.biome.waveAmp);
      }

      // Boss Kraken
      if (state.boss) {
        const b = state.boss;
        b.mesh.position.y = Math.sin(t * 1.4) * 0.9;
        b.tentacles.forEach((tm, idx) => {
          tm.rotation.z = Math.sin(t * 2.4 + idx) * 0.45;
          tm.position.y = 2.0 + Math.sin(t * 2.0 + idx * 1.1) * 1.4;
        });
        b.timer -= dt;
        const distB = Math.hypot(p.x - b.x, p.z - b.z);
        if (b.timer <= 0 && distB < 68) {
          b.timer = 2.6;
          for (let i = 0; i < 6; i++) {
            const a = Math.atan2(p.x - b.x, p.z - b.z) + (i - 2.5) * 0.28;
            spawnProjectile(b.x, 4, b.z, Math.sin(a) * 28, 10, Math.cos(a) * 28, 16, false, 'mortar');
          }
        }
      }

      // Projectiles
      for (let i = state.projectiles.length - 1; i >= 0; i--) {
        const pr = state.projectiles[i];
        pr.life -= dt;
        pr.vy -= 18 * dt;
        pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.z += pr.vz * dt;
        pr.mesh.position.set(pr.x, pr.y, pr.z);
        let dead = pr.life <= 0 || pr.y < SailPhysics.waveHeight(pr.x, pr.z, t, state.biome.waveAmp);
        if (dead && pr.y < 0.8) { spawnBurst(pr.x, 0.3, pr.z, 0xe0f2fe, 5, 4); sfx('splash'); }

        if (!dead && pr.fromPlayer) {
          for (let j = state.enemies.length - 1; j >= 0; j--) {
            const e = state.enemies[j];
            if (Math.hypot(pr.x - e.x, pr.z - e.z) < e.radius + 1.4 && pr.y < 5.5) {
              e.hp -= pr.dmg; dead = true;
              spawnBurst(pr.x, pr.y, pr.z, 0xfb923c, 7, 7); sfx('hit');
              if (e.hp <= 0) {
                spawnBurst(e.x, 1.5, e.z, 0xfbbf24, 14, 9);
                spawnPickup(e.x, e.z, 'crate', 26);
                state.scene.remove(e.mesh); state.enemies.splice(j, 1);
                state.save.kills = (state.save.kills || 0) + 1;
                SailFleet.writeSave(state.save);
                const dc = Math.round(25 * state.biome.mult);
                DragonEconomy.addDC(dc, 25);
                toast(`💥 Pirate sunk! +${dc} DC`);
                if (state.enemies.length === 0) {
                  setTimeout(() => state && spawnEnemy('brig', (Math.random() - 0.5) * 90, 75), 3500);
                }
              }
              break;
            }
          }
          if (!dead && state.boss && Math.hypot(pr.x - state.boss.x, pr.z - state.boss.z) < state.boss.radius + 1.5) {
            state.boss.hp -= pr.dmg; dead = true;
            spawnBurst(pr.x, pr.y, pr.z, 0x2dd4bf, 8, 8); sfx('hit');
            if (state.boss.hp <= 0) {
              state.scene.remove(state.boss.mesh);
              state.boss = null;
              DragonEconomy.addDC(300, 120);
              toast('🏆 REEF KRAKEN DEFEATED! +300 DC!');
              sfx('horn');
            }
          }
        } else if (!dead && !pr.fromPlayer) {
          if (!safeHarbor && Math.hypot(pr.x - p.x, pr.z - p.z) < p.radius + 1.2 && pr.y < 5) {
            p.hp = Math.max(0, p.hp - pr.dmg); dead = true;
            state.shake = 0.25; spawnBurst(pr.x, pr.y, pr.z, 0xef4444, 6, 5); sfx('hit');
            if (p.hp <= 0) {
              toast('⚓ Flagship towed to Port & repaired!');
              p.hp = p.maxHp; p.x = 0; p.z = 8; p.speed = 0;
            }
          }
        }

        if (dead) { state.scene.remove(pr.mesh); state.projectiles.splice(i, 1); }
      }

      // Particles
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.life -= dt;
        pt.vy -= 14 * dt;
        pt.m.position.x += pt.vx * dt; pt.m.position.y += pt.vy * dt; pt.m.position.z += pt.vz * dt;
        if (pt.life <= 0) { state.scene.remove(pt.m); state.particles.splice(i, 1); }
      }
    }

    SailFleet.updateShipVisuals(p, t, state.biome.waveAmp);

    // Camera follow / overhead + micro shake
    const sk = state.shake > 0 ? (Math.random() - 0.5) * state.shake : 0;
    state.shake = Math.max(0, state.shake - dt * 1.4);
    if (state.camMode === 'follow') {
      const cx = p.x - Math.sin(p.heading) * 24 + sk;
      const cz = p.z - Math.cos(p.heading) * 24 + sk;
      state.camera.position.lerp(new THREE.Vector3(cx, 13.5, cz), 0.1);
      state.camera.lookAt(p.x + Math.sin(p.heading) * 8, 2.2, p.z + Math.cos(p.heading) * 8);
    } else {
      state.camera.position.lerp(new THREE.Vector3(p.x + sk, 46, p.z - 22 + sk), 0.1);
      state.camera.lookAt(p.x, 0, p.z + 4);
    }

    state.renderer.render(state.scene, state.camera);
    callbacks.onHud?.({
      hp: Math.round(p.hp), maxHp: p.maxHp,
      sail: p.sail, sailTrim: p.sailTrim, inGreenZone: p.inGreenZone,
      knots: Math.round(state.wind.knots), windDeg: (state.wind.angle * 180) / Math.PI,
      headingDeg: (p.heading * 180) / Math.PI,
      speed: Math.abs(p.speed).toFixed(1),
      autoSail: state.autoSail, order: state.order,
      nearPort: state.nearPort, nearFish: !!state.nearFish,
      specialReady: p.specialCd <= 0, specialPct: Math.max(0, Math.min(100, (1 - p.specialCd / 7) * 100)),
      enemies: state.enemies.length, boss: state.boss ? { name: state.boss.name, hp: Math.max(0, Math.round(state.boss.hp)), maxHp: state.boss.maxHp } : null,
      salvage: state.save.salvage, biome: state.biome
    });
  }

  window.SailForth = {
    start, stop, loadBiome, setOrder, toggleAutoSail, toggleCamera, togglePhotoMode, toggleMute,
    firePlayerBroadside, fireSpecial, castFishingLine, openPort, closePort,
    repairFleet, buyOrEquipShip, buyUpgrade, setPaint, skipTutorial, replayTutorial
  };
})();
