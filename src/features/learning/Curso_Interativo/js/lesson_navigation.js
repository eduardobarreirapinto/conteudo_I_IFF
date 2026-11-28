import { attachLessonReturnLink } from '../../../../navigation/bookReturn.js';

export function initializeLessonNavigation() {
    attachLessonReturnLink();
    const container = document.querySelector('#conteudo-container');
    if (!container) return;

    const pages = Array.from(container.children).filter((element) =>
        /^conteudo\d+$/.test(element.id)
    );
    if (pages.length === 0) return;

    const indicators = document.querySelector('.botoes');
    const backButton = document.querySelector('#item-footer-voltar');
    const nextButton = document.querySelector('#item-footer-continuar');
    let currentPage = 0;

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

        if (indicators) {
            Array.from(indicators.children).forEach((indicator, indicatorIndex) => {
                const isCurrent = indicatorIndex === currentPage;
                indicator.classList.toggle('clicado', isCurrent);
                indicator.classList.toggle('nao-clicado', !isCurrent);
                indicator.setAttribute('aria-current', isCurrent ? 'page' : 'false');
            });
        }
    }

    backButton?.addEventListener('click', () => showPage(currentPage - 1));
    nextButton?.addEventListener('click', () => showPage(currentPage + 1));

    window.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft') showPage(currentPage - 1);
        if (event.key === 'ArrowRight') showPage(currentPage + 1);
    });

    showPage(0);
}

initializeLessonNavigation();
