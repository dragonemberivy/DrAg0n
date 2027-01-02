/* DRAG0N INTERACTIVE BACKGROUNDS — 10 Modes (Modest -> Really Interactive & Distracting) */
(function() {
  if (document.getElementById('drag0n-bg-canvas')) return;
  if (window.location.pathname.endsWith('sail-forth.html')) return;

  const KEY = 'drag0n_bg_mode';
  const MODES = [
    { id: 'starlight', name: 'Starlight Mist', level: 'Modest', color: '#94a3b8' },
    { id: 'horizon', name: 'Calm Horizon', level: 'Modest', color: '#38bdf8' },
    { id: 'frost', name: 'Frost Drift', level: 'Modest', color: '#bae6fd' },
    { id: 'constellation', name: 'Constellation Net', level: 'Balanced', color: '#818cf8' },
    { id: 'fireflies', name: 'Firefly Meadow', level: 'Balanced', color: '#fbbf24' },
    { id: 'ripples', name: 'Liquid Ripples', level: 'Balanced', color: '#2dd4bf' },
    { id: 'matrix', name: 'Matrix Stream', level: 'Lively', color: '#34d399' },
    { id: 'gravity', name: 'Gravity Well', level: 'Interactive', color: '#c084fc' },
    { id: 'prismatic', name: 'Prismatic Burst', level: 'Distracting', color: '#f472b6' },
    { id: 'hyperspace', name: 'Hyperspace Vortex', level: 'Max Chaos', color: '#fb7185' }
  ];

  let mode = localStorage.getItem(KEY) || 'starlight';
  if (!MODES.some(m => m.id === mode)) mode = 'starlight';

  const canvas = document.createElement('canvas');
  canvas.id = 'drag0n-bg-canvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;opacity:0.92;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let W = 0, H = 0, t = 0, raf = null;
  const mouse = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
  let items = [], ripples = [], sparks = [], cols = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    initMode();
  }

  function initMode() {
    items = []; ripples = []; sparks = []; cols = [];
    if (mode === 'starlight' || mode === 'frost' || mode === 'fireflies') {
      const n = mode === 'starlight' ? 52 : mode === 'frost' ? 68 : 42;
      for (let i = 0; i < n; i++) {
        items.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * (mode === 'starlight' ? 0.25 : 0.4),
          vy: mode === 'frost' ? 0.55 + Math.random() * 1.15 : (Math.random() - 0.5) * 0.28,
          r: mode === 'fireflies' ? 2 + Math.random() * 2.5 : 1 + Math.random() * 2.2,
          ph: Math.random() * Math.PI * 2
        });
      }
    } else if (mode === 'constellation') {
      const n = Math.min(72, Math.floor((W * H) / 17000));
      for (let i = 0; i < n; i++) {
        items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.7, vy: (Math.random() - 0.5) * 0.7 });
      }
    } else if (mode === 'matrix') {
      const cnt = Math.floor(W / 18);
      for (let i = 0; i < cnt; i++) cols.push(Math.random() * H);
    } else if (mode === 'gravity') {
      for (let i = 0; i < 110; i++) {
        items.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2,
          hue: Math.random() * 360, r: 1.5 + Math.random() * 2.4
        });
      }
    } else if (mode === 'hyperspace') {
      for (let i = 0; i < 160; i++) {
        items.push({
          x: (Math.random() - 0.5) * W * 1.4,
          y: (Math.random() - 0.5) * H * 1.4,
          z: Math.random() * W,
          hue: Math.random() * 360
        });
      }
    }
  }

  function addSparkBurst(x, y, n = 10) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1.8 + Math.random() * 5.2;
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, hue: Math.random() * 360 });
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', e => {
    mouse.vx = e.clientX - mouse.x;
    mouse.vy = e.clientY - mouse.y;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
    if (mode === 'ripples' && Math.random() < 0.25) ripples.push({ x: e.clientX, y: e.clientY, r: 4, a: 0.45 });
    if (mode === 'prismatic') addSparkBurst(e.clientX, e.clientY, 3);
  });
  window.addEventListener('pointerdown', e => {
    if (e.target.closest?.('#drag0n-bg-ui')) return;
    if (mode === 'ripples') ripples.push({ x: e.clientX, y: e.clientY, r: 8, a: 0.78 });
    if (mode === 'prismatic') addSparkBurst(e.clientX, e.clientY, 22);
    if (mode === 'gravity') items.forEach(p => {
      const dx = p.x - e.clientX, dy = p.y - e.clientY, d = Math.hypot(dx, dy) || 1;
      if (d < 260) { p.vx += (dx / d) * 6; p.vy += (dy / d) * 6; }
    });
  });

  function draw() {
    raf = requestAnimationFrame(draw);
    if (document.hidden) return;
    t += 0.016;

    if (mode === 'matrix' || mode === 'hyperspace') {
      ctx.fillStyle = mode === 'matrix' ? 'rgba(6, 10, 18, 0.14)' : 'rgba(6, 8, 18, 0.28)';
      ctx.fillRect(0, 0, W, H);
    } else if (mode === 'prismatic') {
      ctx.fillStyle = 'rgba(10, 12, 22, 0.2)';
      ctx.fillRect(0, 0, W, H);
    } else {
      ctx.clearRect(0, 0, W, H);
    }

    if (mode === 'starlight') {
      items.forEach(p => {
        if (mouse.active) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 110 && d > 1) { p.x += (dx / d) * 0.65; p.y += (dy / d) * 0.65; }
        }
        p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        const a = 0.18 + 0.18 * Math.sin(t * 1.4 + p.ph);
        ctx.fillStyle = `rgba(186,230,253,${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
    } else if (mode === 'horizon') {
      const mx = mouse.active ? (mouse.x / W - 0.5) * 160 : 0;
      const my = mouse.active ? (mouse.y / H - 0.5) * 90 : 0;
      const g = ctx.createRadialGradient(W * 0.35 + mx + Math.sin(t * 0.4) * 90, H * 0.38 + my, 40, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
      g.addColorStop(0, 'rgba(56,189,248,0.16)');
      g.addColorStop(0.45, 'rgba(129,140,248,0.09)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const g2 = ctx.createRadialGradient(W * 0.72 - mx, H * 0.68 - my + Math.cos(t * 0.35) * 70, 30, W * 0.65, H * 0.65, Math.max(W, H) * 0.55);
      g2.addColorStop(0, 'rgba(52,211,153,0.12)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
    } else if (mode === 'frost') {
      const breeze = mouse.active ? (mouse.x / W - 0.5) * 1.4 : 0;
      items.forEach(p => {
        p.x = (p.x + p.vx + breeze + W) % W;
        p.y += p.vy; if (p.y > H + 6) { p.y = -6; p.x = Math.random() * W; }
        ctx.fillStyle = 'rgba(224,242,254,0.48)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
    } else if (mode === 'constellation') {
      items.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.fillStyle = 'rgba(165,180,252,0.72)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
      });
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const d = Math.hypot(items[i].x - items[j].x, items[i].y - items[j].y);
          if (d < 125) {
            ctx.strokeStyle = `rgba(129,140,248,${(1 - d / 125) * 0.28})`;
            ctx.beginPath(); ctx.moveTo(items[i].x, items[i].y); ctx.lineTo(items[j].x, items[j].y); ctx.stroke();
          }
        }
        if (mouse.active) {
          const dm = Math.hypot(items[i].x - mouse.x, items[i].y - mouse.y);
          if (dm < 170) {
            ctx.strokeStyle = `rgba(56,189,248,${(1 - dm / 170) * 0.58})`;
            ctx.beginPath(); ctx.moveTo(items[i].x, items[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          }
        }
      }
    } else if (mode === 'fireflies') {
      items.forEach(p => {
        p.vx += (Math.random() - 0.5) * 0.08; p.vy += (Math.random() - 0.5) * 0.08;
        if (mouse.active) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
          if (d < 220 && d > 12) { p.vx += (dx / d) * 0.05; p.vy += (dy / d) * 0.05; }
        }
        p.vx *= 0.96; p.vy *= 0.96;
        p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        const glow = 0.32 + 0.48 * (0.5 + 0.5 * Math.sin(t * 2.4 + p.ph));
        ctx.fillStyle = `rgba(251,191,36,${glow})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
    } else if (mode === 'ripples') {
      if (Math.random() < 0.02) ripples.push({ x: Math.random() * W, y: Math.random() * H, r: 4, a: 0.35 });
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]; rp.r += 2.2; rp.a -= 0.008;
        if (rp.a <= 0) { ripples.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(45,212,191,${rp.a})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (mode === 'matrix') {
      ctx.font = '15px monospace';
      for (let i = 0; i < cols.length; i++) {
        const x = i * 18, y = cols[i];
        const near = mouse.active && Math.hypot(x - mouse.x, y - mouse.y) < 120;
        ctx.fillStyle = near ? '#fef08a' : '#10b981';
        ctx.fillText(Math.random() > 0.5 ? '1' : '0', x, y);
        cols[i] = y > H + 20 && Math.random() > 0.94 ? 0 : y + (near ? 24 : 16);
      }
    } else if (mode === 'gravity') {
      const cx = mouse.active ? mouse.x : W / 2, cy = mouse.active ? mouse.y : H / 2;
      items.forEach(p => {
        const dx = cx - p.x, dy = cy - p.y, d = Math.hypot(dx, dy) + 18;
        p.vx += (dx / d) * 0.42 - (dy / d) * 0.12;
        p.vy += (dy / d) * 0.42 + (dx / d) * 0.12;
        p.vx *= 0.975; p.vy *= 0.975;
        p.x += p.vx; p.y += p.vy;
        p.hue = (p.hue + 1.2) % 360;
        ctx.fillStyle = `hsl(${p.hue}, 90%, 66%)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
    } else if (mode === 'prismatic') {
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vy += 0.08; s.life -= 0.022;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `hsla(${s.hue}, 95%, 64%, ${s.life})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, 2.5 + s.life * 2.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (mode === 'hyperspace') {
      const cx = mouse.active ? mouse.x : W / 2, cy = mouse.active ? mouse.y : H / 2;
      items.forEach(s => {
        s.z -= 16;
        if (s.z <= 2) { s.x = (Math.random() - 0.5) * W * 1.4; s.y = (Math.random() - 0.5) * H * 1.4; s.z = W; }
        const k = 280 / s.z, px = s.x * k + cx, py = s.y * k + cy;
        const k2 = 280 / (s.z + 24), px2 = s.x * k2 + cx, py2 = s.y * k2 + cy;
        s.hue = (s.hue + 2.5) % 360;
        ctx.strokeStyle = `hsl(${s.hue}, 95%, 68%)`;
        ctx.lineWidth = Math.min(3.5, (1 - s.z / W) * 3.5);
        ctx.beginPath(); ctx.moveTo(px2, py2); ctx.lineTo(px, py); ctx.stroke();
      });
    }
  }

  // Floating "Alternative Background" picker button + panel
  const ui = document.createElement('div');
  ui.id = 'drag0n-bg-ui';
  ui.style.cssText = 'position:fixed;bottom:16px;left:16px;z-index:9990;font-family:Outfit,sans-serif;';
  ui.innerHTML = `
    <div id="drag0n-bg-panel" style="display:none;margin-bottom:8px;width:255px;max-height:360px;overflow-y:auto;background:rgba(12,18,34,0.92);backdrop-filter:blur(14px);border:1.5px solid rgba(56,189,248,0.45);border-radius:16px;padding:10px;box-shadow:0 14px 36px rgba(0,0,0,0.48);">
      <div style="font-size:0.74rem;font-weight:900;color:#38bdf8;letter-spacing:0.08em;text-transform:uppercase;padding:2px 6px 8px;">Alternative Backgrounds</div>
      <div id="drag0n-bg-list" style="display:flex;flex-direction:column;gap:4px;"></div>
    </div>
    <button type="button" id="drag0n-bg-btn" style="padding:8px 14px;border-radius:999px;border:1.5px solid rgba(56,189,248,0.5);background:rgba(12,18,34,0.84);backdrop-filter:blur(10px);color:#f8fafc;font-weight:800;font-size:0.78rem;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,0.38);">🎨 Alt BG: <span id="drag0n-bg-label">Starlight Mist</span></button>
  `;
  document.body.appendChild(ui);

  const panel = ui.querySelector('#drag0n-bg-panel');
  const list = ui.querySelector('#drag0n-bg-list');
  const label = ui.querySelector('#drag0n-bg-label');

  function renderList() {
    const cur = MODES.find(m => m.id === mode);
    label.textContent = cur ? cur.name : 'Starlight Mist';
    list.innerHTML = MODES.map((m, i) => `
      <button type="button" data-bg="${m.id}" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:7px 10px;border-radius:10px;border:1px solid ${m.id === mode ? m.color : 'rgba(255,255,255,0.08)'};background:${m.id === mode ? 'rgba(56,189,248,0.16)' : 'rgba(255,255,255,0.03)'};color:#f8fafc;font-size:0.78rem;font-weight:700;cursor:pointer;text-align:left;">
        <span>${i + 1}. ${m.name}</span>
        <span style="font-size:0.65rem;font-weight:800;color:${m.color};">${m.level}</span>
      </button>`).join('');
    list.querySelectorAll('[data-bg]').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.bg;
        localStorage.setItem(KEY, mode);
        initMode();
        renderList();
      });
    });
  }

  ui.querySelector('#drag0n-bg-btn').addEventListener('click', () => {
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  });

  window.setDrag0nBg = id => { if (MODES.some(m => m.id === id)) { mode = id; localStorage.setItem(KEY, mode); initMode(); renderList(); } };

  renderList();
  resize();
  draw();
})();
