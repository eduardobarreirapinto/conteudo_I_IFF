import { appPath, routeHref } from '../navigation/routes.js';

const SITE_ASSETS = appPath('src/assets/site/');
const WALK_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd']);

/** A entrada 3D do campus, com câmera em primeira pessoa e passagem para o corredor. */
export function initHomeScene(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof BABYLON === 'undefined') return null;

  const engine = new BABYLON.Engine(canvas, true, { adaptToDeviceRatio: true, stencil: true });
  const scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.43, 0.70, 0.91, 1);
  scene.collisionsEnabled = false;

  const camera = new BABYLON.FreeCamera('campusFirstPerson', new BABYLON.Vector3(0, 1.68, 11.8), scene);
  camera.minZ = 0.08;
  camera.fov = 0.93;
  camera.inertia = 0;
  camera.setTarget(new BABYLON.Vector3(0, 2.15, 2.5));
  scene.activeCamera = camera;

  createSunnySky(scene);
  createLawn(scene);
  createDaylight(scene);
  createCorridorPreview(scene);

  const transition = document.getElementById('entry-transition');
  const keys = new Set();
  const leaves = [];
  let doorsOpening = false;
  let entryStarted = false;
  let entryScheduled = false;

  createTouchControls(keys);

  const modelPromise = BABYLON.SceneLoader.ImportMeshAsync(
    '', SITE_ASSETS, 'entrada-fachada.glb', scene,
  ).then(({ meshes }) => {
    meshes.forEach((mesh) => {
      if (mesh.name === '__root__') return;
      mesh.isPickable = false;
      mesh.receiveShadows = true;
      mesh.checkCollisions = false;
    });

    const shadow = scene.getLightByName('sunLight')?._campusShadow;
    if (shadow) meshes.forEach((mesh) => shadow.addShadowCaster(mesh, true));

    createAnimatedDoors(scene, leaves);
    camera.setTarget(new BABYLON.Vector3(0, 2.15, 2.5));
  }).catch((error) => {
    console.error('Não foi possível carregar a fachada 3D:', error);
  });

  const onKeyDown = (event) => {
    if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (!WALK_KEYS.has(event.key)) return;
    event.preventDefault();
    keys.add(event.key);
  };
  const onKeyUp = (event) => keys.delete(event.key);
  const clearKeys = () => keys.clear();
  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', clearKeys);

  let dragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  canvas.addEventListener('pointerdown', (event) => {
    const bounds = canvas.getBoundingClientRect();
    const pickX = (event.clientX - bounds.left) * engine.getRenderWidth() / bounds.width;
    const pickY = (event.clientY - bounds.top) * engine.getRenderHeight() / bounds.height;
    const doorPick = scene.pick(pickX, pickY, (mesh) => mesh.metadata?.interactiveEntry === true);
    if (doorPick?.hit && !entryScheduled) {
      event.preventDefault();
      entryScheduled = true;
      openDoors();
      const waitForDoor = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 120 : 670;
      window.setTimeout(beginEntry, waitForDoor);
      return;
    }
    dragging = true;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    canvas.setPointerCapture?.(event.pointerId);
    canvas.focus({ preventScroll: true });
  });
  canvas.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('pointercancel', () => { dragging = false; });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging || entryStarted) return;
    const dx = event.clientX - lastPointerX;
    const dy = event.clientY - lastPointerY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    camera.rotation.y += dx * 0.003;
    camera.rotation.x = BABYLON.Scalar.Clamp(camera.rotation.x + dy * 0.002, -0.42, 0.48);
  });

  function openDoors() {
    if (doorsOpening || leaves.length !== 2) return;
    doorsOpening = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 0.3 : 0.82;
    leaves.forEach(({ pivot, direction }) => {
      const animation = new BABYLON.Animation(
        `doorOpen-${direction}`, 'rotation.y', 30,
        BABYLON.Animation.ANIMATIONTYPE_FLOAT,
        BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT,
      );
      animation.setKeys([
        { frame: 0, value: pivot.rotation.y },
        { frame: Math.max(9, Math.round(duration * 30)), value: direction * 1.34 },
      ]);
      animation.setEasingFunction(new BABYLON.CubicEase());
      animation.getEasingFunction().setEasingMode(BABYLON.EasingFunction.EASINGMODE_EASEOUT);
      scene.beginDirectAnimation(pivot, [animation], 0, Math.max(9, Math.round(duration * 30)), false);
    });
  }

  function beginEntry() {
    if (entryStarted) return;
    entryStarted = true;
    keys.clear();
    openDoors();
    const start = camera.position.clone();
    const startRotation = camera.rotation.clone();
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.55 : 1.25;
    const frameEnd = Math.round(duration * 30);

    const move = new BABYLON.Animation('walkThroughEntrance', 'position', 30,
      BABYLON.Animation.ANIMATIONTYPE_VECTOR3, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
    move.setKeys([
      { frame: 0, value: start },
      { frame: frameEnd, value: new BABYLON.Vector3(0, 1.68, -1.45) },
    ]);
    const turn = new BABYLON.Animation('faceSchoolHall', 'rotation', 30,
      BABYLON.Animation.ANIMATIONTYPE_VECTOR3, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
    turn.setKeys([
      { frame: 0, value: startRotation },
      { frame: frameEnd, value: new BABYLON.Vector3(0, Math.PI, 0) },
    ]);
    [move, turn].forEach((animation) => {
      animation.setEasingFunction(new BABYLON.CubicEase());
      animation.getEasingFunction().setEasingMode(BABYLON.EasingFunction.EASINGMODE_EASEINOUT);
    });
    scene.beginDirectAnimation(camera, [move, turn], 0, frameEnd, false);

    window.setTimeout(() => transition?.classList.add('is-active'), Math.max(350, duration * 500));
    window.setTimeout(() => {
      window.location.assign(`${routeHref('corridor')}?from=home`);
    }, duration * 1000 + 720);
  }

  scene.onBeforeRenderObservable.add(() => {
    if (entryStarted) return;
    const dt = Math.min(engine.getDeltaTime() / 1000, 0.05);
    const turnSpeed = 1.55;
    if (keys.has('ArrowLeft')) camera.rotation.y -= turnSpeed * dt;
    if (keys.has('ArrowRight')) camera.rotation.y += turnSpeed * dt;

    const forward = camera.getDirection(BABYLON.Axis.Z);
    forward.y = 0;
    forward.normalize();
    const side = camera.getDirection(BABYLON.Axis.X);
    side.y = 0;
    side.normalize();
    const movement = BABYLON.Vector3.Zero();
    if (keys.has('ArrowUp') || keys.has('w')) movement.addInPlace(forward);
    if (keys.has('ArrowDown') || keys.has('s')) movement.subtractInPlace(forward);
    if (keys.has('a')) movement.subtractInPlace(side);
    if (keys.has('d')) movement.addInPlace(side);
    if (movement.lengthSquared() > 0) {
      movement.normalize().scaleInPlace(2.65 * dt);
      camera.position.addInPlace(movement);
    }

    camera.position.y = 1.68;
    camera.position.x = BABYLON.Scalar.Clamp(camera.position.x, -14, 14);
    camera.position.z = BABYLON.Scalar.Clamp(camera.position.z, -18, 28);

    // A fachada bloqueia a passagem fora do vão central da porta.
    const facingDoor = camera.getDirection(BABYLON.Axis.Z).z < -0.65;
    const alignedWithDoor = Math.abs(camera.position.x) < 1.24 && facingDoor;
    if (camera.position.z < 2.78 && !alignedWithDoor) camera.position.z = 2.78;
    if (camera.position.z < 5.1 && Math.abs(camera.position.x) < 1.35) openDoors();
    if (doorsOpening && alignedWithDoor && camera.position.z < 1.45) beginEntry();
  });

  engine.runRenderLoop(() => scene.render());
  const resize = () => engine.resize();
  window.addEventListener('resize', resize);

  return {
    engine,
    scene,
    enterCorridor: beginEntry,
    ready: modelPromise,
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      window.removeEventListener('resize', resize);
      engine.dispose();
    },
  };
}

function createAnimatedDoors(scene, leaves) {
  const frame = new BABYLON.PBRMaterial('animatedDoorFrame', scene);
  frame.albedoColor = BABYLON.Color3.FromHexString('#103943');
  frame.metallic = 0.52;
  frame.roughness = 0.34;

  const glass = new BABYLON.PBRMaterial('animatedDoorGlass', scene);
  glass.albedoColor = BABYLON.Color3.FromHexString('#56b9bc');
  glass.metallic = 0.08;
  glass.roughness = 0.14;
  glass.alpha = 0.24;
  glass.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;
  glass.backFaceCulling = false;

  const handleMaterial = new BABYLON.PBRMaterial('animatedDoorHandle', scene);
  handleMaterial.albedoColor = BABYLON.Color3.FromHexString('#123b42');
  handleMaterial.metallic = 0.22;
  handleMaterial.roughness = 0.42;

  for (const direction of [1, -1]) {
    const pivot = new BABYLON.TransformNode(`door-hinge-${direction}`, scene);
    pivot.position.set(direction === 1 ? -1.23 : 1.23, 0, 2.68);
    const localX = (distance) => direction * distance;
    const addFrame = (name, x, y, width, height, depth = 0.07) => {
      const part = BABYLON.MeshBuilder.CreateBox(name, { width, height, depth }, scene);
      part.parent = pivot;
      part.position.set(localX(x), y, 0);
      part.material = frame;
      part.isPickable = false;
    };
    const glassPane = BABYLON.MeshBuilder.CreateBox(`glass-leaf-${direction}`, {
      width: 1.07, height: 1.76, depth: 0.035,
    }, scene);
    glassPane.parent = pivot;
    glassPane.position.set(localX(0.61), 1.37, 0.005);
    glassPane.material = glass;
    glassPane.isPickable = false;
    addFrame(`door-hinge-stile-${direction}`, 0.045, 1.37, 0.075, 2.04);
    addFrame(`door-meeting-stile-${direction}`, 1.175, 1.37, 0.075, 2.04);
    addFrame(`door-top-rail-${direction}`, 0.61, 2.37, 1.22, 0.075);
    addFrame(`door-bottom-rail-${direction}`, 0.61, 0.37, 1.22, 0.075);
    addFrame(`door-mid-rail-${direction}`, 0.61, 1.1, 1.08, 0.045, 0.08);

    const handle = BABYLON.MeshBuilder.CreateBox(`door-handle-${direction}`, {
      width: 0.045, height: 0.34, depth: 0.045,
    }, scene);
    handle.parent = pivot;
    handle.position.set(localX(1.05), 1.36, 0.075);
    handle.material = handleMaterial;
    handle.isPickable = false;
    leaves.push({ pivot, direction });
  }

  const doorTarget = BABYLON.MeshBuilder.CreateBox('door-interaction-target', {
    width: 2.42, height: 2.02, depth: 0.035,
  }, scene);
  doorTarget.position.set(0, 1.37, 2.58);
  doorTarget.visibility = 0;
  doorTarget.isPickable = true;
  doorTarget.metadata = { interactiveEntry: true };
}

function createCorridorPreview(scene) {
  const sharedAssets = appPath('src/assets/shared/');
  const wallMaterial = new BABYLON.StandardMaterial('entry-corridor-walls', scene);
  wallMaterial.diffuseTexture = new BABYLON.Texture(`${sharedAssets}textura_parede.jpg`, scene);
  wallMaterial.diffuseTexture.uScale = 2.5;
  wallMaterial.diffuseTexture.vScale = 1.5;
  wallMaterial.diffuseColor = new BABYLON.Color3(0.86, 0.88, 0.77);

  const floorMaterial = new BABYLON.StandardMaterial('entry-corridor-floor', scene);
  floorMaterial.diffuseTexture = new BABYLON.Texture(`${sharedAssets}chao.jpg`, scene);
  floorMaterial.diffuseTexture.uScale = 1.35;
  floorMaterial.diffuseTexture.vScale = 1.8;
  floorMaterial.specularColor = new BABYLON.Color3(0.16, 0.16, 0.14);

  const ceilingMaterial = new BABYLON.StandardMaterial('entry-corridor-ceiling', scene);
  ceilingMaterial.diffuseTexture = new BABYLON.Texture(`${sharedAssets}teto.jpg`, scene);
  ceilingMaterial.diffuseTexture.uScale = 2.2;
  ceilingMaterial.diffuseTexture.vScale = 3.2;

  const floor = BABYLON.MeshBuilder.CreateGround('entry-corridor-floor', {
    width: 4.9, height: 8.2, subdivisions: 1,
  }, scene);
  floor.position.set(0, 0.025, -1.48);
  floor.material = floorMaterial;
  floor.isPickable = false;

  const leftWall = BABYLON.MeshBuilder.CreateBox('entry-corridor-left-wall', {
    width: 0.14, height: 3.0, depth: 8.25,
  }, scene);
  leftWall.position.set(-2.42, 1.5, -1.46);
  leftWall.material = wallMaterial;
  leftWall.isPickable = false;

  const rightWall = leftWall.clone('entry-corridor-right-wall');
  rightWall.position.x = 2.42;

  const backWall = BABYLON.MeshBuilder.CreateBox('entry-corridor-end-wall', {
    width: 4.9, height: 3.0, depth: 0.14,
  }, scene);
  backWall.position.set(0, 1.5, -5.59);
  backWall.material = wallMaterial;
  backWall.isPickable = false;

  const ceiling = BABYLON.MeshBuilder.CreateBox('entry-corridor-ceiling', {
    width: 4.9, height: 0.12, depth: 8.2,
  }, scene);
  ceiling.position.set(0, 3.0, -1.48);
  ceiling.material = ceilingMaterial;
  ceiling.isPickable = false;

  const baseboardMaterial = new BABYLON.StandardMaterial('entry-corridor-baseboard', scene);
  baseboardMaterial.diffuseColor = BABYLON.Color3.FromHexString('#64766a');
  [-1, 1].forEach((side) => {
    const baseboard = BABYLON.MeshBuilder.CreateBox(`entry-corridor-baseboard-${side}`, {
      width: 0.17, height: 0.14, depth: 8.2,
    }, scene);
    baseboard.position.set(side * 2.34, 0.12, -1.48);
    baseboard.material = baseboardMaterial;
    baseboard.isPickable = false;
  });

  const doorFrameMaterial = new BABYLON.StandardMaterial('preview-room-door-frame', scene);
  doorFrameMaterial.diffuseColor = BABYLON.Color3.FromHexString('#4a2729');
  const doorMaterial = new BABYLON.StandardMaterial('preview-room-door', scene);
  doorMaterial.diffuseColor = BABYLON.Color3.FromHexString('#9d4f35');
  const doorInsetMaterial = new BABYLON.StandardMaterial('preview-room-door-window', scene);
  doorInsetMaterial.diffuseColor = BABYLON.Color3.FromHexString('#e9d8ab');
  const signMaterial = new BABYLON.StandardMaterial('preview-room-sign', scene);
  signMaterial.diffuseColor = BABYLON.Color3.FromHexString('#17414a');

  const addRoomDoor = (side, z, label) => {
    const yaw = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    const x = side * 2.31;
    const frameMesh = BABYLON.MeshBuilder.CreateBox(`preview-${label}-frame`, {
      width: 1.02, height: 2.25, depth: 0.11,
    }, scene);
    frameMesh.position.set(x, 1.16, z);
    frameMesh.rotation.y = yaw;
    frameMesh.material = doorFrameMaterial;
    frameMesh.isPickable = false;
    const panel = BABYLON.MeshBuilder.CreateBox(`preview-${label}-door`, {
      width: 0.84, height: 2.08, depth: 0.055,
    }, scene);
    panel.position.set(side * 2.245, 1.08, z);
    panel.rotation.y = yaw;
    panel.material = doorMaterial;
    panel.isPickable = false;
    const windowPanel = BABYLON.MeshBuilder.CreateBox(`preview-${label}-window`, {
      width: 0.57, height: 0.91, depth: 0.025,
    }, scene);
    windowPanel.position.set(side * 2.205, 1.52, z);
    windowPanel.rotation.y = yaw;
    windowPanel.material = doorInsetMaterial;
    windowPanel.isPickable = false;
    const plaque = BABYLON.MeshBuilder.CreateBox(`preview-${label}-plaque`, {
      width: 1.1, height: 0.25, depth: 0.06,
    }, scene);
    plaque.position.set(side * 2.19, 2.32, z);
    plaque.rotation.y = yaw;
    plaque.material = signMaterial;
    plaque.isPickable = false;
    const texture = new BABYLON.DynamicTexture(`preview-${label}-plaque-texture`, {
      width: 512, height: 120,
    }, scene, false);
    const ctx = texture.getContext();
    ctx.clearRect(0, 0, 512, 120);
    ctx.fillStyle = '#fff9e7';
    ctx.font = 'bold 38px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label.toUpperCase(), 256, 62);
    texture.update(false);
    const textMaterial = new BABYLON.StandardMaterial(`preview-${label}-sign-material`, scene);
    textMaterial.diffuseTexture = texture;
    textMaterial.emissiveColor = new BABYLON.Color3(0.35, 0.35, 0.35);
    textMaterial.backFaceCulling = false;
    const textPlane = BABYLON.MeshBuilder.CreatePlane(`preview-${label}-sign-text`, {
      width: 1.0, height: 0.23, sideOrientation: BABYLON.Mesh.DOUBLESIDE,
    }, scene);
    textPlane.position.set(side * 2.15, 2.32, z);
    textPlane.rotation.y = yaw;
    textPlane.material = textMaterial;
    textPlane.isPickable = false;
  };
  addRoomDoor(-1, 0.35, 'Biblioteca');
  addRoomDoor(1, -2.05, 'Laboratórios');

  const portraitSet = [
    { image: 'portrait-steve-jobs.png', x: -1.55 },
    { image: 'portrait-albert-einstein.png', x: 0 },
    { image: 'portrait-dr-brown.png', x: 1.55 },
  ];
  portraitSet.forEach(({ image, x }, index) => {
    const frameMaterial = new BABYLON.StandardMaterial(`entry-portrait-frame-${index}`, scene);
    frameMaterial.diffuseColor = BABYLON.Color3.FromHexString('#203c3e');
    const frame = BABYLON.MeshBuilder.CreateBox(`entry-portrait-frame-${index}`, {
      width: 1.04, height: 1.55, depth: 0.07,
    }, scene);
    frame.position.set(x, 1.87, -5.48);
    frame.material = frameMaterial;
    frame.isPickable = false;
    const portraitMaterial = new BABYLON.StandardMaterial(`entry-portrait-image-${index}`, scene);
    portraitMaterial.diffuseTexture = new BABYLON.Texture(`${sharedAssets}${image}`, scene);
    portraitMaterial.emissiveColor = new BABYLON.Color3(0.62, 0.62, 0.62);
    portraitMaterial.specularColor = BABYLON.Color3.Black();
    const portrait = BABYLON.MeshBuilder.CreatePlane(`entry-portrait-${index}`, {
      width: 0.94, height: 1.43, sideOrientation: BABYLON.Mesh.DOUBLESIDE,
    }, scene);
    portrait.position.set(x, 1.87, -5.435);
    portrait.material = portraitMaterial;
    portrait.isPickable = false;
  });

  const indoorLight = new BABYLON.HemisphericLight('entry-corridor-fill', new BABYLON.Vector3(0, 1, 0), scene);
  indoorLight.intensity = 0.92;
  indoorLight.diffuse = BABYLON.Color3.FromHexString('#fff0ce');
  indoorLight.groundColor = BABYLON.Color3.FromHexString('#9a8d70');
}

function createDaylight(scene) {
  const hemi = new BABYLON.HemisphericLight('skyFill', new BABYLON.Vector3(0, 1, 0), scene);
  hemi.intensity = 0.82;
  hemi.diffuse = new BABYLON.Color3(0.73, 0.84, 1.0);
  hemi.groundColor = new BABYLON.Color3(0.34, 0.39, 0.24);

  const sun = new BABYLON.DirectionalLight('sunLight', new BABYLON.Vector3(-0.42, -1, 0.34), scene);
  sun.position = new BABYLON.Vector3(-18, 32, -22);
  sun.intensity = 1.7;
  const shadows = new BABYLON.ShadowGenerator(1024, sun);
  shadows.useBlurExponentialShadowMap = true;
  shadows.blurKernel = 18;
  shadows.bias = 0.0005;
  shadows.normalBias = 0.015;
  sun._campusShadow = shadows;
  scene.imageProcessingConfiguration.toneMappingEnabled = true;
  scene.imageProcessingConfiguration.exposure = 1.08;
  scene.imageProcessingConfiguration.contrast = 1.08;
}

function createLawn(scene) {
  let texture;
  if (BABYLON.GrassProceduralTexture) {
    // Babylon gera os fios e as variações de verde diretamente no shader da GPU.
    texture = new BABYLON.GrassProceduralTexture('campus-grass-procedural', 1024, scene);
    texture.grassColors = [
      BABYLON.Color3.FromHexString('#426637'),
      BABYLON.Color3.FromHexString('#668b43'),
      BABYLON.Color3.FromHexString('#8ca755'),
    ];
    texture.groundColor = BABYLON.Color3.FromHexString('#71834b');
    texture.refreshRate = 0;
  } else {
    // Textura local de reserva caso a biblioteca opcional do Babylon não carregue.
    texture = new BABYLON.DynamicTexture('campus-grass-fallback', { width: 768, height: 768 }, scene, false);
    const ctx = texture.getContext();
    const colors = ['#456f32', '#527f39', '#638d40', '#3c642e', '#719447', '#587b35'];
    ctx.fillStyle = '#52773a';
    ctx.fillRect(0, 0, 768, 768);
    let seed = 9137;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 90; i += 1) {
      const x = random() * 768;
      const y = random() * 768;
      const radius = 24 + random() * 100;
      const patch = ctx.createRadialGradient(x, y, 1, x, y, radius);
      const shade = colors[Math.floor(random() * colors.length)];
      patch.addColorStop(0, `${shade}55`);
      patch.addColorStop(1, `${shade}00`);
      ctx.fillStyle = patch;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    for (let i = 0; i < 34000; i += 1) {
      ctx.globalAlpha = 0.2 + random() * 0.42;
      ctx.strokeStyle = colors[Math.floor(random() * colors.length)];
      const x = random() * 768;
      const y = random() * 768;
      const length = 2 + random() * 8;
      ctx.lineWidth = 0.45 + random() * 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (random() - 0.5) * 2.5, y - length);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    texture.update(false);
  }
  texture.wrapU = BABYLON.Texture.WRAP_ADDRESSMODE;
  texture.wrapV = BABYLON.Texture.WRAP_ADDRESSMODE;
  texture.uScale = 120;
  texture.vScale = 120;
  texture.anisotropicFilteringLevel = 8;

  const material = new BABYLON.PBRMaterial('sunlit-lawn', scene);
  material.albedoTexture = texture;
  material.albedoColor = BABYLON.Color3.FromHexString('#c2d79e');
  material.metallic = 0;
  material.roughness = 0.96;
  material.environmentIntensity = 0.42;

  // Textura-base e normal map oficiais do Babylon, com UV e filtragem próprios para o chão.
  // A textura procedural acima continua como reserva se a rede não estiver disponível.
  const grassAlbedo = new BABYLON.Texture(
    'https://assets.babylonjs.com/textures/grass.jpg', scene, false, false,
    BABYLON.Texture.TRILINEAR_SAMPLINGMODE,
  );
  grassAlbedo.wrapU = BABYLON.Texture.WRAP_ADDRESSMODE;
  grassAlbedo.wrapV = BABYLON.Texture.WRAP_ADDRESSMODE;
  grassAlbedo.uScale = 180;
  grassAlbedo.vScale = 180;
  grassAlbedo.anisotropicFilteringLevel = 16;
  grassAlbedo.onLoadObservable.addOnce(() => { material.albedoTexture = grassAlbedo; });

  const grassNormal = new BABYLON.Texture(
    'https://assets.babylonjs.com/textures/grassn.png', scene, false, false,
    BABYLON.Texture.TRILINEAR_SAMPLINGMODE,
  );
  grassNormal.wrapU = BABYLON.Texture.WRAP_ADDRESSMODE;
  grassNormal.wrapV = BABYLON.Texture.WRAP_ADDRESSMODE;
  grassNormal.uScale = grassAlbedo.uScale;
  grassNormal.vScale = grassAlbedo.vScale;
  grassNormal.anisotropicFilteringLevel = 16;
  grassNormal.onLoadObservable.addOnce(() => {
    material.bumpTexture = grassNormal;
    material.bumpTexture.level = 0.3;
  });
  const ground = BABYLON.MeshBuilder.CreateGround('school-lawn', { width: 180, height: 180, subdivisions: 1 }, scene);
  ground.position.y = -0.035;
  ground.material = material;
  ground.receiveShadows = true;
  ground.isPickable = false;
  createGrassBlades(scene);
}

function createGrassBlades(scene) {
  const blade = new BABYLON.Mesh('grass-clump-source', scene);
  const positions = [];
  const indices = [];
  const uvs = [];
  const bladeWidth = 0.075;
  const segments = 3;
  for (let crossedBlade = 0; crossedBlade < 3; crossedBlade += 1) {
    const angle = (crossedBlade * Math.PI) / 3;
    const acrossX = Math.cos(angle);
    const acrossZ = Math.sin(angle);
    const leanX = -acrossZ;
    const leanZ = acrossX;
    const start = positions.length / 3;
    for (let segment = 0; segment <= segments; segment += 1) {
      const t = segment / segments;
      const halfWidth = bladeWidth * (1 - t) * 0.5 + 0.0015;
      const bend = t * t * 0.055;
      const centerX = leanX * bend;
      const centerZ = leanZ * bend;
      positions.push(
        centerX - acrossX * halfWidth, t, centerZ - acrossZ * halfWidth,
        centerX + acrossX * halfWidth, t, centerZ + acrossZ * halfWidth,
      );
      uvs.push(0, t, 1, t);
      if (segment < segments) {
        const row = start + segment * 2;
        indices.push(row, row + 1, row + 2, row + 1, row + 3, row + 2);
      }
    }
  }
  const vertexData = new BABYLON.VertexData();
  vertexData.positions = positions;
  vertexData.indices = indices;
  vertexData.uvs = uvs;
  vertexData.normals = [];
  BABYLON.VertexData.ComputeNormals(positions, indices, vertexData.normals);
  vertexData.applyToMesh(blade, false);

  const shades = ['#527139', '#668144', '#415d30', '#71884a', '#5c773b'];
  const clumps = shades.map((shade, index) => {
    const mesh = blade.clone(`grass-clump-variant-${index}`);
    const material = new BABYLON.PBRMaterial(`grass-blade-material-${index}`, scene);
    material.albedoColor = BABYLON.Color3.FromHexString(shade);
    material.metallic = 0;
    material.roughness = 0.94;
    material.backFaceCulling = false;
    material.twoSidedLighting = true;
    mesh.material = material;
    mesh.isPickable = false;
    return { mesh, matrices: [] };
  });
  blade.setEnabled(false);

  let seed = 58217;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const totalClumps = 18000;
  for (let i = 0; i < totalClumps; i += 1) {
    const side = random() < 0.5 ? -1 : 1;
    const x = side * (2.75 + random() * 14.8);
    const z = 3.1 + random() * 27;
    if (z < 3.2 && Math.abs(x) < 9.5) continue;
    if (Math.abs(x) > 14 && random() < 0.35) continue;
    const scale = 0.72 + random() * 0.58;
    const height = 0.055 + random() * 0.06;
    const rotation = BABYLON.Quaternion.FromEulerAngles(0, random() * Math.PI * 2, 0);
    const matrix = BABYLON.Matrix.Compose(
      new BABYLON.Vector3(scale, height, scale),
      rotation,
      new BABYLON.Vector3(x, -0.025, z),
    );
    clumps[Math.floor(random() * clumps.length)].matrices.push(...matrix.toArray());
  }

  clumps.forEach(({ mesh, matrices }, index) => {
    if (index > 0 && matrices.length === 0) {
      mesh.setEnabled(false);
      return;
    }
    mesh.thinInstanceSetBuffer('matrix', new Float32Array(matrices), 16, true);
    mesh.thinInstanceCount = matrices.length / 16;
  });
}

function createSunnySky(scene) {
  if (BABYLON.SkyMaterial) {
    const skybox = BABYLON.MeshBuilder.CreateBox('sunny-atmosphere', { size: 1600 }, scene);
    const atmosphere = new BABYLON.SkyMaterial('sunny-atmosphere-material', scene);
    atmosphere.backFaceCulling = false;
    atmosphere.useSunPosition = true;
    atmosphere.sunPosition = new BABYLON.Vector3(36, 100, -42);
    atmosphere.turbidity = 1.7;
    atmosphere.luminance = 1.05;
    atmosphere.rayleigh = 1.35;
    atmosphere.mieCoefficient = 0.004;
    atmosphere.mieDirectionalG = 0.82;
    skybox.material = atmosphere;
    skybox.infiniteDistance = true;
    skybox.isPickable = false;
    return;
  }

  // Alternativa pintada caso a biblioteca visual do Babylon não esteja disponível.
  const texture = new BABYLON.DynamicTexture('blue-sunny-sky', { width: 2048, height: 1024 }, scene, false);
  const ctx = texture.getContext();
  const sky = ctx.createLinearGradient(0, 0, 0, 1024);
  sky.addColorStop(0, '#1680d4');
  sky.addColorStop(0.48, '#63b9f4');
  sky.addColorStop(0.82, '#b9e4fa');
  sky.addColorStop(1, '#edf7fc');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 2048, 1024);

  const glow = ctx.createRadialGradient(1530, 220, 16, 1530, 220, 300);
  glow.addColorStop(0, 'rgba(255,255,230,0.96)');
  glow.addColorStop(0.12, 'rgba(255,250,215,0.54)');
  glow.addColorStop(1, 'rgba(255,248,210,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(1200, 0, 650, 560);

  ctx.filter = 'blur(22px)';
  for (let i = 0; i < 15; i += 1) {
    const x = 80 + Math.random() * 1870;
    const y = 180 + Math.random() * 420;
    const width = 100 + Math.random() * 260;
    const height = 16 + Math.random() * 36;
    const cloud = ctx.createRadialGradient(x, y, 4, x, y, width);
    cloud.addColorStop(0, 'rgba(255,255,255,0.32)');
    cloud.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = cloud;
    ctx.fillRect(x - width, y - height, width * 2, height * 2);
  }
  ctx.filter = 'none';
  texture.update(false);

  const dome = BABYLON.MeshBuilder.CreateSphere('sunny-sky-dome', { diameter: 1800, segments: 24 }, scene);
  const material = new BABYLON.StandardMaterial('sunny-sky-material', scene);
  material.backFaceCulling = false;
  material.disableLighting = true;
  material.emissiveTexture = texture;
  material.diffuseColor = BABYLON.Color3.Black();
  material.specularColor = BABYLON.Color3.Black();
  dome.material = material;
  dome.infiniteDistance = true;
  dome.isPickable = false;
  dome.applyFog = false;
}

function createTouchControls(keys) {
  document.querySelectorAll('[data-move]').forEach((button) => {
    const key = button.dataset.move;
    const press = (event) => {
      event.preventDefault();
      keys.add(key);
      button.setPointerCapture?.(event.pointerId);
    };
    const release = () => keys.delete(key);
    button.addEventListener('pointerdown', press);
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  });
}
