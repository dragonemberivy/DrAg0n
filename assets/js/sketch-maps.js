/* THREE.JS 3D SKETCH ARENA — 5 Mechanically Distinct 3D Gameplay Maps */
(function() {
  const MAPS = [
    { id: 'meadow', name: 'Sunny Meadow Dash', mode: '3D Platformer', icon: '🌿', cost: 0, color: '#4ade80', sky: 0x38bdf8, fog: 0x7dd3fc, goal: 'Reach the Victory Flag! Heavy creatures smash crates.', controls: 'A/D or ◀/▶ Move • Space Jump' },
    { id: 'clouds', name: 'Zero-G Cloud Spire', mode: 'Vertical Ascent', icon: '☁️', cost: 0, color: '#60a5fa', sky: 0x1e3a8a, fog: 0x60a5fa, goal: 'Climb to height 36m! Ride bouncy clouds & wind gusts.', controls: 'A/D Steer • Space Flap/Glide' },
    { id: 'lava', name: 'Lava Core Bounce', mode: 'Rising Magma', icon: '🌋', cost: 200, color: '#f97316', sky: 0x1f0a06, fog: 0x7c2d12, goal: 'Outclimb the rising lava! Stones crumble after touch.', controls: 'A/D Move • Space Jump / Geyser' },
    { id: 'ocean', name: 'Deep Sea Trench', mode: '360° Swim Arena', icon: '🌊', cost: 300, color: '#06b6d4', sky: 0x042f2e, fog: 0x0e7490, goal: 'Swim through currents, grab 15 pearls, dodge mines!', controls: 'Hold Space/W Swim Up • A/D Steer' },
    { id: 'neon', name: 'Neon Gravity Flip', mode: 'Gravity Runner', icon: '⚡', cost: 450, color: '#ec4899', sky: 0x090418, fog: 0x3b0764, goal: 'Flip between floor & ceiling! Survive 45m of lasers.', controls: 'Space / Click = FLIP GRAVITY' }
  ];

  let renderer, scene, camera, rafId = null, running = false, activeMap = null, activeCreature = null;
  let player = null, px = 0, py = 2, vx = 0, vy = 0, grounded = false, gravDir = 1, lastFlip = 0;
  let platforms = [], coins = [], hazards = [], particles = [], lavaMesh = null, flagMesh = null;
  let score = 0, coinsGot = 0, progressVal = 0, bestProgress = 0, elapsed = 0, lastTs = 0, keys = {};
  let onEndCb = null, onHudCb = null;

  const coinGeo = () => new THREE.CylinderGeometry(0.45, 0.45, 0.14, 16);
  const stdMat = (col, em = 0x000000, rough = 0.55) => new THREE.MeshStandardMaterial({ color: col, emissive: em, roughness: rough });

  function makeBox(x, y, w, h, d, col, extra = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), stdMat(col, extra.em || 0x000000, extra.rough ?? 0.6));
    m.position.set(x, y, extra.z || 0);
    m.receiveShadow = true;
    m.userData = Object.assign({ w, h, d }, extra);
    scene.add(m);
    platforms.push(m);
    return m;
  }

  function makeCoin(x, y, col = 0xfbbf24) {
    const c = new THREE.Mesh(coinGeo(), stdMat(col, col === 0xfbbf24 ? 0x78350f : 0x0891b2, 0.2));
    c.rotation.x = Math.PI / 2;
    c.position.set(x, y, 0);
    c.userData = { baseY: y, taken: false };
    scene.add(c);
    coins.push(c);
  }

  function spawnTrail(x, y, col) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9 }));
    p.position.set(x + (Math.random() - 0.5) * 0.4, y + (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.3);
    p.userData = { vx: (Math.random() - 0.5) * 1.4, vy: -0.6 - Math.random(), life: 0.45 };
    scene.add(p);
    particles.push(p);
  }

  function buildMap(map) {
    platforms = []; coins = []; hazards = []; particles = []; lavaMesh = null; flagMesh = null;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(map.sky);
    scene.fog = new THREE.FogExp2(map.fog, map.id === 'ocean' ? 0.035 : 0.022);

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const sun = new THREE.DirectionalLight(0xffffff, 0.95);
    sun.position.set(12, 20, 14);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(map.id === 'neon' ? 0xec4899 : 0x38bdf8, 0.45);
    rim.position.set(-10, 6, -8);
    scene.add(rim);

    // Decorative 3D depth pillars/floating geometry behind track
    for (let i = 0; i < 24; i++) {
      const geo = map.id === 'clouds' ? new THREE.SphereGeometry(1.5 + Math.random(), 10, 8)
        : map.id === 'ocean' ? new THREE.CylinderGeometry(0.5, 1.1, 8 + Math.random() * 6, 6)
        : new THREE.BoxGeometry(1.8 + Math.random() * 2, 2 + Math.random() * 5, 1.8);
      const decoCol = map.id === 'meadow' ? 0x22c55e : map.id === 'clouds' ? 0xf8fafc : map.id === 'lava' ? 0x292524 : map.id === 'ocean' ? 0x115e59 : 0x581c87;
      const d = new THREE.Mesh(geo, stdMat(decoCol, map.id === 'neon' ? 0x701a75 : 0, 0.8));
      d.position.set((Math.random() - 0.5) * 44 + (map.id === 'meadow' || map.id === 'neon' || map.id === 'ocean' ? 22 : 0), (Math.random() - 0.2) * 32, -5 - Math.random() * 14);
      scene.add(d);
    }

    if (map.id === 'meadow') {
      px = 0; py = 2;
      makeBox(0, -1, 10, 1.6, 3.2, 0x22c55e);
      let x = 8, y = 0;
      for (let i = 0; i < 12; i++) {
        const w = 5.2 + Math.random() * 2.5, moving = i % 3 === 1, bounce = i % 4 === 2;
        y = Math.max(-2, Math.min(4.5, y + (Math.random() - 0.45) * 2.6));
        makeBox(x, y, w, 1.2, 3, bounce ? 0xf43f5e : moving ? 0xb45309 : 0x22c55e, { moving, baseY: y, amp: 1.5, phase: i, bounce });
        makeCoin(x, y + 1.9);
        if (i % 3 === 0) {
          const crate = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), stdMat(0xd97706, 0, 0.7));
          crate.position.set(x + 1.2, y + 1.4, 0);
          crate.userData = { type: 'crate', broken: false };
          scene.add(crate); hazards.push(crate);
        }
        x += w * 0.65 + 3.4;
      }
      const endX = x + 3;
      makeBox(endX, 0, 8, 1.4, 3.5, 0xfbbf24, { em: 0x78350f });
      flagMesh = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3.6, 4), stdMat(0xfef08a, 0xfbbf24, 0.2));
      flagMesh.position.set(endX, 2.5, 0);
      scene.add(flagMesh);
    } else if (map.id === 'clouds') {
      px = 0; py = 1.6;
      makeBox(0, -1, 9, 1.2, 3, 0xf8fafc, { em: 0x38bdf8 });
      for (let i = 1; i <= 15; i++) {
        const cx = (Math.random() - 0.5) * 11, cy = i * 2.6;
        makeBox(cx, cy, 4.4, 0.85, 2.6, i % 3 === 0 ? 0xfde047 : 0xe0f2fe, { bounce: i % 3 === 0, wind: i % 2 === 0 ? (Math.random() < 0.5 ? -2.2 : 2.2) : 0 });
        makeCoin(cx, cy + 1.4);
      }
    } else if (map.id === 'lava') {
      px = 0; py = 1.8;
      makeBox(0, -1, 9, 1.3, 3, 0x44403c);
      for (let i = 1; i <= 14; i++) {
        const lx = (Math.random() - 0.5) * 10.5, ly = i * 2.5;
        makeBox(lx, ly, 4.2, 0.9, 2.6, i % 4 === 0 ? 0xf97316 : 0x57534e, { crumble: true, touched: 0, bounce: i % 4 === 0, em: i % 4 === 0 ? 0x9a3412 : 0 });
        makeCoin(lx, ly + 1.4);
      }
      lavaMesh = new THREE.Mesh(new THREE.BoxGeometry(50, 4, 14), stdMat(0xff4500, 0xdc2626, 0.3));
      lavaMesh.position.set(0, -6.5, 0);
      scene.add(lavaMesh);
    } else if (map.id === 'ocean') {
      px = 0; py = 0;
      for (let i = 1; i <= 18; i++) {
        const ox = i * 4.2, oy = (Math.random() - 0.5) * 9;
        makeCoin(ox, oy, 0x67e8f9);
        if (i % 2 === 0) {
          const mine = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), stdMat(0x1e293b, 0xef4444, 0.3));
          mine.position.set(ox + 1.8, (Math.random() - 0.5) * 9, 0);
          mine.userData = { type: 'mine', baseY: mine.position.y, phase: i };
          scene.add(mine); hazards.push(mine);
        }
      }
    } else if (map.id === 'neon') {
      px = 0; py = -1.6; gravDir = 1;
      makeBox(26, -3.5, 76, 1, 3.6, 0x3b0764, { em: 0x6b21a8 });
      makeBox(26, 3.5, 76, 1, 3.6, 0x3b0764, { em: 0x6b21a8 });
      for (let i = 1; i <= 13; i++) {
        const nx = i * 5.2, top = i % 2 === 0;
        const gate = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.3, 3.2), stdMat(0xec4899, 0xdb2777, 0.2));
        gate.position.set(nx, top ? 1.55 : -1.55, 0);
        gate.userData = { type: 'laser' };
        scene.add(gate); hazards.push(gate);
        makeCoin(nx, top ? -1.8 : 1.8, 0xfbbf24);
      }
    }
  }

  function finishRun(won, reason) {
    if (!running) return;
    running = false;
    cancelAnimationFrame(rafId);
    const econ = window.DragonEconomy;
    let bonus = 0;
    if (won && econ?.markMapCleared(activeMap.id)) bonus += 100;
    if (progressVal > bestProgress) { bestProgress = progressVal; bonus += 50; }
    const totalDC = coinsGot + bonus;
    const totalXP = totalDC + (won ? 80 : 25);
    if (totalDC > 0) econ?.addDC(totalDC, totalXP);
    onEndCb?.({ won, reason, coinsGot, bonus, totalDC, progress: Math.round(progressVal), map: activeMap });
  }

  function step(ts) {
    if (!running) return;
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
    lastTs = ts; elapsed += dt;

    const tr = activeCreature.traits || { speed: 1, jump: 1, weight: 1, glide: 1 };
    const left = keys.ArrowLeft || keys.KeyA, right = keys.ArrowRight || keys.KeyD, act = keys.Space || keys.ArrowUp || keys.KeyW;

    // Map-specific physics!
    if (activeMap.id === 'ocean') {
      vx = ((right ? 1 : 0) - (left ? 1 : 0)) * 7.8 * tr.speed + 2.8;
      vy += (act ? 16 : -6.5) * dt;
      vy *= 0.94;
      vy += Math.sin(elapsed * 2 + px * 0.2) * 3.5 * dt; // Swirling current drift
      py = Math.max(-6, Math.min(6, py + vy * dt));
      px += vx * dt;
      progressVal = coinsGot;
      if (coinsGot >= 15) return finishRun(true, 'Collected all 15 Deep Sea Pearls!');
    } else if (activeMap.id === 'neon') {
      vx = 8.4 * tr.speed;
      vy -= 42 * gravDir * dt;
      px += vx * dt;
      py += vy * dt;
      if (py <= -2.1) { py = -2.1; vy = 0; grounded = true; }
      if (py >= 2.1) { py = 2.1; vy = 0; grounded = true; }
      progressVal = Math.max(progressVal, px);
      if (px >= 58) return finishRun(true, 'Cleared the Neon Gravity Tunnel!');
    } else {
      const grav = activeMap.id === 'clouds' ? 14 / tr.glide : 28 * Math.min(1.25, tr.weight);
      vx = ((right ? 1 : 0) - (left ? 1 : 0)) * 8.2 * tr.speed;
      vy -= grav * dt;
      if (act && grounded) { vy = (activeMap.id === 'clouds' ? 13.5 : 14.5) * tr.jump; grounded = false; }
      if (activeMap.id === 'clouds' && act && vy < 0) vy *= 0.88; // Low-G glide
      px += vx * dt; py += vy * dt; grounded = false;

      platforms.forEach(p => {
        const u = p.userData;
        if (u.moving) p.position.y = u.baseY + Math.sin(elapsed * 2 + u.phase) * u.amp;
        if (u.crumble && u.touched > 0) { u.touched += dt; if (u.touched > 0.7) p.position.y -= 9 * dt; }
        if (Math.abs(px - p.position.x) < u.w / 2 + 0.55 && py - 0.85 <= p.position.y + u.h / 2 && py - 0.85 >= p.position.y - u.h / 2 - 0.5 && vy <= 0) {
          py = p.position.y + u.h / 2 + 0.85;
          vy = u.bounce ? 18.5 * tr.jump : 0;
          grounded = !u.bounce;
          if (u.wind) px += u.wind * dt * 2;
          if (u.crumble && u.touched === 0) u.touched = 0.01;
        }
      });

      if (activeMap.id === 'meadow') {
        progressVal = Math.max(progressVal, px);
        if (flagMesh && px >= flagMesh.position.x - 1.4) return finishRun(true, 'Reached the Meadow Victory Flag!');
        if (py < -9) return finishRun(false, 'Fell off the floating meadow!');
      } else if (activeMap.id === 'clouds') {
        progressVal = Math.max(progressVal, py);
        if (py >= 36) return finishRun(true, 'Conquered the Cloud Spire!');
        if (py < -8) return finishRun(false, 'Drifted out of the spire!');
      } else if (activeMap.id === 'lava') {
        progressVal = Math.max(progressVal, py);
        lavaMesh.position.y += (1.1 + elapsed * 0.04) * dt;
        if (py - 0.7 < lavaMesh.position.y + 2) return finishRun(false, 'Caught by the rising magma!');
        if (py >= 34) return finishRun(true, 'Escaped the Lava Core!');
      }
    }

    // Collect 3D Dragon Coins (magnet bonus for Cosmic Axolotl!)
    const pullR = activeCreature.id === 'axolotl' ? 4.2 : 1.5;
    coins.forEach(c => {
      if (c.userData.taken) return;
      c.rotation.z += dt * 3.5;
      c.position.y = c.userData.baseY + Math.sin(elapsed * 3 + c.position.x) * 0.2;
      const dist = Math.hypot(px - c.position.x, py - c.position.y);
      if (dist < pullR) {
        if (dist < 1.35) { c.userData.taken = true; c.visible = false; coinsGot += activeMap.id === 'neon' ? 2 : 1; }
        else { c.position.x += (px - c.position.x) * dt * 6; c.position.y += (py - c.position.y) * dt * 6; }
      }
    });

    // Hazards (crates breakable by heavy creatures!)
    hazards.forEach(h => {
      if (h.userData.type === 'mine') h.position.y = h.userData.baseY + Math.sin(elapsed * 2 + h.userData.phase) * 1.4;
      if (h.userData.broken) return;
      if (Math.hypot(px - h.position.x, py - h.position.y) < 1.15) {
        if (h.userData.type === 'crate' && tr.weight >= 1.15) {
          h.userData.broken = true; h.visible = false; coinsGot += 5;
          for (let k = 0; k < 6; k++) spawnTrail(h.position.x, h.position.y, 0xfbbf24);
        } else if (h.userData.type === 'mine' || h.userData.type === 'laser') {
          return finishRun(false, h.userData.type === 'mine' ? 'Hit a Deep Sea Mine!' : 'Clipped a Neon Laser Gate!');
        }
      }
    });

    // Animate 3D player creature (squash, stretch, tilt, flip, eyes, elemental trail!)
    player.position.set(px, py, 0);
    const stretch = grounded ? 1 + Math.sin(elapsed * 12) * 0.04 : Math.max(0.82, Math.min(1.22, 1 + Math.abs(vy) * 0.015));
    player.scale.set((vx < -0.5 ? -1 : 1) * (1 / stretch), stretch * gravDir, 1);
    player.rotation.z = -vx * 0.025 * gravDir;
    if (Math.random() < 0.35) spawnTrail(px, py - 0.3 * gravDir, activeCreature.color || '#38bdf8');

    const ud = player.userData;
    if (ud?.eyes?.length) {
      ud.blinkTimer += dt;
      const blink = (ud.blinkTimer % 3.2) > 3.05;
      ud.eyes.forEach(e => { e.w.scale.y = blink ? 0.15 : 1; e.p.visible = !blink; e.p.position.x = e.baseX + Math.max(-0.04, Math.min(0.04, vx * 0.008)); });
    }

    // Update trail particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]; p.userData.life -= dt;
      p.position.x += p.userData.vx * dt; p.position.y += p.userData.vy * dt;
      p.material.opacity = Math.max(0, p.userData.life * 2);
      if (p.userData.life <= 0) { scene.remove(p); particles.splice(i, 1); }
    }

    // Dynamic 3D camera tracking
    const targetCamX = activeMap.id === 'clouds' || activeMap.id === 'lava' ? px * 0.35 : px + 3.8;
    const targetCamY = activeMap.id === 'ocean' ? py * 0.4 : Math.max(1, py + 1.8);
    camera.position.x += (targetCamX - camera.position.x) * 0.12;
    camera.position.y += (targetCamY - camera.position.y) * 0.12;
    camera.lookAt(camera.position.x + (activeMap.id === 'clouds' || activeMap.id === 'lava' ? 0 : 1.2), py * 0.7 + 0.6, 0);

    onHudCb?.({ coins: coinsGot, progress: Math.round(progressVal), map: activeMap });
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(step);
  }

  function start(container, mapId, creature, callbacks = {}) {
    activeMap = MAPS.find(m => m.id === mapId) || MAPS[0];
    activeCreature = creature;
    onEndCb = callbacks.onEnd; onHudCb = callbacks.onHud;
    coinsGot = 0; progressVal = 0; bestProgress = 0; elapsed = 0; vx = 0; vy = 0; grounded = false; gravDir = 1; keys = {};

    container.innerHTML = '';
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth || 780, Math.min(520, Math.max(380, window.innerHeight * 0.58)));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    camera = new THREE.PerspectiveCamera(56, renderer.domElement.width / renderer.domElement.height, 0.1, 160);
    camera.position.set(0, 3, 14);

    buildMap(activeMap);
    player = window.SketchEngine.build3DCreature(THREE, creature);
    scene.add(player);

    running = true; lastTs = performance.now();
    rafId = requestAnimationFrame(step);
  }

  function stop() { running = false; if (rafId) cancelAnimationFrame(rafId); }
  function triggerAction() {
    if (!running || !activeMap) return;
    if (activeMap.id === 'neon' && performance.now() - lastFlip > 180) { gravDir *= -1; vy = -12 * gravDir; grounded = false; lastFlip = performance.now(); }
    else keys.Space = true;
  }

  document.addEventListener('keydown', e => {
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code) && running) e.preventDefault();
    if (e.code === 'Space' && activeMap?.id === 'neon' && running) triggerAction();
    else keys[e.code] = true;
  });
  document.addEventListener('keyup', e => { keys[e.code] = false; });

  window.SketchMaps = { MAPS, start, stop, setKey: (k, v) => { keys[k] = v; }, triggerAction };
})();
