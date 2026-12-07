const SIZE = 9;
const BOX_SIZE = 3;
const CELL_COUNT = SIZE * SIZE;
const ALL_DIGITS = (1 << SIZE) - 1;
const digits = Array.from({ length: SIZE }, (_, index) => index + 1);
const bands = [0, 1, 2];
const difficulties = {
    easy: { label: 'Fácil', clues: 45 },
    intermediate: { label: 'Intermediário', clues: 36 },
    advanced: { label: 'Avançado', clues: 28 },
};

const positions = Array.from({ length: CELL_COUNT }, (_, index) => {
    const row = Math.floor(index / SIZE);
    const column = index % SIZE;
    const box = Math.floor(row / BOX_SIZE) * BOX_SIZE + Math.floor(column / BOX_SIZE);
    return { index, row, column, box };
});

const peers = positions.map(({ index, row, column, box }) =>
    positions.filter((other) => other.index !== index
        && (other.row === row || other.column === column || other.box === box))
        .map((other) => other.index));

function shuffle(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
        const swap = Math.floor(Math.random() * (index + 1));
        [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
}

function shuffledAxis() {
    return shuffle(bands).flatMap((band) => shuffle(bands).map((line) => band * BOX_SIZE + line));
}

function createSolution() {
    const rows = shuffledAxis();
    const columns = shuffledAxis();
    const numbers = shuffle(digits);
    const transpose = Math.random() < .5;

    return positions.map(({ row, column }) => {
        const sourceRow = rows[transpose ? column : row];
        const sourceColumn = columns[transpose ? row : column];
        // This shift yields all nine digits in every row, column and 3 × 3 box.
        const shift = sourceRow * BOX_SIZE + Math.floor(sourceRow / BOX_SIZE);
        return numbers[(shift + sourceColumn) % SIZE];
    });
}

const candidateCounts = Array.from({ length: ALL_DIGITS + 1 }, (_, mask) => {
    let count = 0;
    while (mask) {
        mask &= mask - 1;
        count += 1;
    }
    return count;
});

function countSolutions(puzzle, allowGuessing) {
    const rowMasks = new Uint16Array(SIZE);
    const columnMasks = new Uint16Array(SIZE);
    const boxMasks = new Uint16Array(SIZE);
    const emptyCells = [];

    for (const position of positions) {
        const { index, row, column, box } = position;
        const digit = puzzle[index];
        if (digit === 0) {
            emptyCells.push(position);
            continue;
        }
        const bit = 1 << (digit - 1);
        rowMasks[row] |= bit;
        columnMasks[column] |= bit;
        boxMasks[box] |= bit;
    }

    function search(remaining) {
        if (remaining === 0) return 1;

        // Fill the cell with the fewest candidates first and stop at two solutions.
        let bestCandidates = ALL_DIGITS;
        let bestIndex = 0;
        for (let index = 0; index < remaining; index += 1) {
            const { row, column, box } = emptyCells[index];
            const candidates = ALL_DIGITS & ~(rowMasks[row] | columnMasks[column] | boxMasks[box]);
            if (!candidates) return 0;
            if (candidateCounts[candidates] <= candidateCounts[bestCandidates]) {
                bestIndex = index;
                bestCandidates = candidates;
                if (candidateCounts[candidates] === 1) break;
            }
        }

        if (!allowGuessing && candidateCounts[bestCandidates] > 1) return 0;

        const lastIndex = remaining - 1;
        const cell = emptyCells[bestIndex];
        const { row, column, box } = cell;
        emptyCells[bestIndex] = emptyCells[lastIndex];
        emptyCells[lastIndex] = cell;

        let total = 0;
        for (let choices = bestCandidates; choices && total < 2; choices &= choices - 1) {
            const bit = choices & -choices;
            rowMasks[row] |= bit;
            columnMasks[column] |= bit;
            boxMasks[box] |= bit;
            total += search(lastIndex);
            rowMasks[row] ^= bit;
            columnMasks[column] ^= bit;
            boxMasks[box] ^= bit;
        }

        emptyCells[lastIndex] = emptyCells[bestIndex];
        emptyCells[bestIndex] = cell;
        return total;
    }

    return search(emptyCells.length);
}

function createPuzzle(difficulty) {
    const targetClues = difficulties[difficulty].clues;
    const allowGuessing = difficulty !== 'easy';
    let best;
    for (let attempt = 0; attempt < 3; attempt += 1) {
        const solution = createSolution();
        const puzzle = [...solution];
        let clues = CELL_COUNT;

        for (const { index } of shuffle(positions)) {
            puzzle[index] = 0;
            if (countSolutions(puzzle, allowGuessing) !== 1) {
                puzzle[index] = solution[index];
                continue;
            }
            clues -= 1;
            if (clues === targetClues) return { puzzle, solution };
        }

        if (!best || clues < best.clues) best = { puzzle, solution, clues };
    }
    return best;
}

const board = document.querySelector('#sudoku-board');
const numberPad = document.querySelector('#number-pad');
const eraseButton = document.querySelector('#erase-button');
const hintButton = document.querySelector('#hint-button');
const difficultyOptions = document.querySelectorAll('input[name="difficulty"]');
const entryButtons = [...numberPad.querySelectorAll('button'), eraseButton, hintButton];
const message = document.querySelector('#game-message');
const timeCounter = document.querySelector('#elapsed-time');
const movesCounter = document.querySelector('#moves-count');

const rows = Array.from({ length: SIZE }, () => {
    const row = document.createElement('div');
    row.className = 'board-row';
    row.setAttribute('role', 'row');
    return row;
});

const cells = positions.map(({ index, row }) => {
    const cell = document.createElement('div');
    cell.className = 'board-cell';
    cell.setAttribute('role', 'gridcell');

    const button = document.createElement('button');
    button.className = 'cell-button';
    button.type = 'button';
    button.dataset.index = index;
    cell.append(button);
    rows[row].append(cell);
    return { cell, button };
});

board.append(...rows);

let difficulty = document.querySelector('input[name="difficulty"]:checked').value;
let puzzle;
let solution;
let values;
let selectedIndex;
let moves;
let startedAt;
let intervalId;
let completed;

function updateTimer() {
    const seconds = startedAt === null ? 0 : Math.floor((performance.now() - startedAt) / 1000);
    const minutesText = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secondsText = String(seconds % 60).padStart(2, '0');
    timeCounter.textContent = minutesText + ':' + secondsText;
}

function hasConflict(index) {
    return values[index] !== 0 && peers[index].some((peer) => values[peer] === values[index]);
}

function render() {
    for (const { index, row, column } of positions) {
        const { cell, button } = cells[index];
        const given = puzzle[index] !== 0;
        const selected = index === selectedIndex;
        const conflict = !given && hasConflict(index);
        const value = values[index];
        const contents = value === 0 ? 'vazia' : String(value);
        const state = given ? ', número fixo' : conflict ? ', número repetido' : '';

        cell.setAttribute('aria-selected', String(selected));
        cell.setAttribute('aria-readonly', String(given || completed));
        cell.classList.toggle('is-related', peers[selectedIndex].includes(index));
        cell.classList.toggle('is-conflict', conflict);
        button.tabIndex = selected ? 0 : -1;
        button.textContent = value === 0 ? '' : contents;
        button.setAttribute('aria-label', `Linha ${row + 1}, coluna ${column + 1}, ${contents}${state}`);
    }

    movesCounter.textContent = String(moves);
    entryButtons.forEach((button) => { button.disabled = completed; });
}

function resetBoard(status) {
    clearInterval(intervalId);
    values = [...puzzle];
    selectedIndex = puzzle.indexOf(0);
    moves = 0;
    startedAt = null;
    completed = false;
    board.classList.remove('is-complete');
    message.classList.remove('is-complete');
    render();
    updateTimer();
    message.textContent = status;
}

function newGame() {
    ({ puzzle, solution } = createPuzzle(difficulty));
    resetBoard(`Novo tabuleiro no nível ${difficulties[difficulty].label}. Selecione uma célula para começar.`);
}

function selectCell(index) {
    selectedIndex = index;
    render();
    cells[index].button.focus();
}

function enterDigit(digit, fromHint = false) {
    if (completed) return;
    if (puzzle[selectedIndex] !== 0) {
        message.textContent = 'Esta célula contém um número fixo. Selecione outra célula.';
        return;
    }
    if (values[selectedIndex] === digit) return;

    if (startedAt === null) {
        startedAt = performance.now();
        intervalId = setInterval(updateTimer, 500);
    }

    values[selectedIndex] = digit;
    moves += 1;
    completed = values.every((value, index) => value === solution[index]);
    const returnFocusToBoard = completed && entryButtons.includes(document.activeElement);

    if (completed) {
        clearInterval(intervalId);
        updateTimer();
        const { row, column } = positions[selectedIndex];
        const hint = fromHint ? `Dica aplicada. Linha ${row + 1}, coluna ${column + 1}, número ${digit}. ` : '';
        message.textContent = `${hint}Sudoku concluído! Você completou o tabuleiro em ${moves} movimentos.`;
        board.classList.add('is-complete');
        message.classList.add('is-complete');
    } else if (fromHint) {
        const { row, column } = positions[selectedIndex];
        message.textContent = `Dica aplicada. Linha ${row + 1}, coluna ${column + 1}, número ${digit}.`;
    } else if (hasConflict(selectedIndex)) {
        message.textContent = 'Esse número aparece mais de uma vez na linha, na coluna ou no bloco. Você pode trocar ou apagar.';
    } else {
        message.textContent = digit ? `Número ${digit} inserido.` : 'Célula apagada.';
    }
    render();
    if (returnFocusToBoard) cells[selectedIndex].button.focus();
}

function giveHint() {
    if (completed) return;
    if (values[selectedIndex] === solution[selectedIndex]) {
        selectedIndex = values.findIndex((value, index) => value !== solution[index]);
    }
    enterDigit(solution[selectedIndex], true);
}

const arrowOffsets = {
    ArrowUp: [-1, 0],
    ArrowDown: [1, 0],
    ArrowLeft: [0, -1],
    ArrowRight: [0, 1],
};

board.addEventListener('click', (event) => {
    const cellButton = event.target.closest('button[data-index]');
    if (cellButton) selectCell(Number(cellButton.dataset.index));
});

board.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const offset = arrowOffsets[event.key];
    if (offset) {
        event.preventDefault();
        const position = positions[selectedIndex];
        const row = position.row + offset[0];
        const column = position.column + offset[1];
        if (row >= 0 && row < SIZE && column >= 0 && column < SIZE) selectCell(row * SIZE + column);
    } else if (/^[1-9]$/.test(event.key)) {
        event.preventDefault();
        enterDigit(Number(event.key));
    } else if (event.key === 'Backspace' || event.key === 'Delete') {
        event.preventDefault();
        enterDigit(0);
    }
});

numberPad.addEventListener('click', (event) => {
    const numberButton = event.target.closest('button[data-digit]');
    if (numberButton) enterDigit(Number(numberButton.dataset.digit));
});

eraseButton.addEventListener('click', () => enterDigit(0));
hintButton.addEventListener('click', giveHint);
document.querySelector('#new-game-button').addEventListener('click', newGame);
document.querySelector('#restart-button').addEventListener('click', () => {
    resetBoard('Tabuleiro reiniciado. As pistas originais foram restauradas.');
});

difficultyOptions.forEach((option) => {
    option.addEventListener('change', () => {
        difficulty = option.value;
        newGame();
    });
});

newGame();
