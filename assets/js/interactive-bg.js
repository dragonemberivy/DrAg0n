/* DRAG0N INTERACTIVE BACKGROUNDS — 100 Distinct Artworks (25 Unique Engines) */
(function() {
  if (document.getElementById('drag0n-bg-canvas')) return;
  if (window.location.pathname.endsWith('sail-forth.html')) return;

  const KEY = 'drag0n_bg_mode';
  const LEVEL_COLORS = {
    Modest: '#94a3b8', Balanced: '#38bdf8', Lively: '#34d399',
    Interactive: '#c084fc', Distracting: '#f472b6', 'Max Chaos': '#fb7185'
  };
  const m = (id, name, level, engine, color, bg, cfg = {}) => ({ id, name, level, engine, color, bg, cfg });

  const MODES = [
    // 1–10: Signature Classics (each a totally different engine & backdrop)
    m('starlight', 'Starlight Mist', 'Modest', 'stars', '#94a3b8', '#060914', { n: 65, shoot: 0.008, c: '#e2e8f0' }),
    m('horizon', 'Calm Horizon', 'Modest', 'clouds', '#38bdf8', 'linear-gradient(180deg,#0f2942,#1e4d6b)', { n: 9, c: 'rgba(224,242,254,0.16)', spd: 0.3 }),
    m('frost', 'Frost Drift', 'Modest', 'rain', '#bae6fd', 'linear-gradient(180deg,#0b1d33,#153554)', { n: 75, vy: 1.0, r: 2.6, c: 'rgba(240,249,255,0.7)', shape: 'dot', breeze: 1.5 }),
    m('constellation', 'Constellation Net', 'Balanced', 'network', '#818cf8', '#070a1a', { n: 60, dist: 125, mdist: 175, spd: 0.7, c: '129,140,248', mc: '56,189,248' }),
    m('fireflies', 'Firefly Meadow', 'Balanced', 'orbs', '#fbbf24', 'linear-gradient(180deg,#081c15,#1b4332)', { n: 45, r: 3.4, c: '251,191,36', pull: 0.06 }),
    m('ripples', 'Liquid Ripples', 'Balanced', 'rings', '#2dd4bf', 'linear-gradient(180deg,#042f2e,#0f766e)', { c: '153,246,228', rate: 0.025, grow: 2.3, width: 2 }),
    m('matrix', 'Digital Rain', 'Lively', 'glyphs', '#34d399', '#020b05', { chars: '01', c: '#10b981', hc: '#fef08a', step: 18, spd: 16 }),
    m('gravity', 'Gravity Well', 'Interactive', 'swirl', '#c084fc', '#0d041a', { n: 120, hue: true, pull: 0.44, spin: 0.14, trail: true }),
    m('prismatic', 'Prismatic Burst', 'Distracting', 'fireworks', '#f472b6', '#110618', { hue: true, burst: 24, trailN: 3, grav: 0.08 }),
    m('hyperspace', 'Hyperspace Vortex', 'Max Chaos', 'warp', '#fb7185', '#04020a', { n: 170, spd: 18, hue: true, thick: 3.6 }),

    // 11–18: Honeycomb Hex Grids
    m('hex_cyan', 'Hex Hive Cyan', 'Modest', 'hex', '#22d3ee', '#07131c', { r: 38, c: '34,211,238', a: 0.14 }),
    m('hex_honey', 'Golden Honeycomb', 'Balanced', 'hex', '#fbbf24', '#1a1204', { r: 32, c: '251,191,36', a: 0.22 }),
    m('hex_cyber', 'Cyber Hex Pulse', 'Lively', 'hex', '#ec4899', '#140618', { r: 28, c: '236,72,153', a: 0.3, pulse: true }),
    m('hex_mint', 'Biotic Cells', 'Modest', 'hex', '#34d399', '#051a13', { r: 44, c: '52,211,153', a: 0.15 }),
    m('hex_lava', 'Magma Armor', 'Interactive', 'hex', '#f97316', '#1a0704', { r: 30, c: '249,115,22', a: 0.35, pulse: true }),
    m('hex_ice', 'Glacier Tiles', 'Modest', 'hex', '#7dd3fc', '#091f33', { r: 42, c: '186,230,253', a: 0.18 }),

    // 17–22: Soap Bubbles
    m('bubble_sea', 'Ocean Bubbles', 'Modest', 'bubbles', '#38bdf8', 'linear-gradient(180deg,#03233b,#0a4a6e)', { n: 32, c: '186,230,253', spd: 0.9 }),
    m('bubble_pink', 'Bubblegum Pop', 'Balanced', 'bubbles', '#f472b6', 'linear-gradient(180deg,#2e0d24,#4a153b)', { n: 40, c: '249,168,212', spd: 1.3 }),
    m('bubble_gold', 'Champagne Fizz', 'Balanced', 'bubbles', '#fde047', 'linear-gradient(180deg,#1c1607,#33270a)', { n: 48, c: '254,240,138', spd: 1.8 }),
    m('bubble_mint', 'Matcha Soda', 'Modest', 'bubbles', '#6ee7b7', 'linear-gradient(180deg,#06241b,#0d4232)', { n: 36, c: '167,243,208', spd: 1.1 }),
    m('bubble_disco', 'Rainbow Bubbles', 'Distracting', 'bubbles', '#e879f9', '#120822', { n: 60, hue: true, spd: 2.2 }),
    m('bubble_lava', 'Soda Eruption', 'Lively', 'bubbles', '#fb923c', '#1f0b05', { n: 54, c: '253,186,116', spd: 2.4 }),

    // 23–28: Low-Poly Triangle Mosaics
    m('poly_ocean', 'Poly Ocean', 'Modest', 'triangles', '#0ea5e9', '#051524', { sz: 78, hue: 200, span: 30 }),
    m('poly_sunset', 'Poly Sunset', 'Balanced', 'triangles', '#fb923c', '#1f0c14', { sz: 70, hue: 20, span: 45 }),
    m('poly_forest', 'Poly Canopy', 'Modest', 'triangles', '#10b981', '#061a12', { sz: 82, hue: 145, span: 35 }),
    m('poly_prism', 'Disco Mosaic', 'Distracting', 'triangles', '#e879f9', '#0c0514', { sz: 58, hue: 0, span: 360, fast: true }),
    m('poly_violet', 'Amethyst Shard', 'Balanced', 'triangles', '#a855f7', '#130724', { sz: 68, hue: 270, span: 40 }),
    m('poly_mono', 'Slate Origami', 'Modest', 'triangles', '#94a3b8', '#0d1117', { sz: 86, mono: true }),

    // 29–34: Lava Lamp Blobs
    m('lava_red', 'Classic Lava Lamp', 'Balanced', 'lava', '#ef4444', '#1f0507', { n: 7, c: ['#ef4444','#f97316','#fbbf24'] }),
    m('lava_cyan', 'Plasma Goo', 'Balanced', 'lava', '#22d3ee', '#041724', { n: 7, c: ['#06b6d4','#3b82f6','#a855f7'] }),
    m('lava_slime', 'Alien Slime', 'Lively', 'lava', '#84cc16', '#0b1904', { n: 8, c: ['#84cc16','#22c55e','#facc15'] }),
    m('lava_berry', 'Berry Smoothie', 'Modest', 'lava', '#ec4899', '#1e0619', { n: 6, c: ['#ec4899','#c084fc','#f43f5e'] }),
    m('lava_pearl', 'Milk & Mist', 'Modest', 'lava', '#cbd5e1', '#141923', { n: 6, c: ['#cbd5e1','#94a3b8','#38bdf8'] }),
    m('lava_chaos', 'Toxic Reactor', 'Distracting', 'lava', '#a3e635', '#0f1604', { n: 12, c: ['#a3e635','#f43f5e','#22d3ee','#fde047'], fast: true }),

    // 35–40: Crackling Lightning
    m('bolt_sky', 'Thunderstorm', 'Interactive', 'lightning', '#93c5fd', 'linear-gradient(180deg,#0b101b,#1e293b)', { c: '#bae6fd', rate: 0.04 }),
    m('bolt_purple', 'Void Arcs', 'Interactive', 'lightning', '#c084fc', '#0d041a', { c: '#e879f9', rate: 0.055 }),
    m('bolt_gold', 'Zeus Strikes', 'Distracting', 'lightning', '#fde047', '#1a1403', { c: '#fef08a', rate: 0.08 }),
    m('bolt_red', 'Crimson Storm', 'Distracting', 'lightning', '#f87171', '#180406', { c: '#fca5a5', rate: 0.085 }),
    m('bolt_teal', 'Tesla Coil', 'Lively', 'lightning', '#2dd4bf', '#041c1a', { c: '#5eead4', rate: 0.045 }),
    m('bolt_rainbow', 'Hyper Arc Chaos', 'Max Chaos', 'lightning', '#fb7185', '#05020d', { hue: true, rate: 0.14 }),

    // 41–46: Kaleidoscope / Mandalas
    m('kal_lotus', 'Lotus Mandala', 'Balanced', 'kaleido', '#f472b6', '#16081a', { petals: 8, c: '#f9a8d4', spd: 0.35 }),
    m('kal_sun', 'Solar Compass', 'Balanced', 'kaleido', '#fbbf24', '#1a1204', { petals: 12, c: '#fde047', spd: 0.4 }),
    m('kal_ice', 'Snowflake Lens', 'Modest', 'kaleido', '#7dd3fc', '#081b2e', { petals: 6, c: '#e0f2fe', spd: 0.2 }),
    m('kal_jade', 'Emerald Spiro', 'Lively', 'kaleido', '#34d399', '#051a14', { petals: 10, c: '#6ee7b7', spd: 0.6 }),
    m('kal_neon', 'Neon Vortex Eye', 'Distracting', 'kaleido', '#e879f9', '#0a0314', { petals: 16, hue: true, spd: 1.1 }),
    m('kal_hypno', 'Hypno Tunnel', 'Max Chaos', 'kaleido', '#fb7185', '#060208', { petals: 20, hue: true, spd: 2.0 }),

    // 47–52: Parallax Mountain / Dune Silhouettes
    m('ter_alpine', 'Alpine Dusk', 'Modest', 'terrain', '#60a5fa', 'linear-gradient(180deg,#1e3a5f,#475569,#0f172a)', { c: ['#1e293b','#0f172a','#060911'], sun: '#fde68a' }),
    m('ter_desert', 'Desert Dunes', 'Modest', 'terrain', '#f59e0b', 'linear-gradient(180deg,#7c2d12,#ea580c,#fde68a)', { c: ['#b45309','#78350f','#451a03'], sun: '#fff7ed' }),
    m('ter_vapor', 'Vaporwave Peaks', 'Balanced', 'terrain', '#ec4899', 'linear-gradient(180deg,#2e1065,#9d174d,#fb923c)', { c: ['#4c1d95','#2e1065','#170833'], sun: '#fde047' }),
    m('ter_forest', 'Pine Ridge', 'Modest', 'terrain', '#34d399', 'linear-gradient(180deg,#064e3b,#047857,#022c22)', { c: ['#065f46','#064e3b','#022c22'], sun: '#d1fae5' }),
    m('ter_volcano', 'Volcano Horizon', 'Lively', 'terrain', '#ef4444', 'linear-gradient(180deg,#450a0a,#991b1b,#f97316)', { c: ['#7f1d1d','#450a0a','#1c0505'], sun: '#fde047' }),
    m('ter_arctic', 'Arctic Peaks', 'Modest', 'terrain', '#bae6fd', 'linear-gradient(180deg,#0c4a6e,#38bdf8,#e0f2fe)', { c: ['#7dd3fc','#0284c7','#0c4a6e'], sun: '#ffffff' }),

    // 53–58: DNA Double Helix
    m('dna_bio', 'Bio Helix', 'Balanced', 'dna', '#34d399', '#041410', { c1: '#34d399', c2: '#38bdf8', spd: 1.4 }),
    m('dna_neon', 'Cyber Helix', 'Lively', 'dna', '#f472b6', '#14061a', { c1: '#f472b6', c2: '#22d3ee', spd: 2.2 }),
    m('dna_gold', 'Royal Strand', 'Balanced', 'dna', '#fbbf24', '#161104', { c1: '#fbbf24', c2: '#a855f7', spd: 1.5 }),
    m('dna_fire', 'Phoenix Spiral', 'Lively', 'dna', '#f97316', '#1a0704', { c1: '#ef4444', c2: '#fde047', spd: 2.5 }),
    m('dna_ice', 'Frost Strand', 'Modest', 'dna', '#7dd3fc', '#071a2b', { c1: '#7dd3fc', c2: '#e0f2fe', spd: 0.9 }),
    m('dna_chaos', 'Glitch Helix', 'Distracting', 'dna', '#e879f9', '#090312', { hue: true, spd: 3.8 }),

    // 59–64: Synth Audio Equalizer Bars
    m('eq_neon', 'Synth Equalizer', 'Lively', 'equalizer', '#22d3ee', '#070a14', { n: 40, c: '#22d3ee', c2: '#a855f7' }),
    m('eq_fire', 'Bass Volcano', 'Distracting', 'equalizer', '#f97316', '#170604', { n: 48, c: '#f97316', c2: '#fde047' }),
    m('eq_mint', 'Lofi Bars', 'Modest', 'equalizer', '#34d399', '#061410', { n: 26, c: '#34d399', c2: '#38bdf8' }),
    m('eq_pink', 'Club Strobe', 'Max Chaos', 'equalizer', '#f472b6', '#140414', { n: 56, hue: true }),
    m('eq_gold', 'Vinyl Spectrum', 'Balanced', 'equalizer', '#fbbf24', '#141004', { n: 34, c: '#fbbf24', c2: '#fb923c' }),
    m('eq_ice', 'Crystal Bars', 'Balanced', 'equalizer', '#7dd3fc', '#071726', { n: 32, c: '#7dd3fc', c2: '#e0f2fe' }),

    // 65–70: Solar System Orbit Rings
    m('orb_solar', 'Solar System', 'Balanced', 'orbit', '#fbbf24', '#04060f', { n: 7, c: ['#fbbf24','#94a3b8','#38bdf8','#ef4444','#f59e0b','#fde047','#2dd4bf'] }),
    m('orb_atom', 'Quantum Atom', 'Interactive', 'orbit', '#22d3ee', '#04121a', { n: 5, c: ['#22d3ee','#38bdf8','#818cf8','#e879f9','#34d399'], fast: true }),
    m('orb_neon', 'Neon Gyro', 'Lively', 'orbit', '#f472b6', '#100414', { n: 9, c: ['#f472b6','#c084fc','#38bdf8','#fde047'], fast: true }),
    m('orb_mono', 'Clockwork Orbits', 'Modest', 'orbit', '#cbd5e1', '#0c0f16', { n: 5, c: ['#cbd5e1','#94a3b8','#64748b'] }),
    m('orb_fire', 'Inferno Rings', 'Distracting', 'orbit', '#f97316', '#160503', { n: 10, c: ['#ef4444','#f97316','#fde047'], fast: true }),
    m('orb_galaxy', 'Rainbow Galaxy', 'Max Chaos', 'orbit', '#a855f7', '#05020d', { n: 14, hue: true, fast: true }),

    // 71–76: Sunburst & Rotating Beams
    m('sun_gold', 'Comic Sunburst', 'Lively', 'sunburst', '#fbbf24', '#1a1103', { rays: 18, c: 'rgba(251,191,36,0.16)', spd: 0.25 }),
    m('sun_sky', 'Lighthouse Beams', 'Modest', 'sunburst', '#7dd3fc', '#081b2e', { rays: 6, c: 'rgba(125,211,252,0.12)', spd: 0.18 }),
    m('sun_pink', 'Anime Speedlines', 'Distracting', 'sunburst', '#f472b6', '#1a0616', { rays: 28, c: 'rgba(244,114,182,0.22)', spd: 0.9 }),
    m('sun_mint', 'Emerald Rays', 'Modest', 'sunburst', '#34d399', '#051a14', { rays: 12, c: 'rgba(52,211,153,0.14)', spd: 0.2 }),
    m('sun_chaos', 'Disco Strobe Rays', 'Max Chaos', 'sunburst', '#fb7185', '#09030f', { rays: 32, hue: true, spd: 2.2 }),
    m('sun_red', 'Crimson Beacon', 'Lively', 'sunburst', '#ef4444', '#1a0506', { rays: 16, c: 'rgba(239,68,68,0.18)', spd: 0.55 }),

    // 77–82: Interactive Painted Smoke & Ink
    m('smoke_ink', 'Sumi Ink Brush', 'Interactive', 'smoke', '#cbd5e1', '#11131a', { c: 'rgba(226,232,240,0.22)', sz: 28 }),
    m('smoke_gold', 'Gold Mist Trail', 'Interactive', 'smoke', '#fbbf24', '#141004', { c: 'rgba(251,191,36,0.22)', sz: 26 }),
    m('smoke_pink', 'Cotton Candy Fog', 'Interactive', 'smoke', '#f9a8d4', '#1c0a18', { c: 'rgba(249,168,212,0.24)', sz: 34 }),
    m('smoke_cyan', 'Frost Breath', 'Interactive', 'smoke', '#38bdf8', '#061826', { c: 'rgba(56,189,248,0.22)', sz: 30 }),
    m('smoke_green', 'Poison Fog', 'Lively', 'smoke', '#84cc16', '#0a1604', { c: 'rgba(132,204,22,0.22)', sz: 32 }),
    m('smoke_prism', 'Rainbow Paint', 'Distracting', 'smoke', '#e879f9', '#0a0612', { hue: true, sz: 36 }),

    // 83–88: Tumbling Confetti & Floating Shapes
    m('shp_hearts', 'Floating Hearts', 'Balanced', 'shapes', '#fb7185', '#1d0812', { n: 36, shape: '♥', c: '#fb7185' }),
    m('shp_stars', 'Gold Stars', 'Balanced', 'shapes', '#fde047', '#0a0d1c', { n: 40, shape: '★', c: '#fde047' }),
    m('shp_diamonds', 'Diamond Shower', 'Lively', 'shapes', '#38bdf8', '#061422', { n: 42, shape: '◆', c: '#38bdf8' }),
    m('shp_music', 'Music Notes', 'Balanced', 'shapes', '#c084fc', '#14081f', { n: 34, shape: '♪', c: '#c084fc' }),
    m('shp_snow', 'Snowflake Drift', 'Modest', 'shapes', '#e0f2fe', '#091a2e', { n: 42, shape: '❄', c: '#e0f2fe' }),
    m('shp_confetti', 'Party Confetti', 'Distracting', 'shapes', '#f472b6', '#110719', { n: 70, shape: 'rect', hue: true }),

    // 89–94: Perspective Grids & Ocean Waves
    m('grid_retro', 'Retro Sunset Grid', 'Lively', 'grid', '#ec4899', 'linear-gradient(180deg,#1a062b,#090212)', { c: '236,72,153', spd: 2.0 }),
    m('grid_cyan', 'Cyber Highway', 'Interactive', 'grid', '#22d3ee', 'linear-gradient(180deg,#031521,#020910)', { c: '34,211,238', spd: 2.8 }),
    m('grid_gold', 'Matrix Gold Grid', 'Lively', 'grid', '#fbbf24', 'linear-gradient(180deg,#1b1203,#0a0701)', { c: '251,191,36', spd: 2.2 }),
    m('wave_sea', 'Deep Sea Swell', 'Modest', 'waves', '#0ea5e9', 'linear-gradient(180deg,#041c2c,#0c4a6e)', { c: '125,211,252', lines: 5, amp: 24, spd: 1.1 }),
    m('wave_synth', 'Plasma Ribbons', 'Distracting', 'waves', '#e879f9', '#0e0418', { c: '232,121,249', lines: 10, amp: 52, spd: 2.5 }),
    m('wave_mint', 'Calm Silk Tide', 'Modest', 'waves', '#34d399', 'linear-gradient(180deg,#041d17,#064e3b)', { c: '110,231,183', lines: 4, amp: 18, spd: 0.85 }),

    // 95–100: Extreme Variety Finales
    m('glyph_dragon', 'Dragon Script', 'Distracting', 'glyphs', '#fb923c', '#160703', { chars: 'DRAG0N✦', c: '#f97316', hc: '#fef08a', step: 20, spd: 19 }),
    m('glyph_runes', 'Arcane Runes', 'Lively', 'glyphs', '#c084fc', '#0d041a', { chars: '✦✧◆◇▲', c: '#a855f7', hc: '#ffffff', step: 20, spd: 15 }),
    m('rain_petals', 'Cherry Blossom', 'Balanced', 'rain', '#f9a8d4', 'linear-gradient(180deg,#2e1026,#4a1d3d)', { n: 60, vy: 1.4, r: 4.8, c: 'rgba(249,168,212,0.72)', shape: 'petal', breeze: 2.4 }),
    m('rain_acid', 'Neon Storm', 'Lively', 'rain', '#a3e635', '#081404', { n: 100, vy: 7.4, r: 1.7, c: 'rgba(163,230,53,0.55)', shape: 'line', breeze: 2.4 }),
    m('warp_cyan', 'Quantum Jump', 'Distracting', 'warp', '#22d3ee', '#020b14', { n: 170, spd: 20, hue: false, c: '#22d3ee', thick: 3.4 }),
    m('ultra_chaos', 'Supernova Chaos', 'Max Chaos', 'fireworks', '#fb7185', '#09020c', { hue: true, burst: 48, trailN: 10, grav: 0.05 })
  ];

  let modeObj = MODES.find(x => x.id === localStorage.getItem(KEY)) || MODES[0];
  let filterLevel = 'All', searchTerm = '';

  const canvas = document.createElement('canvas');
  canvas.id = 'drag0n-bg-canvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;transition:background 0.45s ease;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let W = 0, H = 0, t = 0;
  const mouse = { x: -9999, y: -9999, active: false };
  let items = [], ripples = [], sparks = [], cols = [], puffs = [], bolts = [], shooters = [];

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; initMode(); }

  function initMode() {
    items = []; ripples = []; sparks = []; cols = []; puffs = []; bolts = []; shooters = [];
    canvas.style.background = modeObj.bg || '#060914';
    const { engine, cfg } = modeObj;
    if (engine === 'stars') {
      for (let i = 0; i < (cfg.n || 65); i++) items.push({ x: Math.random() * W, y: Math.random() * H, r: 0.8 + Math.random() * 2, ph: Math.random() * 6.28 });
    } else if (engine === 'clouds') {
      for (let i = 0; i < (cfg.n || 8); i++) items.push({ x: Math.random() * W, y: 60 + Math.random() * (H * 0.65), w: 140 + Math.random() * 190, h: 42 + Math.random() * 44, spd: (cfg.spd || 0.3) * (0.6 + Math.random()) });
    } else if (engine === 'bubbles') {
      for (let i = 0; i < (cfg.n || 35); i++) items.push({ x: Math.random() * W, y: Math.random() * H, r: 8 + Math.random() * 26, spd: cfg.spd * (0.5 + Math.random()), hue: Math.random() * 360, ph: Math.random() * 6.28 });
    } else if (engine === 'lava') {
      for (let i = 0; i < (cfg.n || 7); i++) items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * (cfg.fast ? 2.8 : 1.0), vy: (Math.random() - 0.5) * (cfg.fast ? 2.8 : 1.0), r: 65 + Math.random() * 90, c: cfg.c[i % cfg.c.length] });
    } else if (engine === 'shapes') {
      for (let i = 0; i < (cfg.n || 40); i++) items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 1.1, vy: 0.8 + Math.random() * 1.8, sz: 12 + Math.random() * 18, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.05, hue: Math.random() * 360 });
    } else if (engine === 'orbs') {
      for (let i = 0; i < (cfg.n || 44); i++) items.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, r: 2 + Math.random() * cfg.r, ph: Math.random() * 6.28 });
    } else if (engine === 'rain') {
      for (let i = 0; i < (cfg.n || 70); i++) items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.6, vy: cfg.vy * (0.65 + Math.random() * 0.7), r: cfg.r * (0.65 + Math.random() * 0.6), ph: Math.random() * 6.28 });
    } else if (engine === 'network') {
      const n = Math.min(cfg.n || 60, Math.floor((W * H) / 14500));
      for (let i = 0; i < n; i++) items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * cfg.spd, vy: (Math.random() - 0.5) * cfg.spd });
    } else if (engine === 'glyphs') {
      for (let i = 0; i < Math.floor(W / (cfg.step || 18)); i++) cols.push(Math.random() * H);
    } else if (engine === 'swirl') {
      for (let i = 0; i < (cfg.n || 120); i++) items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, hue: Math.random() * 360, r: 1.4 + Math.random() * 2.4 });
    } else if (engine === 'warp') {
      for (let i = 0; i < (cfg.n || 160); i++) items.push({ x: (Math.random() - 0.5) * W * 1.4, y: (Math.random() - 0.5) * H * 1.4, z: Math.random() * W, hue: Math.random() * 360 });
    }
  }

  function addBurst(x, y, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, sp = 1.8 + Math.random() * 6;
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, hue: Math.random() * 360 });
    }
  }
  function addBolt(tx, ty) {
    const pts = [{ x: tx + (Math.random() - 0.5) * 180, y: 0 }];
    const steps = 9;
    for (let i = 1; i < steps; i++) pts.push({ x: pts[i - 1].x + (tx - pts[i - 1].x) / (steps - i) + (Math.random() - 0.5) * 60, y: (ty * i) / steps });
    pts.push({ x: tx, y: ty });
    bolts.push({ pts, life: 1, hue: Math.random() * 360 });
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
    const { engine, cfg } = modeObj;
    if (engine === 'rings' && Math.random() < 0.25) ripples.push({ x: e.clientX, y: e.clientY, r: 4, a: 0.5 });
    if (engine === 'fireworks') addBurst(e.clientX, e.clientY, cfg.trailN || 3);
    if (engine === 'smoke') puffs.push({ x: e.clientX, y: e.clientY, r: cfg.sz * 0.4, maxR: cfg.sz * 1.8, life: 1, hue: Math.random() * 360 });
    if (engine === 'bubbles') items.forEach(b => { if (Math.hypot(b.x - e.clientX, b.y - e.clientY) < b.r + 6) b.y = H + b.r; });
  });
  window.addEventListener('pointerdown', e => {
    if (e.target.closest?.('#drag0n-bg-ui')) return;
    const { engine, cfg } = modeObj;
    if (engine === 'rings') ripples.push({ x: e.clientX, y: e.clientY, r: 8, a: 0.85 });
    if (engine === 'fireworks') addBurst(e.clientX, e.clientY, cfg.burst || 26);
    if (engine === 'lightning') addBolt(e.clientX, e.clientY);
    if (engine === 'smoke') for (let i = 0; i < 6; i++) puffs.push({ x: e.clientX + (Math.random() - 0.5) * 40, y: e.clientY + (Math.random() - 0.5) * 40, r: cfg.sz * 0.6, maxR: cfg.sz * 2.2, life: 1, hue: Math.random() * 360 });
    if (engine === 'swirl') items.forEach(p => { const dx = p.x - e.clientX, dy = p.y - e.clientY, d = Math.hypot(dx, dy) || 1; if (d < 280) { p.vx += (dx / d) * 7; p.vy += (dy / d) * 7; } });
  });

  function draw() {
    requestAnimationFrame(draw);
    if (document.hidden) return;
    t += 0.016;
    const { engine, cfg } = modeObj;

    if (engine === 'glyphs' || engine === 'warp' || (engine === 'swirl' && cfg.trail) || engine === 'fireworks') {
      ctx.fillStyle = engine === 'warp' ? 'rgba(0,0,0,0.26)' : 'rgba(0,0,0,0.16)';
      ctx.fillRect(0, 0, W, H);
    } else {
      ctx.clearRect(0, 0, W, H);
    }

    if (engine === 'stars') {
      const mx = mouse.active ? (mouse.x / W - 0.5) * 28 : 0, my = mouse.active ? (mouse.y / H - 0.5) * 18 : 0;
      items.forEach(s => {
        ctx.globalAlpha = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 2 + s.ph));
        ctx.fillStyle = cfg.c; ctx.beginPath(); ctx.arc(s.x - mx * (s.r * 0.4), s.y - my * (s.r * 0.4), s.r, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (Math.random() < cfg.shoot) shooters.push({ x: Math.random() * W, y: Math.random() * H * 0.4, vx: 12, vy: 5, life: 1 });
      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i]; sh.x += sh.vx; sh.y += sh.vy; sh.life -= 0.03;
        if (sh.life <= 0) { shooters.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(255,255,255,${sh.life})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x - sh.vx * 5, sh.y - sh.vy * 5); ctx.stroke();
      }
    } else if (engine === 'clouds') {
      ctx.fillStyle = cfg.c;
      items.forEach(c => {
        c.x += c.spd; if (c.x - c.w > W) c.x = -c.w;
        ctx.beginPath(); ctx.ellipse(c.x, c.y, c.w * 0.5, c.h * 0.5, 0, 0, 6.283); ctx.ellipse(c.x - c.w * 0.22, c.y + 8, c.w * 0.34, c.h * 0.42, 0, 0, 6.283); ctx.ellipse(c.x + c.w * 0.22, c.y + 6, c.w * 0.36, c.h * 0.44, 0, 0, 6.283); ctx.fill();
      });
    } else if (engine === 'bubbles') {
      items.forEach(b => {
        b.y -= b.spd; b.x += Math.sin(t + b.ph) * 0.6;
        if (b.y + b.r < 0) { b.y = H + b.r; b.x = Math.random() * W; }
        const col = cfg.hue ? `hsl(${b.hue},90%,72%)` : `rgb(${cfg.c})`;
        ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.globalAlpha = 0.62;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.38;
        ctx.beginPath(); ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.2, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = 1;
    } else if (engine === 'hex') {
      const r = cfg.r, dx = r * 1.5, dy = r * Math.sqrt(3);
      for (let gx = -r; gx < W + r; gx += dx) {
        const col = Math.round(gx / dx), off = (col % 2) * (dy / 2);
        for (let gy = -r; gy < H + r; gy += dy) {
          const cx = gx, cy = gy + off, d = mouse.active ? Math.hypot(cx - mouse.x, cy - mouse.y) : 999;
          const boost = d < 180 ? (1 - d / 180) * 0.65 : 0;
          const pulse = cfg.pulse ? Math.sin(t * 2 + gx * 0.01 + gy * 0.01) * 0.12 : 0;
          ctx.strokeStyle = `rgba(${cfg.c},${Math.max(0.06, cfg.a + boost + pulse)})`;
          ctx.fillStyle = `rgba(${cfg.c},${boost * 0.35})`;
          ctx.lineWidth = 1.3; ctx.beginPath();
          for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; k === 0 ? ctx.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)) : ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
          ctx.closePath(); if (boost > 0.05) ctx.fill(); ctx.stroke();
        }
      }
    } else if (engine === 'triangles') {
      const sz = cfg.sz;
      for (let y = 0; y < H + sz; y += sz) {
        for (let x = 0; x < W + sz; x += sz) {
          const d = mouse.active ? Math.hypot(x - mouse.x, y - mouse.y) : 999;
          const lit = d < 200 ? (1 - d / 200) * 28 : 0;
          const n = Math.sin(x * 0.01 + y * 0.01 + t * (cfg.fast ? 2.5 : 0.6)) * 0.5 + 0.5;
          ctx.fillStyle = cfg.mono ? `rgba(148,163,184,${0.06 + n * 0.12 + lit * 0.01})` : `hsla(${(cfg.hue + n * cfg.span + (cfg.fast ? t * 40 : 0)) % 360},72%,${16 + n * 18 + lit}%,0.52)`;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sz, y); ctx.lineTo(x + (x % (sz * 2) === 0 ? sz : 0), y + sz); ctx.closePath(); ctx.fill();
        }
      }
    } else if (engine === 'lava') {
      ctx.save(); ctx.filter = 'blur(26px)';
      items.forEach(b => {
        b.x += b.vx; b.y += b.vy;
        if (b.x < 0 || b.x > W) b.vx *= -1;
        if (b.y < 0 || b.y > H) b.vy *= -1;
        if (mouse.active) { const dx = mouse.x - b.x, dy = mouse.y - b.y; if (Math.hypot(dx, dy) < 260) { b.x += dx * 0.008; b.y += dy * 0.008; } }
        ctx.fillStyle = b.c; ctx.globalAlpha = 0.52;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fill();
      });
      ctx.restore(); ctx.globalAlpha = 1;
    } else if (engine === 'lightning') {
      if (Math.random() < cfg.rate) addBolt(mouse.active && Math.random() < 0.65 ? mouse.x : Math.random() * W, mouse.active && Math.random() < 0.65 ? mouse.y : H * (0.45 + Math.random() * 0.45));
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i]; b.life -= 0.055; if (b.life <= 0) { bolts.splice(i, 1); continue; }
        ctx.strokeStyle = cfg.hue ? `hsla(${b.hue},95%,72%,${b.life})` : cfg.c;
        ctx.globalAlpha = b.life; ctx.lineWidth = 2.6 * b.life; ctx.beginPath();
        b.pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (engine === 'kaleido') {
      const cx = W / 2, cy = H / 2, angOff = t * cfg.spd + (mouse.active ? (mouse.x / W) * 3 : 0);
      ctx.save(); ctx.translate(cx, cy);
      for (let i = 0; i < cfg.petals; i++) {
        ctx.save(); ctx.rotate(angOff + (i / cfg.petals) * 6.283);
        ctx.strokeStyle = cfg.hue ? `hsl(${(i * 22 + t * 80) % 360},90%,65%)` : cfg.c;
        ctx.lineWidth = 2; ctx.globalAlpha = 0.45;
        ctx.beginPath(); ctx.ellipse(120 + Math.sin(t * 2) * 35, 0, 95, 28, 0.25, 0, 6.283); ctx.stroke();
        ctx.restore();
      }
      ctx.restore(); ctx.globalAlpha = 1;
    } else if (engine === 'terrain') {
      const sx = mouse.active ? (mouse.x / W - 0.5) * 40 : 0;
      ctx.fillStyle = cfg.sun; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(W * 0.72 + sx * 0.2, H * 0.28, 48, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
      cfg.c.forEach((col, layer) => {
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, H);
        const baseH = H * (0.52 + layer * 0.14);
        for (let x = 0; x <= W + 40; x += 40) {
          const y = baseH + Math.sin(x * 0.004 + layer * 2.1 + t * 0.15 * (layer + 1) + sx * 0.01) * (55 - layer * 10);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      });
    } else if (engine === 'dna') {
      const cx = W / 2 + (mouse.active ? (mouse.x / W - 0.5) * 140 : 0);
      for (let y = 20; y < H; y += 26) {
        const ph = y * 0.024 + t * cfg.spd;
        const x1 = cx + Math.sin(ph) * 130, x2 = cx - Math.sin(ph) * 130;
        ctx.strokeStyle = cfg.hue ? `hsl(${(y + t * 90) % 360},90%,65%)` : 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
        ctx.fillStyle = cfg.hue ? `hsl(${(y + t * 90) % 360},90%,68%)` : cfg.c1; ctx.beginPath(); ctx.arc(x1, y, 6, 0, 6.283); ctx.fill();
        ctx.fillStyle = cfg.hue ? `hsl(${(y + 180 + t * 90) % 360},90%,68%)` : cfg.c2; ctx.beginPath(); ctx.arc(x2, y, 6, 0, 6.283); ctx.fill();
      }
    } else if (engine === 'equalizer') {
      const bw = W / cfg.n;
      for (let i = 0; i < cfg.n; i++) {
        const boost = mouse.active ? Math.max(0, 1 - Math.abs(i * bw - mouse.x) / 180) * 160 : 0;
        const h = 35 + Math.abs(Math.sin(t * 2.8 + i * 0.42)) * 120 + boost;
        ctx.fillStyle = cfg.hue ? `hsl(${(i * 10 + t * 90) % 360},92%,62%)` : (i % 2 === 0 ? cfg.c : cfg.c2);
        ctx.globalAlpha = 0.55; ctx.fillRect(i * bw + 2, H - h, Math.max(2, bw - 4), h);
      }
      ctx.globalAlpha = 1;
    } else if (engine === 'orbit') {
      const cx = mouse.active ? mouse.x : W / 2, cy = mouse.active ? mouse.y : H / 2;
      for (let i = 1; i <= cfg.n; i++) {
        const rad = i * 44;
        ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 6.283); ctx.stroke();
        const a = t * (cfg.fast ? 1.8 : 0.7) / Math.sqrt(i) + i * 1.3;
        ctx.fillStyle = cfg.hue ? `hsl(${(i * 36 + t * 60) % 360},90%,66%)` : cfg.c[i % cfg.c.length];
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 5 + (i % 4) * 2, 0, 6.283); ctx.fill();
      }
    } else if (engine === 'sunburst') {
      const cx = mouse.active ? mouse.x : W / 2, cy = mouse.active ? mouse.y : H / 2, R = Math.max(W, H) * 1.4;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * cfg.spd);
      for (let i = 0; i < cfg.rays; i++) {
        ctx.fillStyle = cfg.hue ? `hsla(${(i * 15 + t * 80) % 360},90%,60%,0.22)` : cfg.c;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, (i / cfg.rays) * 6.283, ((i + 0.45) / cfg.rays) * 6.283); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    } else if (engine === 'smoke') {
      for (let i = puffs.length - 1; i >= 0; i--) {
        const pf = puffs[i]; pf.life -= 0.018; pf.r += (pf.maxR - pf.r) * 0.05;
        if (pf.life <= 0) { puffs.splice(i, 1); continue; }
        ctx.fillStyle = cfg.hue ? `hsla(${pf.hue},88%,65%,${pf.life * 0.25})` : cfg.c;
        ctx.globalAlpha = pf.life; ctx.beginPath(); ctx.arc(pf.x, pf.y, pf.r, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (engine === 'shapes') {
      items.forEach(s => {
        s.y += s.vy; s.x += s.vx + Math.sin(t + s.rot) * 0.5; s.rot += s.vr;
        if (s.y > H + 28) { s.y = -28; s.x = Math.random() * W; }
        ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot);
        ctx.fillStyle = cfg.hue ? `hsl(${s.hue},90%,65%)` : cfg.c;
        if (cfg.shape === 'rect') ctx.fillRect(-s.sz * 0.4, -s.sz * 0.22, s.sz * 0.8, s.sz * 0.44);
        else { ctx.font = `${s.sz}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText(cfg.shape, 0, s.sz * 0.3); }
        ctx.restore();
      });
    } else if (engine === 'rain') {
      const breeze = mouse.active ? (mouse.x / W - 0.5) * cfg.breeze : 0;
      ctx.fillStyle = cfg.c; ctx.strokeStyle = cfg.c;
      items.forEach(p => {
        p.x = (p.x + p.vx + breeze + W) % W; p.y += p.vy;
        if (p.y > H + 12) { p.y = -12; p.x = Math.random() * W; }
        if (cfg.shape === 'line') { ctx.lineWidth = p.r; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - breeze * 2.4, p.y - p.vy * 2.2); ctx.stroke(); }
        else if (cfg.shape === 'petal') { ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r, p.r * 0.5, t + p.ph, 0, 6.283); ctx.fill(); }
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
      });
    } else if (engine === 'network') {
      items.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.fillStyle = `rgba(${cfg.c},0.8)`; ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 6.283); ctx.fill();
      });
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const d = Math.hypot(items[i].x - items[j].x, items[i].y - items[j].y);
          if (d < cfg.dist) { ctx.strokeStyle = `rgba(${cfg.c},${(1 - d / cfg.dist) * 0.3})`; ctx.beginPath(); ctx.moveTo(items[i].x, items[i].y); ctx.lineTo(items[j].x, items[j].y); ctx.stroke(); }
        }
        if (mouse.active) { const dm = Math.hypot(items[i].x - mouse.x, items[i].y - mouse.y); if (dm < cfg.mdist) { ctx.strokeStyle = `rgba(${cfg.mc},${(1 - dm / cfg.mdist) * 0.65})`; ctx.beginPath(); ctx.moveTo(items[i].x, items[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); } }
      }
    } else if (engine === 'orbs') {
      items.forEach(p => {
        p.vx += (Math.random() - 0.5) * 0.08; p.vy += (Math.random() - 0.5) * 0.08;
        if (mouse.active) { const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy); if (d < 240 && d > 10) { p.vx += (dx / d) * cfg.pull; p.vy += (dy / d) * cfg.pull; } }
        p.vx *= 0.96; p.vy *= 0.96; p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        ctx.fillStyle = `rgba(${cfg.c},${0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.5 + p.ph))})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      });
    } else if (engine === 'rings') {
      if (Math.random() < cfg.rate) ripples.push({ x: Math.random() * W, y: Math.random() * H, r: 4, a: 0.42 });
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]; rp.r += cfg.grow; rp.a -= 0.0085;
        if (rp.a <= 0) { ripples.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(${cfg.c},${rp.a})`; ctx.lineWidth = cfg.width;
        ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, 6.283); ctx.stroke();
      }
    } else if (engine === 'glyphs') {
      ctx.font = '15px monospace';
      for (let i = 0; i < cols.length; i++) {
        const x = i * cfg.step, y = cols[i], near = mouse.active && Math.hypot(x - mouse.x, y - mouse.y) < 125;
        ctx.fillStyle = near ? cfg.hc : cfg.c;
        ctx.fillText(cfg.chars[Math.floor(Math.random() * cfg.chars.length)], x, y);
        cols[i] = y > H + 20 && Math.random() > 0.94 ? 0 : y + (near ? cfg.spd * 1.5 : cfg.spd);
      }
    } else if (engine === 'waves') {
      const mx = mouse.active ? (mouse.y / H - 0.5) * 90 : 0;
      for (let l = 0; l < cfg.lines; l++) {
        ctx.strokeStyle = `rgba(${cfg.c},${0.2 + (l / cfg.lines) * 0.42})`; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let x = 0; x <= W; x += 24) {
          const y = H * 0.5 + mx + (l - cfg.lines / 2) * 26 + Math.sin(x * 0.008 + t * cfg.spd + l * 0.65) * cfg.amp;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (engine === 'grid') {
      const horizon = H * (mouse.active ? 0.32 + (mouse.y / H) * 0.18 : 0.42), off = (t * cfg.spd * 20) % 40;
      ctx.strokeStyle = `rgba(${cfg.c},0.48)`; ctx.lineWidth = 1.4;
      for (let y = horizon; y < H; y += 28) { const yy = y + (off * (y - horizon)) / H; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
      const cx = mouse.active ? mouse.x : W / 2;
      for (let x = -W; x <= W * 2; x += 90) { ctx.beginPath(); ctx.moveTo(cx, horizon); ctx.lineTo(x, H); ctx.stroke(); }
    } else if (engine === 'swirl') {
      const cx = mouse.active ? mouse.x : W / 2, cy = mouse.active ? mouse.y : H / 2;
      items.forEach(p => {
        const dx = cx - p.x, dy = cy - p.y, d = Math.hypot(dx, dy) + 18;
        p.vx += (dx / d) * cfg.pull - (dy / d) * cfg.spin; p.vy += (dy / d) * cfg.pull + (dx / d) * cfg.spin;
        p.vx *= 0.97; p.vy *= 0.97; p.x += p.vx; p.y += p.vy; p.hue = (p.hue + 1.4) % 360;
        ctx.fillStyle = `hsl(${p.hue},90%,66%)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      });
    } else if (engine === 'fireworks') {
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.vy += cfg.grav; s.life -= 0.022;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `hsla(${s.hue},95%,64%,${s.life})`; ctx.beginPath(); ctx.arc(s.x, s.y, 2.2 + s.life * 2.6, 0, 6.283); ctx.fill();
      }
    } else if (engine === 'warp') {
      const cx = mouse.active ? mouse.x : W / 2, cy = mouse.active ? mouse.y : H / 2;
      items.forEach(s => {
        s.z -= cfg.spd; if (s.z <= 2) { s.x = (Math.random() - 0.5) * W * 1.4; s.y = (Math.random() - 0.5) * H * 1.4; s.z = W; }
        const k = 280 / s.z, k2 = 280 / (s.z + 24); s.hue = (s.hue + 2.5) % 360;
        ctx.strokeStyle = cfg.hue ? `hsl(${s.hue},95%,68%)` : cfg.c; ctx.lineWidth = Math.min(cfg.thick, (1 - s.z / W) * cfg.thick);
        ctx.beginPath(); ctx.moveTo(s.x * k2 + cx, s.y * k2 + cy); ctx.lineTo(s.x * k + cx, s.y * k + cy); ctx.stroke();
      });
    }
  }

  // Floating Alt BG Picker UI
  const ui = document.createElement('div');
  ui.id = 'drag0n-bg-ui';
  ui.style.cssText = 'position:fixed;bottom:16px;left:16px;z-index:9990;font-family:Outfit,sans-serif;';
  ui.innerHTML = `
    <div id="drag0n-bg-panel" style="display:none;margin-bottom:8px;width:305px;max-height:430px;overflow:hidden;flex-direction:column;background:rgba(10,16,30,0.95);backdrop-filter:blur(14px);border:1.5px solid rgba(56,189,248,0.48);border-radius:16px;padding:10px;box-shadow:0 16px 40px rgba(0,0,0,0.52);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:0 2px 6px;">
        <span style="font-size:0.74rem;font-weight:900;color:#38bdf8;letter-spacing:0.06em;">100 UNIQUE BACKGROUNDS</span>
        <button type="button" id="drag0n-bg-rand" style="padding:3px 9px;border-radius:999px;border:1px solid #fbbf24;background:rgba(251,191,36,0.16);color:#fbbf24;font-size:0.7rem;font-weight:800;cursor:pointer;">🎲 Random</button>
      </div>
      <input id="drag0n-bg-search" type="text" placeholder="Search 100 backgrounds..." style="width:100%;margin:0 0 6px;padding:6px 10px;font-size:0.78rem;border-radius:9px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);color:#fff;">
      <div id="drag0n-bg-filters" style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;"></div>
      <div id="drag0n-bg-list" style="display:flex;flex-direction:column;gap:4px;overflow-y:auto;max-height:290px;padding-right:2px;"></div>
    </div>
    <button type="button" id="drag0n-bg-btn" style="padding:8px 14px;border-radius:999px;border:1.5px solid rgba(56,189,248,0.5);background:rgba(12,18,34,0.86);backdrop-filter:blur(10px);color:#f8fafc;font-weight:800;font-size:0.78rem;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,0.38);">🎨 Alt BG: <span id="drag0n-bg-label">Starlight Mist</span></button>
  `;
  document.body.appendChild(ui);

  const panel = ui.querySelector('#drag0n-bg-panel'), list = ui.querySelector('#drag0n-bg-list'), filters = ui.querySelector('#drag0n-bg-filters'), label = ui.querySelector('#drag0n-bg-label'), search = ui.querySelector('#drag0n-bg-search');

  function selectBg(id) {
    const found = MODES.find(x => x.id === id); if (!found) return;
    modeObj = found; localStorage.setItem(KEY, found.id); initMode(); renderList();
  }
  function renderFilters() {
    filters.innerHTML = ['All', 'Modest', 'Balanced', 'Lively', 'Interactive', 'Distracting', 'Max Chaos'].map(lv => `
      <button type="button" data-lv="${lv}" style="padding:2px 7px;border-radius:999px;border:1px solid ${filterLevel === lv ? (LEVEL_COLORS[lv] || '#38bdf8') : 'rgba(255,255,255,0.14)'};background:${filterLevel === lv ? 'rgba(56,189,248,0.2)' : 'transparent'};color:${filterLevel === lv ? '#fff' : '#94a3b8'};font-size:0.64rem;font-weight:800;cursor:pointer;">${lv}</button>
    `).join('');
    filters.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { filterLevel = b.dataset.lv; renderFilters(); renderList(); }));
  }
  function renderList() {
    label.textContent = modeObj.name;
    const q = searchTerm.toLowerCase();
    const shown = MODES.filter(x => (filterLevel === 'All' || x.level === filterLevel) && (!q || x.name.toLowerCase().includes(q) || x.level.toLowerCase().includes(q) || x.engine.toLowerCase().includes(q)));
    list.innerHTML = shown.map(x => {
      const idx = MODES.indexOf(x) + 1, active = x.id === modeObj.id;
      return `<button type="button" data-bg="${x.id}" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:6px 9px;border-radius:9px;border:1px solid ${active ? x.color : 'rgba(255,255,255,0.08)'};background:${active ? 'rgba(56,189,248,0.18)' : 'rgba(255,255,255,0.03)'};color:#f8fafc;font-size:0.74rem;font-weight:700;cursor:pointer;text-align:left;">
        <span style="display:flex;align-items:center;gap:6px;"><span style="width:12px;height:12px;border-radius:4px;background:${x.bg};border:1.5px solid ${x.color};flex-shrink:0;"></span>${idx}. ${x.name}</span>
        <span style="font-size:0.61rem;font-weight:800;color:${LEVEL_COLORS[x.level] || x.color};">${x.level}</span>
      </button>`;
    }).join('') || '<div style="text-align:center;color:#94a3b8;font-size:0.76rem;padding:10px;">No matches.</div>';
    list.querySelectorAll('[data-bg]').forEach(b => b.addEventListener('click', () => selectBg(b.dataset.bg)));
  }

  ui.querySelector('#drag0n-bg-btn').addEventListener('click', () => { panel.style.display = panel.style.display === 'none' ? 'flex' : 'none'; });
  ui.querySelector('#drag0n-bg-rand').addEventListener('click', () => selectBg(MODES[Math.floor(Math.random() * MODES.length)].id));
  search.addEventListener('input', e => { searchTerm = e.target.value; renderList(); });

  window.setDrag0nBg = selectBg;
  window.DRAG0N_BG_COUNT = MODES.length;
  renderFilters(); renderList(); resize(); draw();
})();
