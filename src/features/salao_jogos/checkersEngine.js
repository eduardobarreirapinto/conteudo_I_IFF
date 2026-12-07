const SIZE = 8;
const LIGHT = 'light';
const DARK = 'dark';
const DIAGONALS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const MATE = 100_000;
const SEARCH_LIMIT = 7_000;

function onBoard(row, col) {
    return row >= 0 && row < SIZE && col >= 0 && col < SIZE;
}

function opponent(side) {
    return side === LIGHT ? DARK : LIGHT;
}

export function createInitialBoard() {
    return Array.from({ length: SIZE }, (_, row) => (
        Array.from({ length: SIZE }, (_, col) => {
            if ((row + col) % 2 === 0 || (row >= 3 && row <= 4)) return null;
            return { side: row < 3 ? DARK : LIGHT, king: false };
        })
    ));
}

function makeMove(piece, from, path, captures) {
    const to = path[path.length - 1];
    const crownRow = piece.side === LIGHT ? 0 : SIZE - 1;
    return { from, to, path, captures, promote: !piece.king && to.row === crownRow };
}

function captureRoutes(board, piece, from) {
    const moves = [];
    const path = [];
    const captures = [];
    const captured = new Set();
    // Durante o lance, apenas a pedra que joga sai da sua posição inicial. As
    // peças capturadas continuam a ocupar suas casas até o fim da sequência.
    const pieceAt = (row, col) => (
        row === from.row && col === from.col ? null : board[row][col]
    );

    function follow({ row, col }) {
        let hasNextCapture = false;
        for (const [dr, dc] of DIAGONALS) {
            let targetRow = row + dr;
            let targetCol = col + dc;
            if (piece.king) {
                while (onBoard(targetRow, targetCol) && !pieceAt(targetRow, targetCol)) {
                    targetRow += dr;
                    targetCol += dc;
                }
            }
            if (!onBoard(targetRow, targetCol)) continue;
            const target = pieceAt(targetRow, targetCol);
            const key = targetRow * SIZE + targetCol;
            if (!target || target.side === piece.side || captured.has(key)) continue;

            let landingRow = targetRow + dr;
            let landingCol = targetCol + dc;
            while (onBoard(landingRow, landingCol) && !pieceAt(landingRow, landingCol)) {
                hasNextCapture = true;
                path.push({ row: landingRow, col: landingCol });
                captures.push({ row: targetRow, col: targetCol });
                captured.add(key);
                follow(path[path.length - 1]);
                captured.delete(key);
                captures.pop();
                path.pop();
                if (!piece.king) break;
                landingRow += dr;
                landingCol += dc;
            }
        }
        if (!hasNextCapture && captures.length) {
            moves.push(makeMove(piece, from, path.slice(), captures.slice()));
        }
    }

    follow(from);
    return moves;
}

export function getLegalMoves(board, side) {
    const pieces = [];
    const captures = [];
    let mostCaptures = 0;

    for (let row = 0; row < SIZE; row += 1) {
        for (let col = 0; col < SIZE; col += 1) {
            const piece = board[row][col];
            if (piece?.side !== side) continue;
            const from = { row, col };
            pieces.push({ from, piece });
            for (const move of captureRoutes(board, piece, from)) {
                if (move.captures.length < mostCaptures) continue;
                if (move.captures.length > mostCaptures) {
                    mostCaptures = move.captures.length;
                    captures.length = 0;
                }
                captures.push(move);
            }
        }
    }
    if (captures.length) return captures;

    const moves = [];
    const forward = side === LIGHT ? -1 : 1;
    for (const { from, piece } of pieces) {
        for (const [dr, dc] of DIAGONALS) {
            if (!piece.king && dr !== forward) continue;
            let row = from.row + dr;
            let col = from.col + dc;
            while (onBoard(row, col) && !board[row][col]) {
                moves.push(makeMove(piece, from, [{ row, col }], []));
                if (!piece.king) break;
                row += dr;
                col += dc;
            }
        }
    }
    return moves;
}

/** Aplica um lance completo devolvido por getLegalMoves. */
export function applyMove(board, move) {
    const next = board.map((row) => row.slice());
    const piece = next[move.from.row][move.from.col];
    next[move.from.row][move.from.col] = null;
    for (const { row, col } of move.captures) next[row][col] = null;
    next[move.to.row][move.to.col] = { ...piece, king: piece.king || move.promote };
    return next;
}

export function getWinner(board, sideToMove) {
    return getLegalMoves(board, sideToMove).length ? null : opponent(sideToMove);
}

function centrality(row, col) {
    return SIZE - 1 - Math.abs(row - 3.5) - Math.abs(col - 3.5);
}

function evaluate(board) {
    let score = 0;
    for (let row = 0; row < SIZE; row += 1) {
        for (let col = 0; col < SIZE; col += 1) {
            const piece = board[row][col];
            if (!piece) continue;
            const advance = piece.side === DARK ? row : SIZE - 1 - row;
            const value = piece.king
                ? 285 + centrality(row, col) * 5
                : 100 + advance * 4 + centrality(row, col) * 3 + (advance === 0 ? 6 : 0);
            score += piece.side === DARK ? value : -value;
        }
    }
    return score;
}

function movePriority(board, move) {
    let value = move.promote ? 180 : 0;
    for (const { row, col } of move.captures) {
        value += board[row][col].king ? 285 : 100;
    }
    return value + centrality(move.to.row, move.to.col);
}

function orderMoves(board, moves) {
    return moves
        .map((move) => ({ move, priority: movePriority(board, move) }))
        .sort((a, b) => b.priority - a.priority)
        .map(({ move }) => move);
}

function search(board, side, depth, ply, alpha, beta, budget) {
    if (budget.remaining <= 0) return null;
    budget.remaining -= 1;
    const moves = getLegalMoves(board, side);
    if (!moves.length) return side === DARK ? -MATE + ply : MATE - ply;
    if (depth === 0) return evaluate(board);

    const maximizing = side === DARK;
    let bestScore = maximizing ? -Infinity : Infinity;
    for (const move of orderMoves(board, moves)) {
        const score = search(applyMove(board, move), opponent(side), depth - 1, ply + 1, alpha, beta, budget);
        if (score === null) return null;
        if (maximizing) {
            bestScore = Math.max(bestScore, score);
            alpha = Math.max(alpha, bestScore);
        } else {
            bestScore = Math.min(bestScore, score);
            beta = Math.min(beta, bestScore);
        }
        if (alpha >= beta) break;
    }
    return bestScore;
}

function randomChoice(moves) {
    return moves[Math.floor(Math.random() * moves.length)];
}

export function chooseAIMove(board, difficulty = 'basic') {
    const moves = getLegalMoves(board, DARK);
    if (moves.length < 2) return moves[0] ?? null;

    const level = difficulty.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (level === 'intermediate' || level === 'intermediario') {
        const scored = moves.map((move) => {
            const next = applyMove(board, move);
            const replies = getLegalMoves(next, LIGHT);
            if (!replies.length) return { move, score: MATE };
            const exposed = Math.max(...replies.map((reply) => movePriority(next, reply)));
            return { move, score: evaluate(next) - exposed * 0.65 };
        });
        const best = Math.max(...scored.map(({ score }) => score));
        return randomChoice(scored.filter(({ score }) => score === best).map(({ move }) => move));
    }
    if (level !== 'advanced' && level !== 'avancado') return randomChoice(moves);

    // Aprofunda até cinco meios-lances, com um limite total de posições. Se a
    // última busca for interrompida, mantém a escolha da última rodada completa.
    const candidates = orderMoves(board, moves);
    const budget = { remaining: SEARCH_LIMIT };
    let chosen = candidates[0];
    for (let depth = 1; depth <= 5; depth += 1) {
        let bestScore = -Infinity;
        let bestMove = chosen;
        const ordered = [chosen, ...candidates.filter((move) => move !== chosen)];
        for (const move of ordered) {
            const score = search(applyMove(board, move), LIGHT, depth - 1, 1, bestScore, Infinity, budget);
            if (score === null) return chosen;
            if (score > bestScore) {
                bestScore = score;
                bestMove = move;
            }
        }
        chosen = bestMove;
        if (bestScore >= MATE - depth) break;
    }
    return chosen;
}
