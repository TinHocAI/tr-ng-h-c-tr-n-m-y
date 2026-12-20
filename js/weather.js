import * as THREE from 'three';

const TIER_ATMOSPHERES = {
  1: {
    // Tầng Mây 1 (1.000m) — Lớp 10: Bình Minh Nắng Sớm & Cầu Vồng Tươi Sáng
    topColor: 0x228be6,
    midColor: 0x7be0ff,
    horizonColor: 0xeafff5,
    sunHalo: 1.0,
    rainbow: 0.92,
    godRays: 0.30,
    rain: 0.20,
    aurora: 0.0,
    stars: 0.0,
    cloudEmissive: 0xfff8e7,
    seaCloudY: -10.5,
    petalTint: 0xffa6c1
  },
  2: {
    // Tầng Mây 2 (3.000m) — Lớp 11: Sau Cơn Mưa • Cầu Vồng Đôi Rực Rỡ
    topColor: 0x1b64e0,
    midColor: 0x62cbfa,
    horizonColor: 0xfff0bd,
    sunHalo: 1.1,
    rainbow: 1.12,
    godRays: 0.38,
    rain: 0.34,
    aurora: 0.0,
    stars: 0.0,
    cloudEmissive: 0xfff0c4,
    seaCloudY: -7.5,
    petalTint: 0xff7597
  },
  3: {
    // Tầng Mây 3 (6.000m) — Lớp 12: Hoàng Kim Vũ Môn (Mùa Thi Rực Lửa)
    topColor: 0x4c1d95,
    midColor: 0xf97316,
    horizonColor: 0xffe066,
    sunHalo: 1.35,
    rainbow: 0.68,
    godRays: 0.54,
    rain: 0.08,
    aurora: 0.0,
    stars: 0.18,
    cloudEmissive: 0xffb36b,
    seaCloudY: -5.5,
    petalTint: 0xff4d4d
  },
  4: {
    // Tầng Mây 4 (10.000m+) — Bách Khoa Mở Rộng: Tinh Vân Cực Quang & Ngàn Sao
    topColor: 0x05091f,
    midColor: 0x152259,
    horizonColor: 0x3b1578,
    sunHalo: 0.15,
    rainbow: 0.18,
    godRays: 0.12,
    rain: 0.04,
    aurora: 1.05,
    stars: 1.0,
    cloudEmissive: 0x6ee7b7,
    seaCloudY: -4.2,
    petalTint: 0x7dd3fc
  }
};

export function buildWeatherAndAtmosphere(scene, textures) {
  const weatherGroup = new THREE.Group();
  scene.add(weatherGroup);

  // 1. Dynamic 4-Tier Sky Dome Shader
  const skyGeo = new THREE.SphereGeometry(285, 32, 24);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color(0x228be6) },
      uMidColor: { value: new THREE.Color(0x7be0ff) },
      uHorizonColor: { value: new THREE.Color(0xeafff5) },
      uSunPos: { value: new THREE.Vector3(-45, 42, -75) },
      uSunHalo: { value: 1.0 }
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunPos;
      uniform float uSunHalo;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 1.35 + 0.18, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.42, h));
        col = mix(col, uTopColor, smoothstep(0.38, 0.95, h));

        vec3 sunDir = normalize(uSunPos);
        float sunAmt = max(dot(dir, sunDir), 0.0);
        col += vec3(1.0, 0.88, 0.55) * pow(sunAmt, 9.0) * 0.46 * uSunHalo;
        col += vec3(1.0, 0.96, 0.8) * pow(sunAmt, 48.0) * 0.62 * uSunHalo;

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  weatherGroup.add(new THREE.Mesh(skyGeo, skyMat));

  // 2. Brilliant Radiant DOUBLE RAINBOW Arching Across the Upper Sky
  const rainbowPlaneGeo = new THREE.PlaneGeometry(150, 76, 1, 1);
  const rainbowMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0.95 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;

      vec3 spectrum(float t) {
        vec3 violet = vec3(0.58, 0.25, 0.98);
        vec3 blue   = vec3(0.20, 0.58, 1.00);
        vec3 cyan   = vec3(0.18, 0.92, 0.86);
        vec3 green  = vec3(0.26, 0.95, 0.42);
        vec3 yellow = vec3(1.00, 0.92, 0.22);
        vec3 orange = vec3(1.00, 0.55, 0.15);
        vec3 red    = vec3(1.00, 0.22, 0.28);

        vec3 c = mix(violet, blue, smoothstep(0.0, 0.18, t));
        c = mix(c, cyan,   smoothstep(0.18, 0.34, t));
        c = mix(c, green,  smoothstep(0.34, 0.50, t));
        c = mix(c, yellow, smoothstep(0.50, 0.68, t));
        c = mix(c, orange, smoothstep(0.68, 0.84, t));
        c = mix(c, red,    smoothstep(0.84, 1.00, t));
        return c;
      }

      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y * 1.18 - 0.12);
        float r = length(p);
        float angleFade = smoothstep(-0.02, 0.26, p.y) * smoothstep(1.05, 0.62, abs(p.x));

        float t1 = (r - 0.64) / 0.11;
        float mask1 = smoothstep(0.0, 0.16, t1) * (1.0 - smoothstep(0.84, 1.0, t1));
        vec3 col1 = spectrum(clamp(t1, 0.0, 1.0)) * mask1 * 0.92;

        float glow1 = exp(-pow((r - 0.695) / 0.085, 2.0)) * 0.22;

        float t2 = 1.0 - ((r - 0.82) / 0.10);
        float mask2 = smoothstep(0.0, 0.2, t2) * (1.0 - smoothstep(0.8, 1.0, t2));
        vec3 col2 = spectrum(clamp(t2, 0.0, 1.0)) * mask2 * 0.52;

        float shimmer = 0.94 + 0.06 * sin(uTime * 1.5 + p.x * 4.0);
        vec3 finalCol = (col1 + col2 + vec3(1.0, 0.97, 0.88) * glow1) * angleFade * shimmer * uIntensity;
        float alpha = clamp((mask1 * 0.85 + mask2 * 0.5 + glow1) * angleFade * uIntensity, 0.0, 0.95);

        gl_FragColor = vec4(finalCol, alpha);
      }
    `
  });
  const rainbowMesh = new THREE.Mesh(rainbowPlaneGeo, rainbowMat);
  rainbowMesh.position.set(0, -7.0, -68);
  rainbowMesh.rotation.x = 0.16;
  weatherGroup.add(rainbowMesh);

  // 2B. TẦNG MÂY 4 AURORA BOREALIS (CỰC QUANG TINH VÂN) & TWINKLING 3D STARFIELD
  const auroraMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0.0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        float wave1 = sin(vUv.x * 9.0 + uTime * 0.9) * 0.12 + cos(vUv.x * 15.0 - uTime * 1.2) * 0.06;
        float band = exp(-pow((vUv.y - 0.52 - wave1) / 0.19, 2.0));
        float streaks = 0.65 + 0.35 * sin(vUv.x * 38.0 + uTime * 1.7);
        float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
        vec3 cGreen = vec3(0.15, 0.98, 0.68);
        vec3 cPurple = vec3(0.65, 0.32, 0.98);
        vec3 cCyan = vec3(0.22, 0.82, 1.0);
        vec3 col = mix(cGreen, cCyan, smoothstep(0.3, 0.6, vUv.y));
        col = mix(col, cPurple, smoothstep(0.55, 0.85, vUv.y + wave1));
        float alpha = band * streaks * edge * uIntensity * 0.85;
        gl_FragColor = vec4(col * alpha * 1.3, alpha);
      }
    `
  });
  const auroraMesh = new THREE.Mesh(new THREE.PlaneGeometry(175, 48), auroraMat);
  auroraMesh.position.set(0, 14, -72);
  auroraMesh.rotation.x = 0.12;
  weatherGroup.add(auroraMesh);

  // Twinkling 3D Starfield Dome for Tier 3 & Tier 4
  const starCount = 560;
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.46;
    const rad = 185 + Math.random() * 55;
    starPos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = rad * Math.cos(phi) - 10;
    starPos[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta) - 20;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 1.35,
    transparent: true,
    opacity: 0.0,
    depthWrite: false
  });
  const starPoints = new THREE.Points(starGeo, starMat);
  weatherGroup.add(starPoints);

  // 3. Parting Upper-Sky Clouds + NEW Billowing Sea-of-Clouds Ring Around Island Altitude!
  const clouds = [];
  const cloudBrightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff3d1,
    emissiveIntensity: 0.3,
    roughness: 0.85
  });
  const cloudShadowMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    emissive: 0x93c5fd,
    emissiveIntensity: 0.14,
    roughness: 0.9
  });

  function buildCloudCluster(x, y, z, scale = 1, isSilverLined = true, parent = weatherGroup) {
    const cg = new THREE.Group();
    cg.position.set(x, y, z);
    const puffs = [
      [0, 0, 0, 4.2],
      [-3.4, -0.6, 0.5, 3.1],
      [3.5, -0.5, -0.3, 3.3],
      [-1.6, 1.5, -0.2, 2.9],
      [1.8, 1.3, 0.4, 2.8],
      [5.5, -1.0, 0.2, 2.2],
      [-5.4, -1.0, -0.2, 2.3]
    ];
    for (const [px, py, pz, pr] of puffs) {
      const mat = isSilverLined && py >= -0.5 ? cloudBrightMat : cloudShadowMat;
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(pr, 1), mat);
      puff.position.set(px, py, pz);
      puff.scale.set(1.25, 0.8, 0.9);
      cg.add(puff);
    }
    cg.scale.setScalar(scale);
    parent.add(cg);
    return cg;
  }

  const skyCloudSpecs = [
    [-48, 15, -62, 1.55, true],
    [-31, 19, -66, 1.3, true],
    [-64, 11, -54, 1.4, false],
    [32, 18.5, -65, 1.35, true],
    [49, 14.5, -60, 1.55, true],
    [65, 10.5, -50, 1.3, false],
    [-74, 3, -15, 1.25, true],
    [75, 4, -10, 1.3, true]
  ];
  for (const [x, y, z, sc, sl] of skyCloudSpecs) {
    const cg = buildCloudCluster(x, y, z, sc, sl);
    clouds.push({ mesh: cg, baseX: x, baseY: y, phase: x * 0.13 });
  }

  // Sea of Clouds Ring floating around & below the island perimeter (shifts altitude with Cloud Tier!)
  const seaOfCloudsGroup = new THREE.Group();
  seaOfCloudsGroup.position.y = -9.5;
  weatherGroup.add(seaOfCloudsGroup);
  const seaClouds = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    const rx = 74 + (i % 3) * 11;
    const rz = 56 + (i % 2) * 10;
    const cx = Math.cos(ang) * rx;
    const cz = Math.sin(ang) * rz;
    const cy = (i % 3 - 1) * 2.8;
    const sc = 1.15 + (i % 3) * 0.25;
    const cg = buildCloudCluster(cx, cy, cz, sc, true, seaOfCloudsGroup);
    cg.rotation.y = -ang + Math.PI / 2;
    seaClouds.push({ mesh: cg, ang, rx, rz, baseY: cy, speed: 0.025 + (i % 3) * 0.008 });
  }

  // 4. Golden Sunbeams (God Rays)
  const godRayMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.32 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float xFade = pow(max(sin(vUv.x * 3.14159265), 0.0), 1.7);
        float yFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.18, vUv.y);
        float pulse = 0.85 + 0.15 * sin(uTime * 1.3 + vUv.y * 3.0);
        gl_FragColor = vec4(vec3(1.0, 0.91, 0.58), xFade * yFade * uOpacity * pulse);
      }
    `
  });

  const rayConfigs = [
    { x: -24, y: 21, z: -36, w: 13, h: 64, rz: -0.44, rx: 0.18 },
    { x: -12, y: 22, z: -28, w: 16, h: 68, rz: -0.42, rx: 0.22 },
    { x: 2, y: 21, z: -18, w: 14, h: 66, rz: -0.40, rx: 0.25 },
    { x: 16, y: 20, z: -12, w: 12, h: 62, rz: -0.39, rx: 0.22 },
    { x: -6, y: 20, z: 4, w: 15, h: 60, rz: -0.41, rx: 0.30 }
  ];
  for (const rc of rayConfigs) {
    const ray = new THREE.Mesh(new THREE.PlaneGeometry(rc.w, rc.h), godRayMat);
    ray.position.set(rc.x, rc.y, rc.z);
    ray.rotation.z = rc.rz;
    ray.rotation.x = rc.rx;
    weatherGroup.add(ray);
  }

  // 5. Waterfall & Cliff Rising Steam / Mist Sprites
  const steamParticles = [];
  const steamZones = [[-16.5, 39.2], [19.5, 38.5], [-50.0, -13.5], [0, 39.5]];
  for (let i = 0; i < 64; i++) {
    const [zx, zz] = steamZones[i % steamZones.length];
    const mat = new THREE.SpriteMaterial({
      map: textures.mistSprite,
      color: 0xf0f9ff,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(zx + (Math.random() - 0.5) * 8, -16 + (i / 64) * 18, zz + (Math.random() - 0.5) * 4);
    const baseScale = 4.5 + Math.random() * 5.5;
    sp.scale.set(baseScale, baseScale * 0.75, 1);
    weatherGroup.add(sp);
    steamParticles.push({ sprite: sp, zx, zz, speed: 1.4 + Math.random() * 1.3, offset: Math.random() * 10 });
  }

  // 6. Sun-Shower Rain Mist Streaks
  const rainCount = 360;
  const rainGeo = new THREE.BufferGeometry();
  const rainPositions = new Float32Array(rainCount * 6);
  const rainSeeds = [];
  for (let i = 0; i < rainCount; i++) {
    const rx = (Math.random() - 0.5) * 125;
    const ry = Math.random() * 44;
    const rz = (Math.random() - 0.5) * 96;
    rainSeeds.push({ x: rx, y: ry, z: rz, speed: 15 + Math.random() * 9 });
    rainPositions[i * 6] = rx;
    rainPositions[i * 6 + 1] = ry;
    rainPositions[i * 6 + 2] = rz;
    rainPositions[i * 6 + 3] = rx + 0.35;
    rainPositions[i * 6 + 4] = ry - 1.35;
    rainPositions[i * 6 + 5] = rz;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: 0xfff8dc, transparent: true, opacity: 0.25 });
  weatherGroup.add(new THREE.LineSegments(rainGeo, rainMat));

  // 7. Falling Blossom Petals / Stardust Particles
  const petalCount = 180;
  const petalGeo = new THREE.BufferGeometry();
  const petalPos = new Float32Array(petalCount * 3);
  const petalData = [];
  for (let i = 0; i < petalCount; i++) {
    const px = (Math.random() - 0.5) * 105;
    const py = 1 + Math.random() * 26;
    const pz = (Math.random() - 0.5) * 78;
    petalPos[i * 3] = px;
    petalPos[i * 3 + 1] = py;
    petalPos[i * 3 + 2] = pz;
    petalData.push({
      x: px,
      y: py,
      z: pz,
      fallSpeed: 1.4 + Math.random() * 1.3,
      phase: Math.random() * Math.PI * 2
    });
  }
  petalGeo.setAttribute('position', new THREE.BufferAttribute(petalPos, 3));
  const petalMat = new THREE.PointsMaterial({
    map: textures.petalSprite,
    color: 0xffa6c1,
    size: 0.88,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    alphaTest: 0.05
  });
  weatherGroup.add(new THREE.Points(petalGeo, petalMat));

  // 8. INTERACTIVE TOUCH / SWIPE CLOUD-MIST LAYER ("Chạm hoặc vuốt thì khói sương bay nhẹ đi")
  const interactiveMist = [];
  for (let i = 0; i < 52; i++) {
    const hx = (Math.random() - 0.5) * 88;
    const hz = (Math.random() - 0.5) * 64 - 2;
    const hy = 2.2 + Math.random() * 6.4;
    const baseOpacity = 0.22 + Math.random() * 0.14;
    const mat = new THREE.SpriteMaterial({
      map: textures.mistSprite,
      color: 0xffffff,
      transparent: true,
      opacity: baseOpacity,
      depthWrite: false
    });
    const sp = new THREE.Sprite(mat);
    const sc = 8.5 + Math.random() * 7.5;
    sp.scale.set(sc * 1.35, sc * 0.78, 1);
    sp.position.set(hx, hy, hz);
    weatherGroup.add(sp);
    interactiveMist.push({
      sprite: sp,
      hx,
      hy,
      hz,
      dx: 0,
      dy: 0,
      dz: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      rotVel: 0,
      baseOpacity,
      alphaFactor: 1.0,
      baseScale: sc,
      phase: Math.random() * Math.PI * 2
    });
  }

  // Soft Wafting Smoke-Gust Pool spawned directly along touch/swipe path
  const gustPool = [];
  let gustCursor = 0;
  for (let i = 0; i < 28; i++) {
    const mat = new THREE.SpriteMaterial({
      map: textures.mistSprite,
      color: 0xf8fafc,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    weatherGroup.add(sp);
    gustPool.push({
      sprite: sp,
      life: 0,
      maxLife: 1.3,
      vx: 0,
      vy: 0,
      vz: 0,
      startScale: 4
    });
  }

  function spawnGustPuff(wx, wy, wz, dirX, dirZ, force = 1) {
    const g = gustPool[gustCursor % gustPool.length];
    gustCursor++;
    g.life = 0.001;
    g.maxLife = 1.15 + Math.random() * 0.45;
    g.startScale = 3.6 + Math.random() * 2.8;
    g.vx = dirX * (6.5 + Math.random() * 4) * force + (Math.random() - 0.5) * 3.2;
    g.vz = dirZ * (6.5 + Math.random() * 4) * force + (Math.random() - 0.5) * 3.2;
    g.vy = 1.6 + Math.random() * 1.6;
    g.sprite.position.set(
      wx + (Math.random() - 0.5) * 2.2,
      wy + Math.random() * 1.2,
      wz + (Math.random() - 0.5) * 2.2
    );
    g.sprite.scale.set(g.startScale * 1.25, g.startScale * 0.85, 1);
    g.sprite.material.opacity = 0.42;
    g.sprite.visible = true;
  }

  function applyWindImpulse(worldPt, dirX = 0, dirZ = 0, strength = 1.0, spawnSmoke = true) {
    const radius = 19.5;
    for (const m of interactiveMist) {
      const cx = m.sprite.position.x;
      const cz = m.sprite.position.z;
      const rx = cx - worldPt.x;
      const rz = cz - worldPt.z;
      const dist = Math.hypot(rx, rz);
      if (dist < radius) {
        const falloff = Math.pow(1 - dist / radius, 1.5);
        const inv = dist > 0.05 ? 1 / dist : 1;
        const pushX = (rx * inv * 0.65 + dirX * 1.15) * falloff * 14 * strength;
        const pushZ = (rz * inv * 0.65 + dirZ * 1.15) * falloff * 14 * strength;
        m.vx += pushX;
        m.vz += pushZ;
        m.vy += falloff * 2.8 * strength;
        m.rotVel += (dirX - dirZ) * falloff * 0.6;
        m.alphaFactor = Math.max(0.05, m.alphaFactor - falloff * 0.55 * strength);
      }
    }
    if (spawnSmoke) {
      spawnGustPuff(worldPt.x, Math.max(1.6, worldPt.y), worldPt.z, dirX, dirZ, Math.min(1.6, strength));
    }
  }

  // Target interpolation state for smooth 4-tier transitions
  let currentTier = 2;
  const target = {
    topColor: new THREE.Color(TIER_ATMOSPHERES[2].topColor),
    midColor: new THREE.Color(TIER_ATMOSPHERES[2].midColor),
    horizonColor: new THREE.Color(TIER_ATMOSPHERES[2].horizonColor),
    cloudEmissive: new THREE.Color(TIER_ATMOSPHERES[2].cloudEmissive),
    petalTint: new THREE.Color(TIER_ATMOSPHERES[2].petalTint),
    sunHalo: TIER_ATMOSPHERES[2].sunHalo,
    rainbow: TIER_ATMOSPHERES[2].rainbow,
    godRays: TIER_ATMOSPHERES[2].godRays,
    rain: TIER_ATMOSPHERES[2].rain,
    aurora: TIER_ATMOSPHERES[2].aurora,
    stars: TIER_ATMOSPHERES[2].stars,
    seaCloudY: TIER_ATMOSPHERES[2].seaCloudY
  };

  function applyPreset(preset) {
    target.topColor.setHex(preset.topColor);
    target.midColor.setHex(preset.midColor);
    target.horizonColor.setHex(preset.horizonColor);
    target.cloudEmissive.setHex(preset.cloudEmissive);
    target.petalTint.setHex(preset.petalTint);
    target.sunHalo = preset.sunHalo;
    target.rainbow = preset.rainbow;
    target.godRays = preset.godRays;
    target.rain = preset.rain;
    target.aurora = preset.aurora;
    target.stars = preset.stars;
    target.seaCloudY = preset.seaCloudY;
  }

  return {
    weatherGroup,
    applyWindImpulse,
    partCloudsAt(worldPt) {
      applyWindImpulse(worldPt, 0, -0.4, 1.45, true);
    },
    setCloudTier(tier) {
      currentTier = tier;
      const preset = TIER_ATMOSPHERES[tier] || TIER_ATMOSPHERES[2];
      applyPreset(preset);
    },
    getCloudTier() {
      return currentTier;
    },
    setWeatherMode(mode) {
      if (mode === 'sun-shower') applyPreset(TIER_ATMOSPHERES[2]);
      else if (mode === 'golden-hour') applyPreset(TIER_ATMOSPHERES[3]);
      else if (mode === 'fresh-rain') applyPreset(TIER_ATMOSPHERES[1]);
      else if (mode === 'nebula') applyPreset(TIER_ATMOSPHERES[4]);
    },
    update(time, dt) {
      const k = Math.min(1, dt * 2.6);

      // Smoothly interpolate all sky & atmosphere uniforms toward active Cloud Tier
      skyMat.uniforms.uTopColor.value.lerp(target.topColor, k);
      skyMat.uniforms.uMidColor.value.lerp(target.midColor, k);
      skyMat.uniforms.uHorizonColor.value.lerp(target.horizonColor, k);
      skyMat.uniforms.uSunHalo.value += (target.sunHalo - skyMat.uniforms.uSunHalo.value) * k;

      rainbowMat.uniforms.uTime.value = time;
      rainbowMat.uniforms.uIntensity.value += (target.rainbow - rainbowMat.uniforms.uIntensity.value) * k;

      auroraMat.uniforms.uTime.value = time;
      auroraMat.uniforms.uIntensity.value += (target.aurora - auroraMat.uniforms.uIntensity.value) * k;

      starMat.opacity += (target.stars - starMat.opacity) * k;
      starPoints.rotation.y = time * 0.012;

      godRayMat.uniforms.uTime.value = time;
      godRayMat.uniforms.uOpacity.value += (target.godRays - godRayMat.uniforms.uOpacity.value) * k;
      rainMat.opacity += (target.rain - rainMat.opacity) * k;

      cloudBrightMat.emissive.lerp(target.cloudEmissive, k);
      petalMat.color.lerp(target.petalTint, k);
      seaOfCloudsGroup.position.y += (target.seaCloudY - seaOfCloudsGroup.position.y) * k;

      // Drift upper parting clouds
      for (const c of clouds) {
        c.mesh.position.x = c.baseX + Math.sin(time * 0.22 + c.phase) * 2.6;
        c.mesh.position.y = c.baseY + Math.cos(time * 0.3 + c.phase) * 0.55;
      }

      // Orbit billowing Sea of Clouds slowly around the floating island
      for (const sc of seaClouds) {
        const a = sc.ang + time * sc.speed;
        sc.mesh.position.x = Math.cos(a) * sc.rx;
        sc.mesh.position.z = Math.sin(a) * sc.rz;
        sc.mesh.position.y = sc.baseY + Math.sin(time * 0.7 + sc.ang) * 0.9;
        sc.mesh.rotation.y = -a + Math.PI / 2;
      }

      // Rising waterfall steam
      for (const sp of steamParticles) {
        sp.sprite.position.y += sp.speed * dt;
        sp.sprite.position.x += Math.sin(time * 0.8 + sp.offset) * 0.4 * dt;
        if (sp.sprite.position.y > 4.2) {
          sp.sprite.position.y = -17;
          sp.sprite.position.x = sp.zx + (Math.random() - 0.5) * 8;
        }
        const norm = (sp.sprite.position.y + 17) / 21.2;
        sp.sprite.material.opacity = Math.sin(Math.min(1, Math.max(0, norm)) * Math.PI) * 0.44;
      }

      // Sun-shower droplets
      const rArr = rainGeo.attributes.position.array;
      for (let i = 0; i < rainCount; i++) {
        const s = rainSeeds[i];
        s.y -= s.speed * dt;
        s.x += 3.2 * dt;
        if (s.y < 0) {
          s.y = 42;
          s.x = (Math.random() - 0.5) * 125;
        }
        rArr[i * 6] = s.x;
        rArr[i * 6 + 1] = s.y;
        rArr[i * 6 + 2] = s.z;
        rArr[i * 6 + 3] = s.x + 0.32;
        rArr[i * 6 + 4] = s.y - 1.3;
        rArr[i * 6 + 5] = s.z;
      }
      rainGeo.attributes.position.needsUpdate = true;

      // Falling blossom petals / floating stardust
      const pArr = petalGeo.attributes.position.array;
      for (let i = 0; i < petalCount; i++) {
        const p = petalData[i];
        p.y -= p.fallSpeed * dt;
        p.x += (Math.sin(time * 1.4 + p.phase) * 1.6 + 0.75) * dt;
        p.z += Math.cos(time * 1.1 + p.phase) * 0.9 * dt;
        if (p.y < 0.3) {
          p.y = 24 + Math.random() * 6;
          p.x = (Math.random() - 0.5) * 105;
          p.z = (Math.random() - 0.5) * 78;
        }
        pArr[i * 3] = p.x;
        pArr[i * 3 + 1] = p.y;
        pArr[i * 3 + 2] = p.z;
      }
      petalGeo.attributes.position.needsUpdate = true;

      // Update Interactive Campus Mist Dispersion & Gentle Recovery
      const damp = Math.pow(0.14, dt);
      for (const m of interactiveMist) {
        m.dx += m.vx * dt;
        m.dy += m.vy * dt;
        m.dz += m.vz * dt;

        m.vx *= damp;
        m.vy *= damp;
        m.vz *= damp;
        m.rotVel *= damp;

        // Gentle spring return after hand/cursor leaves
        m.dx *= 1 - Math.min(1, dt * 0.42);
        m.dy *= 1 - Math.min(1, dt * 0.55);
        m.dz *= 1 - Math.min(1, dt * 0.42);
        m.alphaFactor = Math.min(1.0, m.alphaFactor + dt * 0.24);

        const idleX = Math.sin(time * 0.35 + m.phase) * 2.8;
        const idleZ = Math.cos(time * 0.28 + m.phase) * 2.1;
        m.sprite.position.set(m.hx + idleX + m.dx, m.hy + m.dy, m.hz + idleZ + m.dz);
        m.sprite.material.rotation += m.rotVel * dt;
        m.sprite.material.opacity = m.baseOpacity * m.alphaFactor;
      }

      // Update Soft Wafting Touch/Swipe Smoke Gusts
      for (const g of gustPool) {
        if (!g.sprite.visible) continue;
        g.life += dt;
        if (g.life >= g.maxLife) {
          g.sprite.visible = false;
          g.sprite.material.opacity = 0;
          continue;
        }
        const prog = g.life / g.maxLife;
        g.sprite.position.x += g.vx * dt;
        g.sprite.position.y += g.vy * dt;
        g.sprite.position.z += g.vz * dt;
        g.vx *= 1 - Math.min(1, dt * 1.8);
        g.vz *= 1 - Math.min(1, dt * 1.8);
        const curScale = g.startScale * (1 + prog * 1.65);
        g.sprite.scale.set(curScale * 1.3, curScale * 0.85, 1);
        g.sprite.material.opacity = Math.sin(prog * Math.PI) * 0.38 * (1 - prog * 0.45);
      }
    }
  };
}
