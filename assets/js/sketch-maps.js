/* THREE.JS 3D SKETCH ARENA v2 — Guaranteed Reachable Maps • Double Jump • Coyote Time • Juice */
(function() {
  const MAPS = [
    { id: 'meadow', name: 'Sunny Meadow Dash', mode: '3D Platformer', icon: '🌿', cost: 0, color: '#4ade80', sky: 0x38bdf8, fog: 0x7dd3fc, goal: 'Reach the Victory Flag! Double-jump & smash crates.', controls: 'A/D Move • Space Jump (x2!)' },
    { id: 'clouds', name: 'Zero-G Cloud Spire', mode: 'Vertical Ascent', icon: '☁️', cost: 0, color: '#60a5fa', sky: 0x1d4ed8, fog: 0x60a5fa, goal: 'Climb to 32m! Bouncy clouds & low-gravity glide.', controls: 'A/D Steer • Space Flap/Glide' },
    { id: 'lava', name: 'Lava Core Bounce', mode: 'Rising Magma', icon: '🌋', cost: 200, color: '#f97316', sky: 0x2a0a06, fog: 0x9a3412, goal: 'Outclimb rising magma! Stones crumble after 0.8s.', controls: 'A/D Move • Space Jump (x2!)' },
    { id: 'ocean', name: 'Deep Sea Trench', mode: '360° Swim Arena', icon: '🌊', cost: 300, color: '#06b6d4', sky: 0x064e3b, fog: 0x0891b2, goal: 'Collect 14 pearls & dodge bobbing mines!', controls: 'Hold Space/W Swim Up • A/D Steer' },
    { id: 'neon', name: 'Neon Gravity Flip', mode: 'Gravity Runner', icon: '⚡', cost: 450, color: '#ec4899', sky: 0x0c0524, fog: 0x4c1d95, goal: 'Flip floor ↔ ceiling past lasers for 2x DC!', controls: 'Space / Click = FLIP GRAVITY' }
  ];

  let renderer, scene, camera, rafId = null, running = false, activeMap = null, activeCreature = null;
  let player = null, px = 0, py = 2, vx = 0, vy = 0, grounded = false, jumpsLeft = 2, coyote = 0, gravDir = 1, lastFlip = 0, jumpHeld = false;
  let platforms = [], coins = [], hazards = [], particles = [], lavaMesh = null, flagMesh = null;
  let coinsGot = 0, progressVal = 0, bestProgress = 0, elapsed = 0, lastTs = 0, keys = {}, onEndCb = null, onHudCb = null;

  const coinGeo = () => new THREE.CylinderGeometry(0.46, 0.46, 0.14, 16);
  const stdMat = (col, em = 0, rough = 0.5) => new THREE.MeshStandardMaterial({ color: col, emissive: em, roughness: rough });

  function makeBox(x, y, w, h, d, col, extra = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), stdMat(col, extra.em || 0, extra.rough ?? 0.55));
    m.position.set(x, y, 0); m.userData = { w, h, d, ...extra }; scene.add(m); platforms.push(m); return m;
  }
  function makeCoin(x, y, col = 0xfbbf24) {
    const c = new THREE.Mesh(coinGeo(), stdMat(col, col === 0xfbbf24 ? 0x92400e : 0x0e7490, 0.15));
    c.rotation.x = Math.PI / 2; c.position.set(x, y, 0); c.userData = { baseY: y, taken: false }; scene.add(c); coins.push(c);
  }
  function burst(x, y, col, count = 6) {
    for (let i = 0; i < count; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 1 }));
      p.position.set(x, y, 0.1);
      p.userData = { vx: (Math.random() - 0.5) * 4.5, vy: Math.random() * 3.5, life: 0.42 };
      scene.add(p); particles.push(p);
    }
  }

  function buildMap(map) {
    platforms = []; coins = []; hazards = []; particles = []; lavaMesh = null; flagMesh = null;
    scene = new THREE.Scene(); scene.background = new THREE.Color(map.sky);
    scene.fog = new THREE.FogExp2(map.fog, map.id === 'ocean' ? 0.03 : 0.018);
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const sun = new THREE.DirectionalLight(0xffffff, 0.9); sun.position.set(12, 22, 16); scene.add(sun);

    for (let i = 0; i < 20; i++) {
      const geo = map.id === 'clouds' ? new THREE.SphereGeometry(1.6 + Math.random(), 10, 8) : new THREE.BoxGeometry(2 + Math.random() * 2, 2 + Math.random() * 5, 2);
      const col = map.id === 'meadow' ? 0x4ade80 : map.id === 'clouds' ? 0xf8fafc : map.id === 'lava' ? 0x44403c : map.id === 'ocean' ? 0x0f766e : 0x6b21a8;
      const d = new THREE.Mesh(geo, stdMat(col, map.id === 'neon' ? 0x701a75 : 0, 0.8));
      d.position.set((Math.random() - 0.5) * 48 + (map.id === 'clouds' || map.id === 'lava' ? 0 : 22), (Math.random() - 0.15) * 28, -6 - Math.random() * 14);
      scene.add(d);
    }

    if (map.id === 'meadow') {
      px = 0; py = 2; makeBox(0, -1, 11, 1.6, 3.6, 0x22c55e);
      let x = 8.5, y = 0;
      for (let i = 0; i < 11; i++) {
        const w = 6.0, bounce = i % 4 === 2, moving = i % 3 === 1;
        y = Math.max(-1.5, Math.min(4.2, y + (Math.random() - 0.48) * 2.2));
        makeBox(x, y, w, 1.2, 3.4, bounce ? 0xf43f5e : moving ? 0xd97706 : 0x22c55e, { moving, baseY: y, amp: 1.3, phase: i, bounce });
        makeCoin(x, y + 2.0);
        if (i % 3 === 0) {
          const crate = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), stdMat(0xf59e0b, 0x78350f, 0.6));
          crate.position.set(x + 1.3, y + 1.4, 0); crate.userData = { type: 'crate', broken: false }; scene.add(crate); hazards.push(crate);
        }
        x += 8.2; // Always easily jumpable!
      }
      makeBox(x + 1.5, 0, 9, 1.4, 3.6, 0xfbbf24, { em: 0x78350f });
      flagMesh = new THREE.Mesh(new THREE.ConeGeometry(1.0, 4.0, 4), stdMat(0xfef08a, 0xfbbf24, 0.15));
      flagMesh.position.set(x + 1.5, 2.7, 0); scene.add(flagMesh);
    } else if (map.id === 'clouds') {
      px = 0; py = 1.6; makeBox(0, -1, 10, 1.2, 3.4, 0xf8fafc, { em: 0x38bdf8 });
      let lastX = 0;
      for (let i = 1; i <= 13; i++) {
        lastX = Math.max(-6, Math.min(6, lastX + (Math.random() - 0.5) * 6.5)); // Guaranteed reachable!
        const cy = i * 2.45;
        makeBox(lastX, cy, 4.8, 0.85, 2.8, i % 3 === 0 ? 0xfde047 : 0xe0f2fe, { bounce: i % 3 === 0 });
        makeCoin(lastX, cy + 1.45);
      }
    } else if (map.id === 'lava') {
      px = 0; py = 1.8; makeBox(0, -1, 10, 1.3, 3.4, 0x57534e);
      let lastX = 0;
      for (let i = 1; i <= 13; i++) {
        lastX = Math.max(-6, Math.min(6, lastX + (Math.random() - 0.5) * 6.5));
        const ly = i * 2.4;
        makeBox(lastX, ly, 4.6, 0.9, 2.8, i % 4 === 0 ? 0xf97316 : 0x78716c, { crumble: true, touched: 0, bounce: i % 4 === 0, em: i % 4 === 0 ? 0x9a3412 : 0 });
        makeCoin(lastX, ly + 1.45);
      }
      lavaMesh = new THREE.Mesh(new THREE.BoxGeometry(52, 4, 14), stdMat(0xff4500, 0xdc2626, 0.25));
      lavaMesh.position.set(0, -7, 0); scene.add(lavaMesh);
    } else if (map.id === 'ocean') {
      px = 0; py = 0;
      for (let i = 1; i <= 17; i++) {
        makeCoin(i * 4.0, (Math.random() - 0.5) * 8, 0x67e8f9);
        if (i % 2 === 0) {
          const mine = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), stdMat(0x1e293b, 0xef4444, 0.3));
          mine.position.set(i * 4.0 + 1.8, (Math.random() - 0.5) * 8, 0); mine.userData = { type: 'mine', baseY: mine.position.y, phase: i }; scene.add(mine); hazards.push(mine);
        }
      }
    } else if (map.id === 'neon') {
      px = 0; py = -1.6; gravDir = 1;
      makeBox(28, -3.5, 80, 1, 3.8, 0x3b0764, { em: 0x6b21a8 });
      makeBox(28, 3.5, 80, 1, 3.8, 0x3b0764, { em: 0x6b21a8 });
      for (let i = 1; i <= 12; i++) {
        const nx = i * 5.2, top = i % 2 === 0;
        const gate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 3.3, 3.4), stdMat(0xec4899, 0xdb2777, 0.2));
        gate.position.set(nx, top ? 1.55 : -1.55, 0); gate.userData = { type: 'laser' }; scene.add(gate); hazards.push(gate);
        makeCoin(nx, top ? -1.8 : 1.8, 0xfbbf24);
      }
    }
  }

  function finishRun(won, reason) {
    if (!running) return; running = false; cancelAnimationFrame(rafId);
    won ? window.SketchSFX?.win() : window.SketchSFX?.lose();
    const econ = window.DragonEconomy;
    let bonus = (won && econ?.markMapCleared(activeMap.id)) ? 100 : 0;
    if (progressVal > bestProgress) { bestProgress = progressVal; bonus += 50; }
    const totalDC = coinsGot + bonus;
    if (totalDC > 0) econ?.addDC(totalDC, totalDC + (won ? 80 : 25));
    onEndCb?.({ won, reason, coinsGot, bonus, totalDC, progress: Math.round(progressVal), map: activeMap });
  }

  function step(ts) {
    if (!running) return;
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016); lastTs = ts; elapsed += dt;
    const tr = activeCreature.traits || { speed: 1, jump: 1, weight: 1, glide: 1 };
    const left = keys.ArrowLeft || keys.KeyA, right = keys.ArrowRight || keys.KeyD, act = keys.Space || keys.ArrowUp || keys.KeyW;

    if (activeMap.id === 'ocean') {
      vx = ((right ? 1 : 0) - (left ? 1 : 0)) * 7.8 * tr.speed + 2.8;
      vy = (vy + (act ? 18 : -7) * dt) * 0.93 + Math.sin(elapsed * 2 + px * 0.2) * 2.5 * dt;
      py = Math.max(-5.5, Math.min(5.5, py + vy * dt)); px += vx * dt;
      progressVal = coinsGot; if (coinsGot >= 14) return finishRun(true, 'Collected all 14 Deep Sea Pearls!');
    } else if (activeMap.id === 'neon') {
      vx = 8.4 * tr.speed; vy -= 44 * gravDir * dt; px += vx * dt; py += vy * dt;
      if (py <= -2.1) { py = -2.1; vy = 0; grounded = true; }
      if (py >= 2.1) { py = 2.1; vy = 0; grounded = true; }
      progressVal = Math.max(progressVal, px); if (px >= 56) return finishRun(true, 'Cleared the Neon Gravity Tunnel!');
    } else {
      const grav = activeMap.id === 'clouds' ? 14 / tr.glide : 28 * Math.min(1.22, tr.weight);
      vx = ((right ? 1 : 0) - (left ? 1 : 0)) * 8.6 * tr.speed;
      vy -= grav * dt;
      if (coyote > 0) coyote -= dt;
      // Crisp jump + double-jump + coyote time!
      if (act && !jumpHeld && (grounded || coyote > 0 || jumpsLeft > 0)) {
        vy = (activeMap.id === 'clouds' ? 13.5 : 14.2) * tr.jump;
        if (!grounded && coyote <= 0) jumpsLeft--; else jumpsLeft = 1;
        grounded = false; coyote = 0; jumpHeld = true;
        window.SketchSFX?.jump(); burst(px, py - 0.6, activeCreature.color || '#38bdf8', 5);
      }
      if (!act) jumpHeld = false;
      if (activeMap.id === 'clouds' && act && vy < 0) vy *= 0.86;
      px += vx * dt; py += vy * dt; grounded = false;

      platforms.forEach(p => {
        const u = p.userData;
        if (u.moving) p.position.y = u.baseY + Math.sin(elapsed * 2 + u.phase) * u.amp;
        if (u.crumble && u.touched > 0) { u.touched += dt; if (u.touched > 0.8) p.position.y -= 9 * dt; }
        if (Math.abs(px - p.position.x) < u.w / 2 + 0.6 && py - 0.9 <= p.position.y + u.h / 2 && py - 0.9 >= p.position.y - u.h / 2 - 0.6 && vy <= 0) {
          py = p.position.y + u.h / 2 + 0.9;
          vy = u.bounce ? 18 * tr.jump : 0;
          if (u.bounce) { window.SketchSFX?.jump(); burst(px, py - 0.8, '#fde047', 6); }
          grounded = !u.bounce; coyote = 0.12; jumpsLeft = 2;
          if (u.crumble && u.touched === 0) u.touched = 0.01;
        }
      });

      if (activeMap.id === 'meadow') {
        progressVal = Math.max(progressVal, px);
        if (flagMesh && px >= flagMesh.position.x - 1.6) return finishRun(true, 'Reached the Meadow Victory Flag!');
        if (py < -9) return finishRun(false, 'Fell off the floating meadow!');
      } else if (activeMap.id === 'clouds') {
        progressVal = Math.max(progressVal, py);
        if (py >= 32) return finishRun(true, 'Conquered the Cloud Spire!');
        if (py < -8) return finishRun(false, 'Drifted out of the spire!');
      } else if (activeMap.id === 'lava') {
        progressVal = Math.max(progressVal, py);
        lavaMesh.position.y += (0.95 + elapsed * 0.035) * dt;
        if (py - 0.7 < lavaMesh.position.y + 2) return finishRun(false, 'Caught by the rising magma!');
        if (py >= 31) return finishRun(true, 'Escaped the Lava Core!');
      }
    }

    const pullR = activeCreature.id === 'axolotl' ? 4.4 : 1.7;
    coins.forEach(c => {
      if (c.userData.taken) return;
      c.rotation.z += dt * 3.5; c.position.y = c.userData.baseY + Math.sin(elapsed * 3 + c.position.x) * 0.2;
      const d = Math.hypot(px - c.position.x, py - c.position.y);
      if (d < pullR) {
        if (d < 1.45) { c.userData.taken = true; c.visible = false; coinsGot += activeMap.id === 'neon' ? 2 : 1; window.SketchSFX?.coin(); burst(c.position.x, c.position.y, '#fbbf24', 6); }
        else { c.position.x += (px - c.position.x) * dt * 6; c.position.y += (py - c.position.y) * dt * 6; }
      }
    });

    hazards.forEach(h => {
      if (h.userData.type === 'mine') h.position.y = h.userData.baseY + Math.sin(elapsed * 2 + h.userData.phase) * 1.4;
      if (h.userData.broken) return;
      if (Math.hypot(px - h.position.x, py - h.position.y) < 1.2) {
        if (h.userData.type === 'crate' && tr.weight >= 1.1) { h.userData.broken = true; h.visible = false; coinsGot += 5; window.SketchSFX?.hit(); burst(h.position.x, h.position.y, '#fbbf24', 10); }
        else if (h.userData.type === 'mine' || h.userData.type === 'laser') return finishRun(false, h.userData.type === 'mine' ? 'Hit a Deep Sea Mine!' : 'Clipped a Neon Laser Gate!');
      }
    });

    player.position.set(px, py, 0);
    const stretch = grounded ? 1 + Math.sin(elapsed * 12) * 0.04 : Math.max(0.84, Math.min(1.22, 1 + Math.abs(vy) * 0.014));
    player.scale.set((vx < -0.5 ? -1 : 1) * (1 / stretch), stretch * gravDir, 1);
    player.rotation.z = -vx * 0.025 * gravDir;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]; p.userData.life -= dt;
      p.position.x += p.userData.vx * dt; p.position.y += p.userData.vy * dt; p.material.opacity = Math.max(0, p.userData.life * 2.2);
      if (p.userData.life <= 0) { scene.remove(p); particles.splice(i, 1); }
    }

    const tx = activeMap.id === 'clouds' || activeMap.id === 'lava' ? px * 0.35 : px + 3.5;
    const ty = activeMap.id === 'ocean' ? py * 0.35 : Math.max(1, py + 1.6);
    camera.position.x += (tx - camera.position.x) * 0.12; camera.position.y += (ty - camera.position.y) * 0.12;
    camera.lookAt(camera.position.x + (activeMap.id === 'clouds' || activeMap.id === 'lava' ? 0 : 1.0), py * 0.65 + 0.6, 0);

    onHudCb?.({ coins: coinsGot, progress: Math.round(progressVal), map: activeMap });
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(step);
  }

  function start(container, mapId, creature, callbacks = {}) {
    activeMap = MAPS.find(m => m.id === mapId) || MAPS[0]; activeCreature = creature;
    onEndCb = callbacks.onEnd; onHudCb = callbacks.onHud;
    coinsGot = 0; progressVal = 0; bestProgress = 0; elapsed = 0; vx = 0; vy = 0; grounded = false; jumpsLeft = 2; coyote = 0; gravDir = 1; jumpHeld = false; keys = {};

    container.innerHTML = '';
    const w = Math.max(320, container.clientWidth || 780), h = Math.min(520, Math.max(380, window.innerHeight * 0.56));
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);
    camera = new THREE.PerspectiveCamera(56, w / h, 0.1, 160); camera.position.set(0, 3, 14.5);

    buildMap(activeMap);
    player = window.SketchEngine.build3DCreature(THREE, creature); scene.add(player);
    running = true; lastTs = performance.now(); rafId = requestAnimationFrame(step);
  }

  function triggerAction() {
    if (!running || !activeMap) return;
    if (activeMap.id === 'neon' && performance.now() - lastFlip > 180) {
      gravDir *= -1; vy = -12 * gravDir; grounded = false; lastFlip = performance.now(); window.SketchSFX?.flip();
    } else keys.Space = true;
  }

  document.addEventListener('keydown', e => {
    if (!running) return;
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
    if (e.code === 'Space' && activeMap?.id === 'neon') triggerAction(); else keys[e.code] = true;
  });
  document.addEventListener('keyup', e => { keys[e.code] = false; });

  window.SketchMaps = { MAPS, start, stop: () => { running = false; if (rafId) cancelAnimationFrame(rafId); }, setKey: (k, v) => { keys[k] = v; }, triggerAction };
})();
