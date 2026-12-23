import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { createCampusTextures } from './textures.js';
import { buildFloatingIsland } from './island.js';
import { buildWeatherAndAtmosphere } from './weather.js';
import { buildCampusLandmarks } from './landmarks.js';
import { buildWalkingStudents } from './students.js';
import { initGameHUD } from './hud.js';

const loaderFill = document.getElementById('loader-bar-fill');
const loadingScreen = document.getElementById('loading-screen');
const setProgress = (p) => {
  if (loaderFill) loaderFill.style.width = `${p}%`;
};

async function initApp() {
  setProgress(25);
  const container = document.getElementById('canvas-container');

  // 1. Scene & Renderer
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x9adcfb, 0.0021);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // Procedural studio environment for wet stone, puddles, shiny roofs & glass prisms
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.62;

  // 2. Isometric High-Angle Perspective Camera (responsive framing for Desktop, Portrait & Landscape Phone)
  const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 2.5, -3);
  function getResponsiveCamPos() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / Math.max(1, h);
    if (aspect < 0.85) {
      // Phone portrait: pull back so the whole floating island fits cleanly
      return new THREE.Vector3(3, 72, 152);
    }
    if (h <= 520) {
      // Phone landscape: slightly wider pullback so island sits between slim top/bottom bars
      return new THREE.Vector3(3, 56, 118);
    }
    return new THREE.Vector3(3, 49, 104);
  }
  const DEFAULT_CAM_POS = getResponsiveCamPos();

  const camera = new THREE.PerspectiveCamera(
    37,
    window.innerWidth / window.innerHeight,
    0.5,
    600
  );
  camera.position.copy(DEFAULT_CAM_POS);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(DEFAULT_CAM_TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 24;
  controls.maxDistance = 165;
  controls.minPolarAngle = 0.28;
  controls.maxPolarAngle = Math.PI * 0.47;
  controls.panSpeed = 0.85;
  controls.rotateSpeed = 0.72;
  controls.update();

  // 3. Cinematic Clearing Sun-Shower Lighting
  const hemiLight = new THREE.HemisphereLight(0x9be7ff, 0x4db86a, 1.05);
  hemiLight.position.set(0, 80, 0);
  scene.add(hemiLight);

  // Golden sunbeams directional sun from parting upper-left clouds
  const sunLight = new THREE.DirectionalLight(0xfff0be, 2.75);
  sunLight.position.set(-46, 62, -30);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 190;
  sunLight.shadow.camera.left = -68;
  sunLight.shadow.camera.right = 68;
  sunLight.shadow.camera.top = 56;
  sunLight.shadow.camera.bottom = -56;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  // Warm front-right bounce fill light for playful mobile-game saturation
  const fillLight = new THREE.DirectionalLight(0xffe7ba, 0.78);
  fillLight.position.set(38, 34, 66);
  scene.add(fillLight);

  // Warm lantern ambient glow points at Center Plaza & Waterfront Pier
  const plazaGlow = new THREE.PointLight(0xffb703, 28, 32, 1.6);
  plazaGlow.position.set(4, 5, 1);
  scene.add(plazaGlow);

  const harborGlow = new THREE.PointLight(0xffaa33, 24, 28, 1.6);
  harborGlow.position.set(2, 4, 29);
  scene.add(harborGlow);

  setProgress(50);

  // 4. Build World Modules
  const textures = createCampusTextures();
  const island = buildFloatingIsland(scene, textures);
  setProgress(70);

  const weather = buildWeatherAndAtmosphere(scene, textures);
  const landmarks = buildCampusLandmarks(scene, textures);
  const students = buildWalkingStudents(scene);
  setProgress(90);

  // 5. Postprocessing (Subtle Bloom for Warm Lanterns, Rainbow, God Rays & Cyber Antennas)
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.3,
    0.52,
    0.9
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // 6. Smooth Camera Fly-To System
  let camAnim = null;

  function animateCameraTo(destPos, destTarget, duration = 1.05) {
    camAnim = {
      startPos: camera.position.clone(),
      startTarget: controls.target.clone(),
      endPos: destPos.clone(),
      endTarget: destTarget.clone(),
      elapsed: 0,
      duration
    };
  }

  function resetCamera() {
    controls.autoRotate = false;
    document.getElementById('btn-auto-rotate')?.classList.remove('active');
    animateCameraTo(getResponsiveCamPos(), DEFAULT_CAM_TARGET, 1.1);
  }

  function flyToLandmark(id) {
    const anchor = landmarks.anchors.find((a) => a.id === id);
    if (!anchor) return;
    weather.partCloudsAt(anchor.group.position);
    const target = anchor.group.position.clone();
    target.y += 3.2;
    const offset = anchor.cameraOffset || { x: 0, y: 16, z: 22 };
    const pos = new THREE.Vector3(
      target.x + offset.x,
      target.y + offset.y,
      target.z + offset.z
    );
    animateCameraTo(pos, target, 1.05);
  }

  // Lighting targets per Cloud Tier (1: Lớp 10, 2: Lớp 11, 3: Lớp 12, 4: Bách khoa Tinh vân)
  const TIER_LIGHTING = {
    1: { sunCol: 0xfff8dc, sunInt: 2.65, hemiSky: 0xa5ecff, hemiGround: 0x55c57a, fogCol: 0xa6e5fc, lanternInt: 22, bloom: 0.28 },
    2: { sunCol: 0xfff0be, sunInt: 2.78, hemiSky: 0x9be7ff, hemiGround: 0x4db86a, fogCol: 0x9adcfb, lanternInt: 28, bloom: 0.32 },
    3: { sunCol: 0xffb86c, sunInt: 3.05, hemiSky: 0xfdba74, hemiGround: 0x689f38, fogCol: 0xfcd38d, lanternInt: 44, bloom: 0.42 },
    4: { sunCol: 0x818cf8, sunInt: 1.15, hemiSky: 0x38bdf8, hemiGround: 0x1e1b4b, fogCol: 0x131c47, lanternInt: 68, bloom: 0.56 }
  };
  let targetLight = TIER_LIGHTING[1];
  const tmpSunCol = new THREE.Color();
  const tmpHemiSky = new THREE.Color();
  const tmpHemiGround = new THREE.Color();
  const tmpFogCol = new THREE.Color();

  function changeSceneCloudTier(newTier, prevTier = 1) {
    targetLight = TIER_LIGHTING[newTier] || TIER_LIGHTING[2];
    weather.setCloudTier(newTier);
    island.setIslandTier(newTier);

    // Subtle vertical camera cloud-ascend / cloud-descend swoop
    const dir = newTier >= prevTier ? 1 : -1;
    camera.position.y -= dir * 6.5;
    const destPos = DEFAULT_CAM_POS.clone();
    destPos.y += (newTier - 1) * 1.1;
    animateCameraTo(destPos, DEFAULT_CAM_TARGET, 1.0);
  }

  // Start at Tầng Mây 1 (Lớp 10) or Tầng Mây 2 (Sau cơn mưa • Cầu vồng đôi) — initialize Tier 2 default aesthetic, switchable 1..4
  targetLight = TIER_LIGHTING[2];
  weather.setCloudTier(2);
  island.setIslandTier(2);

  // 7. Initialize Interactive Vietnamese Game HUD & Floating Pill Labels
  const hud = initGameHUD({
    anchors: landmarks.anchors,
    camera,
    flyToLandmark,
    resetCamera,
    weather,
    changeSceneCloudTier
  });

  // Camera Helper Chips
  document.getElementById('btn-reset-cam')?.addEventListener('click', () => {
    resetCamera();
    hud.showToast('🎯 Đã đưa góc nhìn về Toàn cảnh Đảo bay 16:9');
  });

  const btnAutoRotate = document.getElementById('btn-auto-rotate');
  btnAutoRotate?.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    controls.autoRotateSpeed = 0.75;
    btnAutoRotate.classList.toggle('active', controls.autoRotate);
    hud.showToast(controls.autoRotate ? '🔄 Đang xoay 360° quanh Đảo bay' : '⏹️ Đã dừng xoay tự động');
  });

  const btnLabels = document.getElementById('btn-toggle-labels');
  btnLabels?.addEventListener('click', () => {
    const active = btnLabels.classList.toggle('active');
    document.getElementById('labels-layer')?.classList.toggle('labels-hidden', !active);
    hud.showToast(
      active
        ? '🏷️ Đã bật nhãn tên công trình'
        : '🏛️ Đã ẩn nhãn chữ — quan sát trực diện biểu tượng 3D từng công trình!'
    );
  });

  const btnTilt = document.getElementById('btn-toggle-tilt');
  const applyMobileTiltDefault = () => {
    if (window.innerHeight <= 540 || window.innerWidth <= 820) {
      btnTilt?.classList.remove('active');
      document.getElementById('tilt-shift-top')?.classList.add('off');
      document.getElementById('tilt-shift-bottom')?.classList.add('off');
    }
  };
  applyMobileTiltDefault();
  btnTilt?.addEventListener('click', () => {
    const active = btnTilt.classList.toggle('active');
    document.getElementById('tilt-shift-top')?.classList.toggle('off', !active);
    document.getElementById('tilt-shift-bottom')?.classList.toggle('off', !active);
    hud.showToast(active ? '📷 Đã bật ống kính thu nhỏ Tilt-Shift' : '📷 Đã tắt hiệu ứng Tilt-Shift');
  });

  // 8. 3D Building Raycasting + Interactive Touch/Swipe Cloud-Mist Dispersion
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const mistPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -3.8);
  const mistHit = new THREE.Vector3();
  const prevMistHit = new THREE.Vector3();
  let hasPrevMist = false;
  let lastSmokeSpawnTime = 0;
  let downPos = { x: 0, y: 0 };

  function pushMistAtPointer(clientX, clientY, isTap = false) {
    pointer.x = (clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    if (!raycaster.ray.intersectPlane(mistPlane, mistHit)) return;
    // Only affect mist within floating island & surrounding cloud perimeter
    if (Math.abs(mistHit.x) > 78 || Math.abs(mistHit.z) > 62) return;

    let dirX = 0;
    let dirZ = -0.3;
    let speedFactor = isTap ? 1.15 : 0.45;

    if (hasPrevMist && !isTap) {
      const vx = mistHit.x - prevMistHit.x;
      const vz = mistHit.z - prevMistHit.z;
      const dist = Math.hypot(vx, vz);
      if (dist > 0.15) {
        dirX = vx / dist;
        dirZ = vz / dist;
        speedFactor = Math.min(1.45, 0.35 + dist * 0.22);
      } else {
        return;
      }
    }

    prevMistHit.copy(mistHit);
    hasPrevMist = true;

    const now = performance.now();
    const allowSmoke = isTap || now - lastSmokeSpawnTime > 48;
    if (allowSmoke) lastSmokeSpawnTime = now;
    weather.applyWindImpulse(mistHit, dirX, dirZ, speedFactor, allowSmoke);
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    camAnim = null;
    hasPrevMist = false;
    pushMistAtPointer(e.clientX, e.clientY, true);
  });

  // Ground Golden Selection Halo Ring when hovering any 3D Landmark
  const hoverHalo = new THREE.Mesh(
    new THREE.RingGeometry(6.2, 7.1, 36),
    new THREE.MeshBasicMaterial({
      color: 0xffea00,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.78
    })
  );
  hoverHalo.rotation.x = -Math.PI / 2;
  hoverHalo.visible = false;
  scene.add(hoverHalo);

  renderer.domElement.addEventListener('pointermove', (e) => {
    pushMistAtPointer(e.clientX, e.clientY, false);
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(landmarks.pickables, false);
    if (hits.length > 0) {
      const hoveredId = hits[0].object.userData.landmarkId;
      renderer.domElement.style.cursor = 'pointer';
      hud.setHoveredLandmark(hoveredId);
      const anc = landmarks.anchors.find((a) => a.id === hoveredId);
      if (anc) {
        hoverHalo.position.set(anc.group.position.x, anc.group.position.y + 0.25, anc.group.position.z);
        hoverHalo.visible = true;
      }
    } else {
      renderer.domElement.style.cursor = 'grab';
      hud.setHoveredLandmark(null);
      hoverHalo.visible = false;
    }
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (moved > 6) return;

    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(landmarks.pickables, false);
    if (hits.length > 0) {
      const id = hits[0].object.userData.landmarkId;
      if (id) hud.handleSelectLandmark(id);
    }
  });

  // 9. Responsive Resize
  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  });

  setProgress(100);
  setTimeout(() => {
    loadingScreen?.classList.add('fade-out');
  }, 260);

  // 10. Main 60FPS Animation Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    if (camAnim) {
      camAnim.elapsed += dt;
      const rawT = Math.min(1, camAnim.elapsed / camAnim.duration);
      // Smooth cubic easeInOut
      const ease = rawT < 0.5
        ? 4 * rawT * rawT * rawT
        : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (rawT >= 1) camAnim = null;
    }

    // Smoothly interpolate scene lighting & bloom toward active Cloud Tier
    const lk = Math.min(1, dt * 2.5);
    sunLight.color.lerp(tmpSunCol.setHex(targetLight.sunCol), lk);
    sunLight.intensity += (targetLight.sunInt - sunLight.intensity) * lk;
    hemiLight.color.lerp(tmpHemiSky.setHex(targetLight.hemiSky), lk);
    hemiLight.groundColor.lerp(tmpHemiGround.setHex(targetLight.hemiGround), lk);
    scene.fog.color.lerp(tmpFogCol.setHex(targetLight.fogCol), lk);
    plazaGlow.intensity += (targetLight.lanternInt - plazaGlow.intensity) * lk;
    harborGlow.intensity += (targetLight.lanternInt * 0.9 - harborGlow.intensity) * lk;
    bloomPass.strength += (targetLight.bloom - bloomPass.strength) * lk;

    controls.update();
    island.update(elapsed, dt);
    weather.update(elapsed, dt);
    landmarks.update(elapsed, dt);
    students.update(elapsed, dt);
    hud.updateFloatingLabels(elapsed);

    composer.render();
  }

  animate();
}

initApp().catch((err) => {
  console.error('Lỗi khởi tạo Trường Học Trên Mây 3D:', err);
  const statusEl = document.getElementById('loading-status');
  if (statusEl) {
    statusEl.textContent = 'Không thể khởi tạo WebGL 3D: ' + err.message;
  }
});

