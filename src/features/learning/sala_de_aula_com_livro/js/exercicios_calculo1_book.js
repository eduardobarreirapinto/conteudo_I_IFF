import { exercises, exerciseSections } from './exercicios_calculo1_content.js';

const section = document.querySelector('#caderno-exercicios-calculo-i');
const book = section?.querySelector('.book');
document.querySelectorAll('[data-exercise-total]').forEach((node) => { node.textContent = String(exercises.length); });

const exercisesPerIndexPage = 10;
const indexPageCount = Math.ceil(exercises.length / exercisesPerIndexPage);
const firstExercisePage = indexPageCount + 2;
const totalBookPages = firstExercisePage + exercises.length - 1;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const isMathTokenCharacter = (character) => Boolean(character && /[\p{L}\p{N}_'′²³⁴⁵⁶⁷⁸⁹⁰^√π+-]/u.test(character));

function matchingParenthesis(text, index, direction) {
    const pairs = { ')': '(', ']': '[' };
    const openPairs = { '(': ')', '[': ']' };
    const opening = direction < 0 ? pairs[text[index]] : text[index];
    const closing = direction < 0 ? text[index] : openPairs[text[index]];
    if (!opening || !closing) return -1;
    let depth = 0;
    for (let cursor = index; cursor >= 0 && cursor < text.length; cursor += direction) {
        if (direction < 0 && text[cursor] === closing) depth += 1;
        else if (direction < 0 && text[cursor] === opening) {
            depth -= 1;
            if (depth === 0) return cursor;
        } else if (direction > 0 && text[cursor] === opening) depth += 1;
        else if (direction > 0 && text[cursor] === closing) {
            depth -= 1;
            if (depth === 0) return cursor;
        }
    }
    return -1;
}

function fractionBounds(text, slashIndex) {
    let numeratorEnd = slashIndex;
    while (numeratorEnd > 0 && /\s/u.test(text[numeratorEnd - 1])) numeratorEnd -= 1;
    const numeratorLast = text[numeratorEnd - 1];
    let numeratorStart = numeratorEnd;
    if (numeratorLast === ')' || numeratorLast === ']') {
        numeratorStart = matchingParenthesis(text, numeratorEnd - 1, -1);
        if (numeratorStart < 0) return null;
        while (numeratorStart > 0 && isMathTokenCharacter(text[numeratorStart - 1]) && !/[+-]/u.test(text[numeratorStart - 1])) numeratorStart -= 1;
    } else {
        while (numeratorStart > 0 && isMathTokenCharacter(text[numeratorStart - 1])) numeratorStart -= 1;
    }
    if (numeratorStart > 0 && text[numeratorStart - 1] === '-' && (numeratorStart === 1 || /[\s=(,[+*]/u.test(text[numeratorStart - 2]))) numeratorStart -= 1;

    let denominatorStart = slashIndex + 1;
    while (denominatorStart < text.length && /\s/u.test(text[denominatorStart])) denominatorStart += 1;
    let denominatorEnd = denominatorStart;
    if (text[denominatorStart] === '(' || text[denominatorStart] === '[') {
        denominatorEnd = matchingParenthesis(text, denominatorStart, 1);
        if (denominatorEnd < 0) return null;
        denominatorEnd += 1;
        while (denominatorEnd < text.length && text[denominatorEnd] === '(') {
            const groupEnd = matchingParenthesis(text, denominatorEnd, 1);
            if (groupEnd < 0) break;
            denominatorEnd = groupEnd + 1;
        }
    } else {
        while (denominatorEnd < text.length && isMathTokenCharacter(text[denominatorEnd])) denominatorEnd += 1;
        while (denominatorEnd < text.length && text[denominatorEnd] === '(') {
            const groupEnd = matchingParenthesis(text, denominatorEnd, 1);
            if (groupEnd < 0) break;
            denominatorEnd = groupEnd + 1;
        }
    }
    if (numeratorStart === numeratorEnd || denominatorStart === denominatorEnd) return null;
    return { numeratorStart, numeratorEnd, denominatorStart, denominatorEnd };
}

function renderMathText(value) {
    const text = String(value);
    let markup = '';
    let cursor = 0;
    let searchFrom = 0;
    while (searchFrom < text.length) {
        const slashIndex = text.indexOf('/', searchFrom);
        if (slashIndex < 0) break;
        const bounds = fractionBounds(text, slashIndex);
        if (!bounds || bounds.numeratorStart < cursor) {
            searchFrom = slashIndex + 1;
            continue;
        }
        const numerator = text.slice(bounds.numeratorStart, bounds.numeratorEnd).trim();
        const denominator = text.slice(bounds.denominatorStart, bounds.denominatorEnd).trim();
        markup += escapeHtml(text.slice(cursor, bounds.numeratorStart));
        markup += `<span class="notebook-fraction" role="math" aria-label="${escapeHtml(numerator)} sobre ${escapeHtml(denominator)}"><span class="notebook-fraction__numerator">${escapeHtml(numerator)}</span><span class="notebook-fraction__denominator">${escapeHtml(denominator)}</span></span>`;
        cursor = bounds.denominatorEnd;
        searchFrom = bounds.denominatorEnd;
    }
    return markup + escapeHtml(text.slice(cursor));
}

if (section && book) {
    const params = new URLSearchParams(location.search);
    const requestedExercise = Number(params.get('exercicio')) - 1;
    const exercisePage = Number.isInteger(requestedExercise) && requestedExercise >= 0
        ? firstExercisePage + requestedExercise
        : 1;
    const initialPage = Math.max(1, Math.min(totalBookPages, Number(params.get('pagina')) || exercisePage));

    function appendPage(markup, pageClass = '') {
        const paper = document.createElement('div');
        paper.className = 'paper';
        paper.innerHTML = `<div class="front"><div class="front-content notebook-page ${pageClass}">${markup}</div></div><div class="back"></div>`;
        paper.querySelector('.notebook-page').tabIndex = -1;
        book.append(paper);
    }

    function indexForPage(pageIndex) {
        const first = pageIndex * exercisesPerIndexPage;
        const entries = exercises.slice(first, first + exercisesPerIndexPage);
        const firstSection = entries[0]?.section ?? '';
        const lastSection = entries.at(-1)?.section ?? firstSection;
        const sectionLabel = firstSection === lastSection ? firstSection : `${firstSection} e ${lastSection}`;
        const buttons = entries.map((exercise) => {
            const target = firstExercisePage + exercise.number - 1;
            return `<button class="notebook-index-entry" type="button" data-exercise-index="${exercise.number - 1}" data-book-page="${target}" aria-label="Abrir exercício ${exercise.number}: ${escapeHtml(exercise.title)}"><span class="notebook-index-number">${String(exercise.number).padStart(2, '0')}</span><span class="notebook-index-name">${escapeHtml(exercise.title)}</span><span class="notebook-index-arrow" aria-hidden="true">↗</span></button>`;
        }).join('');
        return `<header class="notebook-page-head"><span class="notebook-overline">ÍNDICE DO CADERNO · PÁGINA ${pageIndex + 1}</span><h2>Exercícios ${String(first + 1).padStart(2, '0')}–${String(first + entries.length).padStart(2, '0')}</h2><p class="notebook-section-label">${escapeHtml(sectionLabel)} · siga a sequência numérica</p></header><nav class="notebook-index-grid" aria-label="Selecione um exercício">${buttons}</nav><p class="notebook-index-note">Clique em um número para abrir a resolução. Use as setas para folhear as demais páginas do caderno.</p>`;
    }

    function renderExercise(exercise) {
        const lines = exercise.steps.map((step, index) => `<li><span class="notebook-step-number">${index + 1}.</span><span>${renderMathText(step)}</span></li>`).join('');
        const previous = exercise.number > 1 ? exercise.number - 1 : null;
        const next = exercise.number < exercises.length ? exercise.number + 1 : null;
        return `<div class="notebook-exercise-topline"><span class="notebook-module-label">${escapeHtml(exercise.section.toUpperCase())} · EXERCÍCIO ${String(exercise.number).padStart(2, '0')} DE 100</span><span class="notebook-ink-swatch" aria-hidden="true">✎</span></div>
            <header class="notebook-page-head notebook-exercise-head"><span class="notebook-overline">${escapeHtml(exercise.section)} · RESOLUÇÃO COMENTADA</span><h2>${escapeHtml(exercise.title)}</h2></header>
            <section class="notebook-problem"><span class="notebook-block-label">Enunciado</span><p>${renderMathText(exercise.problem)}</p></section>
            <section class="notebook-solution" aria-label="Resolução passo a passo"><div class="notebook-solution-heading"><span class="notebook-block-label">No caderno</span><button type="button" class="notebook-cover-solution" aria-expanded="true">Cobrir resolução</button></div><ol class="notebook-work">${lines}</ol>
                <div class="notebook-answer"><span>Resultado</span><strong>${renderMathText(exercise.answer)}</strong></div>
            </section>
            <aside class="notebook-margin-note"><span class="notebook-note-pin" aria-hidden="true">★</span><p><strong>Comentário:</strong> ${escapeHtml(exercise.comment)}</p></aside>
            <footer class="notebook-exercise-footer"><span>${previous ? `Anterior: ${String(previous).padStart(2, '0')}` : 'Início da lista'}</span><span>${String(exercise.number).padStart(2, '0')} / 100</span><span>${next ? `Próximo: ${String(next).padStart(2, '0')}` : 'Fim da lista'}</span></footer>`;
    }

    for (let page = 0; page < indexPageCount; page += 1) appendPage(indexForPage(page), 'notebook-index-page');
    exercises.forEach((exercise) => appendPage(renderExercise(exercise), 'notebook-exercise-page'));
    section.dataset.initialPage = String(initialPage);

    // Inicialize a paginação antes de ligar os controles internos das folhas.
    await import('./book_navigation.js');

    const previousArrow = section.querySelector('.prev-btn.notebook-page-arrow');
    const nextArrow = section.querySelector('.next-btn.notebook-page-arrow');
    function placePageArrows() {
        if (window.matchMedia('(max-width: 810px)').matches) {
            [previousArrow, nextArrow].forEach((arrow) => {
                if (!arrow) return;
                arrow.style.top = 'auto';
                arrow.style.bottom = '6px';
                arrow.style.transform = 'none';
            });
            return;
        }
        const bookRect = book.getBoundingClientRect();
        const sectionRect = section.getBoundingClientRect();
        const spreadLeft = bookRect.left - bookRect.width / 2;
        const spreadRight = bookRect.right + bookRect.width / 2;
        const centerY = `${bookRect.top - sectionRect.top + bookRect.height / 2}px`;
        if (previousArrow) {
            previousArrow.style.left = `${Math.max(8, spreadLeft - sectionRect.left - previousArrow.offsetWidth - 18)}px`;
            previousArrow.style.top = centerY;
            previousArrow.style.bottom = 'auto';
            previousArrow.style.transform = 'translateY(-50%)';
        }
        if (nextArrow) {
            const left = Math.min(section.clientWidth - nextArrow.offsetWidth - 8, spreadRight - sectionRect.left + 18);
            nextArrow.style.left = `${Math.max(8, left)}px`;
            nextArrow.style.right = 'auto';
            nextArrow.style.top = centerY;
            nextArrow.style.bottom = 'auto';
            nextArrow.style.transform = 'translateY(-50%)';
        }
    }
    window.addEventListener('resize', placePageArrows);
    window.addEventListener('edu-book:pagechange', (event) => {
        if (event.detail?.bookId === 'exercicios-calculo-i') requestAnimationFrame(placePageArrows);
    });
    requestAnimationFrame(placePageArrows);

    let currentBookPage = initialPage;
    function writePageLocation(page, push = false) {
        const url = new URL(location.href);
        url.searchParams.delete('exercicio');
        url.searchParams.set('pagina', String(page));
        history[push ? 'pushState' : 'replaceState']({ bookId: 'exercicios-calculo-i', page }, '', `${url.pathname}${url.search}${url.hash}`);
    }
    function navigateBookTo(page, push = true) {
        const target = Math.max(1, Math.min(totalBookPages, Math.trunc(Number(page)) || 1));
        if (push) {
            if (!new URLSearchParams(location.search).has('pagina')) writePageLocation(currentBookPage);
            writePageLocation(target, true);
        }
        window.dispatchEvent(new CustomEvent('edu-book:navigate', {
            detail: { bookId: 'exercicios-calculo-i', page: target, animate: true }
        }));
    }

    book.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;
        const topic = event.target.closest('[data-exercise-index]');
        if (topic) {
            navigateBookTo(Number(topic.dataset.bookPage));
            return;
        }
        const cover = event.target.closest('.notebook-cover-solution');
        if (cover) {
            const solution = cover.closest('.notebook-solution');
            const hidden = solution.classList.toggle('notebook-solution--covered');
            cover.setAttribute('aria-expanded', String(!hidden));
            cover.textContent = hidden ? 'Mostrar resolução' : 'Cobrir resolução';
        }
    });
    document.querySelector('[data-open-toc]')?.addEventListener('click', () => navigateBookTo(2));
    window.addEventListener('edu-book:pagechange', (event) => {
        if (event.detail?.bookId !== 'exercicios-calculo-i') return;
        currentBookPage = Math.max(1, Math.min(totalBookPages, Number(event.detail.page) || 1));
        writePageLocation(currentBookPage);
    });
    window.addEventListener('edu-book:navigationcomplete', (event) => {
        if (event.detail?.bookId !== 'exercicios-calculo-i') return;
        section.querySelector(`[data-content-page="${event.detail.page}"] .notebook-page`)?.focus({ preventScroll: true });
    });
    window.addEventListener('popstate', () => {
        const target = Number(new URLSearchParams(location.search).get('pagina')) || 1;
        window.dispatchEvent(new CustomEvent('edu-book:navigate', {
            detail: { bookId: 'exercicios-calculo-i', page: target, animate: true }
        }));
    });
}
