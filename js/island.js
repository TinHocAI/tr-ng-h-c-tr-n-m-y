import * as THREE from 'three';

function createOrganicIslandShape(rx, rz, points = 28, seed = 1) {
  const shape = new THREE.Shape();
  for (let i = 0; i <= points; i++) {
    const idx = i % points;
    const angle = (idx / points) * Math.PI * 2;
    const wobble =
      1 +
      0.08 * Math.sin(angle * 3 + seed) +
      0.05 * Math.cos(angle * 5 - seed * 1.7) +
      0.03 * Math.sin(angle * 7 + 0.6);
    // Flatten slightly at bottom harbor and widen 16:9 horizontally
    const x = Math.cos(angle) * rx * wobble;
    const z = Math.sin(angle) * rz * wobble;
    if (i === 0) shape.moveTo(x, z);
    else shape.lineTo(x, z);
  }
  shape.closePath();
  return shape;
}

export function buildFloatingIsland(scene, textures) {
  const islandGroup = new THREE.Group();
  scene.add(islandGroup);

  const animated = {
    waterfalls: [],
    flagGeo: null,
    flagBasePos: null,
    fountainRings: [],
    floatingIslets: [],
    harborWater: null
  };

  // Materials
  const grassMat = new THREE.MeshStandardMaterial({
    color: 0x4cc964,
    roughness: 0.62,
    metalness: 0.04
  });

  const terraceGrassMat = new THREE.MeshStandardMaterial({
    color: 0x57d66d,
    roughness: 0.58,
    metalness: 0.04
  });

  const cliffRimMat = new THREE.MeshStandardMaterial({
    color: 0xd8c3a5,
    roughness: 0.72,
    flatShading: true
  });

  const underRockMat = new THREE.MeshStandardMaterial({
    color: 0x7c6f64,
    roughness: 0.84,
    flatShading: true
  });

  const deepRockMat = new THREE.MeshStandardMaterial({
    color: 0x574e4a,
    roughness: 0.88,
    flatShading: true
  });

  const wetPathMat = new THREE.MeshPhysicalMaterial({
    map: textures.wetStoneMap,
    bumpMap: textures.wetStoneBump,
    bumpScale: 0.05,
    color: 0xdbe7f3,
    roughness: 0.14,
    metalness: 0.12,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
    reflectivity: 0.95
  });

  const puddleMat = new THREE.MeshPhysicalMaterial({
    color: 0x9bd6ff,
    roughness: 0.03,
    metalness: 0.72,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    transparent: true,
    opacity: 0.86
  });

  const stoneTrimMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f1ea,
    roughness: 0.28,
    clearcoat: 0.55
  });

  // 1. Main grassy top plateau (16:9 wide floating campus)
  const mainShape = createOrganicIslandShape(59, 43, 36, 1.4);
  const topExtrude = new THREE.ExtrudeGeometry(mainShape, {
    depth: 3.4,
    bevelEnabled: true,
    bevelThickness: 0.9,
    bevelSize: 1.1,
    bevelSegments: 3
  });
  topExtrude.rotateX(Math.PI / 2);
  const mainDeck = new THREE.Mesh(topExtrude, grassMat);
  mainDeck.position.y = 0;
  mainDeck.receiveShadow = true;
  mainDeck.castShadow = true;
  islandGroup.add(mainDeck);

  // Cliff stone collar right under grass deck
  const collarGeo = new THREE.CylinderGeometry(57, 48, 6.5, 22, 2);
  collarGeo.scale(1.03, 1, 0.74);
  const collarPos = collarGeo.attributes.position;
  for (let i = 0; i < collarPos.count; i++) {
    const vx = collarPos.getX(i);
    const vy = collarPos.getY(i);
    const vz = collarPos.getZ(i);
    const n = 1 + 0.07 * Math.sin(vx * 0.16 + vz * 0.19) + 0.04 * Math.cos(vy * 0.8);
    collarPos.setXYZ(i, vx * n, vy, vz * n);
  }
  collarGeo.computeVertexNormals();
  const collarMesh = new THREE.Mesh(collarGeo, cliffRimMat);
  collarMesh.position.y = -5.6;
  collarMesh.castShadow = true;
  collarMesh.receiveShadow = true;
  islandGroup.add(collarMesh);

  // Faceted rocky floating underbelly cone tapering into sky abyss
  const underConeGeo = new THREE.ConeGeometry(48, 28, 18, 5);
  underConeGeo.scale(1.02, 1, 0.73);
  underConeGeo.rotateX(Math.PI);
  const uPos = underConeGeo.attributes.position;
  for (let i = 0; i < uPos.count; i++) {
    const vx = uPos.getX(i);
    const vy = uPos.getY(i);
    const vz = uPos.getZ(i);
    const jitter = 1 + 0.13 * Math.sin(vx * 0.22 + vy * 0.31) + 0.09 * Math.cos(vz * 0.25 - vy * 0.2);
    uPos.setXYZ(i, vx * jitter, vy + Math.sin(vx * 0.3) * 0.6, vz * jitter);
  }
  underConeGeo.computeVertexNormals();
  const underCone = new THREE.Mesh(underConeGeo, underRockMat);
  underCone.position.y = -21.5;
  underCone.castShadow = true;
  islandGroup.add(underCone);

  // Hanging crags & glowing sky crystals beneath the island
  const cragOffsets = [
    [-26, -15, -12, 9, 14],
    [28, -16, -8, 10, 15],
    [-18, -17, 16, 8, 13],
    [21, -16, 15, 9, 14],
    [0, -28, 2, 6, 11]
  ];
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.8,
    roughness: 0.1,
    transmission: 0.55,
    transparent: true,
    opacity: 0.9
  });

  for (const [cx, cy, cz, r, h] of cragOffsets) {
    const cragG = new THREE.ConeGeometry(r, h, 7);
    cragG.rotateX(Math.PI);
    const crag = new THREE.Mesh(cragG, deepRockMat);
    crag.position.set(cx, cy, cz);
    islandGroup.add(crag);

    const shard = new THREE.Mesh(new THREE.OctahedronGeometry(r * 0.32, 0), crystalMat);
    shard.scale.set(0.7, 1.9, 0.7);
    shard.position.set(cx * 0.95, cy - h * 0.45, cz * 0.95);
    islandGroup.add(shard);
  }

  // 2. Elevated Terraces (Top-Center Colosseum Terrace, Upper-Left Cyber Terrace, Upper-Right Museum Terrace)
  function addTerrace(x, z, rx, rz, height) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(rx, rx * 1.06, height, 24),
      stoneTrimMat
    );
    base.scale.set(1, 1, rz / rx);
    base.position.set(x, height / 2, z);
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    const lawn = new THREE.Mesh(
      new THREE.CylinderGeometry(rx * 0.96, rx * 0.96, 0.24, 24),
      terraceGrassMat
    );
    lawn.scale.set(1, 1, rz / rx);
    lawn.position.set(x, height + 0.06, z);
    lawn.receiveShadow = true;
    g.add(lawn);
    islandGroup.add(g);
  }

  // Top-Center Colosseum Grand Terrace
  addTerrace(0, -31.5, 16.5, 11.5, 2.6);
  // Upper-Left Cyber Robotics Terrace
  addTerrace(-33, -22, 13.5, 10.5, 1.5);
  // Upper-Right Museum Terrace
  addTerrace(30, -23, 14, 10.5, 1.5);

  // Grand Staircase leading up to Top-Center Colosseum
  for (let s = 0; s < 6; s++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 0.45, 1.3),
      wetPathMat
    );
    step.position.set(0, 0.22 + s * 0.43, -18.5 - s * 0.55);
    step.receiveShadow = true;
    step.castShadow = true;
    islandGroup.add(step);
  }

  // 3. Wet Glistening Stone Pathways Network
  function addWetPathSegment(x1, z1, x2, z2, width = 3.8, y = 0.08) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const geo = new THREE.BoxGeometry(width, 0.14, len + width * 0.35);
    const mesh = new THREE.Mesh(geo, wetPathMat);
    mesh.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);
    mesh.rotation.y = Math.atan2(dx, dz);
    mesh.receiveShadow = true;
    islandGroup.add(mesh);

    // White stone curb edges
    for (const side of [-1, 1]) {
      const curb = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.22, len + width * 0.2),
        stoneTrimMat
      );
      curb.position.set(side * (width / 2 + 0.08), 0.03, 0);
      mesh.add(curb);
    }
  }

  // Central Plaza wet stone disc
  const centralDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(11.5, 11.8, 0.18, 36),
    wetPathMat
  );
  centralDisc.position.set(0, 0.09, 3);
  centralDisc.receiveShadow = true;
  islandGroup.add(centralDisc);

  // Outer Ring Road & Radial Avenues to all 12 zones
  const roadLinks = [
    [0, 3, 0, -19, 4.6],       // Center -> Colosseum stairs
    [0, 3, 2, 27, 4.8],        // Center -> Waterfront Shop
    [0, 3, -17, -4, 3.6],      // Center -> Văn học & Nghệ thuật
    [-17, -4, -37, -2, 3.5],   // -> Tháp Toán học
    [-17, -4, -32, -20, 3.4],  // -> Tin học & AI
    [-17, -4, -30, 18, 3.5],   // -> Lý - Hóa - Sinh
    [-30, 18, 2, 26, 3.3],     // Lower-Left -> Waterfront
    [0, 3, 11, -7, 3.4],       // Center -> Góc Giáo viên
    [11, -7, 29, -21, 3.4],    // -> Sử - Địa - GDKT
    [11, -7, 35, -4, 3.5],     // -> Tiếng Anh
    [0, 3, 22, 11, 3.6],       // Center -> Hướng nghiệp
    [22, 11, 41, 14, 3.6],     // -> Khu Giải trí
    [22, 11, 2, 26, 3.4],      // Hướng nghiệp -> Waterfront
    [35, -4, 41, 14, 3.2]      // Tiếng Anh -> Khu Giải trí
  ];

  for (const [x1, z1, x2, z2, w] of roadLinks) {
    addWetPathSegment(x1, z1, x2, z2, w);
  }

  // 4. Reflective Sun-Shower Puddles along the wet pathways
  const puddleCoords = [
    [-5.5, 6.2, 1.7, 1.1, 0.3],
    [6.4, 5.5, 1.5, 0.95, -0.4],
    [1.4, 14.5, 1.9, 1.2, 0.2],
    [-1.6, -11.5, 1.6, 1.0, 0.5],
    [-12, -2.5, 1.4, 0.9, -0.2],
    [-26, -2.5, 1.7, 1.1, 0.1],
    [-23, 8.5, 1.5, 1.0, 0.7],
    [15, 7.5, 1.8, 1.15, -0.3],
    [25, -3.8, 1.5, 0.9, 0.4],
    [31, 12.5, 1.6, 1.05, -0.5],
    [-14, 21.5, 1.7, 1.0, 0.2],
    [13, 19.5, 1.6, 0.95, -0.3],
    [19, -13.5, 1.4, 0.85, 0.6],
    [-23, -12, 1.5, 0.95, -0.4]
  ];

  for (const [px, pz, rx, rz, rot] of puddleCoords) {
    const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 20), puddleMat);
    puddle.rotation.x = -Math.PI / 2;
    puddle.rotation.z = rot;
    puddle.scale.set(rx, rz, 1);
    puddle.position.set(px, 0.175, pz);
    islandGroup.add(puddle);
  }

  // 5. CENTER PLAZA: Fountain, Flower Beds & Tall Vietnamese National Flagpole
  const plazaGroup = new THREE.Group();
  plazaGroup.position.set(0, 0.18, 3);
  islandGroup.add(plazaGroup);

  // Ornamental Fountain slightly south-west of flagpole so both read clearly
  const fountainGroup = new THREE.Group();
  fountainGroup.position.set(-3.4, 0, 2.2);
  plazaGroup.add(fountainGroup);

  const basinRim = new THREE.Mesh(
    new THREE.CylinderGeometry(3.3, 3.6, 0.65, 24),
    stoneTrimMat
  );
  basinRim.position.y = 0.32;
  basinRim.castShadow = true;
  basinRim.receiveShadow = true;
  fountainGroup.add(basinRim);

  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.06,
    metalness: 0.15,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.88
  });

  const basinWater = new THREE.Mesh(
    new THREE.CylinderGeometry(3.0, 3.0, 0.52, 24),
    waterMat
  );
  basinWater.position.y = 0.36;
  fountainGroup.add(basinWater);

  const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.7, 1.1, 16), stoneTrimMat);
  tier1.position.y = 0.9;
  fountainGroup.add(tier1);

  const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.95, 0.9, 16), stoneTrimMat);
  tier2.position.y = 1.75;
  fountainGroup.add(tier2);

  const spoutRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.5, 0.08, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.8 })
  );
  spoutRing.rotation.x = Math.PI / 2;
  spoutRing.position.y = 0.72;
  fountainGroup.add(spoutRing);
  animated.fountainRings.push(spoutRing);

  // Prominent Tall Vietnamese Flagpole at Center Plaza
  const flagGroup = new THREE.Group();
  flagGroup.position.set(2.2, 0, -1.2);
  plazaGroup.add(flagGroup);

  const pedestal1 = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, 0.55, 8), stoneTrimMat);
  pedestal1.position.y = 0.27;
  pedestal1.castShadow = true;
  flagGroup.add(pedestal1);

  const pedestal2 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.3, 1.6, 0.65, 8),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.45, roughness: 0.3 })
  );
  pedestal2.position.y = 0.85;
  flagGroup.add(pedestal2);

  const poleMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    metalness: 0.75,
    roughness: 0.18
  });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 13.8, 12), poleMat);
  pole.position.y = 7.8;
  pole.castShadow = true;
  flagGroup.add(pole);

  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 14, 14),
    new THREE.MeshStandardMaterial({ color: 0xffd43b, emissive: 0xf59e0b, emissiveIntensity: 0.5, metalness: 0.8, roughness: 0.15 })
  );
  finial.position.y = 14.85;
  flagGroup.add(finial);

  // Waving Vietnamese National Flag (Red with Yellow Star)
  const flagGeo = new THREE.PlaneGeometry(4.5, 3.0, 18, 10);
  // Shift vertices so x=0 is attached to flagpole
  flagGeo.translate(2.25, 0, 0);
  const flagMat = new THREE.MeshStandardMaterial({
    map: textures.vnFlagMap,
    side: THREE.DoubleSide,
    roughness: 0.45,
    emissive: 0x550808,
    emissiveIntensity: 0.22
  });
  const flagMesh = new THREE.Mesh(flagGeo, flagMat);
  flagMesh.position.set(0.1, 13.1, 0);
  flagMesh.castShadow = true;
  flagGroup.add(flagMesh);

  animated.flagGeo = flagGeo;
  animated.flagBasePos = Float32Array.from(flagGeo.attributes.position.array);

  // Colorful Flower Beds encircling the Central Plaza
  const flowerColors = [0xff4d6d, 0xffbe0b, 0xfb7185, 0xa855f7, 0x38bdf8];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + 0.35;
    const fx = Math.cos(ang) * 9.2;
    const fz = Math.sin(ang) * 9.2;
    const bed = new THREE.Group();
    bed.position.set(fx, 0, fz);
    bed.rotation.y = -ang;

    const planter = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.42, 1.3), stoneTrimMat);
    planter.position.y = 0.21;
    bed.add(planter);

    const bush = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.35, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.7 })
    );
    bush.position.y = 0.46;
    bed.add(bush);

    for (let k = -2; k <= 2; k++) {
      const bloom = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 8),
        new THREE.MeshStandardMaterial({
          color: flowerColors[(i + k + 5) % flowerColors.length],
          roughness: 0.4
        })
      );
      bloom.position.set(k * 0.45, 0.68, (k % 2) * 0.16);
      bed.add(bloom);
    }
    plazaGroup.add(bed);
  }

  // 6. Waterfront Harbor Lagoon & Cascading Multi-Tier Waterfalls
  const harborWaterGeo = new THREE.CylinderGeometry(19, 18, 0.5, 28, 1, false, -Math.PI * 0.1, Math.PI * 1.2);
  harborWaterGeo.scale(1.25, 1, 0.52);
  const harborWater = new THREE.Mesh(harborWaterGeo, waterMat);
  harborWater.position.set(2, 0.02, 33.5);
  islandGroup.add(harborWater);
  animated.harborWater = harborWater;

  // Waterfall streams cascading over cliff edges (South-West, South-East, and Upper-Left Cliff)
  const waterfallSpecs = [
    { x: -16.5, z: 38.2, rotY: -0.22, width: 4.8, height: 22, topY: 0.1 },
    { x: 19.5, z: 37.5, rotY: 0.25, width: 4.4, height: 21, topY: 0.1 },
    { x: -49.5, z: -13.5, rotY: -1.35, width: 3.6, height: 19, topY: 0.2 }
  ];

  for (const wf of waterfallSpecs) {
    const wfGroup = new THREE.Group();
    wfGroup.position.set(wf.x, wf.topY, wf.z);
    wfGroup.rotation.y = wf.rotY;

    // Top pool lip
    const pool = new THREE.Mesh(
      new THREE.CylinderGeometry(wf.width * 0.75, wf.width * 0.7, 0.3, 16),
      waterMat
    );
    pool.position.set(0, 0.05, -1.5);
    wfGroup.add(pool);

    // Cascading water sheet
    const sheetGeo = new THREE.PlaneGeometry(wf.width, wf.height, 8, 20);
    const sheetMat = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.28,
      roughness: 0.08,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide
    });
    const sheet = new THREE.Mesh(sheetGeo, sheetMat);
    sheet.position.set(0, -wf.height / 2 + 0.2, 0.8);
    sheet.rotation.x = -0.14;
    wfGroup.add(sheet);

    // White foam streaks
    const foamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide
    });
    for (let s = -1; s <= 1; s++) {
      const streak = new THREE.Mesh(new THREE.PlaneGeometry(wf.width * 0.18, wf.height * 0.95), foamMat);
      streak.position.set(s * wf.width * 0.28, -wf.height / 2 + 0.2, 0.95);
      streak.rotation.x = -0.14;
      wfGroup.add(streak);
      animated.waterfalls.push({ streak, baseY: streak.position.y, phase: s * 1.7 + wf.x });
    }

    islandGroup.add(wfGroup);
  }

  // 7. Warm Glowing Streetlamps & Lantern Posts along wet pathways
  const lampCoords = [
    [-6, 10], [6, 10], [-5, -6], [5, -6],
    [-2.8, -17], [2.8, -17], [-2.5, 20], [5.5, 20],
    [-14, -1], [-26, 0], [-22, -14], [-22, 13],
    [15, -4], [25, -12], [27, -1], [16, 10],
    [32, 11], [-11, 23], [12, 24]
  ];

  const postMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff3b0,
    emissive: 0xffb703,
    emissiveIntensity: 2.6,
    roughness: 0.1
  });

  for (const [lx, lz] of lampCoords) {
    const lamp = new THREE.Group();
    lamp.position.set(lx, 0.12, lz);

    const poleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 2.8, 8), postMat);
    poleMesh.position.y = 1.4;
    poleMesh.castShadow = true;
    lamp.add(poleMesh);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.08), postMat);
    arm.position.set(0.2, 2.75, 0);
    lamp.add(arm);

    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), bulbMat);
    lantern.position.set(0.42, 2.58, 0);
    lamp.add(lantern);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.22, 8), postMat);
    cap.position.set(0.42, 2.84, 0);
    lamp.add(cap);

    islandGroup.add(lamp);
  }

  // 8. Floating Miniature Satellite Rock Islets around the main island
  const islets = [
    { x: -69, y: 4, z: -26, r: 5.5, phase: 0.2 },
    { x: 68, y: 6, z: -24, r: 6.2, phase: 1.4 },
    { x: -66, y: -3, z: 22, r: 4.8, phase: 2.5 },
    { x: 66, y: -2, z: 25, r: 5.2, phase: 3.7 },
    { x: -34, y: 9, z: -50, r: 4.6, phase: 4.4 },
    { x: 37, y: 8, z: -49, r: 5.0, phase: 5.2 }
  ];

  for (const isl of islets) {
    const g = new THREE.Group();
    g.position.set(isl.x, isl.y, isl.z);

    const top = new THREE.Mesh(new THREE.CylinderGeometry(isl.r, isl.r * 0.85, 1.4, 9), grassMat);
    top.castShadow = true;
    g.add(top);

    const botG = new THREE.ConeGeometry(isl.r * 0.86, isl.r * 1.9, 8);
    botG.rotateX(Math.PI);
    const bot = new THREE.Mesh(botG, underRockMat);
    bot.position.y = -isl.r * 0.95 - 0.5;
    g.add(bot);

    // Cute miniature blossom or pine tree on satellite islet
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.3, 1.4, 6),
      new THREE.MeshStandardMaterial({ color: 0x7c4a2d })
    );
    trunk.position.y = 1.3;
    g.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.45, 0),
      new THREE.MeshStandardMaterial({
        color: isl.phase > 2.5 ? 0xff8fab : 0x4ade80,
        roughness: 0.55
      })
    );
    crown.position.y = 2.5;
    g.add(crown);

    islandGroup.add(g);
    animated.floatingIslets.push({ mesh: g, baseY: isl.y, phase: isl.phase });
  }

  const targetGrass = new THREE.Color(0x4cc964);
  const targetTerrace = new THREE.Color(0x57d66d);
  let targetCrystalGlow = 0.9;

  return {
    islandGroup,
    setIslandTier(tier) {
      if (tier === 1) {
        targetGrass.setHex(0x54d96c);
        targetTerrace.setHex(0x65e47b);
        targetCrystalGlow = 0.85;
      } else if (tier === 2) {
        targetGrass.setHex(0x45c762);
        targetTerrace.setHex(0x52d46c);
        targetCrystalGlow = 1.0;
      } else if (tier === 3) {
        targetGrass.setHex(0x67bf4e);
        targetTerrace.setHex(0x7fd158);
        targetCrystalGlow = 1.35;
      } else {
        targetGrass.setHex(0x2ea37b);
        targetTerrace.setHex(0x38bd8e);
        targetCrystalGlow = 2.2;
      }
    },
    update(time, dt = 0.016) {
      const lerpAmt = Math.min(1, dt * 2.8);
      grassMat.color.lerp(targetGrass, lerpAmt);
      terraceGrassMat.color.lerp(targetTerrace, lerpAmt);
      crystalMat.emissiveIntensity += (targetCrystalGlow - crystalMat.emissiveIntensity) * lerpAmt;
      // Animate waving Vietnamese National Flag
      if (animated.flagGeo && animated.flagBasePos) {
        const pos = animated.flagGeo.attributes.position;
        const base = animated.flagBasePos;
        for (let i = 0; i < pos.count; i++) {
          const bx = base[i * 3];
          const by = base[i * 3 + 1];
          const factor = Math.min(1, bx / 4.5);
          const waveZ =
            Math.sin(bx * 1.8 - time * 5.2) * 0.28 * factor +
            Math.cos(by * 1.4 - time * 3.6) * 0.08 * factor;
          pos.setZ(i, waveZ);
        }
        pos.needsUpdate = true;
        animated.flagGeo.computeVertexNormals();
      }

      // Animate waterfalls
      for (const wf of animated.waterfalls) {
        wf.streak.position.y = wf.baseY - ((time * 3.5 + wf.phase) % 1.4) * 0.45;
      }

      // Animate fountain rings
      for (const ring of animated.fountainRings) {
        const s = 0.75 + 0.35 * ((Math.sin(time * 3.4) + 1) * 0.5);
        ring.scale.set(s, s, 1);
      }

      // Bob satellite floating islets
      for (const isl of animated.floatingIslets) {
        isl.mesh.position.y = isl.baseY + Math.sin(time * 1.1 + isl.phase) * 0.85;
        isl.mesh.rotation.y = Math.sin(time * 0.3 + isl.phase) * 0.08;
      }
    }
  };
}

