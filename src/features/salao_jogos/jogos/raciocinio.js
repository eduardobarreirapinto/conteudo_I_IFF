const LEVELS = Object.freeze({
    basic: { label: 'Básico', size: 3, shuffleSteps: 45 },
    intermediate: { label: 'Intermediário', size: 4, shuffleSteps: 100 },
    advanced: { label: 'Avançado', size: 5, shuffleSteps: 180 },
});

const boardElement = document.querySelector('#game-board');
const levelButtons = [...document.querySelectorAll('[data-level]')];
const levelPill = document.querySelector('#current-level-pill');
const movesElement = document.querySelector('#moves-count');
const timeElement = document.querySelector('#elapsed-time');
const messageElement = document.querySelector('#game-message');
const newGameButton = document.querySelector('#new-game-button');
const restartButton = document.querySelector('#restart-button');
const celebrationBanner = document.querySelector('#puzzle-celebration');
const celebrationOverlay = document.querySelector('#puzzle-celebration-overlay');
const confettiLayer = document.querySelector('#puzzle-confetti');
const SAVE_KEY = 'educacao3.sliding-puzzle.session.v1';

let currentLevel = 'basic';
let board = [];
let startingBoard = [];
let moveCount = 0;
let elapsedSeconds = 0;
let hasStarted = false;
let isComplete = false;
let timerId = null;

function isValidBoard(candidate, size) {
    if (!Array.isArray(candidate) || candidate.length !== size * size) return false;
    if (candidate.filter((value) => value === null).length !== 1) return false;

    const numbers = candidate.filter((value) => value !== null);
    return numbers.length === size * size - 1
        && new Set(numbers).size === numbers.length
        && numbers.every((value) => Number.isInteger(value) && value >= 1 && value < size * size);
}

function readSavedGame() {
    try {
        const saved = JSON.parse(window.sessionStorage.getItem(SAVE_KEY) || 'null');
        if (!saved || saved.version !== 1 || !LEVELS[saved.level]) return null;

        const { size } = LEVELS[saved.level];
        if (!isValidBoard(saved.board, size) || !isValidBoard(saved.startingBoard, size)) return null;
        if (!Number.isInteger(saved.moveCount) || saved.moveCount < 0) return null;
        if (!Number.isInteger(saved.elapsedSeconds) || saved.elapsedSeconds < 0) return null;
        if (typeof saved.hasStarted !== 'boolean' || typeof saved.isComplete !== 'boolean') return null;
        if (saved.isComplete && (!saved.hasStarted || saved.moveCount === 0)) return null;
        if (saved.isComplete && !saved.board.every((value, index) => value === (index === saved.board.length - 1 ? null : index + 1))) return null;

        return saved;
    } catch {
        return null;
    }
}

function saveGame() {
    if (board.length === 0) return;

    try {
        window.sessionStorage.setItem(SAVE_KEY, JSON.stringify({
            version: 1,
            level: currentLevel,
            board,
            startingBoard,
            moveCount,
            elapsedSeconds,
            hasStarted,
            isComplete,
        }));
    } catch {
        // Storage can be unavailable in restricted browsing modes; gameplay still works.
    }
}

function restoreSavedGame() {
    const saved = readSavedGame();
    if (!saved) return false;

    currentLevel = saved.level;
    board = [...saved.board];
    startingBoard = [...saved.startingBoard];
    moveCount = saved.moveCount;
    elapsedSeconds = saved.elapsedSeconds;
    hasStarted = saved.hasStarted;
    isComplete = saved.isComplete;

    updateLevelControls();
    updateStats();
    renderBoard();

    if (isComplete) {
        celebrationBanner.hidden = false;
        celebrationOverlay.hidden = false;
        setMessage('Desafio concluído. Sua partida foi restaurada!', true);
    } else {
        setMessage('Partida recuperada. Continue de onde parou.');
        if (hasStarted) startTimer();
    }

    return true;
}

function goalBoard(size) {
    return Array.from({ length: size * size }, (_, index) => index === size * size - 1 ? null : index + 1);
}

function adjacentIndexes(index, size) {
    const row = Math.floor(index / size);
    const column = index % size;
    const neighbors = [];
    if (row > 0) neighbors.push(index - size);
    if (row < size - 1) neighbors.push(index + size);
    if (column > 0) neighbors.push(index - 1);
    if (column < size - 1) neighbors.push(index + 1);
    return neighbors;
}

function createShuffledBoard(size, steps) {
    const solved = goalBoard(size);
    let shuffled;

    do {
        shuffled = [...solved];
        let previousBlankIndex = -1;

        for (let step = 0; step < steps; step += 1) {
            const blankIndex = shuffled.indexOf(null);
            const options = adjacentIndexes(blankIndex, size).filter((index) => index !== previousBlankIndex);
            const nextIndex = options[Math.floor(Math.random() * options.length)];
            [shuffled[blankIndex], shuffled[nextIndex]] = [shuffled[nextIndex], shuffled[blankIndex]];
            previousBlankIndex = blankIndex;
        }
    } while (shuffled.every((value, index) => value === solved[index]));

    return shuffled;
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
    const remainingSeconds = (seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${remainingSeconds}`;
}

function updateStats() {
    movesElement.textContent = String(moveCount);
    timeElement.textContent = formatTime(elapsedSeconds);
}

function setMessage(message, success = false) {
    messageElement.textContent = message;
    messageElement.classList.toggle('is-success', success);
}

function celebrate() {
    celebrationBanner.hidden = false;
    celebrationOverlay.hidden = false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const colors = ['#168343', '#f0b43d', '#6576ea', '#f47b57', '#59c784'];
    const pieces = document.createDocumentFragment();
    for (let index = 0; index < 54; index += 1) {
        const piece = document.createElement('span');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.setProperty('--confetti-color', colors[index % colors.length]);
        piece.style.setProperty('--fall-delay', `${Math.random() * .45}s`);
        piece.style.setProperty('--fall-duration', `${1.7 + Math.random() * .9}s`);
        piece.style.setProperty('--drift', `${Math.round(Math.random() * 120 - 60)}px`);
        pieces.append(piece);
    }

    confettiLayer.replaceChildren(pieces);
    window.setTimeout(() => confettiLayer.replaceChildren(), 3200);
}

function renderBoard(focusValue = null) {
    const { size } = LEVELS[currentLevel];
    const previousPositions = new Map(
        [...boardElement.querySelectorAll('.number-tile')].map((tile) => [tile.dataset.value, tile.getBoundingClientRect()])
    );
    boardElement.style.setProperty('--grid-size', size);
    boardElement.dataset.size = String(size);
    boardElement.setAttribute('aria-label', `${LEVELS[currentLevel].label}, tabuleiro ${size} por ${size}. Use as setas do teclado para mover o espaço vazio.`);
    boardElement.replaceChildren();

    board.forEach((value, index) => {
        if (value === null) {
            const emptyTile = document.createElement('div');
            emptyTile.className = 'tile empty-tile';
            emptyTile.setAttribute('aria-hidden', 'true');
            boardElement.append(emptyTile);
            return;
        }

        const tile = document.createElement('button');
        tile.className = 'tile number-tile';
        tile.type = 'button';
        tile.dataset.value = String(value);
        tile.textContent = String(value);
        tile.setAttribute('aria-label', `Número ${value}`);
        tile.addEventListener('click', () => moveTile(index));
        boardElement.append(tile);
    });

    if (previousPositions.size > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.requestAnimationFrame(() => {
            for (const tile of boardElement.querySelectorAll('.number-tile')) {
                const previous = previousPositions.get(tile.dataset.value);
                if (!previous || typeof tile.animate !== 'function') continue;

                const current = tile.getBoundingClientRect();
                const offsetX = previous.left - current.left;
                const offsetY = previous.top - current.top;
                if (offsetX === 0 && offsetY === 0) continue;

                tile.animate(
                    [
                        { transform: `translate3d(${offsetX}px, ${offsetY}px, 0)` },
                        { transform: 'translate3d(0, 0, 0)' },
                    ],
                    { duration: 350, easing: 'cubic-bezier(.2,.75,.25,1)' }
                );
            }
        });
    }

    if (focusValue !== null) {
        boardElement.querySelector(`[data-value="${focusValue}"]`)?.focus({ preventScroll: true });
    }
}

function updateLevelControls() {
    const level = LEVELS[currentLevel];
    const numberCount = level.size * level.size - 1;
    levelPill.textContent = `${level.label} · ${level.size} × ${level.size}`;

    for (const button of levelButtons) {
        const selected = button.dataset.level === currentLevel;
        button.classList.toggle('is-active', selected);
        button.setAttribute('aria-pressed', String(selected));
    }

    document.querySelector('#board-heading').textContent = `Organize ${numberCount} números`;
}

function stopTimer() {
    if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
    }
}

function startTimer() {
    if (timerId !== null || isComplete) return;
    timerId = window.setInterval(() => {
        elapsedSeconds += 1;
        updateStats();
        saveGame();
    }, 1000);
}

function startNewGame(message = 'Encontre o espaço vazio e comece a organizar.') {
    stopTimer();
    celebrationBanner.hidden = true;
    celebrationOverlay.hidden = true;
    confettiLayer.replaceChildren();
    const { size, shuffleSteps } = LEVELS[currentLevel];
    board = createShuffledBoard(size, shuffleSteps);
    startingBoard = [...board];
    moveCount = 0;
    elapsedSeconds = 0;
    hasStarted = false;
    isComplete = false;
    updateLevelControls();
    updateStats();
    setMessage(message);
    renderBoard();
    saveGame();
}

function restartCurrentBoard() {
    stopTimer();
    celebrationBanner.hidden = true;
    celebrationOverlay.hidden = true;
    confettiLayer.replaceChildren();
    board = [...startingBoard];
    moveCount = 0;
    elapsedSeconds = 0;
    hasStarted = false;
    isComplete = false;
    updateStats();
    setMessage('Tabuleiro reiniciado. Tente uma nova estratégia.');
    renderBoard();
    saveGame();
}

function checkWin() {
    return board.every((value, index) => value === (index === board.length - 1 ? null : index + 1));
}

function completeGame() {
    isComplete = true;
    stopTimer();
    const moveText = moveCount === 1 ? 'movimento' : 'movimentos';
    setMessage(`🎉 Muito bem! Você resolveu o nível ${LEVELS[currentLevel].label.toLowerCase()} em ${moveCount} ${moveText} e ${formatTime(elapsedSeconds)}!`, true);
    celebrate();
    saveGame();
}

function commitMove(blankIndex, destinationIndex, focusValue = null) {
    if (isComplete) return;
    [board[blankIndex], board[destinationIndex]] = [board[destinationIndex], board[blankIndex]];
    moveCount += 1;
    if (!hasStarted) {
        hasStarted = true;
        startTimer();
    }
    updateStats();
    renderBoard(focusValue);
    if (checkWin()) {
        completeGame();
        return;
    }
    saveGame();
}

function moveTile(index) {
    const blankIndex = board.indexOf(null);
    const value = board[index];
    if (value === null || !adjacentIndexes(blankIndex, LEVELS[currentLevel].size).includes(index)) return;
    commitMove(blankIndex, index, value);
}

function moveBlank(direction) {
    const size = LEVELS[currentLevel].size;
    const blankIndex = board.indexOf(null);
    const row = Math.floor(blankIndex / size);
    const column = blankIndex % size;
    let destinationIndex = -1;

    if (direction === 'ArrowUp' && row > 0) destinationIndex = blankIndex - size;
    if (direction === 'ArrowDown' && row < size - 1) destinationIndex = blankIndex + size;
    if (direction === 'ArrowLeft' && column > 0) destinationIndex = blankIndex - 1;
    if (direction === 'ArrowRight' && column < size - 1) destinationIndex = blankIndex + 1;
    if (destinationIndex < 0) return;

    commitMove(blankIndex, destinationIndex, board[destinationIndex]);
}

for (const button of levelButtons) {
    button.addEventListener('click', () => {
        currentLevel = button.dataset.level;
        startNewGame(`Nível ${LEVELS[currentLevel].label.toLowerCase()} selecionado. Boa partida!`);
    });
}

newGameButton.addEventListener('click', () => startNewGame('Novo tabuleiro embaralhado. Boa partida!'));
restartButton.addEventListener('click', restartCurrentBoard);
window.addEventListener('pagehide', saveGame);
boardElement.addEventListener('keydown', (event) => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    moveBlank(event.key);
});

if (!restoreSavedGame()) startNewGame();
