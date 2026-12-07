import { appPath, routeHref } from '../navigation/routes.js';
import { addLibraryStudyArea } from '../features/biblioteca/libraryStudyArea.js';
import { createLaboratoryPreview, createLibraryPreview } from './InteriorPreview.js';
import { CAMPUS_HOUSES } from './campusLayout.js';
import { addCampusStudents } from './campusStudents.js';
import { MOUSE_PITCH_SENSITIVITY, MOUSE_YAW_SENSITIVITY } from './cameraControls.js';
import { ROOM_PORTRAITS, ROOM_PORTRAIT_SPACING } from './portraitCatalog.js';

const SITE_ASSETS = appPath('src/assets/site/');
const WALK_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd']);
// Reative para voltar a carregar os NPCs que circulam pelo pátio.
const ENABLE_CAMPUS_STUDENTS = false;

/** Cena externa do campus, com entradas independentes para três ambientes internos. */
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

  const entries = CAMPUS_HOUSES.map(({ id, worldX, worldZ, worldYaw }) => createEntryState(
    scene,
    id,
    new BABYLON.Vector3(worldX, 0, worldZ),
    worldYaw,
  ));
  const [salaoJogosEntry, libraryEntry, laboratoryEntry] = entries;

  createCloudySky(scene);
  createLawn(scene);
  createDaylight(scene);
  createFlyingBirds(scene);
  createSalaoJogosPreview(scene, salaoJogosEntry.root);
  createLibraryPreview(scene, libraryEntry.root);
  // Replica a área de leitura dentro da fachada para que os estudantes e as
  // mesas apareçam através das portas transparentes antes de entrar na casa.
  addLibraryStudyArea(scene, {
    parent: libraryEntry.root,
    position: new BABYLON.Vector3(0, 0.29, -2.455),
    rotationY: Math.PI,
    // Coloca as duas mesas de leitura dentro do vão das portas, mantendo a
    // altura real dos estudantes e deixando cada um visível da área externa.
    horizontalScale: 0.58,
  });
  createLaboratoryPreview(scene, laboratoryEntry.root);

  const transition = document.getElementById('entry-transition');
  const keys = new Set();
  let entryStarted = false;
  let hoveredDoor = null;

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

    const wall = meshes.find((mesh) => mesh.name.includes('Reboco mineral'));
    if (wall) {
      wall.material = createAmbientCgMaterial(scene, {
        name: 'plaster001-exterior-wall',
        folder: 'Plaster001',
        prefix: 'Plaster001',
        uvScale: { u: 3.2, v: 1.0 },
        tint: '#fff9ef',
        metallic: 0,
        roughness: 0.94,
        normalStrength: 0.42,
        ambientMap: false,
      });
      removeEntryInteriorSideWalls(wall);
    }

    const concreteBaseAndSteps = meshes.find((mesh) => mesh.name.includes('Concreto claro'));
    if (concreteBaseAndSteps) {
      concreteBaseAndSteps.material = createAmbientCgMaterial(scene, {
        name: 'concrete030-base-and-steps',
        folder: 'Concrete030',
        prefix: 'Concrete030',
        // Repetição curta para manter a granulação do concreto em escala real.
        uvScale: { u: 20, v: 11 },
        tint: '#ffffff',
        metallic: 0,
        roughness: 0.92,
        normalStrength: 0.44,
        ambientMap: false,
      });
    }

    const woodTrim = meshes.find((mesh) => mesh.name.includes('Madeira de acabamento'));
    const structuralWood = meshes.find((mesh) => mesh.name.includes('Madeira estrutural'));
    if (woodTrim || structuralWood) {
      const woodMaterial = createAmbientCgMaterial(scene, {
        name: 'wood076-entrance-structure',
        folder: 'Wood076',
        prefix: 'Wood076',
        // Wood076 mede cerca de 70 cm por repetição; o mapeamento preserva o veio.
        uvScale: { u: 2.2, v: 1.25 },
        tint: '#ffffff',
        metallic: 0,
        roughness: 0.84,
        normalStrength: 0.38,
        ambientStrength: 0.42,
      });
      if (woodTrim) woodTrim.material = woodMaterial;
      if (structuralWood) structuralWood.material = woodMaterial;
    }

    const roof = meshes.find((mesh) => mesh.name.includes('Telhado |'));
    if (roof) {
      roof.material = createAmbientCgMaterial(scene, {
        name: 'roofing-tiles-009',
        folder: 'RoofingTiles009',
        prefix: 'RoofingTiles009',
        // As duas direções da água têm dimensões físicas próximas; repetições iguais evitam alongar as telhas.
        uvScale: { u: 3.2, v: 3.2 },
        tint: '#d4e0df',
        metallic: 0.04,
        roughness: 0.88,
        normalStrength: 0.56,
      });
    }

    const stoneWalkway = meshes.find((mesh) => mesh.name.includes('Pavimento de pedra natural'));
    if (stoneWalkway) {
      stoneWalkway.material = createAmbientCgMaterial(scene, {
        name: 'rock001-stone-walkway',
        folder: 'Rock001',
        prefix: 'Rock001',
        uvScale: { u: 3, v: 3 },
        tint: '#e4e2da',
        metallic: 0,
        roughness: 0.92,
        normalStrength: 0.44,
        ambientMap: false,
      });
    }

    const legacySignPattern = /Letreiro Ambiente Virtual|Flores brancas/i;
    meshes
      .filter((mesh) => legacySignPattern.test(mesh.name))
      .forEach((mesh) => mesh.setEnabled(false));
    const signBackingMesh = meshes.find((mesh) => /Cube\.040|Arremates do telhado/i.test(mesh.name));
    const signBackingGeometry = signBackingMesh
      ? separateLegacySignBacking(signBackingMesh)
      : null;

    const facadeRoot = meshes.find((mesh) => mesh.name === '__root__');
    const clonedFacades = [];
    if (facadeRoot) {
      facadeRoot.parent = libraryEntry.root;
      for (const entry of [salaoJogosEntry, laboratoryEntry]) {
        const clone = facadeRoot.clone(`${entry.id}-house-facade`, entry.root, false);
        if (clone) clonedFacades.push(clone);
        if (clone) {
          [clone, ...clone.getChildMeshes()].forEach((mesh) => {
            if (legacySignPattern.test(mesh.name)) mesh.setEnabled(false);
            mesh.isPickable = false;
            mesh.receiveShadows = true;
            mesh.checkCollisions = false;
          });
        }
      }
      [
        [salaoJogosEntry, 'Salão de Jogos'],
        [libraryEntry, 'Biblioteca'],
        [laboratoryEntry, 'Laboratórios'],
      ].forEach(([entry, label]) => createHouseSign(scene, entry, label, signBackingGeometry));
    }

    const shadow = scene.getLightByName('sunLight')?._campusShadow;
    if (shadow) {
      meshes.forEach((mesh) => shadow.addShadowCaster(mesh, true));
      clonedFacades.forEach((facade) => {
        [facade, ...facade.getChildMeshes()].forEach((mesh) => shadow.addShadowCaster(mesh, true));
      });
    }

    entries.forEach((entry) => createAnimatedDoors(scene, entry));
    return true;
  }).catch((error) => {
    console.error('Não foi possível carregar a fachada 3D:', error);
    return false;
  });
  const campusStudents = ENABLE_CAMPUS_STUDENTS
    ? addCampusStudents(scene, modelPromise, holdDoorForStudent)
    : { dispose() {} };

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
  const pickEntryAt = (event) => {
    const bounds = canvas.getBoundingClientRect();
    const pickX = (event.clientX - bounds.left) * engine.getRenderWidth() / bounds.width;
    const pickY = (event.clientY - bounds.top) * engine.getRenderHeight() / bounds.height;
    const picked = scene.pick(pickX, pickY, (mesh) => Boolean(mesh.metadata?.interactiveEntry));
    if (!picked?.hit) return null;
    const entry = entries.find(({ id }) => id === picked.pickedMesh?.metadata?.interactiveEntry);
    if (!entry) return null;
    const localCamera = worldToEntryLocal(entry, camera.position);
    if (localCamera.z <= 2.58 || Math.abs(localCamera.x) > 1.3) return null;
    return entry;
  };

  canvas.addEventListener('pointerdown', (event) => {
    const entry = pickEntryAt(event);
    if (entry) {
      event.preventDefault();
      if (entry.open && !entry.closing) beginEntry(entry);
      else if (!entry.opening) openDoors(entry);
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
    const hoveredEntry = pickEntryAt(event);
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      hoveredDoor = hoveredEntry;
      canvas.style.cursor = hoveredEntry ? 'pointer' : (dragging ? 'grabbing' : 'grab');
      entries.forEach((entry) => {
        if (entry === hoveredEntry) openDoors(entry);
        else closeDoors(entry);
      });
    }
    if (!dragging || entryStarted) return;
    const dx = event.clientX - lastPointerX;
    const dy = event.clientY - lastPointerY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    camera.rotation.y -= dx * MOUSE_YAW_SENSITIVITY;
    camera.rotation.x = BABYLON.Scalar.Clamp(
      camera.rotation.x + dy * MOUSE_PITCH_SENSITIVITY,
      -0.42,
      0.48,
    );
  });
  canvas.addEventListener('pointerleave', () => {
    hoveredDoor = null;
    if (!dragging) canvas.style.cursor = 'grab';
    entries.forEach(closeDoors);
  });

  function holdDoorForStudent(id) {
    const entry = entries.find((candidate) => candidate.id === id);
    entry.studentDoorHolds += 1;
    openDoors(entry);
    return {
      get ready() { return entry.open; },
      release() {
        entry.studentDoorHolds -= 1;
        closeDoors(entry);
      },
    };
  }

  function openDoors(entry) {
    if (entry.opening || entry.open || entry.leaves.length !== 2) return;
    entry.leaves.forEach(({ pivot }) => scene.stopAnimation(pivot));
    entry.animationVersion += 1;
    const animationVersion = entry.animationVersion;
    entry.opening = true;
    entry.closing = false;
    entry.open = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 0.3 : 0.82;
    let finishedLeaves = 0;
    entry.leaves.forEach(({ pivot, direction }) => {
      const animation = new BABYLON.Animation(
        `${entry.id}-door-open-${direction}`, 'rotation.y', 30,
        BABYLON.Animation.ANIMATIONTYPE_FLOAT,
        BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT,
      );
      animation.setKeys([
        { frame: 0, value: pivot.rotation.y },
        { frame: Math.max(9, Math.round(duration * 30)), value: direction * 1.34 },
      ]);
      animation.setEasingFunction(new BABYLON.CubicEase());
      animation.getEasingFunction().setEasingMode(BABYLON.EasingFunction.EASINGMODE_EASEOUT);
      scene.beginDirectAnimation(
        pivot,
        [animation],
        0,
        Math.max(9, Math.round(duration * 30)),
        false,
        1,
        () => {
          if (animationVersion !== entry.animationVersion) return;
          finishedLeaves += 1;
          if (finishedLeaves === entry.leaves.length) {
            entry.opening = false;
            entry.open = true;
          }
        },
      );
    });
  }

  function closeDoors(entry) {
    if (entry === hoveredDoor || entry.studentDoorHolds > 0) return;
    if (entryStarted || entry.closing || entry.leaves.length !== 2 || (!entry.opening && !entry.open)) return;
    entry.leaves.forEach(({ pivot }) => scene.stopAnimation(pivot));
    entry.animationVersion += 1;
    const animationVersion = entry.animationVersion;
    entry.opening = false;
    entry.open = false;
    entry.closing = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 0.24 : 0.56;
    let finishedLeaves = 0;
    entry.leaves.forEach(({ pivot, direction }) => {
      const animation = new BABYLON.Animation(
        `${entry.id}-door-close-${direction}`, 'rotation.y', 30,
        BABYLON.Animation.ANIMATIONTYPE_FLOAT,
        BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT,
      );
      animation.setKeys([
        { frame: 0, value: pivot.rotation.y },
        { frame: Math.max(7, Math.round(duration * 30)), value: 0 },
      ]);
      animation.setEasingFunction(new BABYLON.CubicEase());
      animation.getEasingFunction().setEasingMode(BABYLON.EasingFunction.EASINGMODE_EASEINOUT);
      scene.beginDirectAnimation(
        pivot,
        [animation],
        0,
        Math.max(7, Math.round(duration * 30)),
        false,
        1,
        () => {
          if (animationVersion !== entry.animationVersion) return;
          finishedLeaves += 1;
          if (finishedLeaves === entry.leaves.length) entry.closing = false;
        },
      );
    });
  }

  function beginEntry(entry) {
    if (entryStarted || !entry.open) return;
    entryStarted = true;
    keys.clear();
    const start = camera.position.clone();
    const startRotation = camera.rotation.clone();
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.55 : 1.25;
    const frameEnd = Math.round(duration * 30);
    const doorway = entryLocalToWorld(entry, new BABYLON.Vector3(0, 1.68, 2.73));
    const destination = entryLocalToWorld(entry, new BABYLON.Vector3(0, 1.68, -1.45));
    const targetYaw = entry.root.rotation.y + Math.PI;
    const nearestTargetYaw = camera.rotation.y + Math.atan2(
      Math.sin(targetYaw - camera.rotation.y),
      Math.cos(targetYaw - camera.rotation.y),
    );

    const move = new BABYLON.Animation(`walkThrough-${entry.id}`, 'position', 30,
      BABYLON.Animation.ANIMATIONTYPE_VECTOR3, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
    move.setKeys([
      { frame: 0, value: start },
      { frame: Math.round(frameEnd * 0.48), value: doorway },
      { frame: frameEnd, value: destination },
    ]);
    const turn = new BABYLON.Animation(`face-${entry.id}-interior`, 'rotation', 30,
      BABYLON.Animation.ANIMATIONTYPE_VECTOR3, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
    turn.setKeys([
      { frame: 0, value: startRotation },
      { frame: frameEnd, value: new BABYLON.Vector3(0, nearestTargetYaw, 0) },
    ]);
    [move, turn].forEach((animation) => {
      animation.setEasingFunction(new BABYLON.CubicEase());
      animation.getEasingFunction().setEasingMode(BABYLON.EasingFunction.EASINGMODE_EASEINOUT);
    });
    scene.beginDirectAnimation(camera, [move, turn], 0, frameEnd, false);

    window.setTimeout(() => transition?.classList.add('is-active'), Math.max(350, duration * 500));
    window.setTimeout(() => {
      window.location.assign(`${routeHref(entry.route)}?from=home`);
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

    // Cada fachada bloqueia a passagem até abrir a porta e clicar nela.
    if (!entryStarted) entries.forEach((entry) => {
      const localCamera = worldToEntryLocal(entry, camera.position);
      if (localCamera.z < 2.78 && Math.abs(localCamera.x) < 6.2) {
        localCamera.z = 2.78;
        camera.position.copyFrom(entryLocalToWorld(entry, localCamera));
      }
    });
  });

  engine.runRenderLoop(() => scene.render());
  const resize = () => engine.resize();
  window.addEventListener('resize', resize);

  return {
    engine,
    scene,
    enterSalaoJogos: () => (salaoJogosEntry.open ? beginEntry(salaoJogosEntry) : openDoors(salaoJogosEntry)),
    ready: modelPromise,
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      window.removeEventListener('resize', resize);
      campusStudents.dispose();
      engine.dispose();
    },
  };
}

function createEntryState(scene, id, position, rotationY) {
  const root = new BABYLON.TransformNode(`${id}-house-root`, scene);
  root.position.copyFrom(position);
  root.rotation.y = rotationY;
  return {
    id,
    route: id,
    root,
    leaves: [],
    opening: false,
    closing: false,
    studentDoorHolds: 0,
    open: false,
    animationVersion: 0,
  };
}

function worldToEntryLocal(entry, position) {
  entry.root.computeWorldMatrix(true);
  const inverse = entry.root.getWorldMatrix().clone().invert();
  return BABYLON.Vector3.TransformCoordinates(position, inverse);
}

function entryLocalToWorld(entry, position) {
  entry.root.computeWorldMatrix(true);
  return BABYLON.Vector3.TransformCoordinates(position, entry.root.getWorldMatrix());
}

function separateLegacySignBacking(mesh) {
  const positions = mesh.getVerticesData(BABYLON.VertexBuffer.PositionKind);
  const normals = mesh.getVerticesData(BABYLON.VertexBuffer.NormalKind);
  const uvs = mesh.getVerticesData(BABYLON.VertexBuffer.UVKind);
  const indices = mesh.getIndices();
  if (!positions || !indices || indices.length < 3) return;

  mesh.computeWorldMatrix(true);
  const worldMatrix = mesh.getWorldMatrix();
  const isLegacyPlaqueVertex = (index) => {
    const offset = index * 3;
    const point = BABYLON.Vector3.TransformCoordinates(
      new BABYLON.Vector3(positions[offset], positions[offset + 1], positions[offset + 2]),
      worldMatrix,
    );
    return point.x >= -0.88 && point.x <= 0.88
      && point.y >= 4.30 && point.y <= 4.62
      && point.z >= 4.34 && point.z <= 4.43
      ? point
      : null;
  };

  const remainingIndices = [];
  const plaquePositions = [];
  const plaqueNormals = [];
  const plaqueUvs = [];
  const plaqueIndices = [];
  const copiedVertices = new Map();
  const targetScale = { x: 2.18 / 1.72, y: 0.46 / 0.30, z: 1 };
  const sourceCenter = new BABYLON.Vector3(0, 4.46, 4.3855);
  const targetCenter = new BABYLON.Vector3(0, 2.68, 2.77);
  let removedTriangles = 0;
  for (let index = 0; index < indices.length; index += 3) {
    const triangle = [indices[index], indices[index + 1], indices[index + 2]];
    const worldPoints = triangle.map(isLegacyPlaqueVertex);
    if (worldPoints.every(Boolean)) {
      removedTriangles += 1;
      triangle.forEach((sourceIndex, corner) => {
        let targetIndex = copiedVertices.get(sourceIndex);
        if (targetIndex === undefined) {
          targetIndex = copiedVertices.size;
          copiedVertices.set(sourceIndex, targetIndex);
          const point = worldPoints[corner];
          plaquePositions.push(
            targetCenter.x + (point.x - sourceCenter.x) * targetScale.x,
            targetCenter.y + (point.y - sourceCenter.y) * targetScale.y,
            targetCenter.z + (point.z - sourceCenter.z) * targetScale.z,
          );

          if (normals) {
            const offset = sourceIndex * 3;
            const worldNormal = BABYLON.Vector3.TransformNormal(
              new BABYLON.Vector3(normals[offset], normals[offset + 1], normals[offset + 2]),
              worldMatrix,
            ).normalize();
            const targetNormal = new BABYLON.Vector3(
              worldNormal.x / targetScale.x,
              worldNormal.y / targetScale.y,
              worldNormal.z / targetScale.z,
            ).normalize();
            plaqueNormals.push(targetNormal.x, targetNormal.y, targetNormal.z);
          }

          if (uvs) {
            const offset = sourceIndex * 2;
            plaqueUvs.push(uvs[offset], uvs[offset + 1]);
          }
        }
        plaqueIndices.push(targetIndex);
      });
      continue;
    }
    remainingIndices.push(...triangle);
  }
  if (!removedTriangles) return;

  // A placa original está no mesmo mesh dos arremates; separa-a e remove-a do telhado.
  mesh.releaseSubMeshes();
  mesh.setIndices(remainingIndices, mesh.getTotalVertices());
  new BABYLON.SubMesh(0, 0, mesh.getTotalVertices(), 0, remainingIndices.length, mesh);
  mesh.refreshBoundingInfo();

  if (!plaqueNormals.length) {
    BABYLON.VertexData.ComputeNormals(plaquePositions, plaqueIndices, plaqueNormals);
  }
  return {
    positions: plaquePositions,
    indices: plaqueIndices,
    normals: plaqueNormals,
    uvs: plaqueUvs,
  };
}

function createHouseSign(scene, entry, label, signBackingGeometry) {
  const frameMaterial = new BABYLON.StandardMaterial(`${entry.id}-house-sign-frame-material`, scene);
  frameMaterial.diffuseColor = BABYLON.Color3.FromHexString('#10383e');
  frameMaterial.specularColor = BABYLON.Color3.FromHexString('#718487');
  frameMaterial.specularPower = 46;

  const brushedMetal = new BABYLON.DynamicTexture(
    `${entry.id}-house-sign-brushed-metal`,
    { width: 1024, height: 160 },
    scene,
    false,
  );
  const brushContext = brushedMetal.getContext();
  const metalGradient = brushContext.createLinearGradient(0, 0, 0, 160);
  metalGradient.addColorStop(0, '#596467');
  metalGradient.addColorStop(0.35, '#707a7d');
  metalGradient.addColorStop(0.52, '#7a8385');
  metalGradient.addColorStop(0.7, '#6a7476');
  metalGradient.addColorStop(1, '#535e61');
  brushContext.fillStyle = metalGradient;
  brushContext.fillRect(0, 0, 1024, 160);
  for (let y = 1; y < 160; y += 2) {
    brushContext.fillStyle = y % 4 === 1 ? 'rgba(255,255,255,0.025)' : 'rgba(8,25,29,0.025)';
    brushContext.fillRect(0, y, 1024, 1);
  }
  brushedMetal.update(false);

  const panelMaterial = new BABYLON.StandardMaterial(`${entry.id}-house-sign-panel-material`, scene);
  panelMaterial.diffuseTexture = brushedMetal;
  panelMaterial.diffuseColor = BABYLON.Color3.White();
  panelMaterial.specularColor = BABYLON.Color3.FromHexString('#687477');
  panelMaterial.specularPower = 38;

  let plaque;
  if (signBackingGeometry?.positions?.length) {
    plaque = new BABYLON.Mesh(`${entry.id}-house-sign-plaque`, scene);
    const plaqueVertexData = new BABYLON.VertexData();
    plaqueVertexData.positions = signBackingGeometry.positions;
    plaqueVertexData.indices = signBackingGeometry.indices;
    plaqueVertexData.normals = signBackingGeometry.normals;
    plaqueVertexData.uvs = signBackingGeometry.uvs;
    plaqueVertexData.applyToMesh(plaque, false);
  } else {
    plaque = BABYLON.MeshBuilder.CreateBox(`${entry.id}-house-sign-plaque`, {
      width: 2.18,
      height: 0.46,
      depth: 0.075,
    }, scene);
    plaque.position.set(0, 2.68, 2.77);
  }
  plaque.parent = entry.root;
  if (signBackingGeometry?.positions?.length) plaque.position.set(0, 0, 0);
  plaque.material = frameMaterial;
  plaque.isPickable = false;

  const panel = BABYLON.MeshBuilder.CreateBox(`${entry.id}-house-sign-panel`, {
    width: 2.04,
    height: 0.32,
    depth: 0.022,
  }, scene);
  panel.parent = entry.root;
  panel.position.set(0, 2.68, 2.812);
  panel.material = panelMaterial;
  panel.isPickable = false;

  const face = BABYLON.MeshBuilder.CreatePlane(`${entry.id}-house-sign`, {
    width: 2.02,
    height: 0.3,
  }, scene);
  face.parent = entry.root;
  face.position.set(0, 2.68, 2.825);
  face.isPickable = false;

  const texture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(face, 1024, 180);
  texture.uScale = -1;
  texture.uOffset = 1;
  texture.background = 'rgba(0, 0, 0, 0)';
  const text = new BABYLON.GUI.TextBlock(`${entry.id}-house-sign-label`, label);
  text.color = '#ffffff';
  text.fontFamily = 'Arial, sans-serif';
  text.fontSize = 100;
  text.fontWeight = 'bold';
  text.textWrapping = false;
  text.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
  text.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_CENTER;
  texture.addControl(text);
}

function createAnimatedDoors(scene, entry) {
  const frame = new BABYLON.PBRMaterial(`${entry.id}-animatedDoorFrame`, scene);
  frame.albedoColor = BABYLON.Color3.FromHexString('#103943');
  frame.metallic = 0.52;
  frame.roughness = 0.34;

  const glass = new BABYLON.PBRMaterial(`${entry.id}-animatedDoorGlass`, scene);
  glass.albedoColor = BABYLON.Color3.FromHexString('#56b9bc');
  glass.metallic = 0.08;
  glass.roughness = 0.14;
  glass.alpha = 0.24;
  glass.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;
  glass.backFaceCulling = false;

  const handleMaterial = new BABYLON.PBRMaterial(`${entry.id}-animatedDoorHandle`, scene);
  handleMaterial.albedoColor = BABYLON.Color3.FromHexString('#123b42');
  handleMaterial.metallic = 0.22;
  handleMaterial.roughness = 0.42;

  for (const direction of [1, -1]) {
    const pivot = new BABYLON.TransformNode(`${entry.id}-door-hinge-${direction}`, scene);
    pivot.parent = entry.root;
    pivot.position.set(direction === 1 ? -1.23 : 1.23, 0, 2.68);
    const localX = (distance) => direction * distance;
    const addFrame = (name, x, y, width, height, depth = 0.07) => {
      const part = BABYLON.MeshBuilder.CreateBox(`${entry.id}-${name}`, { width, height, depth }, scene);
      part.parent = pivot;
      part.position.set(localX(x), y, 0);
      part.material = frame;
      part.isPickable = false;
    };
    const glassPane = BABYLON.MeshBuilder.CreateBox(`${entry.id}-glass-leaf-${direction}`, {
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

    const handle = BABYLON.MeshBuilder.CreateBox(`${entry.id}-door-handle-${direction}`, {
      width: 0.045, height: 0.34, depth: 0.045,
    }, scene);
    handle.parent = pivot;
    handle.position.set(localX(1.05), 1.36, 0.075);
    handle.material = handleMaterial;
    handle.isPickable = false;
    entry.leaves.push({ pivot, direction });
  }

  const doorTarget = BABYLON.MeshBuilder.CreateBox(`${entry.id}-door-interaction-target`, {
    width: 2.42, height: 2.02, depth: 0.035,
  }, scene);
  doorTarget.parent = entry.root;
  doorTarget.position.set(0, 1.37, 2.58);
  doorTarget.visibility = 0;
  doorTarget.isPickable = true;
  doorTarget.metadata = { interactiveEntry: entry.id };
}

function createSalaoJogosPreview(scene, houseRoot) {
  const sharedAssets = appPath('src/assets/shared/');
  const salaoJogosAssets = appPath('src/features/salao_jogos/assets/');
  const floorElevation = 0.29;
  const reversedDepthOffset = -2.455;
  const mapSalaoJogosPosition = (x, y, z) => new BABYLON.Vector3(
    -x,
    y + floorElevation,
    -z + reversedDepthOffset,
  );
  const placeInside = (mesh, x, y, z) => {
    mesh.position.copyFrom(mapSalaoJogosPosition(x, y, z));
    mesh.parent = houseRoot;
    return mesh;
  };

  const wallMaterial = new BABYLON.StandardMaterial('entry-salao_jogos-walls', scene);
  wallMaterial.diffuseTexture = new BABYLON.Texture(`${sharedAssets}textura_parede.jpg`, scene);
  wallMaterial.diffuseTexture.uScale = 1;
  wallMaterial.diffuseTexture.vScale = 1;

  const floorMaterial = new BABYLON.StandardMaterial('entry-salao_jogos-floor', scene);
  floorMaterial.diffuseTexture = new BABYLON.Texture(`${sharedAssets}chao.jpg`, scene);
  floorMaterial.diffuseTexture.uScale = 6.5;
  floorMaterial.diffuseTexture.vScale = 6.5;

  const ceilingMaterial = new BABYLON.StandardMaterial('entry-salao_jogos-ceiling', scene);
  ceilingMaterial.diffuseTexture = new BABYLON.Texture(`${sharedAssets}teto.jpg`, scene);
  ceilingMaterial.diffuseTexture.uScale = 20;
  ceilingMaterial.diffuseTexture.vScale = 20;

  const floor = BABYLON.MeshBuilder.CreateGround('entry-salao_jogos-floor', {
    width: 10, height: 10.11, subdivisions: 1,
  }, scene);
  // A base de concreto da fachada termina em y=0.28. O piso interno chega
  // quase ao plano da porta para cobrir a laje, sem avançar sobre os degraus.
  placeInside(floor, 0, 0, -0.055);
  floor.material = floorMaterial;
  floor.receiveShadows = true;
  floor.isPickable = false;

  for (const side of [-1, 1]) {
    const sideWall = BABYLON.MeshBuilder.CreateBox(`entry-salao_jogos-side-wall-${side}`, {
      width: 0.1, height: 3.5, depth: 10,
    }, scene);
    placeInside(sideWall, side * 5, 1, 0);
    sideWall.material = wallMaterial;
    sideWall.isPickable = false;
  }

  const backWall = BABYLON.MeshBuilder.CreateBox('entry-salao_jogos-end-wall', {
    width: 10, height: 3.5, depth: 0.1,
  }, scene);
  placeInside(backWall, 0, 1, 5);
  backWall.material = wallMaterial;
  backWall.isPickable = false;

  const ceiling = BABYLON.MeshBuilder.CreateBox('entry-salao_jogos-ceiling', {
    width: 10, height: 0.1, depth: 10,
  }, scene);
  placeInside(ceiling, 0, 2.7, 0);
  ceiling.material = ceilingMaterial;
  ceiling.isPickable = false;

  // A prévia segue a disposição da página do Salão de Jogos e a gira para
  // que a vista de fora olhe para dentro, preservando a ordem dos objetos.
  ROOM_PORTRAITS.salaoJogos.forEach((path, index) => {
    const x = (index - 1) * ROOM_PORTRAIT_SPACING;
    const frameMaterial = new BABYLON.StandardMaterial(`entry-portrait-frame-${index}`, scene);
    frameMaterial.diffuseColor = BABYLON.Color3.FromHexString('#203c3e');
    const frame = BABYLON.MeshBuilder.CreateBox(`entry-portrait-frame-${index}`, {
      width: 1.56, height: 2.18, depth: 0.08,
    }, scene);
    placeInside(frame, x, 1.53, 4.92);
    frame.material = frameMaterial;
    frame.isPickable = false;
    const portraitMaterial = new BABYLON.StandardMaterial(`entry-portrait-image-${index}`, scene);
    portraitMaterial.diffuseTexture = new BABYLON.Texture(appPath(path), scene);
    portraitMaterial.specularColor = BABYLON.Color3.Black();
    const portrait = BABYLON.MeshBuilder.CreatePlane(`entry-portrait-${index}`, {
      width: 1.42, height: 2.02, sideOrientation: BABYLON.Mesh.DOUBLESIDE,
    }, scene);
    placeInside(portrait, x, 1.53, 4.865);
    portrait.rotation.y = Math.PI;
    portrait.material = portraitMaterial;
    portrait.isPickable = false;
  });

  const indoorLight = new BABYLON.HemisphericLight('entry-salao_jogos-fill', new BABYLON.Vector3(0, 1, 0), scene);
  indoorLight.parent = houseRoot;
  indoorLight.intensity = 0.7;
  indoorLight.diffuse = BABYLON.Color3.FromHexString('#fff0ce');
  indoorLight.groundColor = BABYLON.Color3.FromHexString('#9a8d70');
  const ceilingLight = new BABYLON.HemisphericLight('entry-salao_jogos-ceiling-fill', new BABYLON.Vector3(0, -1, 0), scene);
  ceilingLight.parent = houseRoot;
  ceilingLight.intensity = 0.5;

  const addSalaoJogosAsset = (folder, file, name, x, y, z, rotationY, scale) => {
    BABYLON.SceneLoader.ImportMeshAsync('', folder, file, scene).then(({ meshes }) => {
      const root = meshes.find((mesh) => mesh.name === '__root__') || meshes[0];
      if (!root) return;
      root.name = name;
      root.position.copyFrom(mapSalaoJogosPosition(x, y, z));
      root.parent = houseRoot;
      root.rotationQuaternion = null;
      root.rotation.y = Math.PI + rotationY;
      root.scaling.copyFrom(scale);
      meshes.forEach((mesh) => {
        mesh.isPickable = false;
        if (file === 'gaming_pc.glb' && mesh.name.includes('Cube.002_myback_0')) {
          mesh.setEnabled(false);
        }
      });
    }).catch((error) => {
      console.warn(`Não foi possível carregar ${file} na prévia do salão de jogos:`, error);
    });
  };

  addSalaoJogosAsset(
    salaoJogosAssets,
    'porta.glb',
    'entry-salao_jogos-library-door',
    -4.99, 0, 0,
    -Math.PI / 2,
    new BABYLON.Vector3(1.3, 1, 1),
  );
  addSalaoJogosAsset(
    salaoJogosAssets,
    'porta.glb',
    'entry-salao_jogos-laboratory-door',
    4.9, 0, 0,
    -Math.PI / 2,
    new BABYLON.Vector3(1.2, 1, 1),
  );
  addSalaoJogosAsset(
    sharedAssets,
    'gaming_pc.glb',
    'entry-salao_jogos-gaming-station',
    -3, -0.2, 3,
    0,
    new BABYLON.Vector3(0.3, 0.55, 0.3),
  );
  addSalaoJogosAsset(
    sharedAssets,
    'aluno_digitando.glb',
    'entry-salao_jogos-student-station',
    3.8, 0.03, 3.4,
    Math.PI / 2,
    new BABYLON.Vector3(0.7, 0.7, 0.7),
  );
}

function removeEntryInteriorSideWalls(wall) {
  const positions = wall.getVerticesData(BABYLON.VertexBuffer.PositionKind);
  const sourceIndices = wall.getIndices();
  if (!positions || !sourceIndices) return;

  wall.computeWorldMatrix(true);
  const world = wall.getWorldMatrix();
  const filteredIndices = [];
  let removedTriangles = 0;

  for (let index = 0; index < sourceIndices.length; index += 3) {
    const triangle = [0, 1, 2].map((offset) => {
      const vertexIndex = sourceIndices[index + offset] * 3;
      return BABYLON.Vector3.TransformCoordinates(
        new BABYLON.Vector3(
          positions[vertexIndex],
          positions[vertexIndex + 1],
          positions[vertexIndex + 2],
        ),
        world,
      );
    });
    const [a, b, c] = triangle;
    const normal = BABYLON.Vector3.Cross(b.subtract(a), c.subtract(a)).normalize();
    const center = a.add(b).add(c).scale(1 / 3);
    const height = Math.max(a.y, b.y, c.y) - Math.min(a.y, b.y, c.y);
    const depth = Math.max(a.z, b.z, c.z) - Math.min(a.z, b.z, c.z);
    const isPassageSideWall = Math.abs(normal.x) > 0.98
      && Math.abs(Math.abs(center.x) - 1.36) < 0.08
      && height > 3.0
      && depth > 4.9;

    if (isPassageSideWall) {
      removedTriangles += 1;
    } else {
      filteredIndices.push(sourceIndices[index], sourceIndices[index + 1], sourceIndices[index + 2]);
    }
  }

  if (removedTriangles > 0) {
    wall.setIndices(filteredIndices, wall.getTotalVertices());
  }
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
  const lawnSize = 1400;
  const material = createAmbientCgMaterial(scene, {
    name: 'ground037-lawn',
    folder: 'Ground037',
    prefix: 'Ground037',
    // Ground037 representa cerca de 2,1 m por textura.
    uvScale: { u: lawnSize / 2.1, v: lawnSize / 2.1 },
    tint: '#ffffff',
    metallic: 0,
    roughness: 0.96,
    normalStrength: 0.58,
    ambientStrength: 0.72,
  });
  const ground = BABYLON.MeshBuilder.CreateGround('school-lawn', { width: lawnSize, height: lawnSize, subdivisions: 1 }, scene);
  ground.position.y = -0.035;
  ground.material = material;
  ground.receiveShadows = true;
  ground.isPickable = false;
}

function createAmbientCgMaterial(scene, {
  name,
  folder,
  prefix,
  uvScale,
  tint,
  metallic,
  roughness,
  normalStrength,
  ambientStrength = 0.55,
  ambientMap = true,
}) {
  const material = new BABYLON.PBRMaterial(name, scene);
  const basePath = `${SITE_ASSETS}ambientcg/${folder}/${prefix}_1K-JPG_`;

  const createMap = (suffix, gammaSpace) => {
    const texture = new BABYLON.Texture(
      `${basePath}${suffix}.jpg`, scene, false, false,
      BABYLON.Texture.TRILINEAR_SAMPLINGMODE,
    );
    texture.wrapU = BABYLON.Texture.WRAP_ADDRESSMODE;
    texture.wrapV = BABYLON.Texture.WRAP_ADDRESSMODE;
    texture.uScale = uvScale.u;
    texture.vScale = uvScale.v;
    texture.anisotropicFilteringLevel = 16;
    texture.gammaSpace = gammaSpace;
    return texture;
  };

  material.albedoTexture = createMap('Color', true);
  material.albedoColor = BABYLON.Color3.FromHexString(tint);
  material.bumpTexture = createMap('NormalDX', false);
  material.bumpTexture.level = normalStrength;
  material.microSurfaceTexture = createMap('Roughness', false);
  const ambientPath = `${basePath}AmbientOcclusion.jpg`;
  if (ambientMap) {
    material.ambientTexture = new BABYLON.Texture(
      ambientPath, scene, false, false, BABYLON.Texture.TRILINEAR_SAMPLINGMODE,
    );
    material.ambientTexture.wrapU = BABYLON.Texture.WRAP_ADDRESSMODE;
    material.ambientTexture.wrapV = BABYLON.Texture.WRAP_ADDRESSMODE;
    material.ambientTexture.uScale = uvScale.u;
    material.ambientTexture.vScale = uvScale.v;
    material.ambientTexture.anisotropicFilteringLevel = 16;
    material.ambientTexture.gammaSpace = false;
    material.useAmbientInGrayScale = true;
    material.ambientTextureStrength = ambientStrength;
    material.ambientTextureImpactOnAnalyticalLights = 0.35;
  }

  material.metallic = metallic;
  material.roughness = roughness;
  material.environmentIntensity = 0.42;
  return material;
}

function createCloudySky(scene) {
  const fallback = createProceduralSky(scene);
  // Conjunto de seis faces da biblioteca de texturas do Babylon.js Playground.
  const clouds = new BABYLON.CubeTexture(
    'https://playground.babylonjs.com/textures/TropicalSunnyDay', scene,
  );
  clouds.coordinatesMode = BABYLON.Texture.SKYBOX_MODE;

  const showClouds = () => {
    const skybox = BABYLON.MeshBuilder.CreateBox('campus-clouds', { size: 1400 }, scene);
    const material = new BABYLON.StandardMaterial('campus-clouds-material', scene);
    material.reflectionTexture = clouds;
    material.diffuseColor = BABYLON.Color3.Black();
    material.specularColor = BABYLON.Color3.Black();
    material.backFaceCulling = false;
    material.disableLighting = true;
    material.disableDepthWrite = true;
    material.fogEnabled = false;
    skybox.material = material;
    skybox.rotation.y = Math.PI * 0.32;
    skybox.infiniteDistance = true;
    skybox.isPickable = false;
    fallback.dispose(false, true);
  };
  if (clouds.isReady()) showClouds();
  else clouds.onLoadObservable.addOnce(showClouds);
}

function createProceduralSky(scene) {
  const dome = BABYLON.MeshBuilder.CreateBox('campus-procedural-sky', { size: 1400 }, scene);
  const material = new BABYLON.ShaderMaterial('campus-procedural-sky-material', scene, {
    vertexSource: `
      precision highp float;
      attribute vec3 position;
      uniform mat4 worldViewProjection;
      varying vec3 skyDirection;

      void main() {
        skyDirection = position;
        gl_Position = worldViewProjection * vec4(position, 1.0);
      }
    `,
    fragmentSource: `
      precision highp float;
      varying vec3 skyDirection;

      // Ruído contínuo para as nuvens manterem a forma em todas as direções.
      float hash(vec2 point) {
        vec3 p = fract(vec3(point.xyx) * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float noise(vec2 point) {
        vec2 cell = floor(point);
        vec2 blend = fract(point);
        blend = blend * blend * (3.0 - 2.0 * blend);
        return mix(
          mix(hash(cell), hash(cell + vec2(1.0, 0.0)), blend.x),
          mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), blend.x),
          blend.y
        );
      }

      float billows(vec2 point) {
        mat2 turn = mat2(1.6, -1.2, 1.2, 1.6);
        float result = 0.55 * noise(point);
        point = turn * point;
        result += 0.27 * noise(point);
        point = turn * point;
        result += 0.12 * noise(point);
        return result + 0.06 * noise(turn * point);
      }

      void main() {
        vec3 direction = normalize(skyDirection);
        float altitude = max(direction.y, 0.0);
        vec3 sky = mix(vec3(0.72, 0.81, 0.85), vec3(0.24, 0.52, 0.76), sqrt(altitude));
        if (altitude > 0.012) {
          vec2 cloudPlane = direction.xz * (2.05 / (altitude + 0.18)) + vec2(8.4, 3.7);
          float density = billows(cloudPlane);
          float scattering = clamp(0.58 + 2.9 * (density - billows(cloudPlane + vec2(-0.16, 0.12))), 0.0, 1.0);
          vec3 cloud = mix(vec3(0.51, 0.62, 0.70), vec3(0.98, 0.98, 0.94), scattering);
          float coverage = smoothstep(0.38, 0.56, density) * smoothstep(0.012, 0.16, altitude);
          sky = mix(sky, cloud, coverage * 0.95);
        }
        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  }, {
    attributes: ['position'],
    uniforms: ['worldViewProjection'],
  });
  material.backFaceCulling = false;
  material.disableDepthWrite = true;
  dome.material = material;
  dome.infiniteDistance = true;
  dome.isPickable = false;
  return dome;
}

function createFlyingBirds(scene) {
  // Escala local de um pássaro. X mede a envergadura e Z aponta para o bico.
  const body = [
    [0, 0.012, 0.27], [0.065, -0.02, 0.05], [0.04, 0, -0.17],
    [0, 0.016, -0.28], [-0.04, 0, -0.17], [-0.065, -0.02, 0.05],
    [0, -0.055, 0.02],
  ];
  const wing = [
    [0.035, 0, 0.09], [0.27, 0.025, 0.13], [0.44, 0.035, 0.02],
    [0.64, 0.045, -0.16], [0.39, 0.012, -0.11], [0.21, -0.015, -0.1],
    [0.045, -0.01, -0.1],
  ];
  const birdVertices = body.length + wing.length * 2;
  const birdCount = 7;
  const positions = new Float32Array(birdCount * birdVertices * 3);
  const indices = [];
  for (let bird = 0; bird < birdCount; bird += 1) {
    const base = bird * birdVertices;
    for (let point = 0; point < body.length - 1; point += 1) {
      indices.push(base + 6, base + point, base + (point + 1) % 6);
    }
    for (let side = 0; side < 2; side += 1) {
      const start = base + body.length + side * wing.length;
      for (let point = 1; point < wing.length - 1; point += 1) {
        indices.push(start, start + point, start + point + 1);
      }
    }
  }

  const flock = new BABYLON.Mesh('campus-flock', scene);
  const silhouette = new BABYLON.StandardMaterial('campus-birds-material', scene);
  silhouette.disableLighting = true;
  silhouette.backFaceCulling = false;
  silhouette.emissiveColor = BABYLON.Color3.FromHexString('#364248');
  flock.material = silhouette;
  flock.isPickable = false;
  flock.alwaysSelectAsActiveMesh = true;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let time = 0;
  const poseFlock = () => {
    let cursor = 0;
    for (let bird = 0; bird < birdCount; bird += 1) {
      const angle = -1.99 + time * 0.19 - bird * 0.07;
      const lane = bird === 0 ? 0 : (bird % 2 === 0 ? -1 : 1) * Math.ceil(bird / 2);
      const x = (15 + lane * 0.51) * Math.cos(angle);
      const y = 10.4 + lane * 0.22 + 0.55 * Math.sin(angle * 2 + bird * 0.18);
      const z = -21 + (9 + lane * 0.75) * Math.sin(angle);
      const heading = Math.atan2(-15 * Math.sin(angle), 9 * Math.cos(angle));
      const sinHeading = Math.sin(heading);
      const cosHeading = Math.cos(heading);
      const scale = 0.66 + (bird % 4) * 0.085;
      const gliding = reducedMotion.matches
        ? 0
        : 0.18 + 0.82 * Math.max(0, Math.sin(time * 0.92 + bird * 0.93)) ** 2;
      const flap = 0.10 + gliding * 0.66 * Math.sin(time * 13.5 + bird * 1.9);
      const bank = 0.08 + 0.11 * Math.sin(angle + bird * 0.4);
      const writePoint = (localX, localY, localZ) => {
        positions[cursor++] = x + scale * (localX * cosHeading + localZ * sinHeading);
        positions[cursor++] = y + scale * localY;
        positions[cursor++] = z + scale * (localZ * cosHeading - localX * sinHeading);
      };
      body.forEach(([px, py, pz]) => writePoint(px, py + px * bank, pz));
      for (const side of [-1, 1]) {
        const lift = flap + side * bank;
        const sinLift = Math.sin(lift);
        const cosLift = Math.cos(lift);
        wing.forEach(([px, py, pz]) => {
          writePoint(side * (px * cosLift - py * sinLift), px * sinLift + py * cosLift, pz);
        });
      }
    }
  };

  poseFlock();
  flock.setVerticesData(BABYLON.VertexBuffer.PositionKind, positions, true);
  flock.setIndices(indices);
  scene.onBeforeRenderObservable.add(() => {
    if (reducedMotion.matches) return;
    time += Math.min(scene.getEngine().getDeltaTime(), 50) * 0.001;
    poseFlock();
    flock.updateVerticesData(BABYLON.VertexBuffer.PositionKind, positions, false);
  });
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
