/* 3D CREATURE SKETCH ENGINE — neal.fun-Style Preloaded Heroes • Drawingpad • 3D Extruded Mesh */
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

  // Crisp inline SVG generator for 8 quirky neal.fun-style preloaded creatures
  const svgUri = body => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">${body}</svg>`);
  const PRELOADED = [
    { id: 'blobbo', name: 'Blobbo', cost: 0, element: 'splash', color: '#38bdf8', traits: { speed: 1.0, jump: 1.25, weight: 0.75, glide: 1.0, trait: 'Super Bounce' },
      img: svgUri('<path d="M35 125 Q25 55 90 48 Q155 55 145 125 Q140 152 90 150 Q40 152 35 125Z" fill="#38bdf8" stroke="#0f172a" stroke-width="7"/><ellipse cx="70" cy="82" rx="14" ry="8" fill="#bae6fd" opacity=".7" transform="rotate(-22 70 82)"/><circle cx="68" cy="105" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="71" cy="106" r="5" fill="#0f172a"/><circle cx="112" cy="105" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="115" cy="106" r="5" fill="#0f172a"/><path d="M74 126 Q90 140 106 126" stroke="#0f172a" stroke-width="5" fill="none" stroke-linecap="round"/>') },
    { id: 'ignis', name: 'Ignis Jr.', cost: 0, element: 'fire', color: '#f97316', traits: { speed: 1.08, jump: 1.1, weight: 0.9, glide: 1.35, trait: 'Flame Glide' },
      img: svgUri('<path d="M26 98 Q8 60 52 72Z" fill="#fb923c" stroke="#0f172a" stroke-width="6"/><path d="M154 98 Q172 60 128 72Z" fill="#fb923c" stroke="#0f172a" stroke-width="6"/><path d="M62 52 L72 22 L90 45 L108 22 L118 52Z" fill="#facc15" stroke="#0f172a" stroke-width="5"/><ellipse cx="90" cy="102" rx="46" ry="48" fill="#f97316" stroke="#0f172a" stroke-width="7"/><ellipse cx="90" cy="118" rx="28" ry="22" fill="#fed7aa"/><circle cx="72" cy="88" r="10" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="74" cy="89" r="4.5" fill="#0f172a"/><circle cx="108" cy="88" r="10" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="110" cy="89" r="4.5" fill="#0f172a"/><path d="M78 112 Q90 122 102 112" stroke="#0f172a" stroke-width="4.5" fill="none" stroke-linecap="round"/>') },
    { id: 'zappy', name: 'Zappy Frog', cost: 0, element: 'leaf', color: '#4ade80', traits: { speed: 1.05, jump: 1.38, weight: 0.85, glide: 0.95, trait: 'Spring Leap' },
      img: svgUri('<circle cx="58" cy="60" r="24" fill="#4ade80" stroke="#0f172a" stroke-width="7"/><circle cx="122" cy="60" r="24" fill="#4ade80" stroke="#0f172a" stroke-width="7"/><ellipse cx="90" cy="108" rx="56" ry="42" fill="#4ade80" stroke="#0f172a" stroke-width="7"/><ellipse cx="90" cy="122" rx="34" ry="18" fill="#bbf7d0"/><circle cx="58" cy="58" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="60" cy="59" r="5" fill="#0f172a"/><circle cx="122" cy="58" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="124" cy="59" r="5" fill="#0f172a"/><path d="M62 108 Q90 128 118 108" stroke="#0f172a" stroke-width="5" fill="none" stroke-linecap="round"/>') },
    { id: 'noodle', name: 'Noodle Cat', cost: 0, element: 'star', color: '#f472b6', traits: { speed: 1.28, jump: 1.08, weight: 0.72, glide: 1.05, trait: 'Hyper Dash' },
      img: svgUri('<path d="M52 72 L46 28 L80 58Z" fill="#f472b6" stroke="#0f172a" stroke-width="6"/><path d="M128 72 L134 28 L100 58Z" fill="#f472b6" stroke="#0f172a" stroke-width="6"/><rect x="44" y="54" width="92" height="98" rx="44" fill="#f472b6" stroke="#0f172a" stroke-width="7"/><circle cx="72" cy="94" r="7" fill="#0f172a"/><circle cx="108" cy="94" r="7" fill="#0f172a"/><path d="M84 108 L90 116 L96 108" stroke="#0f172a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 100 L54 104 M30 114 L54 112 M150 100 L126 104 M150 114 L126 112" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>') },
    { id: 'toast', name: 'Robo-Toast', cost: 150, element: 'fire', color: '#fbbf24', traits: { speed: 0.96, jump: 1.02, weight: 1.45, glide: 0.85, trait: 'Crate Smasher' },
      img: svgUri('<rect x="40" y="38" width="100" height="110" rx="22" fill="#fbbf24" stroke="#0f172a" stroke-width="7"/><rect x="52" y="54" width="76" height="78" rx="12" fill="#fef3c7" stroke="#0f172a" stroke-width="4"/><rect x="64" y="76" width="18" height="18" rx="4" fill="#0f172a"/><rect x="98" y="76" width="18" height="18" rx="4" fill="#0f172a"/><rect x="68" y="106" width="44" height="10" rx="5" fill="#0f172a"/><line x1="90" y1="38" x2="90" y2="16" stroke="#0f172a" stroke-width="6"/><circle cx="90" cy="14" r="8" fill="#ef4444" stroke="#0f172a" stroke-width="4"/>') },
    { id: 'cloud', name: 'Cloud Puff', cost: 200, element: 'splash', color: '#e0f2fe', traits: { speed: 1.02, jump: 1.18, weight: 0.55, glide: 1.55, trait: 'Air Floater' },
      img: svgUri('<path d="M40 128 Q16 122 24 96 Q24 68 54 70 Q64 38 98 46 Q128 36 138 68 Q168 72 160 102 Q162 128 134 128Z" fill="#e0f2fe" stroke="#0f172a" stroke-width="7"/><circle cx="72" cy="96" r="8" fill="#0f172a"/><circle cx="108" cy="96" r="8" fill="#0f172a"/><ellipse cx="60" cy="108" rx="9" ry="5" fill="#fda4af"/><ellipse cx="120" cy="108" rx="9" ry="5" fill="#fda4af"/><path d="M82 110 Q90 120 98 110" stroke="#0f172a" stroke-width="4.5" fill="none" stroke-linecap="round"/>') },
    { id: 'squid', name: 'Disco Squid', cost: 250, element: 'star', color: '#a855f7', traits: { speed: 1.24, jump: 1.16, weight: 0.8, glide: 1.28, trait: 'Ink Jet' },
      img: svgUri('<path d="M46 98 Q42 30 90 26 Q138 30 134 98Z" fill="#a855f7" stroke="#0f172a" stroke-width="7"/><path d="M56 98 Q48 132 58 150 M78 98 Q74 138 82 152 M102 98 Q106 138 98 152 M124 98 Q132 132 122 150" stroke="#0f172a" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="72" cy="74" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="75" cy="75" r="5" fill="#0f172a"/><circle cx="108" cy="74" r="11" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="111" cy="75" r="5" fill="#0f172a"/><circle cx="90" cy="48" r="8" fill="#facc15"/>') },
    { id: 'axolotl', name: 'Cosmic Axolotl', cost: 400, element: 'star', color: '#ec4899', traits: { speed: 1.18, jump: 1.26, weight: 0.7, glide: 1.45, trait: 'Coin Magnet' },
      img: svgUri('<path d="M36 86 L12 68 M36 102 L8 102 M36 118 L14 132 M144 86 L168 68 M144 102 L172 102 M144 118 L166 132" stroke="#f472b6" stroke-width="11" stroke-linecap="round"/><ellipse cx="90" cy="100" rx="54" ry="44" fill="#fbcfe8" stroke="#0f172a" stroke-width="7"/><circle cx="68" cy="96" r="8" fill="#0f172a"/><circle cx="112" cy="96" r="8" fill="#0f172a"/><circle cx="65" cy="93" r="3" fill="#fff"/><circle cx="109" cy="93" r="3" fill="#fff"/><path d="M78 116 Q90 126 102 116" stroke="#0f172a" stroke-width="4.5" fill="none" stroke-linecap="round"/><polygon points="90,46 94,56 104,56 96,62 99,72 90,66 81,72 84,62 76,56 86,56" fill="#fbbf24" stroke="#0f172a" stroke-width="3"/>') }
  ];

  const ELEMENT_COLORS = { splash: '#38bdf8', fire: '#f97316', leaf: '#4ade80', star: '#c084fc' };
  let canvas, ctx, guideImg = null, drawing = false, symmetry = true, addEyes = true, eraser = false;
  let brushColor = '#0ea5e9', brushSize = 10, history = [], rainbowHue = 0;

  const getRoster = () => { try { return JSON.parse(localStorage.getItem(ROSTER_KEY) || '[]'); } catch { return []; } };
  const saveRoster = list => localStorage.setItem(ROSTER_KEY, JSON.stringify(list));

  function initPad(canvasEl) {
    canvas = canvasEl; if (!canvas) return;
    ctx = canvas.getContext('2d');
    const pt = e => {
      const r = canvas.getBoundingClientRect(), s = e.touches ? e.touches[0] : e;
      return { x: (s.clientX - r.left) * (canvas.width / r.width), y: (s.clientY - r.top) * (canvas.height / r.height) };
    };
    const pushUndo = () => { history.push(ctx.getImageData(0, 0, canvas.width, canvas.height)); if (history.length > 18) history.shift(); };
    const dot = (x, y) => {
      ctx.save();
      ctx.globalCompositeOperation = eraser ? 'destination-out' : 'source-over';
      const ink = INKS.find(i => i.color === brushColor);
      ctx.fillStyle = brushColor === 'rainbow' ? `hsl(${(rainbowHue = (rainbowHue + 6) % 360)},95%,60%)` : brushColor;
      if (!eraser && ink?.glow) { ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 12; }
      ctx.beginPath(); ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2); ctx.fill();
      if (symmetry) { ctx.beginPath(); ctx.arc(canvas.width - x, y, brushSize / 2, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    };
    const down = e => { e.preventDefault(); pushUndo(); drawing = true; const p = pt(e); dot(p.x, p.y); };
    const move = e => { if (!drawing) return; e.preventDefault(); const p = pt(e); dot(p.x, p.y); };
    const up = () => { drawing = false; };
    canvas.onpointerdown = down; canvas.onpointermove = move; canvas.onpointerup = canvas.onpointerleave = up;
  }

  function undo() { if (ctx && history.length) ctx.putImageData(history.pop(), 0, 0); }
  function clear() { if (ctx) { history.push(ctx.getImageData(0, 0, canvas.width, canvas.height)); ctx.clearRect(0, 0, canvas.width, canvas.height); } }

  function loadGuide(dataUrl) {
    if (!ctx) return;
    const img = new Image();
    img.onload = () => { clear(); ctx.save(); ctx.globalAlpha = 0.85; ctx.drawImage(img, 30, 30, canvas.width - 60, canvas.height - 60); ctx.restore(); };
    img.src = dataUrl;
  }

  // Analyze drawing pixels: auto-crop tightly, determine element, aspect ratio, weight & glide!
  function captureAndAnalyze(name = 'My Sketch') {
    if (!canvas || !ctx) return null;
    const w = canvas.width, h = canvas.height, d = ctx.getImageData(0, 0, w, h).data;
    let minX = w, minY = h, maxX = 0, maxY = 0, filled = 0, rSum = 0, gSum = 0, bSum = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, a = d[i + 3];
      if (a > 30) {
        filled++; rSum += d[i]; gSum += d[i + 1]; bSum += d[i + 2];
        if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
    }
    if (filled < 40) return null;
    const bw = Math.max(16, maxX - minX + 16), bh = Math.max(16, maxY - minY + 16);
    const out = document.createElement('canvas'); out.width = 180; out.height = 180;
    const octx = out.getContext('2d'), scale = Math.min(160 / bw, 160 / bh);
    const dw = bw * scale, dh = bh * scale;
    octx.drawImage(canvas, Math.max(0, minX - 8), Math.max(0, minY - 8), bw, bh, (180 - dw) / 2, (180 - dh) / 2, dw, dh);

    const aspect = bw / bh, density = Math.min(1, filled / (bw * bh));
    const avgR = rSum / filled, avgG = gSum / filled, avgB = bSum / filled;
    const element = (avgR > avgB + 25 && avgR > avgG) ? 'fire' : (avgG > avgR + 20 && avgG > avgB + 15) ? 'leaf' : (avgB > avgR + 20) ? 'splash' : 'star';
    const traits = {
      speed: +(0.95 + (1 - density) * 0.35 + (aspect < 0.85 ? 0.1 : 0)).toFixed(2),
      jump: +(0.98 + (aspect < 0.9 ? 0.25 : 0.08) + (1 - density) * 0.18).toFixed(2),
      weight: +(0.65 + density * 0.9).toFixed(2),
      glide: +(0.9 + (aspect > 1.25 ? 0.45 : 0.1) + (1 - density) * 0.15).toFixed(2),
      trait: density > 0.5 ? 'Heavy Smasher' : aspect > 1.25 ? 'Wide Glider' : aspect < 0.8 ? 'Tall Jumper' : 'Swift Sketch'
    };

    const today = new Date().toISOString().split('T')[0];
    if (localStorage.getItem(DAILY_KEY) !== today) {
      localStorage.setItem(DAILY_KEY, today);
      window.DragonEconomy?.addDC(35, 40);
    }

    return {
      id: 'sk_' + Date.now().toString(36), name: name.trim() || 'My Sketch', element,
      color: ELEMENT_COLORS[element], img: out.toDataURL('image/png'), addEyes, traits
    };
  }

  // Turn ANY creature (preloaded SVG or player sketch) into a thick, tactile 3D Three.js hero!
  function build3DCreature(THREE, creature) {
    const group = new THREE.Group();
    const tex = new THREE.TextureLoader().load(creature.img);
    tex.encoding = THREE.sRGBEncoding || tex.encoding;
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.15, roughness: 0.45, metalness: 0.08, side: THREE.DoubleSide });
    const glowMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.18, color: creature.color || '#38bdf8', opacity: 0.45, side: THREE.DoubleSide });

    // Stack 5 thin layers for chunky 3D paper-cutout depth!
    const geo = new THREE.PlaneGeometry(1.75, 1.75);
    for (let i = -2; i <= 2; i++) {
      const m = new THREE.Mesh(geo, i === 0 || i === 2 || i === -2 ? mat : glowMat);
      m.position.z = i * 0.065;
      m.castShadow = i === 0;
      group.add(m);
    }

    // Add 3D animated googly eyes on custom drawings!
    const eyes = [];
    if (creature.addEyes) {
      const eyeW = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const eyeP = new THREE.MeshBasicMaterial({ color: 0x0f172a });
      [-0.24, 0.24].forEach(ex => {
        const w = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), eyeW);
        w.position.set(ex, 0.18, 0.22);
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), eyeP);
        p.position.set(ex, 0.18, 0.33);
        group.add(w, p);
        eyes.push({ w, p, baseX: ex });
      });
    }

    // Ground glow ring under creature
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.62, 20), new THREE.MeshBasicMaterial({ color: creature.color || '#38bdf8', transparent: true, opacity: 0.35 }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.78;
    group.add(shadow);

    group.userData = { eyes, shadow, blinkTimer: 0 };
    return group;
  }

  window.SketchEngine = {
    INKS, PRELOADED, ELEMENT_COLORS,
    initPad, undo, clear, loadGuide, captureAndAnalyze, build3DCreature,
    getRoster, saveRoster,
    setColor: c => { brushColor = c; eraser = false; },
    setSize: s => { brushSize = +s || 10; },
    setEraser: v => { eraser = !!v; },
    setSymmetry: v => { symmetry = !!v; },
    setEyes: v => { addEyes = !!v; }
  };
})();
