import { attachBookReturnCapture, consumeBookReturnContext } from '../../../../navigation/bookReturn.js';

(() => {
    const bookSections = Array.from(document.querySelectorAll('.book-section[data-book]'));

    function createBookController(section) {
        const previousButton = section.querySelector('.prev-btn');
        const nextButton = section.querySelector('.next-btn');
        const leftLogo = section.querySelector('.logos-I');
        const rightLogo = section.querySelector('.logos-FF');
        const book = section.querySelector('.book');
        const pageNumber = section.querySelector('.cont-pag');
        const papers = Array.from(section.querySelectorAll('.paper'));
        const paperCount = papers.length;
        const finalState = paperCount + 1;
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

        function openBook() {
            if (window.innerWidth <= 767) return;
            book.style.transform = 'translateX(50%)';
            if (previousButton) previousButton.style.transform = 'translateX(-180px)';
            if (nextButton) nextButton.style.transform = 'translateX(180px)';
            if (leftLogo) leftLogo.style.transform = 'translateX(-180px)';
            if (rightLogo) rightLogo.style.transform = 'translateX(180px)';
        }

        function closeBook(onFirstPage) {
            if (onFirstPage) {
                book.style.transform = 'translateX(0%)';
                if (previousButton?.firstElementChild) previousButton.firstElementChild.style.display = 'none';
            } else {
                if (window.innerWidth > 767) book.style.transform = 'translateX(100%)';
                if (nextButton?.firstElementChild) nextButton.firstElementChild.style.display = 'none';
            }

            if (previousButton) previousButton.style.transform = 'translateX(0px)';
            if (nextButton) nextButton.style.transform = 'translateX(0px)';
            if (leftLogo) leftLogo.style.transform = 'translateX(0px)';
            if (rightLogo) rightLogo.style.transform = 'translateX(0px)';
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
        }

        function restore(state) {
            const targetState = Math.max(1, Math.min(finalState, Number(state) || 1));
            while (currentState < targetState) goNext();
        }

        previousButton?.addEventListener('click', goPrevious);
        nextButton?.addEventListener('click', goNext);

        attachBookReturnCapture(section, () => currentState);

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
