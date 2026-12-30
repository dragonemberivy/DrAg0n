/* SAIL FORTH — Wind, Sail Trim, Buoyancy & Collision Physics */
(function() {
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const normAngle = a => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

  function waveHeight(x, z, t, amp = 0.45) {
    return (
      Math.sin(x * 0.08 + t * 1.45) * 0.55 +
      Math.cos(z * 0.095 + t * 1.15) * 0.45 +
      Math.sin((x + z) * 0.055 + t * 1.9) * 0.3
    ) * amp;
  }

  function createWind(baseKnots = 14) {
    return {
      angle: 0.45,
      targetAngle: 0.45,
      knots: baseKnots,
      baseKnots,
      shiftTimer: 16
    };
  }

  function updateWind(wind, dt, gustFactor = 1) {
    wind.shiftTimer -= dt;
    if (wind.shiftTimer <= 0) {
      wind.shiftTimer = 14 + Math.random() * 14;
      wind.targetAngle = wind.angle + (Math.random() - 0.5) * 1.4;
      wind.knots = clamp(wind.baseKnots + (Math.random() - 0.45) * 7 * gustFactor, 7, 28);
    }
    const diff = normAngle(wind.targetAngle - wind.angle);
    wind.angle = normAngle(wind.angle + diff * dt * 0.18);
  }

  function optimalSailAngle(heading, windAngle) {
    const relWind = normAngle(windAngle - heading);
    return clamp(relWind * 0.55, -1.1, 1.1);
  }

  function computeSailEfficiency(heading, sailTrim, windAngle) {
    const opt = optimalSailAngle(heading, windAngle);
    const windAlign = Math.cos(normAngle(windAngle - heading));
    // Sailing directly into wind reduces raw potential, broad reach / downwind excels
    const pointOfSail = windAlign < -0.78 ? 0.25 : 0.68 + 0.32 * ((windAlign + 1) / 2);
    const trimError = Math.abs(normAngle(sailTrim - opt));
    const trimScore = clamp(1 - trimError / 1.15, 0.15, 1);
    const efficiency = clamp(pointOfSail * trimScore, 0.12, 1.15);
    const inGreenZone = trimError < 0.28 && windAlign >= -0.75;
    return { efficiency, inGreenZone, opt, trimError, headwind: windAlign < -0.78 };
  }

  function stepShipPhysics(ship, input, wind, dt, islands, bounds = 185) {
    const turnInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    const throttleInput = (input.up ? 1 : 0) - (input.down ? 1 : 0);

    // Sail throttle (0 = furled, 1 = full canvas)
    if (throttleInput !== 0) ship.sail = clamp(ship.sail + throttleInput * dt * 1.25, 0, 1);

    // Sail trim (manual or Auto-Sail)
    if (input.autoSail) {
      const opt = optimalSailAngle(ship.heading, wind.angle);
      ship.sailTrim += normAngle(opt - ship.sailTrim) * Math.min(1, dt * 4.5);
    } else {
      const trimInput = (input.trimLeft ? 1 : 0) - (input.trimRight ? 1 : 0);
      if (trimInput !== 0) ship.sailTrim = clamp(ship.sailTrim + trimInput * dt * 2.1, -1.15, 1.15);
    }

    // Steering scales slightly with motion, stays responsive when rowing
    const turnMult = ship.turnRate * (0.68 + ship.sail * 0.42);
    ship.heading = normAngle(ship.heading + turnInput * turnMult * dt);

    const sailInfo = computeSailEfficiency(ship.heading, ship.sailTrim, wind.angle);
    ship.inGreenZone = sailInfo.inGreenZone && ship.sail > 0.25;
    ship.headwind = sailInfo.headwind;
    ship.sailEff = sailInfo.efficiency;

    const windSpeedFactor = 0.65 + (wind.knots / 18) * 0.55;
    const boost = ship.inGreenZone ? 1.28 : 1.0;
    const rowThrust = input.row ? 5.8 : (input.down && ship.sail < 0.08 ? -4.2 : 0);
    const targetSpeed = ship.sail * ship.maxSpeed * windSpeedFactor * sailInfo.efficiency * boost + rowThrust;

    ship.speed += (targetSpeed - ship.speed) * Math.min(1, dt * 2.6);
    ship.x += Math.sin(ship.heading) * ship.speed * dt;
    ship.z += Math.cos(ship.heading) * ship.speed * dt;

    // Soft world edge pushback
    const dist = Math.hypot(ship.x, ship.z);
    if (dist > bounds) {
      const nx = ship.x / dist, nz = ship.z / dist;
      ship.x = nx * bounds; ship.z = nz * bounds;
      ship.speed *= 0.6;
    }

    // Island circle collisions
    let collided = false;
    for (let i = 0; i < islands.length; i++) {
      const isl = islands[i];
      const dx = ship.x - isl.x, dz = ship.z - isl.z;
      const d = Math.hypot(dx, dz), minD = isl.radius + (ship.radius || 2.1);
      if (d < minD && d > 0.001) {
        const nx = dx / d, nz = dz / d;
        ship.x = isl.x + nx * minD;
        ship.z = isl.z + nz * minD;
        ship.speed *= 0.35;
        collided = true;
      }
    }
    return { collided, sailInfo };
  }

  window.SailPhysics = {
    clamp, normAngle, waveHeight, createWind, updateWind,
    optimalSailAngle, computeSailEfficiency, stepShipPhysics
  };
})();
