import lessons from '../python_basico_lessons.js';
import { attachLessonReturnLink } from '../../../../navigation/bookReturn.js';
import { LESSON_CODE_COMMENTS } from '../../shared/lessonCodeComments.js';
import { mountIntermediateLab } from './intermediateLabs.js';

const escapeHtml = (value) => String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const inlineCode = (value) => escapeHtml(value).replace(/`([^`]+)`/g, '<code>$1</code>');

const pythonKeywords = /^(?:False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)$/;
const tokenPattern = /#.*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\s*\()/g;

function highlightPython(source) {
    let html = '';
    let cursor = 0;

    for (const match of source.matchAll(tokenPattern)) {
        html += escapeHtml(source.slice(cursor, match.index));
        const token = match[0];
        let className = 'code-function';
        if (token.startsWith('#')) className = 'code-comment';
        else if (token.startsWith('"') || token.startsWith("'")) className = 'code-string';
        else if (/^\d/.test(token)) className = 'code-number';
        else if (pythonKeywords.test(token)) className = 'code-keyword';
        html += `<span class="${className}">${escapeHtml(token)}</span>`;
        cursor = match.index + token.length;
    }

    return html + escapeHtml(source.slice(cursor));
}

const topicPrefixes = Object.freeze({
    colab: 'colab_',
    inicio: 'inicio_',
    variaveis: 'variaveis_',
    operacoes: 'operacoes_',
    textos: 'textos_',
    entrada: 'entrada_',
    decisoes: 'decisoes_',
    repeticao: 'repeticao_',
    colecoes: 'colecoes_',
    funcoes: 'funcoes_',
    modulos: 'modulos_',
    projeto: 'projeto_',
});

const container = document.querySelector('#conteudo-container');
const indicators = document.querySelector('.botoes');
const count = document.querySelector('.lesson-count');
const announcement = document.querySelector('.lesson-announcement');
const backButton = document.querySelector('#item-footer-voltar');
const nextButton = document.querySelector('#item-footer-continuar');

if (container && Array.isArray(lessons) && lessons.length > 0) {
    attachLessonReturnLink();

    const params = new URLSearchParams(window.location.search);
    let topic = params.get('tema') || 'colab';
    let selectedLesson = params.get('aula');
    if (selectedLesson) {
        const matchingLesson = lessons.find((lesson) => lesson.id === selectedLesson);
        const topicFromLesson = matchingLesson && Object.entries(topicPrefixes)
            .find(([, prefix]) => matchingLesson.id.startsWith(prefix))?.[0];
        if (topicFromLesson) topic = topicFromLesson;
    }
    if (!topicPrefixes[topic]) topic = 'colab';

    let topicLessons = lessons.filter((lesson) => lesson.id.startsWith(topicPrefixes[topic]));
    if (topicLessons.length === 0) {
        topic = 'colab';
        topicLessons = lessons.filter((lesson) => lesson.id.startsWith(topicPrefixes[topic]));
    }
    let currentIndex = Math.max(0, topicLessons.findIndex((lesson) => lesson.id === selectedLesson));

    function renderCell(cell, index, lesson) {
        const cellNumber = index + 1;
        const rawCode = String(cell.code ?? '');
        const lessonComments = LESSON_CODE_COMMENTS[lesson.id];
        const comment = cell.comment ?? (Array.isArray(lessonComments) ? lessonComments[index] : lessonComments);
        const code = comment ? `${comment}\n${rawCode}` : rawCode;
        const output = String(cell.output ?? '');

        return `
            <article class="colab-cell" aria-label="Célula de código ${cellNumber} e sua saída esperada">
                <div class="cell-tools">
                    <button type="button" data-copy-cell="${index}" aria-label="Copiar código da célula ${cellNumber}">Copiar código</button>
                    <span class="cell-copy-status" role="status"></span>
                </div>
                <div class="cell-input">
                    <span class="cell-prompt" aria-hidden="true">In&nbsp;[${cellNumber}]:</span>
                    <pre tabindex="0" aria-label="Código da célula ${cellNumber}"><code>${highlightPython(code)}</code></pre>
                </div>
                <div class="cell-output">
                    <span class="output-prompt" aria-hidden="true">Out&nbsp;[${cellNumber}]:</span>
                    <div class="output-content">
                        <h3>Saída esperada</h3>
                        <pre>${escapeHtml(output)}</pre>
                    </div>
                </div>
            </article>`;
    }

    function renderLesson(lesson, index) {
        const cells = Array.isArray(lesson.cells) ? lesson.cells : [];
        const cellMarkup = cells.map((cell, cellIndex) => renderCell(cell, cellIndex, lesson)).join('');

        container.innerHTML = `
            <article class="lesson-page" aria-labelledby="lesson-title">
                <header class="lesson-heading">
                    <p class="lesson-section">${escapeHtml(lesson.section)}</p>
                    <h1 id="lesson-title">${escapeHtml(lesson.title)}</h1>
                </header>
                <section class="lesson-explanation" aria-label="Explicação">
                    ${lesson.explanation || ''}
                </section>
                <section class="lesson-cells" aria-label="Exemplos em células do Colab">
                    <h2>Vamos experimentar</h2>
                    ${cellMarkup}
                </section>
                <div data-intermediate-lab hidden></div>
                <aside class="mission-card">
                    <strong>Missão prática</strong>
                    <span>${inlineCode(lesson.mission)}</span>
                </aside>
                <p class="simulation-note">A tela simula células de um notebook. Copie o código para o Colab e compare cada saída esperada depois de executar.</p>
            </article>`;

        mountIntermediateLab(container.querySelector('[data-intermediate-lab]'), lesson.id);
        for (const button of container.querySelectorAll('[data-copy-cell]')) {
            button.addEventListener('click', async () => {
                const cell = cells[Number(button.dataset.copyCell)];
                const status = button.nextElementSibling;
                try {
                    await navigator.clipboard.writeText(String(cell.code ?? ''));
                    status.textContent = 'Código copiado.';
                } catch {
                    status.textContent = 'Selecione o código da célula e copie manualmente.';
                }
            });
        }

        const search = new URLSearchParams(window.location.search);
        search.set('tema', topic);
        search.set('aula', lesson.id);
        window.history.replaceState(null, '', `${window.location.pathname}?${search.toString()}`);

        if (count) count.textContent = `${index + 1} / ${topicLessons.length}`;
        if (announcement) announcement.textContent = 'Etapa ' + (index + 1) + ' de ' + topicLessons.length + ': ' + lesson.title;
        if (backButton) backButton.disabled = index === 0;
        if (nextButton) {
            nextButton.disabled = index === topicLessons.length - 1;
            nextButton.textContent = index === topicLessons.length - 1 ? 'Fim da seção ✓' : 'Continuar →';
        }
        if (indicators) {
            [...indicators.children].forEach((button, buttonIndex) => {
                if (buttonIndex === index) button.setAttribute('aria-current', 'step');
                else button.removeAttribute('aria-current');
            });
        }
        document.title = `${lesson.title} · Python Básico`;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.querySelector('main')?.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
    }

    if (indicators) {
        indicators.replaceChildren();
        topicLessons.forEach((lesson, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.setAttribute('aria-label', `Abrir etapa ${index + 1}: ${lesson.title}`);
            button.title = lesson.title;
            button.addEventListener('click', () => {
                currentIndex = index;
                renderLesson(topicLessons[currentIndex], currentIndex);
            });
            indicators.appendChild(button);
        });
    }

    backButton?.addEventListener('click', () => {
        if (currentIndex > 0) renderLesson(topicLessons[--currentIndex], currentIndex);
    });
    nextButton?.addEventListener('click', () => {
        if (currentIndex < topicLessons.length - 1) renderLesson(topicLessons[++currentIndex], currentIndex);
    });
    window.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
        if (event.target instanceof Element &&
            event.target.closest('.intermediate-lab, .colab-cell, input, textarea, select, [contenteditable]')) return;
        if (event.key === 'ArrowLeft' && currentIndex > 0) renderLesson(topicLessons[--currentIndex], currentIndex);
        if (event.key === 'ArrowRight' && currentIndex < topicLessons.length - 1) renderLesson(topicLessons[++currentIndex], currentIndex);
    });

    renderLesson(topicLessons[currentIndex], currentIndex);
}
