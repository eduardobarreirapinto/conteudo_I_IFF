import { attachLessonReturnLink } from '../../../../navigation/bookReturn.js';
import { insertBasicCodeComments } from './basicCodeComments.js';

export function initializeLessonNavigation() {
    attachLessonReturnLink();
    const isBasicPythonCourse = /\/curso_interativo\//i.test(window.location.pathname);
    const isStatisticsCourse = /\/curso_interativo_estatistica\//i.test(window.location.pathname);
    if (isBasicPythonCourse || isStatisticsCourse) {
        if (isBasicPythonCourse) insertBasicCodeComments(window.location.pathname.split('/').pop());
        document.body.classList.add('lesson-shell-basic');
        const chromeStylesheet = document.createElement('link');
        chromeStylesheet.rel = 'stylesheet';
        chromeStylesheet.href = new URL('../../shared/lessonChrome.css', import.meta.url).href;
        document.head.appendChild(chromeStylesheet);

        document.querySelector('body > header')?.classList.add('lesson-header');
        document.querySelector('body > footer')?.classList.add('lesson-footer');
        const header = document.querySelector('.section-header');
        if (header) {
            const courseTitle = document.createElement('p');
            courseTitle.className = 'course-title';
            courseTitle.textContent = document.body.dataset.courseTitle || 'Python Básico';
            const lessonCount = document.createElement('span');
            lessonCount.className = 'lesson-count';
            lessonCount.setAttribute('aria-live', 'polite');
            const progress = header.querySelector('.botoes');
            header.insertBefore(courseTitle, progress);
            header.appendChild(lessonCount);
        }
    }
    const container = document.querySelector('#conteudo-container');
    if (!container) return;

    const pages = Array.from(container.children).filter((element) =>
        /^conteudo\d+$/.test(element.id)
    );
    if (pages.length === 0) return;

    const indicators = document.querySelector('.botoes');
    const backButton = document.querySelector('#item-footer-voltar');
    const nextButton = document.querySelector('#item-footer-continuar');
    const lessonCount = document.querySelector('.lesson-count');
    let currentPage = 0;

    [backButton, nextButton].forEach((control) => {
        if (control && control.tagName !== 'BUTTON') {
            control.setAttribute('role', 'button');
            control.tabIndex = 0;
        }
    });

    if (indicators) {
        indicators.replaceChildren();
        pages.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.type = 'button';
            indicator.id = `botao${index + 1}`;
            indicator.className = 'botao';
            indicator.setAttribute('aria-label', `Ir para a página ${index + 1}`);
            indicator.addEventListener('click', () => showPage(index));
            indicators.appendChild(indicator);
        });
    }

    function showPage(index) {
        currentPage = Math.max(0, Math.min(index, pages.length - 1));
        pages.forEach((page, pageIndex) => {
            const isCurrent = pageIndex === currentPage;
            page.hidden = !isCurrent;
            page.classList.toggle('aparecer', isCurrent);
            page.classList.toggle('esconder', !isCurrent);
        });
        const scrollableContent = container.closest('main');
        if (scrollableContent) scrollableContent.scrollTop = 0;

        if (indicators) {
            Array.from(indicators.children).forEach((indicator, indicatorIndex) => {
                const isCurrent = indicatorIndex === currentPage;
                indicator.classList.toggle('clicado', isCurrent);
                indicator.classList.toggle('nao-clicado', !isCurrent);
                indicator.setAttribute('aria-current', isCurrent ? 'page' : 'false');
            });
        }
        if (lessonCount) lessonCount.textContent = `${currentPage + 1} / ${pages.length}`;
        if (backButton) {
            backButton.disabled = currentPage === 0;
            backButton.setAttribute('aria-disabled', String(currentPage === 0));
        }
        if (nextButton) {
            nextButton.disabled = currentPage === pages.length - 1;
            nextButton.setAttribute('aria-disabled', String(currentPage === pages.length - 1));
        }
    }

    backButton?.addEventListener('click', () => {
        if (currentPage > 0) showPage(currentPage - 1);
    });
    nextButton?.addEventListener('click', () => {
        if (currentPage < pages.length - 1) showPage(currentPage + 1);
    });

    window.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target?.isContentEditable) return;
        if (event.target === backButton && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            if (currentPage > 0) showPage(currentPage - 1);
            return;
        }
        if (event.target === nextButton && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            if (currentPage < pages.length - 1) showPage(currentPage + 1);
            return;
        }
        if (event.key === 'ArrowLeft') showPage(currentPage - 1);
        if (event.key === 'ArrowRight') showPage(currentPage + 1);
    });

    showPage(0);
}

initializeLessonNavigation();
