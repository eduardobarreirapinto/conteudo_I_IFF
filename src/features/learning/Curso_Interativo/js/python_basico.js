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
            <article class="colab-cell" aria-label="Célula de código ${cellNumber} e sua saída">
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
                        <h3>${escapeHtml(cell.outputLabel ?? 'Saída esperada')}</h3>
                        <pre>${escapeHtml(output)}</pre>
                    </div>
                </div>
            </article>`;
    }

    function createExerciseSection(exercises) {
        const section = document.createElement('section');
        section.className = 'exercise-section';
        section.setAttribute('aria-labelledby', 'exercise-section-title');

        const heading = document.createElement('h2');
        heading.id = 'exercise-section-title';
        heading.textContent = '10 exercícios resolvidos e comentados';
        const note = document.createElement('p');
        note.className = 'exercise-section-note';
        note.textContent = 'Leia o enunciado em cada tecla azul. Clique no + para abrir a resolução comentada. A dificuldade aumenta aos poucos.';
        const list = document.createElement('div');
        list.className = 'exercise-key-list';

        exercises.forEach((exercise, index) => {
            const key = document.createElement('details');
            key.className = 'exercise-key';
            const keySummary = document.createElement('summary');
            keySummary.setAttribute('aria-label', 'Exercício ' + (index + 1) + ': ' + exercise.title + '. Enunciado: ' + exercise.prompt);

            const number = document.createElement('span');
            number.className = 'exercise-key-number';
            number.textContent = String(index + 1).padStart(2, '0');
            const keyText = document.createElement('span');
            keyText.className = 'exercise-key-text';
            const title = document.createElement('span');
            title.className = 'exercise-key-title';
            title.textContent = 'Nível ' + (index + 1) + ' · ' + exercise.title;
            const keyPrompt = document.createElement('span');
            keyPrompt.className = 'exercise-key-prompt';
            keyPrompt.textContent = exercise.prompt;
            keyText.append(title, keyPrompt);
            const icon = document.createElement('span');
            icon.className = 'exercise-key-icon';
            icon.setAttribute('aria-hidden', 'true');
            keySummary.append(number, keyText, icon);

            const answer = document.createElement('div');
            answer.className = 'exercise-answer';
            const answerHeading = document.createElement('h3');
            answerHeading.className = 'exercise-answer-title';
            answerHeading.textContent = 'Resolução comentada';

            const cell = document.createElement('article');
            cell.className = 'exercise-colab-cell';
            cell.setAttribute('aria-label', 'Solução em Python do exercício ' + (index + 1));
            const tools = document.createElement('div');
            tools.className = 'exercise-cell-tools';
            const inputPrompt = document.createElement('span');
            inputPrompt.className = 'cell-prompt';
            inputPrompt.setAttribute('aria-hidden', 'true');
            inputPrompt.textContent = 'In [1]:';
            const copyButton = document.createElement('button');
            copyButton.type = 'button';
            copyButton.textContent = 'Copiar solução';
            copyButton.setAttribute('aria-label', 'Copiar solução do exercício ' + (index + 1));
            const copyStatus = document.createElement('span');
            copyStatus.className = 'cell-copy-status';
            copyStatus.setAttribute('role', 'status');
            copyButton.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(String(exercise.code ?? ''));
                    copyStatus.textContent = 'Solução copiada.';
                } catch {
                    copyStatus.textContent = 'Selecione a solução e copie manualmente.';
                }
            });
            tools.append(inputPrompt, copyButton, copyStatus);

            const codeBlock = document.createElement('pre');
            codeBlock.className = 'exercise-code';
            codeBlock.tabIndex = 0;
            const code = document.createElement('code');
            code.innerHTML = highlightPython(exercise.code);
            codeBlock.append(code);
            const outputSection = document.createElement('div');
            outputSection.className = 'exercise-output';
            const outputPrompt = document.createElement('span');
            outputPrompt.className = 'output-prompt';
            outputPrompt.setAttribute('aria-hidden', 'true');
            outputPrompt.textContent = 'Out [1]:';
            const outputContent = document.createElement('div');
            const outputTitle = document.createElement('h3');
            outputTitle.textContent = 'Saída de exemplo';
            const output = document.createElement('pre');
            output.textContent = exercise.output;
            outputContent.append(outputTitle, output);
            outputSection.append(outputPrompt, outputContent);
            cell.append(tools, codeBlock, outputSection);

            const comment = document.createElement('aside');
            comment.className = 'exercise-comment';
            const commentTitle = document.createElement('strong');
            commentTitle.textContent = 'Comentário da solução';
            const commentText = document.createElement('p');
            commentText.textContent = exercise.comment;
            comment.append(commentTitle, commentText);
            answer.append(answerHeading, cell, comment);
            key.append(keySummary, answer);
            list.append(key);
        });

        section.append(heading, note, list);
        return section;
    }

    function renderLesson(lesson, index) {
        const cells = Array.isArray(lesson.cells) ? lesson.cells : [];
        const cellMarkup = cells.map((cell, cellIndex) => renderCell(cell, cellIndex, lesson)).join('');
        const isExerciseLesson = lesson.id.endsWith('_exercicios');
        document.body.classList.toggle('exercise-only-view', isExerciseLesson);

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
        if (!cells.length) container.querySelector('.lesson-cells')?.remove();
        if (!lesson.mission) container.querySelector('.mission-card')?.remove();
        if (Array.isArray(lesson.exercises) && lesson.exercises.length) {
            const page = container.querySelector('.lesson-page');
            const exerciseSection = createExerciseSection(lesson.exercises);
            const simulationNote = page?.querySelector('.simulation-note');
            if (simulationNote) simulationNote.before(exerciseSection);
            else page?.append(exerciseSection);
        }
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
        if (document.body.classList.contains('exercise-only-view')) return;
        if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
        if (event.target instanceof Element &&
            event.target.closest('.intermediate-lab, .colab-cell, input, textarea, select, [contenteditable]')) return;
        if (event.key === 'ArrowLeft' && currentIndex > 0) renderLesson(topicLessons[--currentIndex], currentIndex);
        if (event.key === 'ArrowRight' && currentIndex < topicLessons.length - 1) renderLesson(topicLessons[++currentIndex], currentIndex);
    });

    renderLesson(topicLessons[currentIndex], currentIndex);
}
