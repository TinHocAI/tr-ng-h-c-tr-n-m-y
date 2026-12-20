import * as THREE from 'three';

export function buildWalkingStudents(scene) {
  const group = new THREE.Group();
  scene.add(group);

  const routes = [
    [[0, 3], [0, -17]],
    [[0, 3], [2, 25]],
    [[0, 3], [-16, -4]],
    [[-16, -4], [-34, -2]],
    [[-16, -4], [-29, -18]],
    [[-16, -4], [-28, 16]],
    [[-28, 16], [1, 25]],
    [[0, 3], [10, -7]],
    [[10, -7], [26, -19]],
    [[10, -7], [32, -4]],
    [[0, 3], [20, 10]],
    [[20, 10], [38, 13]],
    [[20, 10], [3, 25]],
    [[-6, 6], [6, 5]]
  ];

  const umbrellaPalette = [
    0xff4d6d, 0xffbe0b, 0x38bdf8, 0x34d399,
    0xa855f7, 0xf97316, 0xfb7185, 0x22d3ee
  ];

  const backpackPalette = [
    0x2563eb, 0xe11d48, 0xd97706, 0x059669, 0x7c3aed, 0x0284c7
  ];

  const shirtMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffd6b5, roughness: 0.5 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1f2430, roughness: 0.65 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.5 });

  const students = [];
  const totalStudents = 24;

  for (let i = 0; i < totalStudents; i++) {
    const route = routes[i % routes.length];
    const avatar = new THREE.Group();

    // Legs
    const legGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.42, 6);
    const legL = new THREE.Mesh(legGeo, pantsMat);
    legL.position.set(-0.11, 0.21, 0);
    const legR = new THREE.Mesh(legGeo, pantsMat);
    legR.position.set(0.11, 0.21, 0);
    avatar.add(legL, legR);

    // White THPT uniform torso
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.56, 8), shirtMat);
    torso.position.y = 0.66;
    torso.castShadow = true;
    avatar.add(torso);

    // Head & Hair
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 10), skinMat);
    head.position.y = 1.12;
    avatar.add(head);

    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.58),
      hairMat
    );
    hair.position.y = 1.14;
    avatar.add(hair);

    // Colorful School Backpack on back (-Z when facing +Z)
    const bpMat = new THREE.MeshStandardMaterial({
      color: backpackPalette[i % backpackPalette.length],
      roughness: 0.4
    });
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.18), bpMat);
    backpack.position.set(0, 0.68, -0.22);
    backpack.castShadow = true;
    avatar.add(backpack);

    // Colorful Small Umbrella held overhead
    const umbGroup = new THREE.Group();
    umbGroup.position.set(0.18, 1.1, 0.1);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.78, 6), handleMat);
    shaft.position.y = 0.35;
    umbGroup.add(shaft);

    const umbMat = new THREE.MeshPhysicalMaterial({
      color: umbrellaPalette[i % umbrellaPalette.length],
      roughness: 0.18,
      clearcoat: 0.92
    });
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(0.62, 0.32, 10),
      umbMat
    );
    canopy.position.y = 0.72;
    canopy.castShadow = true;
    umbGroup.add(canopy);

    avatar.add(umbGroup);
    avatar.scale.setScalar(1.05);
    group.add(avatar);

    students.push({
      mesh: avatar,
      umbGroup,
      legL,
      legR,
      p0: route[0],
      p1: route[1],
      t: (i * 0.37) % 1,
      dir: i % 2 === 0 ? 1 : -1,
      speed: 0.08 + (i % 5) * 0.015,
      laneOffset: ((i % 3) - 1) * 0.55,
      phase: i * 1.3
    });
  }

  return {
    group,
    update(time, dt) {
      for (const s of students) {
        s.t += s.dir * s.speed * dt;
        if (s.t > 1) {
          s.t = 1;
          s.dir = -1;
        } else if (s.t < 0) {
          s.t = 0;
          s.dir = 1;
        }

        const dx = s.p1[0] - s.p0[0];
        const dz = s.p1[1] - s.p0[1];
        const len = Math.hypot(dx, dz) || 1;
        const nx = -dz / len;
        const nz = dx / len;

        const x = s.p0[0] + dx * s.t + nx * s.laneOffset;
        const z = s.p0[1] + dz * s.t + nz * s.laneOffset;

        const bob = Math.abs(Math.sin(time * 7.5 + s.phase)) * 0.07;
        s.mesh.position.set(x, 0.18 + bob, z);

        const heading = Math.atan2(dx * s.dir, dz * s.dir);
        s.mesh.rotation.y = heading;

        const stride = Math.sin(time * 7.5 + s.phase) * 0.42;
        s.legL.rotation.x = stride;
        s.legR.rotation.x = -stride;
        s.umbGroup.rotation.z = Math.sin(time * 2.6 + s.phase) * 0.08;
      }
    }
  };
}

