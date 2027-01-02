/* DRAG0N INTERACTIVE BACKGROUNDS — 100 Modes (10 Classic + 90 Curated Variants) */
(function() {
  if (document.getElementById('drag0n-bg-canvas')) return;
  if (window.location.pathname.endsWith('sail-forth.html')) return;

  const KEY = 'drag0n_bg_mode';
  const LEVEL_COLORS = {
    Modest: '#94a3b8', Balanced: '#38bdf8', Lively: '#34d399',
    Interactive: '#c084fc', Distracting: '#f472b6', 'Max Chaos': '#fb7185'
  };

  // Helper to declare themed variants cleanly across 12 distinct engines
  const v = (id, name, level, engine, color, cfg = {}) => ({ id, name, level, engine, color, cfg });

  const MODES = [
    // --- 10 ORIGINAL CLASSIC MODES ---
    v('starlight', 'Starlight Mist', 'Modest', 'drift', '#94a3b8', { n: 52, r: 2.2, s: 0.25, push: 0.65, a: 0.34, c: [186,230,253] }),
    v('horizon', 'Calm Horizon', 'Modest', 'aurora', '#38bdf8', { c1: 'rgba(56,189,248,0.16)', c2: 'rgba(129,140,248,0.09)', c3: 'rgba(52,211,153,0.12)', speed: 0.4 }),
    v('frost', 'Frost Drift', 'Modest', 'rain', '#bae6fd', { n: 68, vy: 1.0, r: 2.4, c: 'rgba(224,242,254,0.48)', shape: 'dot', breeze: 1.4 }),
    v('constellation', 'Constellation Net', 'Balanced', 'network', '#818cf8', { n: 62, dist: 125, mdist: 175, spd: 0.7, c: '129,140,248', mc: '56,189,248' }),
    v('fireflies', 'Firefly Meadow', 'Balanced', 'orbs', '#fbbf24', { n: 44, r: 3.2, c: '251,191,36', pull: 0.055, glow: true }),
    v('ripples', 'Liquid Ripples', 'Balanced', 'rings', '#2dd4bf', { c: '45,212,191', rate: 0.02, grow: 2.2, width: 2 }),
    v('matrix', 'Matrix Stream', 'Lively', 'glyphs', '#34d399', { chars: '01', c: '#10b981', hc: '#fef08a', step: 18, spd: 16 }),
    v('gravity', 'Gravity Well', 'Interactive', 'swirl', '#c084fc', { n: 110, hue: true, pull: 0.42, spin: 0.12, trail: false }),
    v('prismatic', 'Prismatic Burst', 'Distracting', 'fireworks', '#f472b6', { hue: true, burst: 22, trailN: 3, grav: 0.08 }),
    v('hyperspace', 'Hyperspace Vortex', 'Max Chaos', 'warp', '#fb7185', { n: 160, spd: 16, hue: true, thick: 3.5 }),

    // --- 90 NEW INTERACTIVE BACKGROUNDS (11–100) ---
    // Modest Drift & Mist (11–22)
    v('pearl_dust', 'Pearl Dust', 'Modest', 'drift', '#e2e8f0', { n: 40, r: 1.8, s: 0.18, push: 0.5, a: 0.28, c: [241,245,249] }),
    v('amber_pollen', 'Amber Pollen', 'Modest', 'drift', '#fcd34d', { n: 46, r: 2.1, s: 0.22, push: 0.6, a: 0.30, c: [252,211,77] }),
    v('mint_spores', 'Mint Spores', 'Modest', 'drift', '#6ee7b7', { n: 48, r: 2.0, s: 0.24, push: 0.7, a: 0.30, c: [110,231,183] }),
    v('lilac_haze', 'Lilac Haze', 'Modest', 'drift', '#d8b4fe', { n: 44, r: 2.4, s: 0.20, push: 0.6, a: 0.28, c: [216,180,254] }),
    v('rose_ash', 'Rose Ash', 'Modest', 'drift', '#fda4af', { n: 42, r: 2.0, s: 0.26, push: 0.7, a: 0.29, c: [253,164,175] }),
    v('moon_motes', 'Moon Motes', 'Modest', 'drift', '#cbd5e1', { n: 36, r: 1.6, s: 0.15, push: 0.4, a: 0.26, c: [203,213,225] }),
    v('ocean_plankton', 'Ocean Plankton', 'Modest', 'drift', '#22d3ee', { n: 55, r: 1.8, s: 0.28, push: 0.8, a: 0.34, c: [34,211,238] }),
    v('ember_glow', 'Quiet Embers', 'Modest', 'drift', '#fb923c', { n: 40, r: 2.2, s: 0.32, push: 0.75, a: 0.36, c: [251,146,60] }),
    v('jade_whisper', 'Jade Whisper', 'Modest', 'drift', '#34d399', { n: 38, r: 2.3, s: 0.19, push: 0.55, a: 0.28, c: [52,211,153] }),
    v('slate_snow', 'Slate Dust', 'Modest', 'drift', '#64748b', { n: 34, r: 1.9, s: 0.16, push: 0.45, a: 0.30, c: [148,163,184] }),
    v('peach_float', 'Peach Float', 'Modest', 'drift', '#fdba74', { n: 42, r: 2.5, s: 0.21, push: 0.65, a: 0.26, c: [253,186,116] }),
    v('indigo_specks', 'Indigo Specks', 'Modest', 'drift', '#a5b4fc', { n: 50, r: 1.7, s: 0.24, push: 0.6, a: 0.32, c: [165,180,252] }),

    // Modest / Balanced Auroras (23–32)
    v('nordic_jade', 'Nordic Jade', 'Modest', 'aurora', '#34d399', { c1: 'rgba(52,211,153,0.16)', c2: 'rgba(14,165,233,0.10)', c3: 'rgba(45,212,191,0.12)', speed: 0.35 }),
    v('sunset_silk', 'Sunset Silk', 'Modest', 'aurora', '#fb923c', { c1: 'rgba(251,146,60,0.16)', c2: 'rgba(236,72,153,0.10)', c3: 'rgba(251,191,36,0.10)', speed: 0.38 }),
    v('violet_veil', 'Violet Veil', 'Modest', 'aurora', '#a855f7', { c1: 'rgba(168,85,247,0.18)', c2: 'rgba(99,102,241,0.10)', c3: 'rgba(244,114,182,0.11)', speed: 0.32 }),
    v('arctic_glow', 'Arctic Glow', 'Modest', 'aurora', '#7dd3fc', { c1: 'rgba(125,211,252,0.16)', c2: 'rgba(186,230,253,0.08)', c3: 'rgba(56,189,248,0.10)', speed: 0.3 }),
    v('crimson_dusk', 'Crimson Dusk', 'Balanced', 'aurora', '#f43f5e', { c1: 'rgba(244,63,94,0.18)', c2: 'rgba(251,113,133,0.09)', c3: 'rgba(168,85,247,0.12)', speed: 0.55 }),
    v('golden_hour', 'Golden Hour', 'Modest', 'aurora', '#fbbf24', { c1: 'rgba(251,191,36,0.16)', c2: 'rgba(245,158,11,0.08)', c3: 'rgba(253,186,116,0.11)', speed: 0.34 }),
    v('deep_lagoon', 'Deep Lagoon', 'Modest', 'aurora', '#06b6d4', { c1: 'rgba(6,182,212,0.16)', c2: 'rgba(20,184,166,0.11)', c3: 'rgba(59,130,246,0.11)', speed: 0.42 }),
    v('nebula_bloom', 'Nebula Bloom', 'Balanced', 'aurora', '#e879f9', { c1: 'rgba(232,121,249,0.20)', c2: 'rgba(56,189,248,0.12)', c3: 'rgba(129,140,248,0.14)', speed: 0.65 }),
    v('emerald_mist', 'Emerald Mist', 'Modest', 'aurora', '#10b981', { c1: 'rgba(16,185,129,0.15)', c2: 'rgba(132,204,22,0.07)', c3: 'rgba(52,211,153,0.10)', speed: 0.36 }),
    v('midnight_tide', 'Midnight Tide', 'Modest', 'aurora', '#60a5fa', { c1: 'rgba(59,130,246,0.16)', c2: 'rgba(30,58,138,0.14)', c3: 'rgba(99,102,241,0.10)', speed: 0.33 }),

    // Rain, Snow & Falling Elements (33–44)
    v('summer_rain', 'Summer Rain', 'Modest', 'rain', '#7dd3fc', { n: 85, vy: 5.5, r: 1.5, c: 'rgba(125,211,252,0.34)', shape: 'line', breeze: 1.8 }),
    v('cherry_petals', 'Cherry Petals', 'Balanced', 'rain', '#f9a8d4', { n: 55, vy: 1.4, r: 4.5, c: 'rgba(249,168,212,0.62)', shape: 'petal', breeze: 2.2 }),
    v('autumn_leaves', 'Autumn Leaves', 'Balanced', 'rain', '#f97316', { n: 48, vy: 1.6, r: 5.2, c: 'rgba(249,115,22,0.58)', shape: 'petal', breeze: 2.6 }),
    v('gold_flakes', 'Gold Flakes', 'Balanced', 'rain', '#fbbf24', { n: 60, vy: 1.2, r: 3.0, c: 'rgba(251,191,36,0.55)', shape: 'square', breeze: 1.8 }),
    v('neon_drizzle', 'Neon Drizzle', 'Lively', 'rain', '#22d3ee', { n: 105, vy: 7.2, r: 1.7, c: 'rgba(34,211,238,0.48)', shape: 'line', breeze: 2.5 }),
    v('acid_rain', 'Acid Rain', 'Lively', 'rain', '#a3e635', { n: 95, vy: 6.8, r: 1.6, c: 'rgba(163,230,53,0.45)', shape: 'line', breeze: 2.0 }),
    v('heavy_blizzard', 'Heavy Blizzard', 'Lively', 'rain', '#f8fafc', { n: 135, vy: 2.6, r: 2.8, c: 'rgba(248,250,252,0.65)', shape: 'dot', breeze: 4.8 }),
    v('lavender_snow', 'Lavender Snow', 'Modest', 'rain', '#c4b5fd', { n: 62, vy: 1.0, r: 2.5, c: 'rgba(196,181,253,0.52)', shape: 'dot', breeze: 1.5 }),
    v('cyber_shards', 'Cyber Shards', 'Lively', 'rain', '#e879f9', { n: 75, vy: 4.8, r: 3.4, c: 'rgba(232,121,249,0.52)', shape: 'square', breeze: 2.8 }),
    v('rose_storm', 'Rose Storm', 'Distracting', 'rain', '#fb7185', { n: 110, vy: 3.2, r: 4.8, c: 'rgba(251,113,133,0.62)', shape: 'petal', breeze: 4.0 }),
    v('emerald_drops', 'Emerald Drops', 'Balanced', 'rain', '#34d399', { n: 72, vy: 4.4, r: 1.8, c: 'rgba(52,211,153,0.42)', shape: 'line', breeze: 1.6 }),
    v('star_rain', 'Starfall Rain', 'Lively', 'rain', '#fef08a', { n: 90, vy: 5.2, r: 2.4, c: 'rgba(254,240,138,0.6)', shape: 'square', breeze: 2.4 }),

    // Constellation Networks (45–54)
    v('cyan_mesh', 'Cyan Mesh', 'Balanced', 'network', '#06b6d4', { n: 64, dist: 120, mdist: 170, spd: 0.65, c: '6,182,212', mc: '165,243,252' }),
    v('rose_lattice', 'Rose Lattice', 'Balanced', 'network', '#f472b6', { n: 58, dist: 128, mdist: 180, spd: 0.6, c: '244,114,182', mc: '253,164,175' }),
    v('emerald_grid', 'Emerald Links', 'Balanced', 'network', '#10b981', { n: 62, dist: 125, mdist: 175, spd: 0.72, c: '16,185,129', mc: '110,231,183' }),
    v('gold_circuit', 'Gold Circuit', 'Balanced', 'network', '#f59e0b', { n: 56, dist: 130, mdist: 185, spd: 0.58, c: '245,158,11', mc: '253,224,71' }),
    v('crimson_web', 'Crimson Web', 'Lively', 'network', '#ef4444', { n: 72, dist: 135, mdist: 195, spd: 0.95, c: '239,68,68', mc: '252,165,165' }),
    v('neural_pulse', 'Neural Pulse', 'Lively', 'network', '#a855f7', { n: 78, dist: 140, mdist: 210, spd: 1.05, c: '168,85,247', mc: '56,189,248' }),
    v('ice_crystals', 'Ice Lattice', 'Modest', 'network', '#bae6fd', { n: 46, dist: 115, mdist: 155, spd: 0.42, c: '186,230,253', mc: '255,255,255' }),
    v('hyper_web', 'Hyper Web', 'Interactive', 'network', '#22d3ee', { n: 90, dist: 145, mdist: 240, spd: 1.35, c: '34,211,238', mc: '244,114,182' }),
    v('solar_nodes', 'Solar Nodes', 'Balanced', 'network', '#fb923c', { n: 60, dist: 126, mdist: 180, spd: 0.75, c: '251,146,60', mc: '254,240,138' }),
    v('obsidian_net', 'Obsidian Net', 'Modest', 'network', '#94a3b8', { n: 48, dist: 118, mdist: 160, spd: 0.38, c: '148,163,184', mc: '226,232,240' }),

    // Flowing Orbs & Fireflies (55–62)
    v('cyan_wisps', 'Cyan Wisps', 'Balanced', 'orbs', '#22d3ee', { n: 42, r: 3.4, c: '34,211,238', pull: 0.06, glow: true }),
    v('violet_spirits', 'Violet Spirits', 'Balanced', 'orbs', '#c084fc', { n: 40, r: 3.8, c: '192,132,252', pull: 0.07, glow: true }),
    v('rose_lanterns', 'Rose Lanterns', 'Balanced', 'orbs', '#fb7185', { n: 38, r: 4.0, c: '251,113,133', pull: 0.055, glow: true }),
    v('emerald_wisps', 'Emerald Wisps', 'Balanced', 'orbs', '#34d399', { n: 46, r: 3.2, c: '52,211,153', pull: 0.06, glow: true }),
    v('ember_swarm', 'Ember Swarm', 'Lively', 'orbs', '#f97316', { n: 72, r: 3.0, c: '249,115,22', pull: 0.14, glow: true }),
    v('fairy_flock', 'Fairy Flock', 'Interactive', 'orbs', '#f9a8d4', { n: 80, r: 3.2, c: '249,168,212', pull: 0.2, glow: true }),
    v('blue_sparks', 'Blue Sparks', 'Interactive', 'orbs', '#38bdf8', { n: 85, r: 2.8, c: '56,189,248', pull: 0.22, glow: true }),
    v('golden_swarm', 'Golden Swarm', 'Lively', 'orbs', '#fde047', { n: 68, r: 3.4, c: '253,224,71', pull: 0.15, glow: true }),

    // Expanding Ripples & Rings (63–70)
    v('sky_echo', 'Sky Echo', 'Modest', 'rings', '#38bdf8', { c: '56,189,248', rate: 0.014, grow: 1.6, width: 1.5 }),
    v('violet_sonar', 'Violet Sonar', 'Balanced', 'rings', '#a855f7', { c: '168,85,247', rate: 0.025, grow: 2.5, width: 2.2 }),
    v('gold_pulse', 'Gold Pulse', 'Balanced', 'rings', '#fbbf24', { c: '251,191,36', rate: 0.022, grow: 2.4, width: 2.0 }),
    v('pink_waves', 'Pink Echoes', 'Lively', 'rings', '#f472b6', { c: '244,114,182', rate: 0.04, grow: 3.2, width: 2.6 }),
    v('radar_green', 'Emerald Radar', 'Lively', 'rings', '#10b981', { c: '16,185,129', rate: 0.035, grow: 2.8, width: 2.4 }),
    v('shock_rings', 'Shock Rings', 'Interactive', 'rings', '#fb7185', { c: '251,113,133', rate: 0.055, grow: 4.0, width: 3.2 }),
    v('ice_ripples', 'Ice Ripples', 'Modest', 'rings', '#bae6fd', { c: '186,230,253', rate: 0.015, grow: 1.5, width: 1.4 }),
    v('neon_beacon', 'Neon Beacon', 'Distracting', 'rings', '#22d3ee', { c: '34,211,238', rate: 0.08, grow: 4.6, width: 3.5 }),

    // Falling Glyph / Code Streams (71–78)
    v('cyan_code', 'Cyan Code', 'Lively', 'glyphs', '#22d3ee', { chars: '01ABCDEF', c: '#06b6d4', hc: '#ffffff', step: 18, spd: 17 }),
    v('purple_runes', 'Purple Runes', 'Lively', 'glyphs', '#c084fc', { chars: '✦✧◆◇▲△', c: '#a855f7', hc: '#fde047', step: 20, spd: 15 }),
    v('gold_digits', 'Gold Digits', 'Lively', 'glyphs', '#fbbf24', { chars: '0123456789', c: '#eab308', hc: '#ffffff', step: 18, spd: 16 }),
    v('pink_arcade', 'Pink Arcade', 'Distracting', 'glyphs', '#f472b6', { chars: '★♥♦♣♠✦', c: '#ec4899', hc: '#fef08a', step: 20, spd: 19 }),
    v('crimson_sys', 'Crimson Hex', 'Lively', 'glyphs', '#f87171', { chars: '0123456789ABCDEF', c: '#ef4444', hc: '#fde047', step: 18, spd: 18 }),
    v('ice_binary', 'Ice Binary', 'Balanced', 'glyphs', '#7dd3fc', { chars: '01', c: '#38bdf8', hc: '#e0f2fe', step: 22, spd: 12 }),
    v('dragon_rain', 'Dragon Script', 'Distracting', 'glyphs', '#fb923c', { chars: 'DRAG0N✦🔥', c: '#f97316', hc: '#fef08a', step: 22, spd: 20 }),
    v('toxic_code', 'Toxic Stream', 'Distracting', 'glyphs', '#a3e635', { chars: '01#$%&@', c: '#84cc16', hc: '#ffffff', step: 16, spd: 22 }),

    // Flowing Sine Waves & Perspective Grids (79–86)
    v('ocean_silk', 'Ocean Waves', 'Modest', 'waves', '#38bdf8', { c: '56,189,248', lines: 5, amp: 24, spd: 1.1 }),
    v('neon_synth', 'Synth Waves', 'Lively', 'waves', '#e879f9', { c: '232,121,249', lines: 8, amp: 42, spd: 2.0 }),
    v('mint_tide', 'Mint Tide', 'Modest', 'waves', '#34d399', { c: '52,211,153', lines: 4, amp: 20, spd: 0.9 }),
    v('solar_ribbon', 'Solar Ribbons', 'Balanced', 'waves', '#fbbf24', { c: '251,191,36', lines: 6, amp: 34, spd: 1.5 }),
    v('plasma_surf', 'Plasma Surf', 'Distracting', 'waves', '#fb7185', { c: '251,113,133', lines: 11, amp: 58, spd: 2.8 }),
    v('retro_grid', 'Retro Grid', 'Lively', 'grid', '#ec4899', { c: '236,72,153', spd: 1.8 }),
    v('cyber_grid', 'Cyber Floor', 'Lively', 'grid', '#22d3ee', { c: '34,211,238', spd: 2.4 }),
    v('emerald_grid2', 'Matrix Grid', 'Interactive', 'grid', '#10b981', { c: '16,185,129', spd: 3.2 }),

    // Interactive Gravity Swirls (87–92)
    v('black_hole', 'Black Hole', 'Interactive', 'swirl', '#818cf8', { n: 120, hue: false, c: '#818cf8', pull: 0.55, spin: 0.22, trail: true }),
    v('gold_galaxy', 'Gold Galaxy', 'Interactive', 'swirl', '#fbbf24', { n: 125, hue: false, c: '#fbbf24', pull: 0.45, spin: 0.18, trail: true }),
    v('cyan_cyclone', 'Cyan Cyclone', 'Interactive', 'swirl', '#22d3ee', { n: 130, hue: false, c: '#22d3ee', pull: 0.58, spin: 0.28, trail: true }),
    v('pink_tornado', 'Pink Tornado', 'Distracting', 'swirl', '#f472b6', { n: 145, hue: false, c: '#f472b6', pull: 0.65, spin: 0.34, trail: true }),
    v('supernova_spin', 'Supernova Spin', 'Max Chaos', 'swirl', '#fb923c', { n: 170, hue: true, pull: 0.78, spin: 0.42, trail: true }),
    v('prism_maels', 'Prism Maelstrom', 'Max Chaos', 'swirl', '#e879f9', { n: 185, hue: true, pull: 0.85, spin: 0.48, trail: true }),

    // Fireworks & Chaos Bursts (93–96)
    v('gold_sparks', 'Gold Fireworks', 'Distracting', 'fireworks', '#fbbf24', { hue: false, c: '#fbbf24', burst: 26, trailN: 4, grav: 0.09 }),
    v('cyan_confetti', 'Cyan Confetti', 'Distracting', 'fireworks', '#38bdf8', { hue: false, c: '#38bdf8', burst: 28, trailN: 5, grav: 0.07 }),
    v('lava_sparks', 'Lava Sparks', 'Distracting', 'fireworks', '#f97316', { hue: false, c: '#f97316', burst: 30, trailN: 6, grav: 0.12 }),
    v('chaos_confetti', 'Chaos Fireworks', 'Max Chaos', 'fireworks', '#f472b6', { hue: true, burst: 46, trailN: 9, grav: 0.06 }),

    // Warp Speed Tunnels (97–100)
    v('star_warp', 'Starlight Warp', 'Interactive', 'warp', '#e0f2fe', { n: 130, spd: 11, hue: false, c: '#e0f2fe', thick: 2.6 }),
    v('cyan_hyper', 'Cyan Hyperdrive', 'Distracting', 'warp', '#22d3ee', { n: 165, spd: 18, hue: false, c: '#22d3ee', thick: 3.4 }),
    v('crimson_jump', 'Crimson Jump', 'Distracting', 'warp', '#f43f5e', { n: 175, spd: 21, hue: false, c: '#f43f5e', thick: 3.6 }),
    v('ultra_vortex', 'Ultra Rainbow Warp', 'Max Chaos', 'warp', '#a855f7', { n: 220, spd: 26, hue: true, thick: 4.5 })
  ];

  let modeObj = MODES.find(m => m.id === localStorage.getItem(KEY)) || MODES[0];
  let filterLevel = 'All', searchTerm = '';

  const canvas = document.createElement('canvas');
  canvas.id = 'drag0n-bg-canvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;opacity:0.92;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let W = 0, H = 0, t = 0;
  const mouse = { x: -9999, y: -9999, active: false };
  let items = [], ripples = [], sparks = [], cols = [];

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; initMode(); }

  function initMode() {
    items = []; ripples = []; sparks = []; cols = [];
    const { engine, cfg } = modeObj;
    if (engine === 'drift' || engine === 'orbs') {
      for (let i = 0; i < (cfg.n || 48); i++) {
        items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * (cfg.s || 0.4), vy: (Math.random() - 0.5) * (cfg.s || 0.4), r: 1 + Math.random() * (cfg.r || 2.2), ph: Math.random() * Math.PI * 2 });
      }
    } else if (engine === 'rain') {
      for (let i = 0; i < (cfg.n || 70); i++) {
        items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.6, vy: cfg.vy * (0.65 + Math.random() * 0.7), r: cfg.r * (0.65 + Math.random() * 0.6), ph: Math.random() * 6.28 });
      }
    } else if (engine === 'network') {
      const n = Math.min(cfg.n || 60, Math.floor((W * H) / 14500));
      for (let i = 0; i < n; i++) items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * cfg.spd, vy: (Math.random() - 0.5) * cfg.spd });
    } else if (engine === 'glyphs') {
      const cnt = Math.floor(W / (cfg.step || 18));
      for (let i = 0; i < cnt; i++) cols.push(Math.random() * H);
    } else if (engine === 'swirl') {
      for (let i = 0; i < (cfg.n || 120); i++) items.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, hue: Math.random() * 360, r: 1.4 + Math.random() * 2.5 });
    } else if (engine === 'warp') {
      for (let i = 0; i < (cfg.n || 150); i++) items.push({ x: (Math.random() - 0.5) * W * 1.4, y: (Math.random() - 0.5) * H * 1.4, z: Math.random() * W, hue: Math.random() * 360 });
    }
  }

  function addBurst(x, y, n) {
    const cfg = modeObj.cfg;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1.8 + Math.random() * 5.8;
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, hue: Math.random() * 360, c: cfg.c });
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
    if (modeObj.engine === 'rings' && Math.random() < 0.25) ripples.push({ x: e.clientX, y: e.clientY, r: 4, a: 0.45 });
    if (modeObj.engine === 'fireworks') addBurst(e.clientX, e.clientY, modeObj.cfg.trailN || 3);
  });
  window.addEventListener('pointerdown', e => {
    if (e.target.closest?.('#drag0n-bg-ui')) return;
    if (modeObj.engine === 'rings') ripples.push({ x: e.clientX, y: e.clientY, r: 8, a: 0.82 });
    if (modeObj.engine === 'fireworks') addBurst(e.clientX, e.clientY, modeObj.cfg.burst || 24);
    if (modeObj.engine === 'swirl') items.forEach(p => { const dx = p.x - e.clientX, dy = p.y - e.clientY, d = Math.hypot(dx, dy) || 1; if (d < 280) { p.vx += (dx / d) * 7; p.vy += (dy / d) * 7; } });
  });

  function draw() {
    requestAnimationFrame(draw);
    if (document.hidden) return;
    t += 0.016;
    const { engine, cfg } = modeObj;

    if (engine === 'glyphs' || engine === 'warp' || (engine === 'swirl' && cfg.trail)) {
      ctx.fillStyle = engine === 'warp' ? 'rgba(6,8,18,0.28)' : 'rgba(6,10,18,0.16)';
      ctx.fillRect(0, 0, W, H);
    } else if (engine === 'fireworks') {
      ctx.fillStyle = 'rgba(10,12,22,0.2)'; ctx.fillRect(0, 0, W, H);
    } else {
      ctx.clearRect(0, 0, W, H);
    }

    if (engine === 'drift') {
      const [cr, cg, cb] = cfg.c;
      items.forEach(p => {
        if (mouse.active) { const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy); if (d < 115 && d > 1) { p.x += (dx / d) * cfg.push; p.y += (dy / d) * cfg.push; } }
        p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${cfg.a * (0.6 + 0.4 * Math.sin(t * 1.4 + p.ph))})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      });
    } else if (engine === 'aurora') {
      const mx = mouse.active ? (mouse.x / W - 0.5) * 165 : 0, my = mouse.active ? (mouse.y / H - 0.5) * 95 : 0;
      const g = ctx.createRadialGradient(W * 0.35 + mx + Math.sin(t * cfg.speed) * 95, H * 0.38 + my, 40, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
      g.addColorStop(0, cfg.c1); g.addColorStop(0.5, cfg.c2); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const g2 = ctx.createRadialGradient(W * 0.72 - mx, H * 0.68 - my + Math.cos(t * cfg.speed * 0.85) * 80, 30, W * 0.65, H * 0.65, Math.max(W, H) * 0.56);
      g2.addColorStop(0, cfg.c3); g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
    } else if (engine === 'rain') {
      const breeze = mouse.active ? (mouse.x / W - 0.5) * cfg.breeze : 0;
      ctx.fillStyle = cfg.c; ctx.strokeStyle = cfg.c;
      items.forEach(p => {
        p.x = (p.x + p.vx + breeze + W) % W; p.y += p.vy;
        if (p.y > H + 12) { p.y = -12; p.x = Math.random() * W; }
        if (cfg.shape === 'line') { ctx.lineWidth = p.r; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - breeze * 2.5, p.y - p.vy * 2.4); ctx.stroke(); }
        else if (cfg.shape === 'petal') { ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r, p.r * 0.5, t + p.ph, 0, 6.283); ctx.fill(); }
        else if (cfg.shape === 'square') { ctx.fillRect(p.x, p.y, p.r, p.r); }
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
      });
    } else if (engine === 'network') {
      items.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.fillStyle = `rgba(${cfg.c},0.78)`; ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 6.283); ctx.fill();
      });
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const d = Math.hypot(items[i].x - items[j].x, items[i].y - items[j].y);
          if (d < cfg.dist) { ctx.strokeStyle = `rgba(${cfg.c},${(1 - d / cfg.dist) * 0.28})`; ctx.beginPath(); ctx.moveTo(items[i].x, items[i].y); ctx.lineTo(items[j].x, items[j].y); ctx.stroke(); }
        }
        if (mouse.active) {
          const dm = Math.hypot(items[i].x - mouse.x, items[i].y - mouse.y);
          if (dm < cfg.mdist) { ctx.strokeStyle = `rgba(${cfg.mc},${(1 - dm / cfg.mdist) * 0.6})`; ctx.beginPath(); ctx.moveTo(items[i].x, items[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        }
      }
    } else if (engine === 'orbs') {
      items.forEach(p => {
        p.vx += (Math.random() - 0.5) * 0.08; p.vy += (Math.random() - 0.5) * 0.08;
        if (mouse.active) { const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy); if (d < 240 && d > 10) { p.vx += (dx / d) * cfg.pull; p.vy += (dy / d) * cfg.pull; } }
        p.vx *= 0.96; p.vy *= 0.96; p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        ctx.fillStyle = `rgba(${cfg.c},${0.32 + 0.52 * (0.5 + 0.5 * Math.sin(t * 2.5 + p.ph))})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      });
    } else if (engine === 'rings') {
      if (Math.random() < cfg.rate) ripples.push({ x: Math.random() * W, y: Math.random() * H, r: 4, a: 0.38 });
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]; rp.r += cfg.grow; rp.a -= 0.0085;
        if (rp.a <= 0) { ripples.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(${cfg.c},${rp.a})`; ctx.lineWidth = cfg.width;
        ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, 6.283); ctx.stroke();
      }
    } else if (engine === 'glyphs') {
      ctx.font = '15px monospace';
      for (let i = 0; i < cols.length; i++) {
        const x = i * cfg.step, y = cols[i];
        const near = mouse.active && Math.hypot(x - mouse.x, y - mouse.y) < 125;
        ctx.fillStyle = near ? cfg.hc : cfg.c;
        ctx.fillText(cfg.chars[Math.floor(Math.random() * cfg.chars.length)], x, y);
        cols[i] = y > H + 20 && Math.random() > 0.94 ? 0 : y + (near ? cfg.spd * 1.5 : cfg.spd);
      }
    } else if (engine === 'waves') {
      const mx = mouse.active ? (mouse.y / H - 0.5) * 90 : 0;
      for (let l = 0; l < cfg.lines; l++) {
        ctx.strokeStyle = `rgba(${cfg.c},${0.16 + (l / cfg.lines) * 0.36})`;
        ctx.lineWidth = 2; ctx.beginPath();
        for (let x = 0; x <= W; x += 24) {
          const y = H * 0.5 + mx + (l - cfg.lines / 2) * 26 + Math.sin(x * 0.008 + t * cfg.spd + l * 0.65) * cfg.amp;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (engine === 'grid') {
      const horizon = H * (mouse.active ? 0.32 + (mouse.y / H) * 0.18 : 0.42);
      const off = (t * cfg.spd * 20) % 40;
      ctx.strokeStyle = `rgba(${cfg.c},0.42)`; ctx.lineWidth = 1.4;
      for (let y = horizon; y < H; y += 28) {
        const yy = y + (off * (y - horizon)) / H;
        ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
      }
      const cx = mouse.active ? mouse.x : W / 2;
      for (let x = -W; x <= W * 2; x += 90) {
        ctx.beginPath(); ctx.moveTo(cx, horizon); ctx.lineTo(x, H); ctx.stroke();
      }
    } else if (engine === 'swirl') {
      const cx = mouse.active ? mouse.x : W / 2, cy = mouse.active ? mouse.y : H / 2;
      items.forEach(p => {
        const dx = cx - p.x, dy = cy - p.y, d = Math.hypot(dx, dy) + 18;
        p.vx += (dx / d) * cfg.pull - (dy / d) * cfg.spin;
        p.vy += (dy / d) * cfg.pull + (dx / d) * cfg.spin;
        p.vx *= 0.97; p.vy *= 0.97; p.x += p.vx; p.y += p.vy;
        p.hue = (p.hue + 1.4) % 360;
        ctx.fillStyle = cfg.hue ? `hsl(${p.hue},90%,66%)` : cfg.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      });
    } else if (engine === 'fireworks') {
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.vy += cfg.grav; s.life -= 0.022;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = cfg.hue ? `hsla(${s.hue},95%,64%,${s.life})` : s.c;
        ctx.globalAlpha = s.life;
        ctx.beginPath(); ctx.arc(s.x, s.y, 2.2 + s.life * 2.6, 0, 6.283); ctx.fill();
        ctx.globalAlpha = 1;
      }
    } else if (engine === 'warp') {
      const cx = mouse.active ? mouse.x : W / 2, cy = mouse.active ? mouse.y : H / 2;
      items.forEach(s => {
        s.z -= cfg.spd;
        if (s.z <= 2) { s.x = (Math.random() - 0.5) * W * 1.4; s.y = (Math.random() - 0.5) * H * 1.4; s.z = W; }
        const k = 280 / s.z, k2 = 280 / (s.z + 24);
        s.hue = (s.hue + 2.5) % 360;
        ctx.strokeStyle = cfg.hue ? `hsl(${s.hue},95%,68%)` : cfg.c;
        ctx.lineWidth = Math.min(cfg.thick, (1 - s.z / W) * cfg.thick);
        ctx.beginPath(); ctx.moveTo(s.x * k2 + cx, s.y * k2 + cy); ctx.lineTo(s.x * k + cx, s.y * k + cy); ctx.stroke();
      });
    }
  }

  // Floating Alt BG Picker UI (100 Modes + Search + Level Filters + Random)
  const ui = document.createElement('div');
  ui.id = 'drag0n-bg-ui';
  ui.style.cssText = 'position:fixed;bottom:16px;left:16px;z-index:9990;font-family:Outfit,sans-serif;';
  ui.innerHTML = `
    <div id="drag0n-bg-panel" style="display:none;margin-bottom:8px;width:300px;max-height:430px;overflow:hidden;flex-direction:column;background:rgba(10,16,30,0.95);backdrop-filter:blur(14px);border:1.5px solid rgba(56,189,248,0.48);border-radius:16px;padding:10px;box-shadow:0 16px 40px rgba(0,0,0,0.52);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:0 2px 6px;">
        <span style="font-size:0.74rem;font-weight:900;color:#38bdf8;letter-spacing:0.06em;">100 BACKGROUNDS</span>
        <button type="button" id="drag0n-bg-rand" style="padding:3px 9px;border-radius:999px;border:1px solid #fbbf24;background:rgba(251,191,36,0.16);color:#fbbf24;font-size:0.7rem;font-weight:800;cursor:pointer;">🎲 Random</button>
      </div>
      <input id="drag0n-bg-search" type="text" placeholder="Search 100 backgrounds..." style="width:100%;margin:0 0 6px;padding:6px 10px;font-size:0.78rem;border-radius:9px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);color:#fff;">
      <div id="drag0n-bg-filters" style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;"></div>
      <div id="drag0n-bg-list" style="display:flex;flex-direction:column;gap:4px;overflow-y:auto;max-height:290px;padding-right:2px;"></div>
    </div>
    <button type="button" id="drag0n-bg-btn" style="padding:8px 14px;border-radius:999px;border:1.5px solid rgba(56,189,248,0.5);background:rgba(12,18,34,0.86);backdrop-filter:blur(10px);color:#f8fafc;font-weight:800;font-size:0.78rem;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,0.38);">🎨 Alt BG: <span id="drag0n-bg-label">Starlight Mist</span></button>
  `;
  document.body.appendChild(ui);

  const panel = ui.querySelector('#drag0n-bg-panel');
  const list = ui.querySelector('#drag0n-bg-list');
  const filters = ui.querySelector('#drag0n-bg-filters');
  const label = ui.querySelector('#drag0n-bg-label');
  const search = ui.querySelector('#drag0n-bg-search');

  function selectBg(id) {
    const found = MODES.find(m => m.id === id); if (!found) return;
    modeObj = found;
    localStorage.setItem(KEY, found.id);
    initMode();
    renderList();
  }

  function renderFilters() {
    const lvls = ['All', 'Modest', 'Balanced', 'Lively', 'Interactive', 'Distracting', 'Max Chaos'];
    filters.innerHTML = lvls.map(lv => `
      <button type="button" data-lv="${lv}" style="padding:2px 7px;border-radius:999px;border:1px solid ${filterLevel === lv ? (LEVEL_COLORS[lv] || '#38bdf8') : 'rgba(255,255,255,0.14)'};background:${filterLevel === lv ? 'rgba(56,189,248,0.2)' : 'transparent'};color:${filterLevel === lv ? '#fff' : '#94a3b8'};font-size:0.64rem;font-weight:800;cursor:pointer;">${lv}</button>
    `).join('');
    filters.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { filterLevel = b.dataset.lv; renderFilters(); renderList(); }));
  }

  function renderList() {
    label.textContent = modeObj.name;
    const q = searchTerm.toLowerCase();
    const shown = MODES.filter(m => (filterLevel === 'All' || m.level === filterLevel) && (!q || m.name.toLowerCase().includes(q) || m.level.toLowerCase().includes(q)));
    list.innerHTML = shown.map(m => {
      const idx = MODES.indexOf(m) + 1;
      const active = m.id === modeObj.id;
      return `<button type="button" data-bg="${m.id}" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:6px 9px;border-radius:9px;border:1px solid ${active ? m.color : 'rgba(255,255,255,0.08)'};background:${active ? 'rgba(56,189,248,0.18)' : 'rgba(255,255,255,0.03)'};color:#f8fafc;font-size:0.75rem;font-weight:700;cursor:pointer;text-align:left;">
        <span style="display:flex;align-items:center;gap:6px;"><span style="width:8px;height:8px;border-radius:50%;background:${m.color};flex-shrink:0;"></span>${idx}. ${m.name}</span>
        <span style="font-size:0.62rem;font-weight:800;color:${LEVEL_COLORS[m.level] || m.color};">${m.level}</span>
      </button>`;
    }).join('') || '<div style="text-align:center;color:#94a3b8;font-size:0.76rem;padding:10px;">No matches.</div>';
    list.querySelectorAll('[data-bg]').forEach(b => b.addEventListener('click', () => selectBg(b.dataset.bg)));
  }

  ui.querySelector('#drag0n-bg-btn').addEventListener('click', () => {
    panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
  });
  ui.querySelector('#drag0n-bg-rand').addEventListener('click', () => {
    selectBg(MODES[Math.floor(Math.random() * MODES.length)].id);
  });
  search.addEventListener('input', e => { searchTerm = e.target.value; renderList(); });

  window.setDrag0nBg = selectBg;
  window.DRAG0N_BG_COUNT = MODES.length;
  renderFilters();
  renderList();
  resize();
  draw();
})();
