import { attachBookReturnCapture, consumeBookReturnContext } from '../../../../navigation/bookReturn.js';

(() => {
    const bookSections = Array.from(document.querySelectorAll('.book-section[data-book]'));

    function createBookController(section) {
        const previousButton = section.querySelector('.prev-btn');
        const nextButton = section.querySelector('.next-btn');
        const book = section.querySelector('.book');
        const pageNumber = section.querySelector('.cont-pag');
        const papers = Array.from(section.querySelectorAll('.paper'));
        const paperCount = papers.length;
        const finalState = paperCount + 1;
        const manageBookFaces = section.hasAttribute('data-manage-book-faces');
        let currentState = 1;

        if (!book || paperCount === 0) return null;

        papers.forEach((paper, index) => {
            paper.style.zIndex = String(paperCount - index);
        });

        if (pageNumber) pageNumber.textContent = currentState;
        if (previousButton?.firstElementChild) previousButton.firstElementChild.style.display = 'none';

        function updatePageNumber() {
            if (pageNumber) pageNumber.textContent = currentState === finalState ? '' : currentState;
        }

        function updateBookFaces() {
            if (!manageBookFaces) return;

            const atStart = currentState === 1;
            const atEnd = currentState === finalState;
            book.dataset.pagePosition = atStart ? 'start' : atEnd ? 'end' : 'open';
            previousButton?.setAttribute('aria-disabled', String(atStart));
            nextButton?.setAttribute('aria-disabled', String(atEnd));
            papers.forEach((paper, index) => {
                paper.querySelector('.front').inert = index !== currentState - 1;
                paper.querySelector('.back').inert = index !== currentState - 2;
            });
        }

        updateBookFaces();

        function openBook() {
            if (window.innerWidth <= 810 && !manageBookFaces) return;
            book.style.transform = 'translateX(50%)';
        }

        function closeBook(onFirstPage) {
            if (onFirstPage) {
                book.style.transform = 'translateX(0%)';
                if (previousButton?.firstElementChild) previousButton.firstElementChild.style.display = 'none';
            } else {
                if (window.innerWidth > 810 || manageBookFaces) book.style.transform = 'translateX(100%)';
                if (nextButton?.firstElementChild) nextButton.firstElementChild.style.display = 'none';
            }

        }

        function updateZIndexesAfterNext(paperIndex) {
            papers.forEach((paper, index) => {
                if (currentState === paperCount) {
                    paper.style.zIndex = index === paperCount - 1 ? '1' : '0';
                } else if (index === paperIndex - 1) {
                    paper.style.zIndex = '0';
                } else if (index === paperIndex || index === paperIndex + 1) {
                    paper.style.zIndex = '1';
                } else {
                    paper.style.zIndex = '0';
                }
            });
        }

        function updateZIndexesAfterPrevious(targetPaperIndex) {
            papers.forEach((paper, index) => {
                if (currentState === 2) {
                    if (index === 0) paper.style.zIndex = '1';
                    else if (index === 1) paper.style.zIndex = '0';
                    else paper.style.zIndex = String(-index);
                } else if (currentState === finalState) {
                    paper.style.zIndex = index === paperCount - 1 || index === paperCount - 2 ? '1' : '0';
                } else if (index === targetPaperIndex - 1 || index === targetPaperIndex) {
                    paper.style.zIndex = '1';
                } else if (index === targetPaperIndex + 1) {
                    paper.style.zIndex = '0';
                } else {
                    paper.style.zIndex = String(-index);
                }
            });
        }

        function goNext() {
            if (currentState >= finalState) return;
            if (previousButton?.firstElementChild) previousButton.firstElementChild.style.display = 'block';

            const paperIndex = currentState - 1;
            if (currentState === 1) openBook();
            if (currentState === paperCount) {
                closeBook(false);
                if (window.innerWidth <= 767 && nextButton?.firstElementChild) {
                    nextButton.firstElementChild.style.display = 'none';
                }
            }

            papers[paperIndex].classList.add('flipped');
            updateZIndexesAfterNext(paperIndex);
            currentState += 1;
            updatePageNumber();
            updateBookFaces();
        }

        function goPrevious() {
            if (currentState <= 1) return;
            if (nextButton?.firstElementChild) nextButton.firstElementChild.style.display = 'block';

            const targetPaperIndex = currentState - 2;
            if (currentState === 2) closeBook(true);
            else if (currentState === finalState) openBook();

            papers[targetPaperIndex]?.classList.remove('flipped');
            updateZIndexesAfterPrevious(targetPaperIndex);
            currentState -= 1;
            updatePageNumber();
            updateBookFaces();
        }

        function restore(state) {
            const targetState = Math.max(1, Math.min(finalState, Math.trunc(Number(state)) || 1));
            while (currentState < targetState) goNext();
            while (currentState > targetState) goPrevious();
        }

        previousButton?.addEventListener('click', goPrevious);
        nextButton?.addEventListener('click', goNext);

        attachBookReturnCapture(section, () => currentState);
        if (section.dataset.initialPage) restore(section.dataset.initialPage);

        return { section, goNext, goPrevious, restore };
    }

    const controllers = bookSections.map(createBookController).filter(Boolean);
    let activeBook = controllers[0] || null;

    controllers.forEach((controller) => {
        const activate = () => { activeBook = controller; };
        controller.section.addEventListener('pointerdown', activate);
        controller.section.addEventListener('pointerenter', activate);
        controller.section.addEventListener('focusin', activate);
    });

    const pendingReturnState = consumeBookReturnContext();
    if (pendingReturnState) {
        const returningBook = controllers.find((controller) =>
            controller.section.dataset.book === pendingReturnState.bookId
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
        if (!activeBook || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            activeBook.goPrevious();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            activeBook.goNext();
        }
    });
})();
