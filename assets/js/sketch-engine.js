/* 3D SKETCH ENGINE v2 — Smooth Connected Strokes • Vibrant 3D Heroes • Web Audio SFX */
(function() {
  const ROSTER_KEY = 'drag0n_sketched_creatures', DAILY_KEY = 'drag0n_sa_daily_draw';
  const INKS = [
    { id: 'black', name: 'Ink', color: '#111827', cost: 0 },
    { id: 'sky', name: 'Sky', color: '#0ea5e9', cost: 0 },
    { id: 'rose', name: 'Rose', color: '#f43f5e', cost: 0 },
    { id: 'lime', name: 'Lime', color: '#22c55e', cost: 0 },
    { id: 'sun', name: 'Sun', color: '#facc15', cost: 0 },
    { id: 'violet', name: 'Violet', color: '#a855f7', cost: 0 },
    { id: 'neon', name: 'Neon Cyan', color: '#22d3ee', cost: 75, glow: true },
    { id: 'fire', name: 'Magma', color: '#ff5722', cost: 100, glow: true },
    { id: 'gold', name: 'Gold Foil', color: '#fbbf24', cost: 150, glow: true },
    { id: 'rainbow', name: 'Rainbow', color: 'rainbow', cost: 200, glow: true }
  ];

  // Lightweight zero-asset Web Audio SFX synth
  let audioCtx = null;
  function beep(freq, endFreq, dur, type = 'sine', vol = 0.09) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), audioCtx.currentTime + dur);
      g.gain.setValueAtTime(vol, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(g).connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + dur);
    } catch {}
  }
  window.SketchSFX = {
    jump: () => beep(260, 560, 0.14, 'sine', 0.08),
    coin: () => { beep(780, 1180, 0.09, 'triangle', 0.08); setTimeout(() => beep(1080, 1480, 0.1, 'triangle', 0.06), 55); },
    hit: () => beep(190, 65, 0.11, 'sawtooth', 0.11),
    dash: () => beep(520, 180, 0.13, 'triangle', 0.08),
    special: () => { beep(200, 880, 0.25, 'sawtooth', 0.1); setTimeout(() => beep(640, 120, 0.28, 'square', 0.08), 100); },
    win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, f * 1.02, 0.16, 'triangle', 0.09), i * 85)),
    lose: () => beep(320, 95, 0.35, 'sawtooth', 0.09),
    flip: () => beep(380, 760, 0.08, 'square', 0.06)
  };

  // 8 crisp quirky neal.fun-style preloaded heroes
  const svgUri = body => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">${body}</svg>`);
  const PRELOADED = [
    { id: 'blobbo', name: 'Blobbo', cost: 0, element: 'splash', color: '#38bdf8', traits: { speed: 1.04, jump: 1.24, weight: 0.78, glide: 1.05, trait: 'Super Bounce' },
      img: svgUri('<path d="M35 125 Q25 55 90 48 Q155 55 145 125 Q140 152 90 150 Q40 152 35 125Z" fill="#38bdf8" stroke="#0f172a" stroke-width="7"/><ellipse cx="70" cy="82" rx="14" ry="8" fill="#bae6fd" opacity=".75" transform="rotate(-22 70 82)"/><circle cx="68" cy="105" r="12" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="71" cy="106" r="5" fill="#0f172a"/><circle cx="112" cy="105" r="12" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="115" cy="106" r="5" fill="#0f172a"/><path d="M74 126 Q90 140 106 126" stroke="#0f172a" stroke-width="5" fill="none" stroke-linecap="round"/>') },
    { id: 'ignis', name: 'Ignis Jr.', cost: 0, element: 'fire', color: '#f97316', traits: { speed: 1.1, jump: 1.12, weight: 0.92, glide: 1.35, trait: 'Flame Glide' },
      img: svgUri('<path d="M26 98 Q8 60 52 72Z" fill="#fb923c" stroke="#0f172a" stroke-width="6"/><path d="M154 98 Q172 60 128 72Z" fill="#fb923c" stroke="#0f172a" stroke-width="6"/><path d="M62 52 L72 22 L90 45 L108 22 L118 52Z" fill="#facc15" stroke="#0f172a" stroke-width="5"/><ellipse cx="90" cy="102" rx="46" ry="48" fill="#f97316" stroke="#0f172a" stroke-width="7"/><ellipse cx="90" cy="118" rx="28" ry="22" fill="#fed7aa"/><circle cx="72" cy="88" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="74" cy="89" r="5" fill="#0f172a"/><circle cx="108" cy="88" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="110" cy="89" r="5" fill="#0f172a"/><path d="M78 112 Q90 122 102 112" stroke="#0f172a" stroke-width="4.5" fill="none" stroke-linecap="round"/>') },
    { id: 'zappy', name: 'Zappy Frog', cost: 0, element: 'leaf', color: '#4ade80', traits: { speed: 1.06, jump: 1.35, weight: 0.85, glide: 0.98, trait: 'Spring Leap' },
      img: svgUri('<circle cx="58" cy="60" r="24" fill="#4ade80" stroke="#0f172a" stroke-width="7"/><circle cx="122" cy="60" r="24" fill="#4ade80" stroke="#0f172a" stroke-width="7"/><ellipse cx="90" cy="108" rx="56" ry="42" fill="#4ade80" stroke="#0f172a" stroke-width="7"/><ellipse cx="90" cy="122" rx="34" ry="18" fill="#bbf7d0"/><circle cx="58" cy="58" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="60" cy="59" r="5" fill="#0f172a"/><circle cx="122" cy="58" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="124" cy="59" r="5" fill="#0f172a"/><path d="M62 108 Q90 128 118 108" stroke="#0f172a" stroke-width="5" fill="none" stroke-linecap="round"/>') },
    { id: 'noodle', name: 'Noodle Cat', cost: 0, element: 'star', color: '#f472b6', traits: { speed: 1.28, jump: 1.1, weight: 0.74, glide: 1.08, trait: 'Hyper Dash' },
      img: svgUri('<path d="M52 72 L46 28 L80 58Z" fill="#f472b6" stroke="#0f172a" stroke-width="6"/><path d="M128 72 L134 28 L100 58Z" fill="#f472b6" stroke="#0f172a" stroke-width="6"/><rect x="44" y="54" width="92" height="98" rx="44" fill="#f472b6" stroke="#0f172a" stroke-width="7"/><circle cx="72" cy="94" r="7" fill="#0f172a"/><circle cx="108" cy="94" r="7" fill="#0f172a"/><path d="M84 108 L90 116 L96 108" stroke="#0f172a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 100 L54 104 M30 114 L54 112 M150 100 L126 104 M150 114 L126 112" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>') },
    { id: 'toast', name: 'Robo-Toast', cost: 150, element: 'fire', color: '#fbbf24', traits: { speed: 0.98, jump: 1.05, weight: 1.45, glide: 0.88, trait: 'Crate Smasher' },
      img: svgUri('<rect x="40" y="38" width="100" height="110" rx="22" fill="#fbbf24" stroke="#0f172a" stroke-width="7"/><rect x="52" y="54" width="76" height="78" rx="12" fill="#fef3c7" stroke="#0f172a" stroke-width="4"/><rect x="64" y="76" width="18" height="18" rx="4" fill="#0f172a"/><rect x="98" y="76" width="18" height="18" rx="4" fill="#0f172a"/><rect x="68" y="106" width="44" height="10" rx="5" fill="#0f172a"/><line x1="90" y1="38" x2="90" y2="16" stroke="#0f172a" stroke-width="6"/><circle cx="90" cy="14" r="8" fill="#ef4444" stroke="#0f172a" stroke-width="4"/>') },
    { id: 'cloud', name: 'Cloud Puff', cost: 200, element: 'splash', color: '#e0f2fe', traits: { speed: 1.05, jump: 1.2, weight: 0.58, glide: 1.55, trait: 'Air Floater' },
      img: svgUri('<path d="M40 128 Q16 122 24 96 Q24 68 54 70 Q64 38 98 46 Q128 36 138 68 Q168 72 160 102 Q162 128 134 128Z" fill="#e0f2fe" stroke="#0f172a" stroke-width="7"/><circle cx="72" cy="96" r="8" fill="#0f172a"/><circle cx="108" cy="96" r="8" fill="#0f172a"/><ellipse cx="60" cy="108" rx="9" ry="5" fill="#fda4af"/><ellipse cx="120" cy="108" rx="9" ry="5" fill="#fda4af"/><path d="M82 110 Q90 120 98 110" stroke="#0f172a" stroke-width="4.5" fill="none" stroke-linecap="round"/>') },
    { id: 'squid', name: 'Disco Squid', cost: 250, element: 'star', color: '#a855f7', traits: { speed: 1.24, jump: 1.18, weight: 0.82, glide: 1.28, trait: 'Ink Jet' },
      img: svgUri('<path d="M46 98 Q42 30 90 26 Q138 30 134 98Z" fill="#a855f7" stroke="#0f172a" stroke-width="7"/><path d="M56 98 Q48 132 58 150 M78 98 Q74 138 82 152 M102 98 Q106 138 98 152 M124 98 Q132 132 122 150" stroke="#0f172a" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="72" cy="74" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="75" cy="75" r="5" fill="#0f172a"/><circle cx="108" cy="74" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="111" cy="75" r="5" fill="#0f172a"/><circle cx="90" cy="48" r="8" fill="#facc15"/>') },
    { id: 'axolotl', name: 'Cosmic Axolotl', cost: 400, element: 'star', color: '#ec4899', traits: { speed: 1.18, jump: 1.26, weight: 0.72, glide: 1.45, trait: 'Coin Magnet' },
      img: svgUri('<path d="M36 86 L12 68 M36 102 L8 102 M36 118 L14 132 M144 86 L168 68 M144 102 L172 102 M144 118 L166 132" stroke="#f472b6" stroke-width="11" stroke-linecap="round"/><ellipse cx="90" cy="100" rx="54" ry="44" fill="#fbcfe8" stroke="#0f172a" stroke-width="7"/><circle cx="68" cy="96" r="8" fill="#0f172a"/><circle cx="112" cy="96" r="8" fill="#0f172a"/><circle cx="65" cy="93" r="3" fill="#fff"/><circle cx="109" cy="93" r="3" fill="#fff"/><path d="M78 116 Q90 126 102 116" stroke="#0f172a" stroke-width="4.5" fill="none" stroke-linecap="round"/><polygon points="90,46 94,56 104,56 96,62 99,72 90,66 81,72 84,62 76,56 86,56" fill="#fbbf24" stroke="#0f172a" stroke-width="3"/>') }
  ];

  const ELEMENT_COLORS = { splash: '#38bdf8', fire: '#f97316', leaf: '#4ade80', star: '#c084fc' };
  let canvas, ctx, drawing = false, symmetry = true, addEyes = true, eraser = false;
  let brushColor = '#0ea5e9', brushSize = 11, history = [], rainbowHue = 0, lastPt = null;

  const getRoster = () => { try { return JSON.parse(localStorage.getItem(ROSTER_KEY) || '[]'); } catch { return []; } };
  const saveRoster = list => localStorage.setItem(ROSTER_KEY, JSON.stringify(list));

  function strokeLine(c, x1, y1, x2, y2, color, size, isEraser, isGlow) {
    c.save();
    c.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    c.strokeStyle = color; c.fillStyle = color;
    c.lineWidth = size; c.lineCap = 'round'; c.lineJoin = 'round';
    if (!isEraser && isGlow) { c.shadowColor = color; c.shadowBlur = 12; }
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.restore();
  }

  function initPad(canvasEl) {
    canvas = canvasEl; if (!canvas) return;
    ctx = canvas.getContext('2d');
    const pt = e => {
      const r = canvas.getBoundingClientRect(), s = e.touches ? e.touches[0] : e;
      return { x: (s.clientX - r.left) * (canvas.width / r.width), y: (s.clientY - r.top) * (canvas.height / r.height) };
    };
    const drawSeg = (a, b) => {
      const ink = INKS.find(i => i.color === brushColor);
      const col = brushColor === 'rainbow' ? `hsl(${(rainbowHue = (rainbowHue + 5) % 360)},95%,55%)` : brushColor;
      strokeLine(ctx, a.x, a.y, b.x, b.y, col, brushSize, eraser, !!ink?.glow);
      if (symmetry) strokeLine(ctx, canvas.width - a.x, a.y, canvas.width - b.x, b.y, col, brushSize, eraser, !!ink?.glow);
    };
    canvas.onpointerdown = e => { e.preventDefault(); canvas.setPointerCapture?.(e.pointerId); history.push(ctx.getImageData(0, 0, canvas.width, canvas.height)); if (history.length > 20) history.shift(); drawing = true; lastPt = pt(e); drawSeg(lastPt, lastPt); };
    canvas.onpointermove = e => { if (!drawing || !lastPt) return; e.preventDefault(); const p = pt(e); drawSeg(lastPt, p); lastPt = p; };
    canvas.onpointerup = canvas.onpointercancel = canvas.onpointerleave = () => { drawing = false; lastPt = null; };
  }

  function undo() { if (ctx && history.length) ctx.putImageData(history.pop(), 0, 0); }
  function clear() { if (ctx) { history.push(ctx.getImageData(0, 0, canvas.width, canvas.height)); ctx.clearRect(0, 0, canvas.width, canvas.height); } }

  function loadGuide(dataUrl) {
    if (!ctx) return;
    const img = new Image();
    img.onload = () => { clear(); ctx.drawImage(img, 24, 24, canvas.width - 48, canvas.height - 48); };
    img.src = dataUrl;
  }

  // Tight auto-crop + white sticker outline so dark drawings pop vividly in 3D!
  function captureAndAnalyze(name = 'My Sketch') {
    if (!canvas || !ctx) return null;
    const w = canvas.width, h = canvas.height, d = ctx.getImageData(0, 0, w, h).data;
    let minX = w, minY = h, maxX = 0, maxY = 0, filled = 0, rSum = 0, gSum = 0, bSum = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] > 25) {
        filled++; rSum += d[i]; gSum += d[i + 1]; bSum += d[i + 2];
        if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
    }
    if (filled < 35) return null;
    const bw = Math.max(20, maxX - minX + 20), bh = Math.max(20, maxY - minY + 20);
    const out = document.createElement('canvas'); out.width = 200; out.height = 200;
    const octx = out.getContext('2d'), scale = Math.min(168 / bw, 168 / bh);
    const dw = bw * scale, dh = bh * scale, dx = (200 - dw) / 2, dy = (200 - dh) / 2;

    // Crisp sticker glow halo behind user drawing so every color reads cleanly in 3D!
    octx.save(); octx.shadowColor = '#ffffff'; octx.shadowBlur = 10;
    octx.drawImage(canvas, Math.max(0, minX - 10), Math.max(0, minY - 10), bw, bh, dx, dy, dw, dh);
    octx.restore();
    octx.drawImage(canvas, Math.max(0, minX - 10), Math.max(0, minY - 10), bw, bh, dx, dy, dw, dh);

    const aspect = bw / bh, density = Math.min(1, filled / (bw * bh));
    const avgR = rSum / filled, avgG = gSum / filled, avgB = bSum / filled;
    const element = (avgR > avgB + 25 && avgR > avgG) ? 'fire' : (avgG > avgR + 20 && avgG > avgB + 15) ? 'leaf' : (avgB > avgR + 20) ? 'splash' : 'star';
    const traits = {
      speed: +(0.98 + (1 - density) * 0.34 + (aspect < 0.85 ? 0.08 : 0)).toFixed(2),
      jump: +(1.02 + (aspect < 0.9 ? 0.24 : 0.08) + (1 - density) * 0.16).toFixed(2),
      weight: +(0.68 + density * 0.88).toFixed(2),
      glide: +(0.94 + (aspect > 1.25 ? 0.42 : 0.1) + (1 - density) * 0.14).toFixed(2),
      trait: density > 0.48 ? 'Heavy Smasher' : aspect > 1.25 ? 'Wide Glider' : aspect < 0.8 ? 'Tall Jumper' : 'Swift Sketch'
    };

    const today = new Date().toISOString().split('T')[0];
    if (localStorage.getItem(DAILY_KEY) !== today) {
      localStorage.setItem(DAILY_KEY, today);
      window.DragonEconomy?.addDC(35, 40);
    }

    return { id: 'sk_' + Date.now().toString(36), name: name.trim() || 'My Sketch', element, color: ELEMENT_COLORS[element], img: out.toDataURL('image/png'), addEyes, traits };
  }

  // Vibrant self-lit chunky 3D cutout creature (never muddy/dark!)
  function build3DCreature(THREE, creature) {
    const group = new THREE.Group();
    const tex = new THREE.TextureLoader().load(creature.img);
    const frontMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.08, side: THREE.DoubleSide });
    const edgeMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.12, color: new THREE.Color(creature.color || '#38bdf8'), side: THREE.DoubleSide });

    const geo = new THREE.PlaneGeometry(1.9, 1.9);
    // 5 stacked layers for thick tactile 3D Paper-Mario depth!
    for (let i = -2; i <= 2; i++) {
      const m = new THREE.Mesh(geo, i === 0 || Math.abs(i) === 2 ? frontMat : edgeMat);
      m.position.z = i * 0.075;
      group.add(m);
    }

    const eyes = [];
    if (creature.addEyes) {
      const eW = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const eP = new THREE.MeshBasicMaterial({ color: 0x0f172a });
      [-0.26, 0.26].forEach(ex => {
        const w = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), eW); w.position.set(ex, 0.2, 0.24);
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), eP); p.position.set(ex, 0.2, 0.36);
        group.add(w, p);
        eyes.push({ w, p, baseX: ex });
      });
    }

    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.68, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32 }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.88;
    group.add(shadow);

    group.userData = { eyes, shadow, blinkTimer: 0 };
    return group;
  }

  window.SketchEngine = {
    INKS, PRELOADED, ELEMENT_COLORS, strokeLine,
    initPad, undo, clear, loadGuide, captureAndAnalyze, build3DCreature,
    getRoster, saveRoster,
    setColor: c => { brushColor = c; eraser = false; },
    setSize: s => { brushSize = +s || 11; },
    setEraser: v => { eraser = !!v; },
    setSymmetry: v => { symmetry = !!v; },
    setEyes: v => { addEyes = !!v; }
  };
})();
