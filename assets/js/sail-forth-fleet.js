/* SAIL FORTH — Ship Classes, 3D Builder, Fleet Persistence & AI Orders */
(function() {
  const SAVE_KEY = 'drag0n_sailforth_save';
  const SHIP_CLASSES = {
    sloop: {
      id: 'sloop', name: 'Sloop', role: 'Nimble Scout', cost: 0,
      hp: 100, speed: 17, turn: 1.85, cannons: 1, dmg: 18, reload: 1.15,
      scale: 1.0, masts: 1, radius: 2.1, hull: 0x92400e, sail: 0xf8fafc,
      weapon: 'cannon', desc: 'Agile starter craft with crisp handling & swivel cannons.'
    },
    skiff: {
      id: 'skiff', name: 'Skiff', role: 'Fast Flanker', cost: 150,
      hp: 95, speed: 22.5, turn: 2.25, cannons: 2, dmg: 12, reload: 0.65,
      scale: 0.92, masts: 1, radius: 1.9, hull: 0x0f766e, sail: 0xfef08a,
      weapon: 'rapid', desc: 'Blazing twin rapid-fire skirmisher built for hit-and-run.'
    },
    brig: {
      id: 'brig', name: 'Brig', role: 'Broadside Fighter', cost: 350,
      hp: 190, speed: 15.5, turn: 1.45, cannons: 2, dmg: 26, reload: 1.35,
      scale: 1.28, masts: 2, radius: 2.8, hull: 0x7c2d12, sail: 0x38bdf8,
      weapon: 'cannon', desc: 'Two-masted warship delivering thunderous dual broadsides.'
    },
    mortar: {
      id: 'mortar', name: 'Mortar Barge', role: 'Long-Range Siege', cost: 600,
      hp: 250, speed: 12.2, turn: 1.18, cannons: 1, dmg: 52, reload: 2.1,
      scale: 1.38, masts: 1, radius: 3.1, hull: 0x374151, sail: 0xfb923c,
      weapon: 'mortar', desc: 'Armored artillery barge firing explosive high-arc shells.'
    },
    galleon: {
      id: 'galleon', name: 'Galleon', role: 'Flagship Dreadnought', cost: 1200,
      hp: 380, speed: 13.8, turn: 1.12, cannons: 4, dmg: 32, reload: 1.4,
      scale: 1.65, masts: 3, radius: 3.6, hull: 0x451a03, sail: 0xf472b6,
      weapon: 'sunlance', desc: 'Massive flagship with 4 heavy cannons + Sun Lance beam!'
    }
  };

  const PAINT_COLORS = [
    { name: 'Timber', hex: '#92400e', num: 0x92400e },
    { name: 'Crimson', hex: '#b91c1c', num: 0xb91c1c },
    { name: 'Seafoam', hex: '#0f766e', num: 0x0f766e },
    { name: 'Royal', hex: '#1d4ed8', num: 0x1d4ed8 },
    { name: 'Obsidian', hex: '#1f2937', num: 0x1f2937 },
    { name: 'Gold', hex: '#a16207', num: 0xa16207 }
  ];

  const SAIL_COLORS = [
    { name: 'Ivory', hex: '#f8fafc', num: 0xf8fafc },
    { name: 'Sunset', hex: '#fb923c', num: 0xfb923c },
    { name: 'Aqua', hex: '#38bdf8', num: 0x38bdf8 },
    { name: 'Rose', hex: '#f472b6', num: 0xf472b6 },
    { name: 'Emerald', hex: '#34d399', num: 0x34d399 },
    { name: 'Pirate', hex: '#18181b', num: 0x18181b }
  ];

  function defaultSave() {
    return {
      owned: ['sloop'],
      active: ['sloop'],
      flagshipName: 'Wavebreaker',
      hullColor: null,
      sailColor: null,
      unlockedBiomes: ['emerald'],
      upgrades: { hull: 0, sails: 0, reload: 0, damage: 0 },
      salvage: 20,
      tutorialDone: false,
      kills: 0,
      fishCaught: 0
    };
  }

  function loadSave() {
    try { return Object.assign(defaultSave(), JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); }
    catch { return defaultSave(); }
  }

  function writeSave(save) {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {}
  }

  function getShipStats(classId, save, isEnemy = false) {
    const base = SHIP_CLASSES[classId] || SHIP_CLASSES.sloop;
    const up = isEnemy ? { hull: 0, sails: 0, reload: 0, damage: 0 } : (save.upgrades || {});
    return {
      ...base,
      maxHp: Math.round(base.hp * (1 + up.hull * 0.22)),
      maxSpeed: base.speed * (1 + up.sails * 0.12),
      turnRate: base.turn * (1 + up.sails * 0.06),
      reloadTime: Math.max(0.32, base.reload * (1 - up.reload * 0.11)),
      damage: Math.round(base.dmg * (1 + up.damage * 0.2))
    };
  }

  function buildShipMesh(classId, opts = {}) {
    const cls = SHIP_CLASSES[classId] || SHIP_CLASSES.sloop;
    const hullColor = opts.hullColor != null ? opts.hullColor : (opts.isEnemy ? 0x1f2937 : cls.hull);
    const sailColor = opts.sailColor != null ? opts.sailColor : (opts.isEnemy ? 0xef4444 : cls.sail);

    const root = new THREE.Group();
    const s = cls.scale;

    // Tapered hull
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(2.1 * s, 0.95 * s, 4.4 * s),
      new THREE.MeshStandardMaterial({ color: hullColor, flatShading: true, roughness: 0.78 })
    );
    hull.position.y = 0.45 * s;
    root.add(hull);

    // Bow prow wedge pointing +Z
    const bow = new THREE.Mesh(
      new THREE.ConeGeometry(1.48 * s, 2.2 * s, 4),
      new THREE.MeshStandardMaterial({ color: hullColor, flatShading: true, roughness: 0.78 })
    );
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.position.set(0, 0.45 * s, 2.85 * s);
    root.add(bow);

    // Deck
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(1.78 * s, 0.2 * s, 3.9 * s),
      new THREE.MeshStandardMaterial({ color: 0xd9a76a, flatShading: true })
    );
    deck.position.y = 0.95 * s;
    root.add(deck);

    // Stern cabin
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.65 * s, 0.9 * s, 1.25 * s),
      new THREE.MeshStandardMaterial({ color: opts.isEnemy ? 0x111827 : 0x78350f, flatShading: true })
    );
    cabin.position.set(0, 1.38 * s, -1.42 * s);
    root.add(cabin);

    // Masts + animated rotating sails
    const sailPivots = [];
    const sailMats = [];
    const mastZ = cls.masts === 1 ? [0.15] : cls.masts === 2 ? [-0.55, 1.0] : [-1.1, 0.2, 1.35];
    mastZ.forEach((mz, idx) => {
      const mh = (idx === 1 || cls.masts === 1 ? 4.4 : 3.5) * s;
      const mast = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11 * s, 0.16 * s, mh, 6),
        new THREE.MeshStandardMaterial({ color: 0x5c3415, flatShading: true })
      );
      mast.position.set(0, 0.9 * s + mh / 2, mz * s);
      root.add(mast);

      const pivot = new THREE.Group();
      pivot.position.set(0, 1.15 * s + mh * 0.5, mz * s);

      const sailMat = new THREE.MeshStandardMaterial({
        color: sailColor, side: THREE.DoubleSide, flatShading: true,
        emissive: 0x000000, emissiveIntensity: 0
      });
      const sailMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6 * s, mh * 0.68, 2, 2),
        sailMat
      );
      // Slight billow curve
      const sp = sailMesh.geometry.attributes.position;
      for (let i = 0; i < sp.count; i++) {
        if (Math.abs(sp.getX(i)) < 0.1) sp.setZ(i, 0.42 * s);
      }
      sailMesh.geometry.computeVertexNormals();
      pivot.add(sailMesh);

      const yard = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06 * s, 0.06 * s, 2.8 * s, 5),
        new THREE.MeshStandardMaterial({ color: 0x5c3415 })
      );
      yard.rotation.z = Math.PI / 2;
      yard.position.y = mh * 0.34;
      pivot.add(yard);

      root.add(pivot);
      sailPivots.push(pivot);
      sailMats.push(sailMat);

      if (idx === 0) {
        const flag = new THREE.Mesh(
          new THREE.PlaneGeometry(0.95 * s, 0.42 * s),
          new THREE.MeshBasicMaterial({ color: opts.isEnemy ? 0xef4444 : 0xfbbf24, side: THREE.DoubleSide })
        );
        flag.position.set(0.45 * s, 0.9 * s + mh + 0.1, mz * s);
        root.add(flag);
      }
    });

    // Side cannon barrels
    for (let i = 0; i < Math.min(2, cls.cannons); i++) {
      const cz = (i - 0.5) * 1.15 * s;
      [-1, 1].forEach(side => {
        const gun = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14 * s, 0.18 * s, 0.95 * s, 6),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
        );
        gun.rotation.z = Math.PI / 2;
        gun.position.set(side * 1.18 * s, 1.02 * s, cz);
        root.add(gun);
      });
    }

    // Wake foam trail behind stern
    const wake = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4 * s, 5.2 * s),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
    );
    wake.rotation.x = -Math.PI / 2;
    wake.position.set(0, 0.09, -4.3 * s);
    root.add(wake);

    // Floating world HP bar
    const hpBg = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2 * s, 0.34),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, side: THREE.DoubleSide })
    );
    hpBg.position.y = 6.2 * s;
    const hpFill = new THREE.Mesh(
      new THREE.PlaneGeometry(3.04 * s, 0.22),
      new THREE.MeshBasicMaterial({ color: opts.isEnemy ? 0xef4444 : 0x34d399, side: THREE.DoubleSide })
    );
    hpFill.position.z = 0.02;
    hpBg.add(hpFill);
    if (!opts.isPlayer) root.add(hpBg);

    root.userData = { sailPivots, sailMats, wake, hpBg, hpFill, maxBarW: 3.04 * s };
    return root;
  }

  function updateShipVisuals(ship, t, waveAmp) {
    if (!ship.mesh) return;
    const wy = SailPhysics.waveHeight(ship.x, ship.z, t, waveAmp);
    ship.mesh.position.set(ship.x, wy - 0.12, ship.z);
    ship.mesh.rotation.y = ship.heading;
    // Gentle pitch & roll on waves
    ship.mesh.rotation.x = Math.sin(t * 2.1 + ship.x * 0.15) * 0.045 * waveAmp + (ship.sinkTilt || 0);
    ship.mesh.rotation.z = Math.cos(t * 1.8 + ship.z * 0.15) * 0.06 * waveAmp + (ship.rollKick || 0);
    if (ship.rollKick) ship.rollKick *= 0.88;

    const { sailPivots, sailMats, wake, hpFill } = ship.mesh.userData;
    sailPivots.forEach(p => {
      p.rotation.y = ship.sailTrim * 0.85;
      p.scale.y = Math.max(0.22, ship.sail);
    });
    sailMats.forEach(m => {
      m.emissive.setHex(ship.inGreenZone ? 0x22c55e : 0x000000);
      m.emissiveIntensity = ship.inGreenZone ? 0.35 : 0;
    });
    if (wake) {
      wake.material.opacity = Math.min(0.58, Math.max(0, Math.abs(ship.speed) * 0.032));
      wake.scale.y = 0.5 + Math.min(1.6, Math.abs(ship.speed) * 0.08);
    }
    if (hpFill) {
      const ratio = Math.max(0, Math.min(1, ship.hp / ship.maxHp));
      hpFill.scale.x = Math.max(0.001, ratio);
      hpFill.position.x = -(1 - ratio) * 1.5 * (ship.clsScale || 1);
    }
  }

  window.SailFleet = {
    SHIP_CLASSES, PAINT_COLORS, SAIL_COLORS,
    loadSave, writeSave, defaultSave, getShipStats, buildShipMesh, updateShipVisuals
  };
})();
