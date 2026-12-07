import { attachBookReturnCapture, consumeBookReturnContext } from '../../../../navigation/bookReturn.js';
import { getLessonArrowDirection } from '../../shared/lessonKeyboard.js';

const singlePageLayout = window.matchMedia('(max-width: 810px)');
const bookSections = [...document.querySelectorAll('.book-section[data-book]')];

function createPaper(frontContent, backContent, frontPage, backPage) {
    const paper = document.createElement('div');
    const front = document.createElement('div');
    const back = document.createElement('div');
    paper.className = 'paper';
    // A folha ocupa a largura inteira mesmo quando suas faces giram para a esquerda.
    // Evite que essa caixa invisível capture cliques sobre a página direita.
    paper.style.pointerEvents = 'none';
    front.className = 'front';
    back.className = 'back';
    front.dataset.contentPage = String(frontPage);
    front.append(frontContent);
    if (backContent) {
        if (backPage) {
            const wrapper = document.createElement('div');
            wrapper.className = 'back-content';
            wrapper.append(backContent);
            back.dataset.contentPage = String(backPage);
            back.append(wrapper);
        } else {
            back.append(backContent);
        }
    }
    paper.append(front, back);
    return { paper, front, back };
}

function createBookController(section) {
    const previousButton = section.querySelector('.prev-btn');
    const nextButton = section.querySelector('.next-btn');
    const book = section.querySelector('.book');
    const pageNumber = section.querySelector('.cont-pag');
    if (!book) return null;
    const originalPapers = [...book.querySelectorAll(':scope > .paper')];
    if (originalPapers.length === 0) return null;

    const introduction = originalPapers[0].querySelector('.back-content');
    const pages = originalPapers.map((paper) => paper.querySelector('.front-content'));
    let papers = [];
    let singlePage = singlePageLayout.matches;
    let position = 0;
    let lastPosition = 0;
    let readingPage = 1;
    let navigationSequence = 0;

    function pageAtCurrentPosition() {
        const left = papers[position - 1]?.back.dataset.contentPage;
        const right = papers[position]?.front.dataset.contentPage;
        return Number(right ?? left) || 1;
    }

    function render(turningPaper) {
        const front = papers[position];
        const back = singlePage ? null : papers[position - 1];
        const leftOnly = Boolean(back && !front);
        book.classList.toggle('book-last-page-on-left', leftOnly);
        book.style.transform = singlePage || position === 0
            ? 'translateX(0%)'
            : leftOnly ? 'translateX(100%)' : 'translateX(50%)';

        papers.forEach(({ paper, front: frontFace, back: backFace }, index) => {
            paper.classList.toggle('flipped', index < position);
            paper.style.zIndex = String(
                index === turningPaper ? 3 : paper === front?.paper || paper === back?.paper ? 2 : 0
            );
            frontFace.inert = frontFace !== front?.front;
            backFace.inert = backFace !== back?.back;
            frontFace.style.pointerEvents = frontFace.inert ? 'none' : 'auto';
            backFace.style.pointerEvents = backFace.inert ? 'none' : 'auto';
        });

        previousButton?.setAttribute('aria-disabled', String(position === 0));
        nextButton?.setAttribute('aria-disabled', String(position === lastPosition));
        if (previousButton?.firstElementChild) {
            previousButton.firstElementChild.style.display = position === 0 ? 'none' : '';
        }
        if (nextButton?.firstElementChild) {
            nextButton.firstElementChild.style.display = position === lastPosition ? 'none' : '';
        }
        if (pageNumber) {
            const left = back?.back.dataset.contentPage;
            const right = front?.front.dataset.contentPage;
            const label = left && right ? `${left}–${right}` : left ?? right ?? '';
            if (pageNumber.textContent !== label) pageNumber.textContent = label;
        }

        const visiblePage = Number(front?.front.dataset.contentPage ?? back?.back.dataset.contentPage ?? readingPage) || 1;
        window.dispatchEvent(new CustomEvent('edu-book:pagechange', {
            detail: { bookId: section.dataset.book, page: visiblePage, position, singlePage }
        }));
    }

    function restore(page) {
        navigationSequence += 1;
        readingPage = Math.max(1, Math.min(pages.length, Math.trunc(Number(page)) || 1));
        // The cover stands alone; its inner cover faces the first index page.
        position = singlePage || readingPage === 1 ? readingPage - 1 : Math.floor((readingPage + 1) / 2);
        render();
    }

    function transitionDurationMs() {
        const element = papers[position]?.front;
        if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 0;
        return getComputedStyle(element).transitionDuration.split(',').reduce((longest, duration) => {
            const value = Number.parseFloat(duration) || 0;
            return Math.max(longest, duration.trim().endsWith('ms') ? value : value * 1000);
        }, 0);
    }

    async function navigateTo(page, { animate = true } = {}) {
        const targetPage = Math.max(1, Math.min(pages.length, Math.trunc(Number(page)) || 1));
        const targetPosition = singlePage || targetPage === 1
            ? targetPage - 1
            : Math.floor((targetPage + 1) / 2);
        const sequence = ++navigationSequence;

        if (!animate || targetPosition === position) {
            readingPage = targetPage;
            render();
            return true;
        }

        const fastTurns = Math.abs(targetPosition - position) > 2;
        if (fastTurns) section.classList.add('book--fast-turn');

        try {
            while (position !== targetPosition && sequence === navigationSequence) {
                if (position < targetPosition) goNext();
                else goPrevious();
                const duration = transitionDurationMs();
                await new Promise((resolve) => setTimeout(resolve, duration ? duration + 36 : 0));
            }
            if (sequence === navigationSequence) {
                readingPage = targetPage;
                render();
            }
        } finally {
            if (sequence === navigationSequence) section.classList.remove('book--fast-turn');
        }
        return sequence === navigationSequence;
    }

    function arrangePapers() {
        const oldPapers = papers.length ? papers.map(({ paper }) => paper) : originalPapers;
        oldPapers.forEach((paper) => paper.remove());
        singlePage = singlePageLayout.matches;
        papers = [createPaper(pages[0], singlePage ? null : introduction, 1)];
        const step = singlePage ? 1 : 2;
        for (let index = 1; index < pages.length; index += step) {
            const backContent = singlePage ? null : pages[index + 1];
            papers.push(createPaper(pages[index], backContent, index + 1, index + 2));
        }
        const finalBack = papers.at(-1).back.dataset.contentPage;
        lastPosition = finalBack ? papers.length : papers.length - 1;
        restore(readingPage);
        book.append(...papers.map(({ paper }) => paper));
    }

    function goNext() {
        if (position >= lastPosition) return false;
        const turningPaper = position;
        position += 1;
        readingPage = pageAtCurrentPosition();
        render(turningPaper);
        return true;
    }

    function goPrevious() {
        if (position <= 0) return false;
        position -= 1;
        readingPage = pageAtCurrentPosition();
        render(position);
        return true;
    }

    if (section.dataset.initialPage) readingPage = section.dataset.initialPage;
    arrangePapers();
    singlePageLayout.addEventListener('change', arrangePapers);
    previousButton?.addEventListener('click', goPrevious);
    nextButton?.addEventListener('click', goNext);
    attachBookReturnCapture(section, (link) => {
        return link?.closest('[data-content-page]')?.dataset.contentPage ?? readingPage;
    });

    return { section, goNext, goPrevious, restore, navigateTo };
}

const controllers = bookSections.map(createBookController).filter(Boolean);
let activeBook = controllers[0] || null;

// Permite que um índice editorial leve diretamente a uma página do livro.
window.addEventListener('edu-book:navigate', async (event) => {
    const { bookId, page } = event.detail ?? {};
    const controller = controllers.find(({ section }) => section.dataset.book === bookId);
    if (!controller) return;
    activeBook = controller;
    const completed = event.detail?.animate
        ? await controller.navigateTo(page, { animate: true })
        : (controller.restore(page), true);
    if (!completed) return;
    window.dispatchEvent(new CustomEvent('edu-book:navigationcomplete', {
        detail: { bookId, page: Number(page) }
    }));
});

function selectVolumeFromHash() {
    const selectedBook = controllers.find(({ section }) => window.location.hash === `#${section.id}`);
    controllers.forEach(({ section }) => {
        section.hidden = Boolean(selectedBook && selectedBook.section !== section);
    });
    activeBook = selectedBook ?? controllers[0] ?? null;
    return selectedBook;
}

if (document.body.hasAttribute('data-select-volume-by-hash')) {
    selectVolumeFromHash();
    window.addEventListener('hashchange', () => {
        selectVolumeFromHash()?.section.scrollIntoView();
    });
}

controllers.forEach((controller) => {
    const activate = () => { activeBook = controller; };
    controller.section.addEventListener('pointerdown', activate);
    controller.section.addEventListener('pointerenter', activate);
    controller.section.addEventListener('focusin', activate);
});

const pendingReturnState = consumeBookReturnContext();
if (pendingReturnState) {
    const returningBook = controllers.find((controller) =>
        !controller.section.hidden && controller.section.dataset.book === pendingReturnState.bookId
    );

    if (returningBook) {
        returningBook.restore(pendingReturnState.pageState);
        activeBook = returningBook;

        const savedSectionTop = Number(pendingReturnState.sectionViewportTop) || 0;
        requestAnimationFrame(() => requestAnimationFrame(() => {
            const currentSectionTop = returningBook.section.getBoundingClientRect().top;
            window.scrollTo(0, Math.max(0, window.scrollY + currentSectionTop - savedSectionTop));
        }));
    }
}

window.addEventListener('keydown', (event) => {
    if (document.body.classList.contains('calculo-reader-active')) return;
    if (!activeBook || activeBook.section.hidden) return;
    const direction = getLessonArrowDirection(event);
    if (direction === -1 && activeBook.goPrevious()) event.preventDefault();
    if (direction === 1 && activeBook.goNext()) event.preventDefault();
});
