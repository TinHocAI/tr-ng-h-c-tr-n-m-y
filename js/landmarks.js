import * as THREE from 'three';

export function buildCampusLandmarks(scene, textures) {
  const landmarksGroup = new THREE.Group();
  scene.add(landmarksGroup);

  const pickables = [];
  const anchors = [];
  const anim = {
    ferrisWheel: null,
    ferrisCabins: [],
    hotAirBalloon: null,
    bouncingBall: null,
    globeMesh: null,
    scalesBeam: null,
    mathRings: [],
    rubikCube: null,
    atomRings: [],
    dnaHelix: null,
    flaskBubbles: [],
    compassNeedle: null,
    careerGear: null,
    aiDrone: null,
    aiRobotHead: null,
    aiHoloScreen: null,
    helloSign: null,
    schoolBell: null,
    shopCoin: null,
    boats: [],
    observatoryDome: null
  };

  // High-saturation stylized mobile-game PBR materials
  const shinyRedRoof = new THREE.MeshPhysicalMaterial({
    map: textures.redRoofMap,
    color: 0xf04838,
    roughness: 0.16,
    metalness: 0.08,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08
  });

  const shinyGoldMat = new THREE.MeshPhysicalMaterial({
    color: 0xffcf33,
    emissive: 0xd97706,
    emissiveIntensity: 0.22,
    roughness: 0.18,
    metalness: 0.68,
    clearcoat: 0.85
  });

  const silverBladeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf1f5f9,
    emissive: 0x94a3b8,
    emissiveIntensity: 0.15,
    roughness: 0.12,
    metalness: 0.85,
    clearcoat: 1.0
  });

  const creamWallMat = new THREE.MeshStandardMaterial({
    color: 0xfff8eb,
    roughness: 0.45
  });

  const marbleMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.2,
    clearcoat: 0.7
  });

  const warmWindowMat = new THREE.MeshStandardMaterial({
    map: textures.warmWindowMap,
    emissive: 0xffb703,
    emissiveMap: textures.warmWindowMap,
    emissiveIntensity: 0.85,
    roughness: 0.22
  });

  const glowingLanternMat = new THREE.MeshStandardMaterial({
    color: 0xff5a36,
    emissive: 0xff9e00,
    emissiveIntensity: 2.4,
    roughness: 0.2
  });

  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x00f0ff,
    emissiveIntensity: 2.2,
    roughness: 0.12
  });

  const woodMat = new THREE.MeshPhysicalMaterial({
    color: 0x9c5a34,
    roughness: 0.34,
    clearcoat: 0.55
  });

  function registerLandmark(id, group, labelOffsetY, cameraOffset = { x: 0, y: 17, z: 23 }) {
    group.userData.landmarkId = id;
    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.userData.landmarkId = id;
        pickables.push(child);
      }
    });
    landmarksGroup.add(group);
    anchors.push({
      id,
      group,
      getWorldLabelPos(targetVec) {
        targetVec.copy(group.position);
        targetVec.y += labelOffsetY;
        return targetVec;
      },
      cameraOffset
    });
  }

  // Helper to build a stylized 3D Sword
  function createGiantSword() {
    const sw = new THREE.Group();
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.2, 0.18), silverBladeMat);
    blade.position.y = 2.6;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.1, 4), silverBladeMat);
    tip.rotation.y = Math.PI / 4;
    tip.position.y = 5.7;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.42, 0.45), shinyGoldMat);
    guard.position.y = 0.1;
    const grip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.22, 1.3, 8),
      new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.4 })
    );
    grip.position.y = -0.7;
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 10), shinyGoldMat);
    pommel.position.y = -1.45;
    sw.add(blade, tip, guard, grip, pommel);
    return sw;
  }

  // =========================================================================
  // 1. TOP CENTER: ĐẤU TRƯỜNG TRI THỨC
  //    Visual Identity: Roman Colosseum + GIANT CROSSED SWORDS + GOLDEN CROWN TROPHY + VICTORY PODIUM & TORCHES
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(0, 2.7, -31.5);

    const arenaFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(8.8, 9.1, 0.55, 32),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.35 })
    );
    arenaFloor.position.y = 0.28;
    g.add(arenaFloor);

    // Champion 1st / 2nd / 3rd Podium clearly visible inside the open Colosseum bowl
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 2.0), shinyGoldMat);
    p1.position.set(0, 1.5, 0);
    const p2 = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 1.35, 1.8),
      silverBladeMat
    );
    p2.position.set(-2.0, 1.18, 0.3);
    const p3 = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 1.0, 1.8),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.5, roughness: 0.3 })
    );
    p3.position.set(2.0, 1.0, 0.3);
    g.add(p1, p2, p3);

    // Colosseum tiered amphitheater walls (open front U-cutout so inner podium & battle ring show clearly!)
    const arcStart = Math.PI * 0.22;
    const arcLen = Math.PI * 1.56;
    const tier1 = new THREE.Mesh(
      new THREE.CylinderGeometry(10.8, 11.4, 3.4, 28, 1, false, arcStart, arcLen),
      creamWallMat
    );
    tier1.position.y = 1.8;
    g.add(tier1);

    const tier2 = new THREE.Mesh(
      new THREE.CylinderGeometry(11.6, 10.9, 2.9, 28, 1, false, arcStart, arcLen),
       shinyRedRoof
    );
    tier2.position.y = 4.9;
    g.add(tier2);

    // Red-and-Gold Banners around upper rim
    const redBannerMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      emissive: 0x991b1b,
      emissiveIntensity: 0.28,
      roughness: 0.35
    });

    for (let i = 0; i < 11; i++) {
      const a = arcStart + (i / 10) * arcLen;
      const px = Math.sin(a) * 11.4;
      const pz = Math.cos(a) * 11.4;

      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 6.5, 10), marbleMat);
      col.position.set(px, 3.25, pz);
      g.add(col);

      const banner = new THREE.Mesh(new THREE.BoxGeometry(1.25, 2.7, 0.14), redBannerMat);
      banner.position.set(px * 1.03, 5.1, pz * 1.03);
      banner.lookAt(0, 5.1, 0);
      g.add(banner);

      const bPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.8, 8), shinyGoldMat);
      bPole.position.set(px, 7.6, pz);
      g.add(bPole);

      const pennant = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.3, 4), shinyGoldMat);
      pennant.rotation.z = -Math.PI / 2;
      pennant.position.set(px + 0.55, 8.6, pz);
      g.add(pennant);
    }

    // HERO EMBLEM: GIANT CROSSED SWORDS & GOLDEN CHAMPION SHIELD AT FRONT ENTRANCE
    const crestGroup = new THREE.Group();
    crestGroup.position.set(0, 5.2, 10.6);

    const shield = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 1.5, 0.55, 6),
      new THREE.MeshPhysicalMaterial({ color: 0xdc2626, clearcoat: 0.9, roughness: 0.2 })
    );
    shield.rotation.x = Math.PI / 2;
    const shieldRim = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.22, 8, 6), shinyGoldMat);
    crestGroup.add(shield, shieldRim);

    const swordL = createGiantSword();
    swordL.position.set(0, -0.8, 0.32);
    swordL.rotation.z = -0.68;
    const swordR = createGiantSword();
    swordR.position.set(0, -0.8, 0.42);
    swordR.rotation.z = 0.68;
    crestGroup.add(swordL, swordR);
    g.add(crestGroup);

    // Twin Blazing Victory Torch Braziers flanking front arena gate
    for (const side of [-5.8, 5.8]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.95, 4.4, 8), marbleMat);
      pillar.position.set(side, 2.2, 9.8);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.55, 0.7, 10), shinyGoldMat);
      bowl.position.set(side, 4.65, 9.8);
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.8, 1.9, 8),
        new THREE.MeshStandardMaterial({
          color: 0xfff3b0,
          emissive: 0xff6b00,
          emissiveIntensity: 2.6
        })
      );
      flame.position.set(side, 5.8, 9.8);
      g.add(pillar, bowl, flame);
    }

    registerLandmark('dau-truong', g, 11.6, { x: 0, y: 17, z: 24 });
  }

  // =========================================================================
  // 2. UPPER-LEFT: TIN HỌC & AI
  //    Visual Identity: GIANT CUTE 3D AI ROBOT HEAD WITH GLOWING EYES + GIANT CPU MICROCHIP WITH GOLDEN PINS + "</> AI" MONITOR
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(-33, 1.6, -22);

    const robotWhite = new THREE.MeshPhysicalMaterial({
      color: 0xf0f9ff,
      roughness: 0.14,
      metalness: 0.2,
      clearcoat: 1.0
    });
    const darkVisorMat = new THREE.MeshPhysicalMaterial({
      color: 0x09152b,
      roughness: 0.08,
      metalness: 0.5,
      clearcoat: 1.0
    });

    // HERO #1: GIANT CPU MICROCHIP PLAZA BASE with Golden Circuit Pins on all 4 sides!
    const pcbBase = new THREE.Mesh(
      new THREE.BoxGeometry(11.2, 0.7, 11.2),
      new THREE.MeshStandardMaterial({ map: textures.cpuChipMap, roughness: 0.28 })
    );
    pcbBase.position.y = 0.35;
    g.add(pcbBase);

    for (let p = -4; p <= 4; p += 1.6) {
      const pinX = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.24, 0.45), shinyGoldMat);
      pinX.position.set(0, 0.25, p);
      const pinZ = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.24, 12.8), shinyGoldMat);
      pinZ.position.set(p, 0.25, 0);
      g.add(pinX, pinZ);
    }

    // Robot Torso Building Base
    const torsoHub = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.9, 3.6, 8), robotWhite);
    torsoHub.position.set(-1.2, 2.4, -0.8);
    g.add(torsoHub);

    const chestCore = new THREE.Mesh(new THREE.SphereGeometry(1.15, 14, 14), cyanGlowMat);
    chestCore.position.set(-1.2, 2.6, 3.3);
    g.add(chestCore);

    // HERO #2: GIANT FRIENDLY 3D AI ROBOT HEAD WITH GLOWING CYAN LED EYES & ANTENNAS!
    const robotHead = new THREE.Group();
    robotHead.position.set(-1.2, 6.4, -0.8);

    const skull = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.2, 4.6), robotWhite);
    robotHead.add(skull);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.2, 0.4), darkVisorMat);
    visor.position.set(0, 0.15, 2.25);
    robotHead.add(visor);

    // Two expressive glowing cyan robot eyes + happy LED smile arc
    for (const ex of [-1.25, 1.25]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 12), cyanGlowMat);
      eye.scale.set(1.1, 0.85, 0.5);
      eye.position.set(ex, 0.3, 2.48);
      robotHead.add(eye);
    }

    // Side Ear Pods & Glowing Antennas
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.85, 0.7, 12),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
      );
      ear.rotation.z = Math.PI / 2;
      ear.position.set(side * 3.1, 0.1, 0);
      robotHead.add(ear);

      const antPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.9, 8), silverBladeMat);
      antPole.position.set(side * 3.1, 1.3, 0);
      const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), cyanGlowMat);
      antTip.position.set(side * 3.1, 2.35, 0);
      robotHead.add(antPole, antTip);
    }

    // Top AI Halo Ring
    const aiHalo = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.15, 8, 24), cyanGlowMat);
    aiHalo.rotation.x = Math.PI / 2;
    aiHalo.position.y = 2.85;
    robotHead.add(aiHalo);

    g.add(robotHead);
    anim.aiRobotHead = robotHead;

    // HERO #3: GIANT FLOATING "</> AI • PYTHON" HOLOGRAPHIC MONITOR SCREEN
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(4.5, 4.3, 2.4);
    monitorGroup.rotation.y = -0.28;

    const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.4, 0.35), darkVisorMat);
    const screenFace = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 3.0),
      new THREE.MeshBasicMaterial({ map: textures.aiCodeScreenMap })
    );
    screenFace.position.z = 0.2;
    monitorGroup.add(screenFrame, screenFace);
    g.add(monitorGroup);
    anim.aiHoloScreen = monitorGroup;

    // Solar Panels in front
    const solarMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      roughness: 0.12,
      metalness: 0.5,
      clearcoat: 1.0
    });
    for (let s = 0; s < 2; s++) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 2.8), solarMat);
      panel.position.set(3.2 + s * 2.8, 1.25, -3.5);
      panel.rotation.x = 0.45;
      g.add(panel);
    }

    // Orbiting Mini AI Drone
    const drone = new THREE.Group();
    drone.position.set(0, 10.4, 0);
    drone.add(new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 12), robotWhite));
    const dRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.12, 8, 18), cyanGlowMat);
    dRing.rotation.x = Math.PI / 2;
    drone.add(dRing);
    g.add(drone);
    anim.aiDrone = drone;

    registerLandmark('tin-hoc', g, 11.4, { x: 8, y: 15, z: 22 });
  }

  // =========================================================================
  // 3. MID-LEFT: THÁP TOÁN HỌC
  //    Visual Identity: GIANT GOLDEN 3D PI (π) CROWN + GIANT YELLOW SET-SQUARE RULER + DRAFTING COMPASS + 3D RUBIK'S CUBE
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(-37, 0.18, -1);

    const basePlinth = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 7.2, 1.3, 6), marbleMat);
    basePlinth.position.y = 0.65;
    g.add(basePlinth);

    const prismGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x6366f1,
      emissive: 0x4338ca,
      emissiveIntensity: 0.35,
      roughness: 0.06,
      transmission: 0.5,
      transparent: true,
      opacity: 0.9,
      clearcoat: 1.0,
      flatShading: true
    });

    // Crystalline Hexagonal Prism Spire
    const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.9, 5.2, 6), prismGlassMat);
    seg1.position.y = 3.9;
    const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.8, 4.6, 6), prismGlassMat);
    seg2.position.y = 8.7;
    seg2.rotation.y = Math.PI / 6;
    g.add(seg1, seg2);

    // HERO #1: COLOSSAL GOLDEN 3D PI (π) MONUMENT CROWNING THE TOWER TOP!
    const giantPi = new THREE.Group();
    giantPi.position.set(0, 11.3, 0);
    const piLegL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 3.8, 10), shinyGoldMat);
    piLegL.position.set(-1.15, 1.9, 0);
    piLegL.rotation.z = -0.06;
    const piLegR = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 3.8, 10), shinyGoldMat);
    piLegR.position.set(1.15, 1.9, 0);
    piLegR.rotation.z = 0.08;
    const piTopBar = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.72, 0.85), shinyGoldMat);
    piTopBar.position.set(0, 3.85, 0);
    giantPi.add(piLegL, piLegR, piTopBar);
    g.add(giantPi);

    // HERO #2: GIANT BRIGHT-YELLOW SET-SQUARE TRIANGLE RULER (Thước Ê-ke tam giác)
    const rulerShape = new THREE.Shape();
    rulerShape.moveTo(0, 0);
    rulerShape.lineTo(5.6, 0);
    rulerShape.lineTo(0, 7.2);
    rulerShape.closePath();

    const holePath = new THREE.Path();
    holePath.moveTo(1.1, 1.2);
    holePath.lineTo(3.4, 1.2);
    holePath.lineTo(1.1, 4.2);
    holePath.closePath();
    rulerShape.holes.push(holePath);

    const rulerGeo = new THREE.ExtrudeGeometry(rulerShape, { depth: 0.45, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
    const rulerMat = new THREE.MeshPhysicalMaterial({
      color: 0xffd43b,
      roughness: 0.18,
      clearcoat: 0.9
    });
    const setSquare = new THREE.Mesh(rulerGeo, rulerMat);
    setSquare.position.set(-4.8, 1.3, 2.8);
    setSquare.rotation.y = 0.25;
    g.add(setSquare);

    // HERO #3: GIANT DRAFTING COMPASS (Compa vẽ hình học) drawing a golden circle
    const compassDraft = new THREE.Group();
    compassDraft.position.set(4.2, 1.3, 2.8);
    const cLeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 6.2, 8), silverBladeMat);
    cLeg1.position.set(-1.1, 2.9, 0);
    cLeg1.rotation.z = -0.22;
    const cLeg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 6.2, 8), silverBladeMat);
    cLeg2.position.set(1.1, 2.9, 0);
    cLeg2.rotation.z = 0.22;
    const cHinge = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.8, 12), shinyGoldMat);
    cHinge.rotation.x = Math.PI / 2;
    cHinge.position.y = 5.9;
    const drawnCircle = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.12, 8, 28), cyanGlowMat);
    drawnCircle.rotation.x = Math.PI / 2;
    drawnCircle.position.y = 0.1;
    compassDraft.add(cLeg1, cLeg2, cHinge, drawnCircle);
    g.add(compassDraft);

    // HERO #4: FLOATING ROTATING 3x3 COLORFUL RUBIK'S GEOMETRY CUBE!
    const rubik = new THREE.Group();
    rubik.position.set(0.4, 4.2, 5.0);
    const rCols = [0xef4444, 0x3b82f6, 0xfacc15, 0x22c55e, 0xffffff, 0xf97316];
    const subGeo = new THREE.BoxGeometry(0.72, 0.72, 0.72);
    let ci = 0;
    for (let rx = -1; rx <= 1; rx++) {
      for (let ry = -1; ry <= 1; ry++) {
        for (let rz = -1; rz <= 1; rz++) {
          if (rx === 0 && ry === 0 && rz === 0) continue;
          const sub = new THREE.Mesh(
            subGeo,
            new THREE.MeshPhysicalMaterial({ color: rCols[ci++ % rCols.length], roughness: 0.2, clearcoat: 0.9 })
          );
          sub.position.set(rx * 0.78, ry * 0.78, rz * 0.78);
          rubik.add(sub);
        }
      }
    }
    g.add(rubik);
    anim.rubikCube = rubik;

    // Orbiting Golden Geometry Rings
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(4.7, 0.14, 8, 32), shinyGoldMat);
    ring1.position.y = 7.4;
    ring1.rotation.x = 0.85;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(5.0, 0.12, 8, 32), cyanGlowMat);
    ring2.position.y = 7.4;
    ring2.rotation.y = 0.8;
    g.add(ring1, ring2);
    anim.mathRings.push(ring1, ring2);

    registerLandmark('toan-hoc', g, 16.6, { x: 10, y: 16, z: 22 });
  }

  // =========================================================================
  // 4. LOWER-LEFT: LÝ - HÓA - SINH
  //    Visual Identity:
  //      - HÓA: GIANT BUBBLING GREEN CHEMISTRY ERLENMEYER FLASK + COLORFUL TEST TUBES
  //      - LÝ:  GIANT ROTATING 3-RING BOHR ATOM MODEL + OBSERVATORY TELESCOPE
  //      - SINH: GIANT TWISTING 3D DOUBLE-HELIX DNA STRAND + BOTANICAL GLASS DOME
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(-30, 0.18, 18.5);

    const labGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.06,
      transmission: 0.65,
      transparent: true,
      opacity: 0.68,
      clearcoat: 1.0
    });

    const potionGreenMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x34d399,
      emissiveIntensity: 1.15,
      roughness: 0.15
    });

    // --- HÓA HỌC (Front-Right): GIANT BUBBLING ERLENMEYER CONICAL FLASK ---
    const flaskGroup = new THREE.Group();
    flaskGroup.position.set(3.8, 0, 3.6);

    // Outer glass cone & neck
    const flaskCone = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 3.4, 4.6, 20), labGlassMat);
    flaskCone.position.y = 2.4;
    const flaskNeck = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 2.2, 18), labGlassMat);
    flaskNeck.position.y = 5.7;
    const flaskLip = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.22, 10, 20), labGlassMat);
    flaskLip.rotation.x = Math.PI / 2;
    flaskLip.position.y = 6.8;

    // Glowing emerald chemical liquid inside flask
    const liquidCone = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 3.1, 2.5, 20), potionGreenMat);
    liquidCone.position.y = 1.45;
    flaskGroup.add(flaskCone, flaskNeck, flaskLip, liquidCone);

    // Rising glowing chemical bubbles popping out of the flask!
    for (let b = 0; b < 6; b++) {
      const bub = new THREE.Mesh(
        new THREE.SphereGeometry(0.32 + (b % 3) * 0.14, 10, 10),
        potionGreenMat
      );
      bub.position.set((b % 2 === 0 ? 0.3 : -0.3), 3.5 + b * 0.95, 0);
      flaskGroup.add(bub);
      anim.flaskBubbles.push({ mesh: bub, offset: b * 1.1 });
    }
    g.add(flaskGroup);

    // --- VẬT LÝ (Back-Right): OBSERVATORY DOME + GIANT 3D BOHR ATOM SCULPTURE ---
    const obsBase = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.1, 3.8, 18), warmWindowMat);
    obsBase.position.set(3.4, 1.9, -3.6);
    g.add(obsBase);

    const obsDomeGroup = new THREE.Group();
    obsDomeGroup.position.set(3.4, 3.8, -3.6);
    const obsDome = new THREE.Mesh(
      new THREE.SphereGeometry(2.85, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
      silverBladeMat
    );
    const telescope = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 3.1, 12), shinyGoldMat);
    telescope.position.set(1.7, 1.7, 0);
    telescope.rotation.z = -0.78;
    obsDomeGroup.add(obsDome, telescope);
    g.add(obsDomeGroup);
    anim.observatoryDome = obsDomeGroup;

    // Giant Floating Rotating 3D Atom above Physics plaza
    const atomGroup = new THREE.Group();
    atomGroup.position.set(-0.5, 6.2, -2.5);
    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0xffbe0b, emissive: 0xf97316, emissiveIntensity: 1.5 })
    );
    atomGroup.add(nucleus);

    for (let r = 0; r < 3; r++) {
      const orbitPivot = new THREE.Group();
      orbitPivot.rotation.z = (r * Math.PI) / 3;
      orbitPivot.rotation.x = 0.55;
      const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.09, 8, 28), cyanGlowMat);
      const electron = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 10), cyanGlowMat);
      electron.position.set(2.8, 0, 0);
      orbitPivot.add(orbitRing, electron);
      atomGroup.add(orbitPivot);
      anim.atomRings.push(orbitPivot);
    }
    g.add(atomGroup);

    // --- SINH HỌC (Left): BOTANICAL GLASS DOME + GIANT COLORFUL 3D DNA DOUBLE HELIX ---
    const bioRim = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.3, 0.8, 18), marbleMat);
    bioRim.position.set(-3.8, 0.4, 2.2);
    const bioGlass = new THREE.Mesh(new THREE.IcosahedronGeometry(3.9, 1), labGlassMat);
    bioGlass.position.set(-3.8, 0.8, 2.2);
    const innerTree = new THREE.Mesh(
      new THREE.DodecahedronGeometry(2.2, 1),
      new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.48 })
    );
    innerTree.position.set(-3.8, 1.9, 2.2);
    g.add(bioRim, bioGlass, innerTree);

    // Giant 3D Double-Helix DNA Strand standing proudly at front-left!
    const dnaGroup = new THREE.Group();
    dnaGroup.position.set(-5.8, 0.6, -3.2);
    const rungColors = [0xf43f5e, 0x38bdf8, 0xfacc15, 0x34d399];
    for (let k = 0; k < 14; k++) {
      const y = k * 0.58;
      const ang = k * 0.55;
      const x1 = Math.cos(ang) * 1.25;
      const z1 = Math.sin(ang) * 1.25;
      const x2 = -x1;
      const z2 = -z1;

      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), cyanGlowMat);
      s1.position.set(x1, y, z1);
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), shinyGoldMat);
      s2.position.set(x2, y, z2);

      const rung = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 2.5, 6),
        new THREE.MeshStandardMaterial({ color: rungColors[k % rungColors.length] })
      );
      rung.position.set(0, y, 0);
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = -ang;

      dnaGroup.add(s1, s2, rung);
    }
    g.add(dnaGroup);
    anim.dnaHelix = dnaGroup;

    registerLandmark('ly-hoa-sinh', g, 10.2, { x: 8, y: 15, z: 22 });
  }

  // =========================================================================
  // 5. CENTER-LEFT: VĂN HỌC & NGHỆ THUẬT
  //    Visual Identity: GIANT OPEN 3D BOOK + GIANT GOLDEN FOUNTAIN QUILL PEN + ARTIST COLOR PALETTE & MUSICAL NOTE
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(-17.5, 0.18, -4.5);

    const podium = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.75, 10.0), marbleMat);
    podium.position.y = 0.38;
    g.add(podium);

    // Traditional Red-Tiled Library Hall
    const hall = new THREE.Mesh(new THREE.BoxGeometry(8.8, 3.6, 5.2), warmWindowMat);
    hall.position.set(0, 2.5, -1.5);
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(7.2, 2.4, 4), shinyRedRoof);
    roof1.rotation.y = Math.PI / 4;
    roof1.scale.set(1.16, 1, 0.8);
    roof1.position.set(0, 5.2, -1.5);
    g.add(hall, roof1);

    // HERO #1: GIANT OPEN 3D BOOK ("SÁCH MỞ KHỔNG LỒ") crowning the front roof/terrace!
    const bookGroup = new THREE.Group();
    bookGroup.position.set(-0.6, 6.2, -0.4);
    bookGroup.rotation.x = 0.45;

    const coverMat = new THREE.MeshPhysicalMaterial({ color: 0xbe123c, roughness: 0.25, clearcoat: 0.8 });
    const pageMat = new THREE.MeshStandardMaterial({ map: textures.openBookPageMap, roughness: 0.35 });

    const leftCover = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.25, 4.4), coverMat);
    leftCover.position.set(-1.65, 0, 0);
    leftCover.rotation.z = -0.22;
    const rightCover = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.25, 4.4), coverMat);
    rightCover.position.set(1.65, 0, 0);
    rightCover.rotation.z = 0.22;

    const leftPage = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.35, 4.1), pageMat);
    leftPage.position.set(-1.55, 0.22, 0);
    leftPage.rotation.z = -0.22;
    const rightPage = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.35, 4.1), pageMat);
    rightPage.position.set(1.55, 0.22, 0);
    rightPage.rotation.z = 0.22;
    bookGroup.add(leftCover, rightCover, leftPage, rightPage);
    g.add(bookGroup);

    // HERO #2: GIANT GOLDEN FOUNTAIN NIB & WHITE FEATHER QUILL PEN poised over the book!
    const quillGroup = new THREE.Group();
    quillGroup.position.set(1.4, 7.2, 0.4);
    quillGroup.rotation.z = -0.48;
    quillGroup.rotation.x = 0.25;

    const nib = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.3, 4), shinyGoldMat);
    nib.rotation.x = Math.PI;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 2.2, 8), shinyGoldMat);
    shaft.position.y = 1.6;
    const feather = new THREE.Mesh(
      new THREE.ConeGeometry(0.95, 3.6, 6),
      new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0xfff1f2, emissiveIntensity: 0.2, roughness: 0.25 })
    );
    feather.scale.set(1, 1, 0.25);
    feather.position.y = 3.8;
    quillGroup.add(nib, shaft, feather);
    g.add(quillGroup);

    // HERO #3: GIANT ARTIST COLOR PALETTE WITH 5 BRIGHT PAINT DOTS + PAINTBRUSH in front courtyard!
    const paletteGroup = new THREE.Group();
    paletteGroup.position.set(-3.5, 1.6, 2.8);
    paletteGroup.rotation.x = -0.45;
    paletteGroup.rotation.z = 0.2;

    const board = new THREE.Mesh(
      new THREE.CylinderGeometry(2.3, 2.3, 0.26, 20),
      new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.3, clearcoat: 0.6 })
    );
    board.scale.set(1.2, 1, 0.92);
    paletteGroup.add(board);

    const paintDots = [0xef4444, 0x3b82f6, 0x22c55e, 0xa855f7, 0xfef08a];
    for (let d = 0; d < 5; d++) {
      const a = -0.4 + d * 0.68;
      const blob = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 10, 10),
        new THREE.MeshPhysicalMaterial({ color: paintDots[d], roughness: 0.12, clearcoat: 1.0 })
      );
      blob.scale.set(1, 0.55, 1);
      blob.position.set(Math.cos(a) * 1.5, 0.2, Math.sin(a) * 1.3);
      paletteGroup.add(blob);
    }
    g.add(paletteGroup);

    // HERO #4: GIANT GOLDEN MUSICAL NOTE / LYRE SCULPTURE on front-right courtyard!
    const noteGroup = new THREE.Group();
    noteGroup.position.set(3.6, 1.1, 2.7);
    const nHead1 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), shinyGoldMat);
    nHead1.position.set(-0.8, 0.5, 0);
    const nHead2 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), shinyGoldMat);
    nHead2.position.set(0.8, 0.8, 0);
    const nStem1 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.8, 8), shinyGoldMat);
    nStem1.position.set(-0.4, 1.9, 0);
    const nStem2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.8, 8), shinyGoldMat);
    nStem2.position.set(1.2, 2.2, 0);
    const nBeam = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.45, 0.26), shinyGoldMat);
    nBeam.position.set(0.4, 3.35, 0);
    nBeam.rotation.z = 0.18;
    noteGroup.add(nHead1, nHead2, nStem1, nStem2, nBeam);
    g.add(noteGroup);

    registerLandmark('van-hoc', g, 12.2, { x: 5, y: 15, z: 21 });
  }

  // =========================================================================
  // 6. NEAR CENTER: GÓC GIÁO VIÊN
  //    Visual Identity: GIANT GREEN SCHOOL CHALKBOARD ("BÀI GIẢNG A+") + GIANT GRADUATION/TEACHER MORTARBOARD CAP + GOLDEN SCHOOL BELL
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(11.5, 0.18, -7.5);

    const base = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.7, 7.2), marbleMat);
    base.position.y = 0.35;
    const body = new THREE.Mesh(new THREE.BoxGeometry(7.6, 3.6, 5.0), warmWindowMat);
    body.position.set(0, 2.45, -0.4);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(6.3, 2.1, 4), shinyRedRoof);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.14, 1, 0.82);
    roof.position.set(0, 5.2, -0.4);
    g.add(base, body, roof);

    // HERO #1: GIANT 3D TEACHER MORTARBOARD CAP (Mũ Thầy Cô / Học vị có tua rua vàng) crowning the roof!
    const capGroup = new THREE.Group();
    capGroup.position.set(0, 6.45, -0.4);
    const mortarMat = new THREE.MeshPhysicalMaterial({ color: 0x1e293b, roughness: 0.25, clearcoat: 0.8 });
    const skullCap = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.3, 0.9, 16), mortarMat);
    const boardTop = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.24, 4.2), mortarMat);
    boardTop.position.y = 0.52;
    boardTop.rotation.y = Math.PI / 4;
    const tasselCord = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.7, 8), shinyGoldMat);
    tasselCord.position.set(1.95, -0.1, 1.0);
    capGroup.add(skullCap, boardTop, tasselCord);
    g.add(capGroup);

    // HERO #2: LARGE GREEN CHALKBOARD ("BÀI GIẢNG A+ ★ THPT") right on the front terrace!
    const boardStand = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 3.1, 0.35),
      new THREE.MeshStandardMaterial({ map: textures.chalkboardMap, roughness: 0.5 })
    );
    boardStand.position.set(-1.2, 2.35, 2.55);
    g.add(boardStand);

    // HERO #3: SWINGING GOLDEN SCHOOL BELL in front-right bell frame + Glowing Lanterns
    const bellArch = new THREE.Group();
    bellArch.position.set(3.0, 0.7, 2.4);
    const bPost1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 3.2, 8), woodMat);
    bPost1.position.x = -0.9;
    bPost1.position.y = 1.6;
    const bPost2 = bPost1.clone();
    bPost2.position.x = 0.9;
    const bBeam = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.28, 0.32), woodMat);
    bBeam.position.y = 3.2;

    const bellPivot = new THREE.Group();
    bellPivot.position.y = 3.05;
    const bellCone = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.82, 1.15, 14), shinyGoldMat);
    bellCone.position.y = -0.6;
    bellPivot.add(bellCone);
    bellArch.add(bPost1, bPost2, bBeam, bellPivot);
    g.add(bellArch);
    anim.schoolBell = bellPivot;

    for (const lx of [-3.4, 0.8]) {
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), glowingLanternMat);
      lantern.position.set(lx, 3.9, 2.4);
      g.add(lantern);
    }

    registerLandmark('goc-giao-vien', g, 8.8, { x: 0, y: 13, z: 19 });
  }

  // =========================================================================
  // 7. UPPER-RIGHT: SỬ - ĐỊA - GDKT
  //    Visual Identity:
  //      - SỬ:   GIANT GOLDEN TRỐNG ĐỒNG ĐÔNG SƠN (Vietnamese Bronze Drum)
  //      - ĐỊA:  OVERSIZED ROTATING 3D EARTH GLOBE
  //      - GDKT: GIANT GOLDEN SCALES OF JUSTICE (Cán cân Công lý)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(30, 1.6, -23);

    const steps = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.9, 10.6), marbleMat);
    steps.position.y = 0.45;
    const mainHall = new THREE.Mesh(new THREE.BoxGeometry(11.8, 4.3, 5.8), warmWindowMat);
    mainHall.position.set(0, 3.05, -1.6);
    g.add(steps, mainHall);

    // Classical Marble Colonnade
    for (let i = 0; i < 6; i++) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 4.3, 12), marbleMat);
      col.position.set(-4.5 + i * 1.8, 3.05, 1.75);
      g.add(col);
    }
    const pediment = new THREE.Mesh(new THREE.ConeGeometry(7.0, 2.3, 4), marbleMat);
    pediment.rotation.y = Math.PI / 4;
    pediment.scale.set(1.24, 1, 0.9);
    pediment.position.set(0, 6.2, -0.4);
    g.add(pediment);

    // --- SỬ (History): GIANT GOLDEN TRỐNG ĐỒNG ĐÔNG SƠN mounted prominently above portico! ---
    const drumStand = new THREE.Mesh(
      new THREE.CylinderGeometry(2.6, 2.6, 1.1, 24),
      [
        shinyGoldMat,
        new THREE.MeshStandardMaterial({ map: textures.dongSonDrumMap, metalness: 0.45, roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ map: textures.dongSonDrumMap, metalness: 0.45, roughness: 0.25 })
      ]
    );
    drumStand.rotation.x = Math.PI / 2;
    drumStand.position.set(0, 8.1, 0.5);
    g.add(drumStand);

    // --- ĐỊA (Geography): OVERSIZED ROTATING 3D EARTH GLOBE (Front-Right) ---
    const globePlinth = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 1.4, 14), marbleMat);
    globePlinth.position.set(4.5, 1.4, 3.4);
    const globeRing = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.18, 10, 28), shinyGoldMat);
    globeRing.position.set(4.5, 4.4, 3.4);
    globeRing.rotation.z = 0.35;
    const globeSphere = new THREE.Mesh(
      new THREE.SphereGeometry(2.1, 24, 18),
      new THREE.MeshPhysicalMaterial({ map: textures.globeMap, roughness: 0.18, clearcoat: 0.9 })
    );
    globeSphere.position.set(4.5, 4.4, 3.4);
    globeSphere.rotation.z = 0.35;
    g.add(globePlinth, globeRing, globeSphere);
    anim.globeMesh = globeSphere;

    // --- GDKT & PHÁP LUẬT: GIANT GOLDEN SCALES OF JUSTICE (Cán cân Công lý) (Front-Left) ---
    const scaleGroup = new THREE.Group();
    scaleGroup.position.set(-4.5, 0.9, 3.4);
    const sBase = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.5, 0.7, 12), marbleMat);
    const sPost = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 5.2, 10), shinyGoldMat);
    sPost.position.y = 2.6;

    const beamPivot = new THREE.Group();
    beamPivot.position.y = 5.0;
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.26, 0.26), shinyGoldMat);
    beamPivot.add(crossBeam);

    for (const sx of [-2.0, 2.0]) {
      const hanger = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 6), shinyGoldMat);
      hanger.position.set(sx, -0.85, 0);
      const pan = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 14, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
        shinyGoldMat
      );
      pan.position.set(sx, -1.45, 0);
      beamPivot.add(hanger, pan);
    }
    scaleGroup.add(sBase, sPost, beamPivot);
    g.add(scaleGroup);
    anim.scalesBeam = beamPivot;

    registerLandmark('su-dia-gdkt', g, 12.0, { x: -7, y: 15, z: 22 });
  }

  // =========================================================================
  // 8. MID-RIGHT: TIẾNG ANH
  //    Visual Identity: BIG BEN CLOCK TOWER + RED LONDON DOUBLE-DECKER BUS + GIANT 3D "A B C" LETTERS + "HELLO!" SPEECH BUBBLE + UK/USA FLAGS
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(35, 0.18, -4);

    const glassBlue = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.22,
      roughness: 0.08,
      clearcoat: 1.0
    });

    // Modern International Academy Hall
    const wing = new THREE.Mesh(new THREE.BoxGeometry(10.2, 3.8, 4.6), glassBlue);
    wing.position.set(0.4, 1.9, -1.8);
    g.add(wing);

    // HERO #1: ICONIC LONDON BIG BEN CLOCK TOWER
    const clkTower = new THREE.Mesh(new THREE.BoxGeometry(3.2, 9.2, 3.2), creamWallMat);
    clkTower.position.set(-3.4, 4.6, -1.8);
    const clkSpire = new THREE.Mesh(new THREE.ConeGeometry(2.35, 3.2, 4), shinyGoldMat);
    clkSpire.rotation.y = Math.PI / 4;
    clkSpire.position.set(-3.4, 10.8, -1.8);
    const clkFace = new THREE.Mesh(
      new THREE.CircleGeometry(1.15, 22),
      new THREE.MeshBasicMaterial({ map: textures.clockMap })
    );
    clkFace.position.set(-3.4, 7.3, -0.16);
    g.add(clkTower, clkSpire, clkFace);

    // HERO #2: FLOATING "HELLO!" SPEECH BUBBLE SIGNBOARD above the building!
    const helloSign = new THREE.Group();
    helloSign.position.set(2.4, 6.2, -1.2);
    const hBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 2.6),
      new THREE.MeshBasicMaterial({ map: textures.helloBubbleMap, transparent: true, side: THREE.DoubleSide })
    );
    helloSign.add(hBoard);
    g.add(helloSign);
    anim.helloSign = helloSign;

    // HERO #3: RED LONDON DOUBLE-DECKER BUS parked in front!
    const bus = new THREE.Group();
    bus.position.set(-3.2, 0.2, 3.0);
    bus.rotation.y = 0.22;
    const redBusMat = new THREE.MeshPhysicalMaterial({ color: 0xdc2626, roughness: 0.16, clearcoat: 0.95 });
    const deck1 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.2, 1.8), redBusMat);
    deck1.position.y = 0.85;
    const band = new THREE.Mesh(new THREE.BoxGeometry(4.25, 0.22, 1.84), marbleMat);
    band.position.y = 1.5;
    const deck2 = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.15, 1.76), redBusMat);
    deck2.position.y = 2.15;
    bus.add(deck1, band, deck2);
    for (const wx of [-1.3, 1.3]) {
      for (const wz of [-0.9, 0.9]) {
        const wheel = new THREE.Mesh(
          new THREE.CylinderGeometry(0.38, 0.38, 0.25, 12),
          new THREE.MeshStandardMaterial({ color: 0x1e293b })
        );
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, 0.38, wz);
        bus.add(wheel);
      }
    }
    g.add(bus);

    // HERO #4: GIANT COLORFUL 3D LETTERS "A - B - C" on front-right plaza!
    const matA = new THREE.MeshPhysicalMaterial({ color: 0xef4444, clearcoat: 0.9, roughness: 0.2 });
    const matB = new THREE.MeshPhysicalMaterial({ color: 0xfacc15, clearcoat: 0.9, roughness: 0.2 });
    const matC = new THREE.MeshPhysicalMaterial({ color: 0x22c55e, clearcoat: 0.9, roughness: 0.2 });

    // Letter A
    const letA = new THREE.Group();
    letA.position.set(1.2, 0.2, 2.8);
    const aL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.5, 0.55), matA);
    aL.position.set(-0.45, 1.2, 0); aL.rotation.z = -0.24;
    const aR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.5, 0.55), matA);
    aR.position.set(0.45, 1.2, 0); aR.rotation.z = 0.24;
    const aBar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.4, 0.58), matA);
    aBar.position.set(0, 1.0, 0);
    letA.add(aL, aR, aBar);

    // Letter B
    const letB = new THREE.Group();
    letB.position.set(3.2, 0.2, 2.8);
    const bStem = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.4, 0.55), matB);
    bStem.position.set(-0.45, 1.2, 0);
    const bLoop1 = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.22, 8, 14), matB);
    bLoop1.position.set(0.0, 1.75, 0);
    const bLoop2 = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.22, 8, 14), matB);
    bLoop2.position.set(0.05, 0.75, 0);
    letB.add(bStem, bLoop1, bLoop2);

    // Letter C
    const letC = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.28, 10, 18, Math.PI * 1.45),
      matC
    );
    letC.position.set(5.3, 1.4, 2.8);
    letC.rotation.z = Math.PI * 0.28;
    g.add(letA, letB, letC);

    // Real UK Union Jack & USA Flags + International Flags
    const flagMaps = [textures.ukFlagMap, textures.usFlagMap, textures.ukFlagMap, textures.usFlagMap];
    for (let f = 0; f < 4; f++) {
      const fx = -5.6 + f * 3.8;
      const fz = 5.0;
      const fp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.2, 8), marbleMat);
      fp.position.set(fx, 1.6, fz);
      const fl = new THREE.Mesh(
        new THREE.BoxGeometry(1.45, 0.9, 0.08),
        new THREE.MeshStandardMaterial({ map: flagMaps[f], roughness: 0.4 })
      );
      fl.position.set(fx + 0.75, 2.75, fz);
      g.add(fp, fl);
    }

    registerLandmark('tieng-anh', g, 12.8, { x: -9, y: 15, z: 21 });
  }

  // =========================================================================
  // 9. CENTER-RIGHT: HƯỚNG NGHIỆP
  //    Visual Identity: MASSIVE N-E-S-W COMPASS ROSE PLAZA + MULTI-ARROW CAREER SIGNPOST + 3 CAREER ICONS (GOLDEN GEAR, MEDICAL CROSS, ROCKET)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(21.5, 0.18, 11);

    // HERO #1: MASSIVE ORNATE COMPASS ROSE DIAL ON THE PLAZA FLOOR + GIANT 3D NEEDLE
    const compassDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(5.8, 6.1, 0.32, 32),
      [
        shinyGoldMat,
        new THREE.MeshStandardMaterial({ map: textures.compassDialMap, roughness: 0.3 }),
        marbleMat
      ]
    );
    compassDisc.position.set(0, 0.16, 1.2);
    g.add(compassDisc);

    const needleGroup = new THREE.Group();
    needleGroup.position.set(0, 1.25, 1.2);
    const northTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.75, 3.4, 4),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.35 })
    );
    northTip.rotation.x = -Math.PI / 2;
    northTip.position.z = -1.7;
    const southTip = new THREE.Mesh(new THREE.ConeGeometry(0.75, 3.4, 4), shinyGoldMat);
    southTip.rotation.x = Math.PI / 2;
    southTip.position.z = 1.7;
    const hubCap = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 12), shinyGoldMat);
    needleGroup.add(northTip, southTip, hubCap);
    g.add(needleGroup);
    anim.compassNeedle = needleGroup;

    // HERO #2: CAREER PAVILION 1 (Left) — ENGINEERING WITH GIANT ROTATING GOLDEN GEAR!
    const engPav = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.7, 2.8, 8), warmWindowMat);
    engPav.position.set(-4.6, 1.4, -3.2);
    const engRoof = new THREE.Mesh(
      new THREE.ConeGeometry(3.1, 1.6, 8),
      new THREE.MeshPhysicalMaterial({ color: 0x0284c7, clearcoat: 0.9, roughness: 0.2 })
    );
    engRoof.position.set(-4.6, 3.6, -3.2);
    g.add(engPav, engRoof);

    const gearGroup = new THREE.Group();
    gearGroup.position.set(-4.6, 5.7, -3.2);
    const gearRing = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.38, 10, 20), shinyGoldMat);
    gearGroup.add(gearRing);
    for (let t = 0; t < 8; t++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 0.45), shinyGoldMat);
      const a = (t / 8) * Math.PI * 2;
      tooth.position.set(Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0);
      tooth.rotation.z = a;
      gearGroup.add(tooth);
    }
    g.add(gearGroup);
    anim.careerGear = gearGroup;

    // HERO #3: CAREER PAVILION 2 (Right) — HEALTHCARE/MEDICINE WITH GIANT 3D RED MEDICAL CROSS!
    const medPav = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.7, 2.8, 8), marbleMat);
    medPav.position.set(4.6, 1.4, -3.2);
    const medRoof = new THREE.Mesh(new THREE.ConeGeometry(3.1, 1.6, 8), shinyRedRoof);
    medRoof.position.set(4.6, 3.6, -3.2);
    const redCrossMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.4 });
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.3, 0.6), redCrossMat);
    crossV.position.set(4.6, 5.5, -3.2);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.75, 0.6), redCrossMat);
    crossH.position.set(4.6, 5.5, -3.2);
    g.add(medPav, medRoof, crossV, crossH);

    // HERO #4: FUTURE ROCKET LAUNCHPAD (Back-Center) + COLORFUL DIRECTIONAL SIGNPOST!
    const rocket = new THREE.Group();
    rocket.position.set(0, 0.4, -4.4);
    const rBody = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 4.2, 14), marbleMat);
    rBody.position.y = 2.4;
    const rNose = new THREE.Mesh(new THREE.ConeGeometry(0.98, 1.9, 14), shinyRedRoof);
    rNose.position.y = 5.45;
    const rWin = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), cyanGlowMat);
    rWin.position.set(0, 3.1, 0.92);
    for (let f = 0; f < 4; f++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.4, 1.1), shinyRedRoof);
      const fa = (f * Math.PI) / 2;
      fin.position.set(Math.sin(fa) * 1.15, 1.0, Math.cos(fa) * 1.15);
      fin.rotation.y = fa;
      rocket.add(fin);
    }
    rocket.add(rBody, rNose, rWin);
    g.add(rocket);

    // Multi-Arrow Directional Road Signpost
    const signPost = new THREE.Group();
    signPost.position.set(4.8, 0, 3.8);
    const spPole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 4.0, 8), woodMat);
    spPole.position.y = 2.0;
    signPost.add(spPole);
    const arrowCols = [0xef4444, 0xf59e0b, 0x10b981, 0x3b82f6];
    for (let a = 0; a < 4; a++) {
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.45, 0.18),
        new THREE.MeshStandardMaterial({ color: arrowCols[a] })
      );
      board.position.set((a % 2 === 0 ? 0.6 : -0.6), 3.6 - a * 0.58, 0);
      board.rotation.y = a * 0.55;
      signPost.add(board);
    }
    g.add(signPost);

    registerLandmark('huong-nghiep', g, 8.2, { x: -5, y: 14, z: 19 });
  }

  // =========================================================================
  // 10. FAR RIGHT: KHU GIẢI TRÍ
  //     Visual Identity: GIANT ROTATING FERRIS WHEEL + FLOATING HOT-AIR BALLOON + FULL BASKETBALL COURT WITH GIANT BOUNCING BALL + RUNNING TRACK
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(39.5, 0.18, 14.5);

    // Red-and-white Oval Running Track
    const trackOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(7.2, 7.2, 0.18, 32),
      new THREE.MeshStandardMaterial({ color: 0xe0533c, roughness: 0.42 })
    );
    trackOuter.scale.set(1.18, 1, 0.78);
    trackOuter.position.set(-1.6, 0.09, 4.3);
    const trackLane = new THREE.Mesh(
      new THREE.TorusGeometry(6.0, 0.1, 6, 32),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    trackLane.rotation.x = Math.PI / 2;
    trackLane.scale.set(1.18, 0.78, 1);
    trackLane.position.set(-1.6, 0.2, 4.3);
    g.add(trackOuter, trackLane);

    // Authentic Marked Basketball Court inside track
    const court = new THREE.Mesh(
      new THREE.BoxGeometry(7.6, 0.22, 4.8),
      new THREE.MeshStandardMaterial({ map: textures.courtMap, roughness: 0.35 })
    );
    court.position.set(-1.6, 0.14, 4.3);
    g.add(court);

    for (const side of [-3.6, 3.6]) {
      const hPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.2, 6), marbleMat);
      hPole.position.set(-1.6 + side, 1.1, 4.3);
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.9, 1.4), marbleMat);
      board.position.set(-1.6 + side * 0.94, 2.15, 4.3);
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.05, 6, 14),
        new THREE.MeshStandardMaterial({ color: 0xf97316 })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.set(-1.6 + side * 0.84, 1.9, 4.3);
      g.add(hPole, board, rim);
    }

    // HERO #1: OVERSIZED BOUNCING 3D BASKETBALL SCULPTURE!
    const bBall = new THREE.Group();
    bBall.position.set(-1.6, 1.4, 4.3);
    const ballMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 16, 16),
      new THREE.MeshPhysicalMaterial({ color: 0xf97316, roughness: 0.32, clearcoat: 0.5 })
    );
    const seam1 = new THREE.Mesh(new THREE.TorusGeometry(1.11, 0.05, 6, 20), new THREE.MeshBasicMaterial({ color: 0x1e293b }));
    const seam2 = seam1.clone();
    seam2.rotation.y = Math.PI / 2;
    bBall.add(ballMesh, seam1, seam2);
    g.add(bBall);
    anim.bouncingBall = bBall;

    // HERO #2: TALL ROTATING FERRIS WHEEL WITH STAR HUB & COLORFUL CABINS
    const fwBaseX = 3.8;
    const fwBaseZ = -4.2;
    const wheelRadius = 5.6;
    const hubY = 7.0;

    for (const sideZ of [-0.95, 0.95]) {
      const leg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 7.8, 8), marbleMat);
      leg1.position.set(fwBaseX - 2.2, 3.6, fwBaseZ + sideZ);
      leg1.rotation.z = -0.28;
      const leg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 7.8, 8), marbleMat);
      leg2.position.set(fwBaseX + 2.2, 3.6, fwBaseZ + sideZ);
      leg2.rotation.z = 0.28;
      g.add(leg1, leg2);
    }

    const wheelRotor = new THREE.Group();
    wheelRotor.position.set(fwBaseX, hubY, fwBaseZ);
    g.add(wheelRotor);
    anim.ferrisWheel = wheelRotor;

    const rimFront = new THREE.Mesh(new THREE.TorusGeometry(wheelRadius, 0.2, 8, 28), shinyGoldMat);
    rimFront.position.z = 0.55;
    const rimBack = rimFront.clone();
    rimBack.position.z = -0.55;
    const starHub = new THREE.Mesh(new THREE.SphereGeometry(0.95, 12, 12), glowingLanternMat);
    wheelRotor.add(rimFront, rimBack, starHub);

    const cabinColors = [0xff4d6d, 0x38bdf8, 0xfbbf24, 0x34d399, 0xa855f7, 0xfb7185, 0x22d3ee, 0xf97316];
    for (let c = 0; c < 8; c++) {
      const ang = (c / 8) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, wheelRadius * 2, 6), marbleMat);
      spoke.rotation.z = ang;
      if (c < 4) wheelRotor.add(spoke);

      const cabinPivot = new THREE.Group();
      cabinPivot.position.set(Math.cos(ang) * wheelRadius, Math.sin(ang) * wheelRadius, 0);
      const cabinMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 1.25, 1.05),
        new THREE.MeshStandardMaterial({ color: cabinColors[c], emissive: cabinColors[c], emissiveIntensity: 0.25 })
      );
      cabinMesh.position.y = -0.5;
      cabinPivot.add(cabinMesh);
      wheelRotor.add(cabinPivot);
      anim.ferrisCabins.push(cabinPivot);
    }

    // HERO #3: FLOATING COLORFUL HOT-AIR BALLOON hovering cheerfully above festival tents!
    const balloon = new THREE.Group();
    balloon.position.set(-4.8, 9.2, -3.5);
    const envelope = new THREE.Mesh(
      new THREE.SphereGeometry(2.3, 18, 14),
      new THREE.MeshPhysicalMaterial({ map: textures.stripedAwningMap, roughness: 0.28, clearcoat: 0.8 })
    );
    envelope.scale.set(1, 1.22, 1);
    const basket = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.85, 1.0), woodMat);
    basket.position.y = -3.4;
    const burnerGlow = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), glowingLanternMat);
    burnerGlow.position.y = -2.4;
    balloon.add(envelope, basket, burnerGlow);
    g.add(balloon);
    anim.hotAirBalloon = balloon;

    // Striped Circus Festival Big-Top Tent
    const tentBody = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.3, 1.8, 14), creamWallMat);
    tentBody.position.set(-3.2, 0.9, -3.6);
    const tentTop = new THREE.Mesh(
      new THREE.ConeGeometry(2.6, 2.0, 14),
      new THREE.MeshPhysicalMaterial({ map: textures.stripedAwningMap, roughness: 0.25, clearcoat: 0.8 })
    );
    tentTop.position.set(-3.2, 2.8, -3.6);
    g.add(tentBody, tentTop);

    registerLandmark('khu-giai-tri', g, 13.6, { x: -10, y: 16, z: 22 });
  }

  // =========================================================================
  // 11. BOTTOM WATERFRONT: CỬA HÀNG
  //     Visual Identity: GIANT 3D BUBBLE-TEA / CAFÉ CUP WITH STRAW + STACK OF GIANT BOOKS ON BOOKSTORE + GIANT SHOPPING BAG & ROTATING COIN + SAILBOATS
  // =========================================================================
  {
    const g = new THREE.Group();
    g.position.set(2, 0.18, 28.5);

    const stripedRoofMat = new THREE.MeshPhysicalMaterial({
      map: textures.stripedAwningMap,
      roughness: 0.22,
      clearcoat: 0.85
    });

    // Bustling Wooden Pier & Finger Dock
    const mainPier = new THREE.Mesh(new THREE.BoxGeometry(19.5, 0.38, 5.6), woodMat);
    mainPier.position.set(0, 0.36, 2.2);
    const fingerDock = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.34, 6.8), woodMat);
    fingerDock.position.set(0, 0.33, 7.4);
    g.add(mainPier, fingerDock);

    // HERO #1: WATERFRONT BOOKSTORE TOPPED WITH A STACK OF 3 GIANT COLORFUL HARDCOVER BOOKS!
    const bookstore = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3.3, 4.2), warmWindowMat);
    bookstore.position.set(-7.2, 1.8, -1.6);
    const bookRoof = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.45, 4.7), woodMat);
    bookRoof.position.set(-7.2, 3.65, -1.6);
    g.add(bookstore, bookRoof);

    const bookStackCols = [0x2563eb, 0x10b981, 0xf43f5e];
    for (let bk = 0; bk < 3; bk++) {
      const giantBook = new THREE.Mesh(
        new THREE.BoxGeometry(3.6 - bk * 0.25, 0.72, 2.6 - bk * 0.15),
        new THREE.MeshPhysicalMaterial({ color: bookStackCols[bk], roughness: 0.2, clearcoat: 0.9 })
      );
      giantBook.position.set(-7.2, 4.25 + bk * 0.74, -1.6);
      giantBook.rotation.y = (bk - 1) * 0.22;
      const pagesEdge = new THREE.Mesh(new THREE.BoxGeometry(3.3 - bk * 0.25, 0.56, 2.68 - bk * 0.15), marbleMat);
      pagesEdge.position.x = 0.15;
      giantBook.add(pagesEdge);
      g.add(giantBook);
    }

    // HERO #2: MAIN SOUVENIR SHOP WITH GIANT 3D SHOPPING BAG & ROTATING GOLDEN COIN (₫)!
    const mainShop = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.0, 3.8), creamWallMat);
    mainShop.position.set(0, 1.65, -1.5);
    const shopAwning = new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.8, 4), stripedRoofMat);
    shopAwning.rotation.y = Math.PI / 4;
    shopAwning.scale.set(1.15, 1, 0.85);
    shopAwning.position.set(0, 4.0, -1.5);
    g.add(mainShop, shopAwning);

    // Giant 3D Coral Shopping Bag + Rotating Golden Coin on Shop Roof!
    const bagGroup = new THREE.Group();
    bagGroup.position.set(-1.1, 5.4, -1.2);
    const bagBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 2.2, 1.1),
      new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.2, clearcoat: 0.9 })
    );
    const bagHandle = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.11, 8, 16, Math.PI),
      shinyGoldMat
    );
    bagHandle.position.y = 1.1;
    bagGroup.add(bagBody, bagHandle);
    g.add(bagGroup);

    const shopCoin = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.35, 20), shinyGoldMat);
    shopCoin.rotation.x = Math.PI / 2;
    shopCoin.position.set(1.4, 5.8, -1.2);
    g.add(shopCoin);
    anim.shopCoin = shopCoin;

    // HERO #3: HARBOR CAFÉ WITH GIANT 3D BUBBLE-TEA / MILK-TEA CUP, DOME LID & STRAW!
    const cafeStand = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.5, 2.6, 14), warmWindowMat);
    cafeStand.position.set(7.0, 1.45, -1.2);
    const cafeAwning = new THREE.Mesh(new THREE.ConeGeometry(2.9, 1.2, 14), stripedRoofMat);
    cafeAwning.position.set(7.0, 3.3, -1.2);
    g.add(cafeStand, cafeAwning);

    const bobaCup = new THREE.Group();
    bobaCup.position.set(7.0, 5.2, -1.2);
    bobaCup.rotation.z = -0.1;
    const cupBody = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 0.82, 2.4, 16),
      new THREE.MeshPhysicalMaterial({ color: 0xfde68a, roughness: 0.15, clearcoat: 0.95 })
    );
    const cupDome = new THREE.Mesh(
      new THREE.SphereGeometry(1.16, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
      new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.55, transparent: true, opacity: 0.8, roughness: 0.08 })
    );
    cupDome.position.y = 1.2;
    const straw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 2.1, 10),
      new THREE.MeshStandardMaterial({ color: 0xec4899 })
    );
    straw.position.set(0.3, 2.0, 0);
    straw.rotation.z = -0.22;
    // Cute dark tapioca pearls visible at bottom of cup
    for (let p = 0; p < 6; p++) {
      const pearl = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0x29170e })
      );
      const pa = (p / 6) * Math.PI * 2;
      pearl.position.set(Math.cos(pa) * 0.72, -0.85, Math.sin(pa) * 0.72);
      bobaCup.add(pearl);
    }
    bobaCup.add(cupBody, cupDome, straw);
    g.add(bobaCup);

    // Outdoor Café Tables with Parasols on the Pier
    const parasolColors = [0xf43f5e, 0xf59e0b, 0x06b6d4, 0x10b981];
    for (let t = 0; t < 4; t++) {
      const tx = -6.0 + t * 4.0;
      const tz = 2.5;
      const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.14, 12), marbleMat);
      tbl.position.set(tx, 1.05, tz);
      const umb = new THREE.Mesh(
        new THREE.ConeGeometry(1.4, 0.7, 10),
        new THREE.MeshStandardMaterial({ color: parasolColors[t], roughness: 0.35 })
      );
      umb.position.set(tx, 2.1, tz);
      const uPole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.6, 6), marbleMat);
      uPole.position.set(tx, 1.3, tz);
      g.add(tbl, umb, uPole);
    }

    // Charming Sailboats with Bright White & Colorful Triangular Sails moored at docks!
    const boatSpecs = [
      [-6.0, 7.6, 0.22, 0xff5964],
      [6.0, 7.4, -0.25, 0x38bdf8],
      [3.4, 9.8, 0.38, 0xfbbf24]
    ];
    for (let b = 0; b < boatSpecs.length; b++) {
      const [bx, bz, rot, sailCol] = boatSpecs[b];
      const boat = new THREE.Group();
      boat.position.set(bx, 0.08, bz);
      boat.rotation.y = rot;

      const hull = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.6, 3.5), woodMat);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.2, 6), marbleMat);
      mast.position.y = 1.6;

      // Crisp triangular sail
      const sailGeo = new THREE.ConeGeometry(1.25, 2.5, 3);
      sailGeo.scale(0.18, 1, 1);
      const sail = new THREE.Mesh(
        sailGeo,
        new THREE.MeshStandardMaterial({ color: sailCol, roughness: 0.35 })
      );
      sail.position.set(0, 1.85, 0.25);

      boat.add(hull, mast, sail);
      g.add(boat);
      anim.boats.push({ mesh: boat, baseY: 0.08, phase: b * 1.9 });
    }

    registerLandmark('cua-hang', g, 8.2, { x: 0, y: 14, z: 21 });
  }

  // =========================================================================
  // 12. LUSH STYLIZED CAMPUS TREES & PINK/CORAL BLOSSOM TREES
  // =========================================================================
  const treeGroup = new THREE.Group();
  scene.add(treeGroup);

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c4a2d, roughness: 0.8 });
  const greenMats = [
    new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.52 }),
    new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.55 }),
    new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.48 })
  ];
  const blossomMats = [
    new THREE.MeshStandardMaterial({ color: 0xff8fab, roughness: 0.45 }),
    new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.45 })
  ];

  const treeSpots = [
    [-11, -14, 1.1, true], [10, -16, 1.1, true], [-9, 9, 1.05, true],
    [11, 4, 1.1, true], [-25, -11, 1.15, false], [-25, 8, 1.1, true],
    [22, -12, 1.15, false], [25, 2, 1.05, true], [-46, -13, 1.25, false],
    [-46, 10, 1.2, false], [-18, 25, 1.1, true], [17, 23, 1.1, true],
    [46, -13, 1.2, false], [-16, -25, 1.25, false], [16, -25, 1.25, false],
    [32, 25, 1.1, false], [-39, 27, 1.1, false], [49, 2, 1.15, true],
    [-49, -2, 1.15, true], [-9, 18, 1.0, false], [9, 17, 1.05, true]
  ];

  for (let i = 0; i < treeSpots.length; i++) {
    const [tx, tz, sc, isBlossom] = treeSpots[i];
    const t = new THREE.Group();
    t.position.set(tx, 0.12, tz);

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.36, 1.8, 7), trunkMat);
    trunk.position.y = 0.9;
    trunk.castShadow = true;
    t.add(trunk);

    const leafMat = isBlossom
      ? blossomMats[i % blossomMats.length]
      : greenMats[i % greenMats.length];

    const c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.45, 1), leafMat);
    c1.position.y = 2.35;
    c1.castShadow = true;
    t.add(c1);

    const c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.0, 1), leafMat);
    c2.position.set(0.65, 2.0, 0.35);
    c2.castShadow = true;
    t.add(c2);

    t.scale.setScalar(sc);
    treeGroup.add(t);
  }

  return {
    landmarksGroup,
    pickables,
    anchors,
    update(time, dt) {
      // Ferris wheel + upright cabins
      if (anim.ferrisWheel) {
        anim.ferrisWheel.rotation.z += dt * 0.42;
        const r = anim.ferrisWheel.rotation.z;
        for (const cab of anim.ferrisCabins) {
          cab.rotation.z = -r;
        }
      }
      // Floating carnival hot-air balloon & bouncing basketball
      if (anim.hotAirBalloon) {
        anim.hotAirBalloon.position.y = 9.2 + Math.sin(time * 1.3) * 0.75;
        anim.hotAirBalloon.rotation.y = time * 0.35;
      }
      if (anim.bouncingBall) {
        anim.bouncingBall.position.y = 1.25 + Math.abs(Math.sin(time * 3.8)) * 1.45;
        anim.bouncingBall.rotation.x = time * 2.2;
      }
      // Geography Earth globe & Economics/Law Scales of Justice
      if (anim.globeMesh) {
        anim.globeMesh.rotation.y = time * 0.7;
      }
      if (anim.scalesBeam) {
        anim.scalesBeam.rotation.z = Math.sin(time * 1.6) * 0.14;
      }
      // Math geometry rings & rotating 3D Rubik's Cube
      if (anim.mathRings.length >= 2) {
        anim.mathRings[0].rotation.z = time * 0.7;
        anim.mathRings[1].rotation.x = time * 0.55;
      }
      if (anim.rubikCube) {
        anim.rubikCube.rotation.y = time * 0.85;
        anim.rubikCube.rotation.x = Math.sin(time * 0.9) * 0.35;
        anim.rubikCube.position.y = 4.2 + Math.sin(time * 2.0) * 0.35;
      }
      // Science: Physics Bohr Atom, Biology DNA Helix & Chemistry Flask Bubbles
      for (let i = 0; i < anim.atomRings.length; i++) {
        anim.atomRings[i].rotation.y = time * (1.8 + i * 0.4);
      }
      if (anim.dnaHelix) {
        anim.dnaHelix.rotation.y = time * 0.95;
      }
      for (const b of anim.flaskBubbles) {
        const cycle = (time * 1.7 + b.offset) % 4.5;
        b.mesh.position.y = 4.2 + cycle * 1.15;
        const s = Math.sin((cycle / 4.5) * Math.PI);
        b.mesh.scale.setScalar(Math.max(0.1, s));
      }
      // Career Orientation: Compass needle & Golden Engineering Gear
      if (anim.compassNeedle) {
        anim.compassNeedle.rotation.y = Math.sin(time * 0.9) * 0.55;
      }
      if (anim.careerGear) {
        anim.careerGear.rotation.z = -time * 0.9;
      }
      // Cyber & AI: Robot Head friendly look-around, Holo Screen bobbing & AI Drone
      if (anim.aiRobotHead) {
        anim.aiRobotHead.rotation.y = Math.sin(time * 0.95) * 0.26;
      }
      if (anim.aiHoloScreen) {
        anim.aiHoloScreen.position.y = 4.3 + Math.sin(time * 2.1) * 0.3;
      }
      if (anim.aiDrone) {
        anim.aiDrone.position.x = Math.cos(time * 1.4) * 4.2;
        anim.aiDrone.position.z = Math.sin(time * 1.4) * 4.2;
        anim.aiDrone.position.y = 10.2 + Math.sin(time * 2.8) * 0.45;
      }
      // English "HELLO!" speech bubble & Teacher Golden School Bell
      if (anim.helloSign) {
        anim.helloSign.position.y = 6.2 + Math.sin(time * 2.2) * 0.32;
      }
      if (anim.schoolBell) {
        anim.schoolBell.rotation.z = Math.sin(time * 3.0) * 0.25;
      }
      // Waterfront Shop Coin & Sailboats
      if (anim.shopCoin) {
        anim.shopCoin.rotation.z = time * 1.5;
      }
      if (anim.observatoryDome) {
        anim.observatoryDome.rotation.y = Math.sin(time * 0.25) * 0.65;
      }
      for (const b of anim.boats) {
        b.mesh.position.y = b.baseY + Math.sin(time * 2.1 + b.phase) * 0.13;
        b.mesh.rotation.z = Math.cos(time * 1.7 + b.phase) * 0.06;
      }
    }
  };
}
