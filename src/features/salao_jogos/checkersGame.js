import './checkersGame.css';
import {
  applyMove, chooseAIMove, createInitialBoard, getLegalMoves, getWinner,
} from './checkersEngine.js';

const LEVELS = {
  basic: ['Básico', 'Para aprender e praticar os primeiros lances.'],
  intermediate: ['Intermediário', 'A máquina avalia suas respostas.'],
  advanced: ['Avançado', 'A máquina planeja vários lances à frente.'],
};

const sameSquare = (a, b) => a?.row === b?.row && a?.col === b?.col;
const squareId = ({ row, col }) => row * 8 + col;
const squareName = ({ row, col }) => 'abcdefgh'[col] + (8 - row);

export function createCheckersGame({ scene, canvas, meshes }) {
  const B = window.BABYLON;
  const engine = scene.getEngine();
  const tiles = Array.from({ length: 8 }, () => []);
  const staticPieces = meshes.filter(({ name }) => /^Dama\s*\|/.test(name));
  const chairMeshes = meshes.filter(({ name }) => name.startsWith('Cadeira |'));
  const boardMeshes = new Set();
  for (const mesh of meshes) {
    const square = /^Tabuleiro \| casa ([1-8]) ([1-8])$/.exec(mesh.name);
    if (square) tiles[Number(square[1]) - 1][Number(square[2]) - 1] = mesh;
    if (mesh.name.startsWith('Tabuleiro |')) boardMeshes.add(mesh);
  }
  if (!tiles.every((row) => Array.from({ length: 8 }, (_, col) => row[col]).every(Boolean))) {
    throw new Error('Não foi possível localizar as 64 casas no modelo do tabuleiro.');
  }

  const tilePosition = (mesh) => {
    mesh.computeWorldMatrix(true);
    const position = mesh.getAbsolutePosition().clone();
    position.y = mesh.getBoundingInfo().boundingBox.maximumWorld.y;
    return position;
  };
  const corner = tilePosition(tiles[0][0]);
  const center = B.Vector3.Center(corner, tilePosition(tiles[7][7]));
  const rowAxis = tilePosition(tiles[7][0]).subtract(corner).normalize();
  const colAxis = tilePosition(tiles[0][7]).subtract(corner).normalize();
  const cameraRight = B.Vector3.Cross(B.Axis.Y, rowAxis.negate());
  const transpose = B.Vector3.Dot(cameraRight, colAxis) < 0;
  const nearAxis = transpose ? colAxis : rowAxis;
  const centerAt = ({ row, col }) => tilePosition(tiles[transpose ? col : row][transpose ? row : col]);
  const cellSize = B.Vector3.Distance(corner, tilePosition(tiles[0][1]));

  const camera = new B.FreeCamera('checkersCloseUp', center.add(nearAxis.scale(0.24)).add(new B.Vector3(0, 0.77, 0)), scene);
  camera.minZ = 0.03;
  camera.mode = B.Camera.ORTHOGRAPHIC_CAMERA;
  camera.setTarget(center);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visualRoot = new B.TransformNode('checkersPlayArea', scene);
  visualRoot.setEnabled(false);

  const material = (name, color, emissive = false) => {
    const paint = new B.StandardMaterial(name, scene);
    paint.diffuseColor = B.Color3.FromHexString(color);
    if (emissive) paint.emissiveColor = paint.diffuseColor;
    return paint;
  };
  const pieceMaterials = {
    light: material('checkersIvory', '#fff0c9'),
    dark: material('checkersWine', '#9a2948'),
  };
  const detailMaterials = {
    light: material('checkersIvoryDetail', '#b88338'),
    dark: material('checkersWineDetail', '#e88f90'),
  };
  const crownMaterial = material('checkersCrown', '#ffd769', true);
  const colors = {
    last: material('checkersLastMove', '#deaa6a', true),
    eligible: material('checkersEligible', '#e9bb70', true),
    target: material('checkersDestination', '#76f5c5', true),
    selected: material('checkersSelection', '#ffd966', true),
    keyboard: material('checkersCursor', '#ffffff', true),
  };
  const targetSquares = new Map();
  const markers = new Map();
  const positions = Array.from({ length: 64 }, (_, index) => ({ row: Math.floor(index / 8), col: index % 8 }));
  for (const square of positions) {
    const id = squareId(square);
    const position = centerAt(square);
    if ((square.row + square.col) % 2 === 1) {
      const target = B.MeshBuilder.CreateBox('checkersTarget' + id, {
        width: cellSize, depth: cellSize, height: 0.002,
      }, scene);
      target.parent = visualRoot;
      target.position.copyFrom(position);
      // The target sits above either a stone or a crowned piece.
      target.position.y += 0.033;
      target.visibility = 0;
      targetSquares.set(target, square);
    }
    const marker = B.MeshBuilder.CreateTorus('checkersMarker' + id, {
      diameter: cellSize * 0.78, thickness: cellSize * 0.052, tessellation: 24,
    }, scene);
    marker.parent = visualRoot;
    marker.position.copyFrom(position);
    marker.position.y += 0.0017;
    marker.isPickable = false;
    marker.setEnabled(false);
    markers.set(id, marker);
  }

  const launcher = document.createElement('button');
  launcher.type = 'button';
  launcher.className = 'checkers-keyboard-launcher';
  launcher.textContent = 'Jogar damas';
  const menu = document.createElement('dialog');
  menu.className = 'checkers-menu';
  menu.setAttribute('aria-labelledby', 'checkers-title');
  menu.innerHTML = [
    '<div class="checkers-menu-top"><p>Salão de Jogos</p><button type="button" data-close-menu>Voltar</button></div>',
    '<h1 id="checkers-title">Damas brasileiras</h1>',
    '<p>Jogue com as peças claras. As capturas são obrigatórias e vale o caminho que leva mais peças.</p>',
    '<div class="checkers-levels"></div>',
  ].join('');
  const levelList = menu.querySelector('.checkers-levels');
  for (const [level, [label, description]] of Object.entries(LEVELS)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.level = level;
    const title = document.createElement('strong');
    title.textContent = label;
    const text = document.createElement('small');
    text.textContent = description;
    button.append(title, text);
    levelList.append(button);
  }

  const hud = document.createElement('section');
  hud.className = 'checkers-hud';
  hud.hidden = true;
  hud.setAttribute('aria-label', 'Controles da partida de damas');
  hud.innerHTML = [
    '<div class="checkers-score"><span class="checkers-ivory">Você <b data-light>12</b></span>',
    '<strong data-level-label></strong><span class="checkers-wine">Máquina <b data-dark>12</b></span></div>',
    '<p role="status" aria-atomic="true" data-status></p>',
    '<p class="checkers-sr-only" aria-live="polite" data-keyboard-status></p>',
    '<div class="checkers-actions"><button type="button" data-new>Nova partida</button>',
    '<button type="button" data-exit>Voltar ao salão</button></div>',
  ].join('');
  document.body.append(launcher, hud, menu);
  const lightCount = hud.querySelector('[data-light]');
  const darkCount = hud.querySelector('[data-dark]');
  const status = hud.querySelector('[data-status]');
  const keyboardStatus = hud.querySelector('[data-keyboard-status]');
  const levelLabel = hud.querySelector('[data-level-label]');
  const canvasLabel = canvas.getAttribute('aria-label');

  let board;
  let difficulty;
  let roomCamera;
  let playing = false;
  let busy = false;
  let turn = 'light';
  let result = null;
  let legalMoves = [];
  let selected = null;
  let lastMove = null;
  let keyboardSquare = null;
  let aiTimer = null;
  let tweenCancel = null;
  let sequence = 0;
  let movesWithoutProgress = 0;
  const positionHistory = new Map();
  const pieces = new Map();
  let chain = null;

  function makePiece(square, piece, stacked = false) {
    const root = new B.TransformNode('checkersPiece' + squareId(square), scene);
    root.parent = visualRoot;
    root.position.copyFrom(centerAt(square));
    const disc = B.MeshBuilder.CreateCylinder('checkersDisc', {
      height: 0.012, diameterTop: cellSize * 0.72, diameterBottom: cellSize * 0.78, tessellation: 28,
    }, scene);
    disc.parent = root;
    disc.position.y = stacked ? 0.018 : 0.006;
    disc.material = pieceMaterials[piece.side];
    disc.isPickable = false;
    const ring = B.MeshBuilder.CreateTorus('checkersRelief', {
      diameter: cellSize * 0.47, thickness: 0.0015, tessellation: 24,
    }, scene);
    ring.parent = root;
    ring.position.y = stacked ? 0.024 : 0.012;
    ring.material = stacked ? crownMaterial : detailMaterials[piece.side];
    ring.isPickable = false;
    return root;
  }

  function addCrown(node, square, piece) {
    const crown = makePiece(square, piece, true);
    crown.parent = node;
    crown.position.set(0, 0, 0);
    return crown;
  }

  function fitBoard() {
    const aspect = Math.max(0.1, engine.getRenderWidth() / Math.max(1, engine.getRenderHeight()));
    const availableHeight = Math.max(1, canvas.clientHeight);
    const controlsFraction = Math.min(0.55, hud.offsetHeight / availableHeight);
    const boardFraction = Math.max(0.45, 1 - controlsFraction);
    const halfHeight = Math.max(0.31 / boardFraction, 0.295 / aspect);
    const centerOffset = halfHeight * controlsFraction;
    camera.orthoTop = halfHeight - centerOffset;
    camera.orthoBottom = -halfHeight - centerOffset;
    camera.orthoLeft = -halfHeight * aspect;
    camera.orthoRight = halfHeight * aspect;
  }

  function rememberPosition() {
    const key = turn + board.flat().map((piece) => piece ? (piece.king ? piece.side[0].toUpperCase() : piece.side[0]) : '.').join('');
    const count = (positionHistory.get(key) ?? 0) + 1;
    positionHistory.set(key, count);
    return count >= 3;
  }

  function refresh() {
    if (!board) return;
    const allPieces = board.flat();
    lightCount.textContent = allPieces.filter((piece) => piece?.side === 'light').length;
    darkCount.textContent = allPieces.filter((piece) => piece?.side === 'dark').length;
    levelLabel.textContent = LEVELS[difficulty][0];

    let message = 'Sua vez. Selecione uma peça clara.';
    if (result === 'light') message = 'Você venceu!';
    else if (result === 'dark') message = 'A máquina venceu.';
    else if (result === 'draw') message = 'A partida terminou empatada.';
    else if (turn === 'dark') message = 'A máquina está jogando…';
    else if (busy) message = 'Seu lance em andamento…';
    else if (chain) message = 'Continue a captura com a mesma peça.';
    else if (selected) message = 'Peça em ' + squareName(selected) + '. Escolha uma casa marcada.';
    else if (legalMoves[0]?.captures.length) message = 'Captura obrigatória. Escolha uma das peças marcadas.';
    if (status.textContent !== message) status.textContent = message;

    const highlighted = new Map();
    if (lastMove) highlighted.set(squareId(lastMove.to), 'last');
    if (!busy && !result && turn === 'light') {
      const choices = chain?.moves ?? legalMoves;
      const step = chain?.step ?? 0;
      for (const move of choices) {
        if (!selected && move.captures.length) highlighted.set(squareId(move.from), 'eligible');
        if (selected && (chain || sameSquare(move.from, selected))) {
          highlighted.set(squareId(move.path[step]), 'target');
        }
      }
      if (selected) highlighted.set(squareId(selected), 'selected');
    }
    if (keyboardSquare) {
      const id = squareId(keyboardSquare);
      if (!highlighted.has(id)) highlighted.set(id, 'keyboard');
      const piece = sameSquare(chain && selected, keyboardSquare)
        ? board[chain.moves[0].from.row][chain.moves[0].from.col]
        : board[keyboardSquare.row][keyboardSquare.col];
      let description = 'Casa ' + squareName(keyboardSquare);
      if (piece) description += piece.side === 'light' ? ', peça clara' : ', peça da máquina';
      if (piece?.king) description += ', dama';
      if (highlighted.get(id) === 'target') description += ', destino permitido';
      if (keyboardStatus.textContent !== description) keyboardStatus.textContent = description;
    } else {
      keyboardStatus.textContent = '';
    }
    for (const [id, marker] of markers) {
      const kind = highlighted.get(id);
      marker.setEnabled(Boolean(kind));
      if (kind) {
        marker.material = colors[kind];
        marker.scaling.setAll(kind === 'target' ? 0.53 : 1.15);
      }
    }
  }

  function tween(duration, update) {
    if (reduceMotion.matches) {
      update(1);
      return Promise.resolve(true);
    }
    return new Promise((resolve) => {
      let frame;
      const stop = (finished) => {
        cancelAnimationFrame(frame);
        tweenCancel = null;
        resolve(finished);
      };
      tweenCancel = () => stop(false);
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        update(progress);
        if (progress < 1) frame = requestAnimationFrame(tick);
        else stop(true);
      };
      frame = requestAnimationFrame(tick);
    });
  }

  function animateSegment(piece, to, capture) {
    const from = piece.position.clone();
    const end = centerAt(to);
    const length = B.Vector3.Distance(from, end) / cellSize;
    return tween(Math.min(450, 160 + length * 45), (progress) => {
      const eased = progress * progress * (3 - 2 * progress);
      piece.position.copyFrom(B.Vector3.Lerp(from, end, eased));
      piece.position.y += Math.sin(Math.PI * eased) * (capture ? 0.042 : 0.008);
    });
  }

  async function finishMove(move, node, ticket) {
    if (move.captures.length) {
      const taken = move.captures.map((square) => pieces.get(squareId(square)));
      if (!await tween(175, (progress) => {
        for (const target of taken) target?.scaling.setAll(1 - progress);
      }) || ticket !== sequence) return;
      for (const square of move.captures) {
        pieces.get(squareId(square))?.dispose();
        pieces.delete(squareId(square));
      }
    }
    const movedPiece = board[move.from.row][move.from.col];
    pieces.delete(squareId(move.from));
    pieces.set(squareId(move.to), node);
    board = applyMove(board, move);
    if (move.promote && !movedPiece.king) {
      const crown = addCrown(node, move.to, movedPiece);
      if (!await tween(210, (progress) => {
        crown.position.y = (1 - progress) * 0.055;
      }) || ticket !== sequence) return;
    }
    movesWithoutProgress = movedPiece.king && !move.captures.length ? movesWithoutProgress + 1 : 0;
    turn = turn === 'light' ? 'dark' : 'light';
    lastMove = move;
    selected = null;
    chain = null;
    legalMoves = getLegalMoves(board, turn);
    result = getWinner(board, turn);
    const repeated = rememberPosition();
    if (!result && (repeated || movesWithoutProgress >= 40)) result = 'draw';
    busy = false;
    refresh();
    scheduleAI();
  }

  function scheduleAI() {
    if (!playing || busy || turn !== 'dark' || result || aiTimer !== null) return;
    const ticket = sequence;
    aiTimer = window.setTimeout(async () => {
      aiTimer = null;
      if (ticket !== sequence || !playing) return;
      busy = true;
      const move = chooseAIMove(board, difficulty) ?? legalMoves[0];
      if (!move) {
        busy = false;
        result = 'light';
        refresh();
        return;
      }
      const node = pieces.get(squareId(move.from));
      for (const square of move.path) {
        if (!await animateSegment(node, square, move.captures.length > 0) || ticket !== sequence) return;
      }
      await finishMove(move, node, ticket);
    }, reduceMotion.matches ? 80 : 440);
  }

  async function activateSquare(square) {
    if (busy || result || turn !== 'light' || !board) return;
    const step = chain?.step ?? 0;
    const possible = (chain?.moves ?? legalMoves).filter((move) => (
      (chain || sameSquare(move.from, selected)) && sameSquare(move.path[step], square)
    ));
    if (!possible.length) {
      if (chain) return;
      selected = sameSquare(selected, square) ? null : (
        legalMoves.some(({ from }) => sameSquare(from, square)) ? square : null
      );
      refresh();
      return;
    }

    const move = possible[0];
    const node = pieces.get(squareId(move.from));
    const ticket = sequence;
    busy = true;
    refresh();
    if (!await animateSegment(node, square, move.captures.length > 0) || ticket !== sequence) return;
    if (move.path.length === step + 1) {
      await finishMove(move, node, ticket);
    } else {
      chain = { moves: possible, step: step + 1 };
      selected = square;
      busy = false;
      refresh();
    }
  }

  function reset(level) {
    sequence += 1;
    window.clearTimeout(aiTimer);
    aiTimer = null;
    tweenCancel?.();
    for (const piece of pieces.values()) piece.dispose();
    pieces.clear();
    positionHistory.clear();
    movesWithoutProgress = 0;
    board = createInitialBoard();
    difficulty = level;
    lastMove = null;
    chain = null;
    result = null;
    selected = null;
    keyboardSquare = null;
    busy = false;
    turn = 'light';
    legalMoves = getLegalMoves(board, turn);
    rememberPosition();
    for (const square of positions) {
      const piece = board[square.row][square.col];
      if (piece) pieces.set(squareId(square), makePiece(square, piece));
    }
  }

  function enterBoard() {
    if (!playing) roomCamera = scene.activeCamera;
    playing = true;
    scene.activeCamera = camera;
    visualRoot.setEnabled(true);
    for (const mesh of staticPieces) mesh.setEnabled(false);
    for (const mesh of chairMeshes) mesh.setEnabled(false);
    launcher.hidden = true;
    hud.hidden = false;
    fitBoard();
    canvas.setAttribute('aria-label', 'Tabuleiro de damas. Use as setas para escolher uma casa e Enter para jogar.');
    canvas.focus({ preventScroll: true });
    refresh();
    scheduleAI();
  }

  function exitBoard() {
    if (!playing) return;
    playing = false;
    window.clearTimeout(aiTimer);
    aiTimer = null;
    visualRoot.setEnabled(false);
    for (const mesh of staticPieces) mesh.setEnabled(true);
    for (const mesh of chairMeshes) mesh.setEnabled(true);
    scene.activeCamera = roomCamera;
    launcher.hidden = false;
    hud.hidden = true;
    keyboardSquare = null;
    if (canvasLabel === null) canvas.removeAttribute('aria-label');
    else canvas.setAttribute('aria-label', canvasLabel);
    canvas.focus({ preventScroll: true });
  }

  function openMenu() {
    if (menu.open) return;
    menu.showModal();
    const first = menu.querySelector('[data-level]');
    first.focus();
  }

  function activateBoard() {
    if (board) enterBoard();
    else openMenu();
  }

  launcher.addEventListener('click', activateBoard);
  menu.querySelector('[data-close-menu]').addEventListener('click', () => menu.close());
  menu.addEventListener('click', (event) => {
    const { level } = event.target.closest('[data-level]')?.dataset ?? {};
    if (!LEVELS[level]) return;
    reset(level);
    menu.close();
    enterBoard();
  });
  hud.querySelector('[data-new]').addEventListener('click', openMenu);
  hud.querySelector('[data-exit]').addEventListener('click', exitBoard);
  const resizeObserver = engine.onResizeObservable.add(fitBoard);

  function pickAt(event, filter) {
    const rect = canvas.getBoundingClientRect();
    const hit = scene.pick(event.clientX - rect.left, event.clientY - rect.top, filter);
    return hit?.hit ? hit.pickedMesh : null;
  }

  function onBoardKeyDown(event) {
    if (!playing || menu.open) return;
    if (event.key === 'Escape') {
      exitBoard();
      return;
    }
    if (event.target !== canvas) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (keyboardSquare) activateSquare(keyboardSquare);
      else {
        keyboardSquare = selected ?? legalMoves[0]?.from ?? { row: 7, col: 0 };
        refresh();
      }
      return;
    }
    const direction = {
      ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1],
    }[event.key];
    if (!direction) return;
    event.preventDefault();
    const current = keyboardSquare ?? selected ?? legalMoves[0]?.from ?? { row: 7, col: 0 };
    keyboardSquare = {
      row: Math.max(0, Math.min(7, current.row + direction[0])),
      col: Math.max(0, Math.min(7, current.col + direction[1])),
    };
    refresh();
  }

  window.addEventListener('keydown', onBoardKeyDown);
  scene.onDisposeObservable.addOnce(() => {
    sequence += 1;
    window.clearTimeout(aiTimer);
    tweenCancel?.();
    engine.onResizeObservable.remove(resizeObserver);
    window.removeEventListener('keydown', onBoardKeyDown);
    menu.remove();
    launcher.remove();
    hud.remove();
  });

  return {
    blocksRoomInput: () => playing || menu.open,
    isPlaying: () => playing,
    hitsBoard: (event) => !playing && Boolean(pickAt(event, (mesh) => boardMeshes.has(mesh))),
    activateBoard,
    handleBoardPointer: (event) => {
      if (!playing || menu.open) return;
      const target = pickAt(event, (mesh) => targetSquares.has(mesh));
      if (!target) return;
      keyboardSquare = null;
      activateSquare(targetSquares.get(target));
    },
    updateBoardCursor: (event) => {
      const target = pickAt(event, (mesh) => targetSquares.has(mesh));
      const square = targetSquares.get(target);
      const choices = chain?.moves ?? legalMoves;
      const clickable = square && !busy && !result && turn === 'light' && choices.some((move) => (
        (!chain && sameSquare(move.from, square))
        || ((chain || sameSquare(move.from, selected)) && sameSquare(move.path[chain?.step ?? 0], square))
      ));
      canvas.style.cursor = clickable ? 'pointer' : 'default';
    },
  };
}
