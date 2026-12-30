/* SAIL FORTH — 5 Ocean Biomes, Animated 3D Sea, Islands, Ports & Weather */
(function() {
  const BIOMES = [
    {
      id: 'emerald', name: 'Emerald Archipelago', mult: 1.0, cost: 0,
      sky: 0x5cc9f5, fog: 0x7fd8f7, fogNear: 80, fogFar: 290,
      water: 0x0ea5e9, waterDeep: 0x0284c7, foam: 0xe0f2fe,
      islandTop: 0x4ade80, islandSide: 0xd6b078, waveAmp: 0.42,
      windKnots: 14, gust: 0.8, weather: 'sunny',
      desc: 'Bright turquoise coves, palm islands, gentle breezes & rookie pirates.',
      color: '#34d399', icon: '🏝️', enemyCount: 4, towerCount: 0, boss: null
    },
    {
      id: 'shallows', name: 'Shattered Shallows', mult: 1.25, cost: 180,
      sky: 0x38bdf8, fog: 0x67e8f9, fogNear: 70, fogFar: 265,
      water: 0x0891b2, waterDeep: 0x155e75, foam: 0xcffafe,
      islandTop: 0xfb7185, islandSide: 0xfde68a, waveAmp: 0.56,
      windKnots: 16, gust: 1.0, weather: 'sunny',
      desc: 'Jagged coral pillars, narrow lanes, fortified mortar towers & fast skiffs.',
      color: '#f472b6', icon: '🪸', enemyCount: 5, towerCount: 2, boss: null
    },
    {
      id: 'frost', name: 'Frostbite Drift', mult: 1.5, cost: 350,
      sky: 0x93c5fd, fog: 0xdbeafe, fogNear: 60, fogFar: 235,
      water: 0x1d4ed8, waterDeep: 0x1e3a8a, foam: 0xf8fafc,
      islandTop: 0xf1f5f9, islandSide: 0x7dd3fc, waveAmp: 0.68,
      windKnots: 19, gust: 1.35, weather: 'snow',
      desc: 'Drifting icebergs, crisp snowfall, fierce gusts & armored raiders.',
      color: '#60a5fa', icon: '🧊', enemyCount: 6, towerCount: 2, boss: null
    },
    {
      id: 'storm', name: 'Stormglass Reach', mult: 2.0, cost: 600,
      sky: 0x1e293b, fog: 0x334155, fogNear: 45, fogFar: 195,
      water: 0x0f172a, waterDeep: 0x1e1b4b, foam: 0x94a3b8,
      islandTop: 0x475569, islandSide: 0x334155, waveAmp: 1.05,
      windKnots: 22, gust: 1.6, weather: 'rain',
      desc: 'Towering swells, torrential rain, lightning flashes & pirate armadas.',
      color: '#a855f7', icon: '⛈️', enemyCount: 7, towerCount: 3, boss: null
    },
    {
      id: 'deepwake', name: 'The Deepwake', mult: 2.5, cost: 950,
      sky: 0x0f1028, fog: 0x1e1b4b, fogNear: 50, fogFar: 210,
      water: 0x0e7490, waterDeep: 0x312e81, foam: 0x2dd4bf,
      islandTop: 0x2dd4bf, islandSide: 0x312e81, waveAmp: 0.85,
      windKnots: 17, gust: 1.25, weather: 'biolum',
      desc: 'Bioluminescent twilight sea guarded by the Reef Kraken & Abyssal Serpent.',
      color: '#2dd4bf', icon: '🦑', enemyCount: 5, towerCount: 2, boss: 'kraken'
    }
  ];

  const getBiome = id => BIOMES.find(b => b.id === id) || BIOMES[0];

  function createOcean(scene, biome) {
    const geo = new THREE.PlaneGeometry(440, 440, 56, 56);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({
      color: biome.water, roughness: 0.28, metalness: 0.12,
      flatShading: true, side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    scene.add(mesh);

    // Subtle secondary specular foam grid
    const basePos = geo.attributes.position.array.slice();
    return { mesh, geo, basePos, mat };
  }

  function animateOcean(ocean, t, amp) {
    const pos = ocean.geo.attributes.position;
    const base = ocean.basePos;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3], z = base[i * 3 + 2];
      pos.setY(i, SailPhysics.waveHeight(x, z, t, amp));
    }
    pos.needsUpdate = true;
    ocean.geo.computeVertexNormals();
  }

  function buildIslandMesh(radius, height, biome, hasLighthouse) {
    const g = new THREE.Group();
    // Sandy / icy base
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.82, radius * 1.12, height * 0.55, 7),
      new THREE.MeshStandardMaterial({ color: biome.islandSide, flatShading: true, roughness: 0.9 })
    );
    base.position.y = height * 0.15;
    g.add(base);

    // Top cap
    const top = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.62, radius * 0.84, height * 0.5, 7),
      new THREE.MeshStandardMaterial({ color: biome.islandTop, flatShading: true, roughness: 0.85 })
    );
    top.position.y = height * 0.58;
    g.add(top);

    // Foam ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(radius * 1.05, radius * 1.32, 16),
      new THREE.MeshBasicMaterial({ color: biome.foam, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.08;
    g.add(ring);

    if (hasLighthouse) {
      const tower = new THREE.Mesh(
        new THREE.CylinderGeometry(1.1, 1.8, 9, 8),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, flatShading: true })
      );
      tower.position.set(0, height * 0.82 + 4.5, 0);
      g.add(tower);

      const stripe = new THREE.Mesh(
        new THREE.CylinderGeometry(1.32, 1.56, 2.4, 8),
        new THREE.MeshStandardMaterial({ color: 0xef4444, flatShading: true })
      );
      stripe.position.set(0, height * 0.82 + 4.8, 0);
      g.add(stripe);

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(1.25, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xfde047 })
      );
      beacon.position.set(0, height * 0.82 + 9.6, 0);
      g.add(beacon);

      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(1.5, 2.2, 8),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, flatShading: true })
      );
      roof.position.set(0, height * 0.82 + 11.1, 0);
      g.add(roof);

      // Dock pier
      const dock = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 0.7, 9),
        new THREE.MeshStandardMaterial({ color: 0x92400e, flatShading: true })
      );
      dock.position.set(0, 0.65, radius * 1.15);
      g.add(dock);

      // Dock zone halo
      const halo = new THREE.Mesh(
        new THREE.RingGeometry(radius + 6, radius + 7.2, 28),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
      );
      halo.rotation.x = -Math.PI / 2; halo.position.y = 0.25;
      g.add(halo);
    } else if (biome.id === 'frost') {
      const spire = new THREE.Mesh(
        new THREE.ConeGeometry(radius * 0.45, height * 1.4, 5),
        new THREE.MeshStandardMaterial({ color: 0xe0f2fe, flatShading: true })
      );
      spire.position.set(0, height * 1.25, 0);
      g.add(spire);
    } else if (biome.id === 'deepwake') {
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(radius * 0.35, 0),
        new THREE.MeshBasicMaterial({ color: 0x2dd4bf, wireframe: false })
      );
      crystal.position.set(0, height * 1.35, 0);
      g.add(crystal);
    } else {
      // Stylized trees
      const treeCount = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < treeCount; i++) {
        const ang = (i / treeCount) * Math.PI * 2 + Math.random();
        const dist = radius * 0.28;
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.42, 3.6, 5),
          new THREE.MeshStandardMaterial({ color: 0x78350f, flatShading: true })
        );
        trunk.position.set(Math.cos(ang) * dist, height * 0.8 + 1.8, Math.sin(ang) * dist);
        g.add(trunk);
        const foliage = new THREE.Mesh(
          new THREE.ConeGeometry(1.9, 3.2, 6),
          new THREE.MeshStandardMaterial({ color: biome.id === 'shallows' ? 0xfb7185 : 0x16a34a, flatShading: true })
        );
        foliage.position.set(Math.cos(ang) * dist, height * 0.8 + 4.3, Math.sin(ang) * dist);
        g.add(foliage);
      }
    }
    return g;
  }

  function populateBiome(scene, biome) {
    const islands = [];
    const group = new THREE.Group();

    // Central Lighthouse Port safe hub (slightly offset behind player spawn)
    const port = { x: 0, z: -26, radius: 11, isPort: true };
    const portMesh = buildIslandMesh(port.radius, 5.2, biome, true);
    portMesh.position.set(port.x, -0.3, port.z);
    group.add(portMesh);
    islands.push(port);

    // Procedural ring of biome islands
    const count = 13;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const dist = 58 + Math.random() * 98;
      const x = Math.cos(ang) * dist, z = Math.sin(ang) * dist;
      const r = 6.5 + Math.random() * 8.5;
      const h = 4 + Math.random() * 8;
      const mesh = buildIslandMesh(r, h, biome, false);
      mesh.position.set(x, -0.3, z);
      group.add(mesh);
      islands.push({ x, z, radius: r, isPort: false });
    }

    // Weather particles (rain / snow / biolum spores)
    let weather = null;
    if (biome.weather !== 'sunny') {
      const pCount = biome.weather === 'rain' ? 420 : 260;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 160;
        pPos[i * 3 + 1] = Math.random() * 55;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 160;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pColor = biome.weather === 'snow' ? 0xffffff : biome.weather === 'rain' ? 0x93c5fd : 0x5eead4;
      const pMat = new THREE.PointsMaterial({ color: pColor, size: biome.weather === 'rain' ? 0.55 : 0.9, transparent: true, opacity: 0.78 });
      weather = new THREE.Points(pGeo, pMat);
      weather.userData.type = biome.weather;
      group.add(weather);
    }

    scene.add(group);
    return { group, islands, port, weather };
  }

  function updateWeather(weather, focusX, focusZ, dt, t) {
    if (!weather) return;
    const pos = weather.geometry.attributes.position;
    const type = weather.userData.type;
    const fallSpeed = type === 'rain' ? 38 : type === 'snow' ? 6.5 : -1.8;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) - fallSpeed * dt;
      if (type === 'rain' && y < 0) y = 48;
      if (type === 'snow' && y < 0) y = 42;
      if (type === 'biolum') {
        y = 1 + ((y + Math.sin(t + i) * 0.4) % 18);
      }
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    weather.position.set(focusX, 0, focusZ);
  }

  window.SailWorld = { BIOMES, getBiome, createOcean, animateOcean, populateBiome, updateWeather };
})();
