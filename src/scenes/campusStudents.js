import { CAMPUS_HOUSES } from './campusLayout.js';

const WALK_SPEED = 1.0;
const LAWN = -0.032;
const PAVEMENT = 0.06;
const TURN_SPEED = 5;
const CROSSFADE = 0.18;
const MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const STUDENTS = [
  {
    id: 'female',
    url: new URL('../assets/site/campus-student-female.glb', import.meta.url).href,
    spawn: [-3.6, LAWN, 7.5],
    meeting: [-0.79, PAVEMENT, 6.69],
    pace: 0.96,
    waitInside: 2.8,
    visits: ['library', 'laboratory'],
  },
  {
    id: 'male',
    url: new URL('../assets/site/campus-student-male.glb', import.meta.url).href,
    spawn: [3.2, LAWN, 8.4],
    meeting: [0.72, PAVEMENT, 6.96],
    pace: 1.04,
    waitInside: 4.2,
    visits: ['salaoJogos', 'library'],
  },
];

// Alturas das placas de pedra, dos três degraus e do piso interno.
const THRESHOLD = [
  [4.88, PAVEMENT], [4.07, PAVEMENT],
  [3.92, 0.32], [3.64, 0.32],
  [3.50, 0.49], [3.22, 0.49],
  [3.09, 0.66], [2.81, 0.66],
  [2.60, 0.40], [2.51, 0.29], [1.48, 0.29],
];

function housePath(id) {
  const { worldX, worldZ, worldYaw } = CAMPUS_HOUSES.find((house) => house.id === id);
  return THRESHOLD.map(([z, y]) => [
    worldX + Math.sin(worldYaw) * z,
    y,
    worldZ + Math.cos(worldYaw) * z,
  ]);
}

function approachPath(profile, id) {
  const [gate] = housePath(id);
  if (id === 'library') {
    return [profile.meeting, [profile.meeting[0] * 0.45, PAVEMENT, 5.68], gate];
  }
  const side = Math.sign(gate[0]);
  return [profile.meeting,
    [side * 2.28, LAWN, 7.6],
    [side * 4.65, LAWN, side < 0 ? 9.7 : 10.35],
    [side * 6.15, LAWN, 11.25],
    [side * 7.2, PAVEMENT, 11.65],
    gate,
  ];
}

function heading(from, to) {
  return Math.atan2(to[0] - from[0], to[2] - from[2]);
}

function turnToward(student, target, dt) {
  const difference = angleTo(student, target);
  student.root.rotation.y += Math.max(-TURN_SPEED * dt, Math.min(TURN_SPEED * dt, difference));
}

function angleTo(student, target) {
  const difference = target - student.root.rotation.y;
  return Math.atan2(Math.sin(difference), Math.cos(difference));
}

function setPose(student, name, speed = 1) {
  const { current, clips } = student;
  const next = clips.get(name);
  next.speedRatio = speed;
  if (current === next) return;
  if (!next.isStarted) {
    next.start(true, speed);
    next.setWeightForAllAnimatables(0);
  }
  student.current = next;
}

function mixPoses(student, dt) {
  for (const clip of student.clips.values()) {
    if (!clip.isStarted) continue;
    const target = clip === student.current ? 1 : 0;
    const weight = student.weights.get(clip) ?? 0;
    const delta = Math.min(Math.abs(target - weight), dt / CROSSFADE);
    const mixed = weight + Math.sign(target - weight) * delta;
    clip.setWeightForAllAnimatables(mixed);
    student.weights.set(clip, mixed);
    if (mixed === 0 && target === 0) clip.stop();
  }
}

function poseAtStart(student) {
  for (const clip of student.clips.values()) clip.stop();
  student.weights.clear();
  student.current = null;
  student.root.position.set(...student.profile.spawn);
  student.root.rotation.y = heading(student.profile.spawn, student.profile.meeting);
  setPose(student, 'Idle');
  mixPoses(student, CROSSFADE);
  student.current.goToFrame(student.current.from);
}

function walk(points, pace, door = null) {
  let length = 0;
  const segments = points.slice(1).map((to, index) => {
    const from = points[index];
    const start = length;
    length += Math.hypot(to[0] - from[0], to[2] - from[2]);
    return { from, to, start, end: length, yaw: heading(from, to) };
  });
  return { segments, length, distance: 0, pace, door };
}

function followWalk(student, task, dt) {
  const remaining = task.length - task.distance;
  const endEase = Math.min(1, remaining / 0.42);
  const startEase = Math.min(1, task.distance / 0.42);
  const currentSegment = task.segments.find(({ end }) => task.distance < end)
    ?? task.segments.at(-1);
  const horizontalLength = Math.hypot(
    currentSegment.to[0] - currentSegment.from[0],
    currentSegment.to[2] - currentSegment.from[2],
  );
  const slope = Math.abs(currentSegment.to[1] - currentSegment.from[1])
    / Math.max(0.1, horizontalLength);
  const stairPace = 1 - Math.min(0.22, slope * 0.12);
  const speed = WALK_SPEED * task.pace * (0.48 + 0.52 * Math.min(startEase, endEase)) * stairPace;
  task.distance = Math.min(task.length, task.distance + speed * dt);
  const segment = task.segments.find(({ end }) => task.distance <= end)
    ?? task.segments.at(-1);
  const { from, to, start, end, yaw } = segment;
  const ratio = (task.distance - start) / (end - start);
  student.root.position.set(
    from[0] + (to[0] - from[0]) * ratio,
    from[1] + (to[1] - from[1]) * ratio,
    from[2] + (to[2] - from[2]) * ratio,
  );
  turnToward(student, yaw, dt);
  setPose(student, 'Walk', speed / WALK_SPEED);
  return task.distance === task.length;
}

function visit(student, trip) {
  const { profile } = student;
  const id = profile.visits[trip % profile.visits.length];
  const approach = approachPath(profile, id);
  const entrance = housePath(id);
  return [
    walk(approach, profile.pace),
    walk(entrance, 0.77, id),
    { seconds: profile.waitInside, yaw: heading(entrance.at(-1), entrance[0]) },
    walk([...entrance].reverse(), 0.79, id),
    walk([...approach].reverse(), profile.pace * 0.92),
  ];
}

function releaseDoor(student) {
  student.heldDoor?.release();
  student.heldDoor = null;
}

function advanceTasks(student, holdDoor, dt) {
  const task = student.tasks[0];
  if (!task) {
    setPose(student, 'Idle');
    return;
  }

  if (!task.segments) {
    setPose(student, 'Idle');
    turnToward(student, task.yaw, dt);
    task.seconds -= dt;
    if (task.seconds <= 0) student.tasks.shift();
    return;
  }

  if (task.door) {
    student.heldDoor ??= holdDoor(task.door);
    if (!student.heldDoor.ready) {
      setPose(student, 'Idle');
      turnToward(student, task.segments[0].yaw, dt);
      return;
    }
  }
  if (task.distance === 0 && Math.abs(angleTo(student, task.segments[0].yaw)) > 0.28) {
    setPose(student, 'Idle');
    turnToward(student, task.segments[0].yaw, dt);
    return;
  }
  if (followWalk(student, task, dt)) {
    releaseDoor(student);
    student.tasks.shift();
  }
}

async function loadStudent(scene, profile, isDisposed) {
  const container = await BABYLON.LoadAssetContainerAsync(profile.url, scene, {
    pluginOptions: { gltf: { animationStartMode: 0 } },
  });
  if (isDisposed()) {
    container.dispose();
    return null;
  }
  // O Blender acrescenta sufixos aos nomes de ações repetidos na mesma cena.
  const clips = new Map(container.animationGroups.map((group) => [group.name.replace(/\.\d+$/, ''), group]));
  if (!['Idle', 'Walk', 'Talk'].every((name) => clips.has(name))) {
    container.dispose();
    throw new Error(`O estudante ${profile.id} não possui os três ciclos de animação.`);
  }

  const root = new BABYLON.TransformNode(`campus-student-${profile.id}`, scene);
  root.setEnabled(false);
  container.addAllToScene();
  for (const node of container.rootNodes) node.parent = root;
  const meshes = container.meshes.filter((mesh) => mesh.getTotalVertices() > 0);
  const shadow = scene.getLightByName('sunLight')?._campusShadow;
  for (const mesh of meshes) {
    mesh.isPickable = false;
    mesh.receiveShadows = true;
    shadow?.addShadowCaster(mesh);
  }

  return { profile, container, root, clips, meshes, shadow, weights: new Map(), tasks: [] };
}

/** Usa as mesmas portas animadas com que o visitante pode interagir. */
export function addCampusStudents(scene, facadeReady, holdDoor) {
  const preference = window.matchMedia(MOTION_QUERY);
  const students = [];
  let observer;
  let disposed = false;
  let motionReduced = preference.matches;
  let stage = 'gather';
  let conversation = 0;
  let trip = 0;

  function reset() {
    stage = 'gather';
    conversation = 0;
    trip = 0;
    for (const student of students) {
      releaseDoor(student);
      poseAtStart(student);
      if (motionReduced) student.current.pause();
      student.tasks = [walk([student.profile.spawn, student.profile.meeting], student.profile.pace)];
      student.root.setEnabled(true);
    }
  }

  const preferenceChanged = ({ matches }) => {
    motionReduced = matches;
    reset();
  };
  preference.addEventListener('change', preferenceChanged);

  function update() {
    if (motionReduced) return;
    const dt = Math.min(scene.getEngine().getDeltaTime() / 1000, 0.05);
    if (stage === 'talk') {
      conversation += dt;
      for (const [index, student] of students.entries()) {
        const other = students[1 - index];
        const seconds = conversation;
        turnToward(student, heading(student.profile.meeting, other.profile.meeting), dt);
        const speaking = index === 0
          ? (seconds > 0.45 && seconds < 2.7) || (seconds > 5 && seconds < 6.1)
          : seconds > 2.9 && seconds < 4.9;
        setPose(student, speaking ? 'Talk' : 'Idle', index === 0 ? 0.95 : 1.08);
      }
      if (conversation >= 6.45) {
        startVisit();
      }
    } else {
      for (const student of students) advanceTasks(student, holdDoor, dt);
      if (students.every(({ tasks }) => tasks.length === 0)) {
        if (students.length === 2) {
          stage = 'talk';
          conversation = 0;
        } else {
          startVisit();
        }
      }
    }
    for (const student of students) mixPoses(student, dt);
  }

  function startVisit() {
    for (const student of students) student.tasks = visit(student, trip);
    stage = 'visit';
    trip += 1;
  }

  facadeReady.then(async (ready) => {
    if (!ready || disposed) return;
    await Promise.all(STUDENTS.map(async (profile) => {
      try {
        const student = await loadStudent(scene, profile, () => disposed);
        if (student) students.push(student);
      } catch (error) {
        if (!disposed) console.warn('Não foi possível carregar um estudante do campus:', error);
      }
    }));
    if (disposed) return;
    reset();
    if (students.length > 0) {
      observer = scene.onBeforeRenderObservable.add(update);
    }
  });

  return {
    dispose() {
      if (disposed) return;
      disposed = true;
      preference.removeEventListener('change', preferenceChanged);
      if (observer) scene.onBeforeRenderObservable.remove(observer);
      for (const student of students) {
        releaseDoor(student);
        for (const mesh of student.meshes) student.shadow?.removeShadowCaster(mesh);
        student.container.dispose();
        student.root.dispose();
      }
      students.length = 0;
    },
  };
}
