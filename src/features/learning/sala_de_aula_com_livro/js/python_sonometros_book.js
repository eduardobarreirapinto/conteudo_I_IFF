import { lessons as sourceLessons } from './python_sonometros_content.js';
import { generatorModes as sourceGeneratorModes, recipes as sourceRecipes, recipeExplanations as sourceRecipeExplanations } from './python_sonometros_recipes.js';
import { routeHref } from '../../../../navigation/routes.js';

const section = document.querySelector('#livro-python-sonometros');
const book = section?.querySelector('.book');
const bookId = 'python-sonometros';
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (value, digits = 2) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: digits }).format(value);
const pythonKeywords = /^(?:False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)$/;
const pythonTokenPattern = /#.*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\s*\()/g;
function highlightPython(source) {
    let html = '';
    let cursor = 0;
    for (const match of source.matchAll(pythonTokenPattern)) {
        html += esc(source.slice(cursor, match.index));
        const token = match[0];
        let tokenClass = 'code-function';
        if (token.startsWith('#')) tokenClass = 'code-comment';
        else if (token.startsWith('"') || token.startsWith("'")) tokenClass = 'code-string';
        else if (/^\d/.test(token)) tokenClass = 'code-number';
        else if (pythonKeywords.test(token)) tokenClass = 'code-keyword';
        html += `<span class="${tokenClass}">${esc(token)}</span>`;
        cursor = match.index + token.length;
    }
    return html + esc(source.slice(cursor));
}
// O livro inclui apenas os tópicos de programação e os ensaios que geram sinal elétrico.
const omittedTopicIndexes = new Set([0, 6, 7, 8, 18]);
const included = (_, index) => !omittedTopicIndexes.has(index);
const lessons = sourceLessons.filter(included);
const generatorModes = sourceGeneratorModes.filter(included);
const recipes = sourceRecipes.filter(included);
const recipeExplanations = sourceRecipeExplanations.filter(included);
const indexPageCountRaw = Math.ceil(lessons.length / 5);
const indexPageCount = indexPageCountRaw % 2 === 1 ? indexPageCountRaw : indexPageCountRaw + 1;
const topicCountPerPage = Math.floor(lessons.length / indexPageCount);
const extraTopics = lessons.length % indexPageCount;
const groups = Array.from({ length: indexPageCount }, (_, pageIndex) => {
    const count = topicCountPerPage + (pageIndex < extraTopics ? 1 : 0);
    const first = pageIndex * topicCountPerPage + Math.min(pageIndex, extraTopics);
    return { first, topics: Array.from({ length: count }, (_, offset) => first + offset) };
});
const firstLessonPage = indexPageCount + 2;
const totalPages = firstLessonPage + lessons.length * 2 - 1;
const noWaveModes = ['none'];
const pulseOptions = {
    burst: [[4000, 800, 1], [4000, 8, 1], [4000, 1, 1]],
    peak: [[8000, 1, 1], [500, 0.5, 1], [500, 0.5, -1]],
    overload: [[4000, 0, 1], [4000, 0.5, 1], [4000, 0.5, -1]],
};
const describePulse = ([frequency, cycles, polarity]) => cycles
    ? `${fmt(frequency, 0)} Hz · ${cycles === 0.5 ? (polarity > 0 ? 'Semiciclo positivo' : 'Semiciclo negativo') : `${cycles} ${cycles === 1 ? 'ciclo' : 'ciclos'}`} · ${fmt(1000 * cycles / frequency, 3)} ms`
    : `${fmt(frequency, 0)} Hz · Senoide contínua`;

function previewFrequency(lesson) {
    const match = lesson.frequency.match(/(\d+(?:[.,]\d+)?)\s*(kHz|Hz)\b/i);
    const frequency = match ? Number(match[1].replace(',', '.')) * (match[2].toLowerCase() === 'khz' ? 1000 : 1) : 1000;
    return Math.max(20, Math.min(16000, lesson.previewFrequency ?? frequency));
}

function header(kicker, title, lead) {
    return `<header class="ds360-page-head"><span class="ds360-kicker">${esc(kicker)}</span><h2>${esc(title)}</h2>${lead ? `<p>${esc(lead)}</p>` : ''}</header>`;
}

function appendPage(markup, pageClass = '') {
    const paper = document.createElement('div');
    paper.className = 'paper';
    paper.innerHTML = `<div class="front"><div class="front-content estatistica-page ds360-page sonometer-page ${pageClass}">${markup}</div></div><div class="back"></div>`;
    paper.querySelector('.sonometer-page').tabIndex = -1;
    book.append(paper);
}

function renderIndex(group, pageIndex) {
    const cards = group.topics.map((i) => {
        const lesson = lessons[i];
        const target = firstLessonPage + i * 2;
        return `<button class="sonometer-toc-item" type="button" data-book-page="${target}" aria-label="Abrir tópico ${i + 1}: ${esc(lesson.title)}"><span class="sonometer-toc-number">${String(i + 1).padStart(2, '0')}</span><span class="sonometer-toc-text"><strong>${esc(lesson.title)}</strong><small>${esc(lesson.subtitle)}</small></span><span aria-hidden="true">→</span></button>`;
    }).join('');
    const first = group.first + 1;
    const last = group.topics.at(-1) + 1;
    return `${header(`ÍNDICE · PÁGINA ${pageIndex + 1}`, `Tópicos ${String(first).padStart(2, '0')}–${String(last).padStart(2, '0')}`, 'Abra um tópico para ler o conceito e avançar para a bancada de aprendizagem.')}
        <nav class="sonometer-toc-grid" aria-label="Tópicos do livro">${cards}</nav>
        <p class="sonometer-footnote">Cada abertura reúne a leitura e a prática. Em telas estreitas, avance uma página após a leitura.</p>`;
}

function renderConcept(lesson, index) {
    const number = String(index + 1).padStart(2, '0');
    const extra = index === 3 ? `<figure class="sonometer-bench-figure"><img src="./img/capa-python-sonometros.svg" alt="Computador e interface GPIB controlam o DS360; a saída BNC segue pelo adaptador elétrico até o sonômetro"><figcaption>GPIB envia comandos. BNC conduz o sinal de ensaio.</figcaption><div class="sonometer-actual-device"><span>GERADOR REAL · REFERÊNCIA DO MANUAL</span><img src="./img/capa-ds360.svg" alt="Foto do painel frontal real do DS360"></div></figure>` : '';
    return `<div class="ds360-module-label">MÓDULO ${number} · CONCEITO</div>
        ${header(`LEITURA ${number} · ${lesson.subtitle}`, lesson.title, lesson.lead)}
        <section class="ds360-concept-card"><h3>A ideia central</h3><p>${esc(lesson.idea)}</p></section>
        <section class="sonometer-card sonometer-card--objective"><span class="sonometer-eyebrow">O QUE VOCÊ VAI PRATICAR</span><p>${esc(lesson.objective)}</p></section>
        <section class="ds360-worked"><h3>Exemplo explicado</h3><p>${esc(lesson.example)}</p></section>
        ${extra}
        <div class="ds360-formula"><strong>${esc(lesson.signal)} · ${esc(lesson.frequency)}</strong><span>${esc(lesson.duration)}</span></div>
        <p class="ds360-caution"><strong>Cuidado técnico:</strong> ${esc(lesson.caution)}</p>
        <p class="ds360-source"><strong>Fonte:</strong> ${esc(lesson.source)}</p>
        <p class="sonometer-external-sources"><a href="https://www.thinksrs.com/downloads/pdfs/manuals/DS360m.pdf" target="_blank" rel="noreferrer">Manual oficial DS360</a> · <a href="https://webstore.iec.ch/en/publication/5710" target="_blank" rel="noreferrer">Ficha IEC 61672-3</a> · <a href="https://pyvisa.readthedocs.io/en/latest/" target="_blank" rel="noreferrer">Documentação PyVISA</a></p>`;
}

function renderPractice(lesson, index) {
    const number = String(index + 1).padStart(2, '0');
    const mode = generatorModes[index];
    const hasWave = !noWaveModes.includes(mode);
    const pulses = pulseOptions[mode];
    const startFrequency = previewFrequency(lesson);
    const recipe = recipes[index] ?? '# Consulte o procedimento e o manual antes de automatizar.';
    const explanation = recipeExplanations[index] ?? 'Leia os comentários do exemplo para identificar os parâmetros enviados e a resposta esperada.';
    return `<div class="ds360-module-label">MÓDULO ${number} · BANCADA INTERATIVA</div>
        ${header(`PRÁTICA ${number} · ${lesson.subtitle}`, lesson.title, lesson.objective)}
        <div class="sonometer-practice-grid ${hasWave ? 'has-wave' : 'preparation-only'}" data-practice="${index}">
            <section class="sonometer-code-card" aria-label="Código Python explicado">
                <div class="sonometer-code-heading"><span>CÉLULA PYTHON · COLAB</span><span>DS360 · exemplo.py</span></div>
                <div class="sonometer-code-explanation"><strong>O que o código faz</strong><p>${esc(explanation)}</p></div>
                <pre tabindex="0" aria-label="Código Python com realce de sintaxe no estilo Colab"><code data-code>${highlightPython(recipe)}</code></pre>
                <p class="sonometer-sim-warning"><strong>Segurança:</strong> ${esc(lesson.caution)}</p>
            </section>
            ${hasWave ? `<section class="sonometer-scope-card">
                <div class="sonometer-scope-heading"><span><i aria-hidden="true"></i> OSCILOSCÓPIO SIMULADO</span><b>PRÉVIA LOCAL · SEM HARDWARE</b></div>
                <svg class="sonometer-scope" viewBox="0 0 640 220" role="img" aria-label="Prévia ilustrativa da forma de onda configurada"><g class="sonometer-grid-lines"><path d="M28 30H612M28 70H612M28 110H612M28 150H612M28 190H612M80 20V200M160 20V200M240 20V200M320 20V200M400 20V200M480 20V200M560 20V200"/></g><path class="sonometer-wave-line" data-wave d="M28 110H612"/>${pulses ? '<line class="sonometer-trigger-line" data-marker x1="150" y1="24" x2="150" y2="198" visibility="hidden"/>' : ''}</svg>
                <div class="sonometer-scope-readouts"><span data-frequency-readout></span><span data-level-readout></span></div>
                <div class="sonometer-simulation-controls">
                    ${pulses ? `<label>Sinal do roteiro<select data-pulse>${pulses.map((pulse, i) => `<option value="${i}">${describePulse(pulse)}</option>`).join('')}</select></label>` : `<label>Frequência ilustrativa<input type="range" data-freq min="20" max="16000" step="1" value="${startFrequency}"><output data-freq-out></output></label>`}
                    <label>Nível ilustrativo<input type="range" data-level min="0.02" max="1" step="0.02" value="0.2"><output data-level-out>0,200 Vpp</output></label>
                </div>
                <p class="sonometer-sim-warning" data-preview-note></p>
            </section>` : ''}
        </div>
        <p class="ds360-source"><strong>Referência:</strong> ${esc(lesson.source)}</p>
        <p class="sonometer-external-sources"><a href="https://www.thinksrs.com/downloads/pdfs/manuals/DS360m.pdf" target="_blank" rel="noreferrer">Manual oficial DS360</a> · <a href="https://webstore.iec.ch/en/publication/5710" target="_blank" rel="noreferrer">Ficha IEC 61672-3</a> · <a href="https://pyvisa.readthedocs.io/en/latest/" target="_blank" rel="noreferrer">Documentação PyVISA</a></p>`;
}

function createWave(path, frequency, amplitudeVpp, cycles, polarity) {
    const center = 110;
    const height = 72 * amplitudeVpp;
    // Long bursts use an envelope instead of aliasing hundreds of cycles.
    if (cycles > 24) {
        path.setAttribute('d', `M28 ${center}H150V${center - height}H540V${center + height}H150V${center}M540 ${center}H612`);
        return;
    }
    const displayedCycles = cycles || 2 + Math.log(frequency / 20) / Math.log(800) * 6;
    const start = cycles ? 150 : 28;
    const width = cycles ? 390 : 584;
    const points = [`M28 ${center}H${start}`];
    for (let i = 1; i <= 240; i++) {
        const t = i / 240;
        const x = start + width * t;
        const y = center - Math.sin(2 * Math.PI * displayedCycles * t) * height * polarity;
        points.push(`L${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    if (cycles) points.push('H612');
    path.setAttribute('d', points.join(' '));
}

if (section && book) {
    section.querySelector('[data-return-library]')?.setAttribute('href', `${routeHref('library')}?from=home`);
    document.querySelectorAll('[data-topic-total]').forEach((el) => { el.textContent = String(lessons.length); });
    const query = new URLSearchParams(location.search);
    const requestedTopic = Number(query.get('topico')) - 1;
    const requestedPage = Number(query.get('pagina'));
    const initialPage = requestedPage || (Number.isInteger(requestedTopic) && requestedTopic >= 0 ? firstLessonPage + requestedTopic * 2 : 1);
    groups.forEach((group, index) => appendPage(renderIndex(group, index), 'sonometer-index-page'));
    lessons.forEach((lesson, index) => {
        appendPage(renderConcept(lesson, index), 'sonometer-concept-page');
        appendPage(renderPractice(lesson, index), 'sonometer-practice-page');
    });
    section.dataset.initialPage = String(Math.max(1, Math.min(totalPages, initialPage)));
    await import('./book_navigation.js');

    let currentBookPage = Number(section.dataset.initialPage) || 1;
    function writePageLocation(page, push = false) {
        const url = new URL(location.href);
        url.searchParams.delete('topico');
        url.searchParams.set('pagina', String(page));
        history[push ? 'pushState' : 'replaceState']({ bookId, page }, '', `${url.pathname}${url.search}${url.hash}`);
    }
    function navigateBookTo(page, push = true) {
        const target = Math.max(1, Math.min(totalPages, Math.trunc(Number(page)) || 1));
        if (push) {
            if (!new URLSearchParams(location.search).has('pagina')) writePageLocation(currentBookPage);
            writePageLocation(target, true);
        }
        window.dispatchEvent(new CustomEvent('edu-book:navigate', { detail: { bookId, page: target, animate: true } }));
    }

    section.addEventListener('click', (event) => {
        const topic = event.target.closest('[data-book-page]');
        if (!topic) return;
        navigateBookTo(Number(topic.dataset.bookPage));
    });
    section.querySelector('[data-open-toc]')?.addEventListener('click', () => navigateBookTo(2));
    window.addEventListener('edu-book:pagechange', (event) => {
        if (event.detail?.bookId !== bookId) return;
        currentBookPage = Number(event.detail.page) || currentBookPage;
        writePageLocation(currentBookPage);
    });
    window.addEventListener('popstate', () => {
        currentBookPage = Math.max(1, Math.min(totalPages, Number(new URLSearchParams(location.search).get('pagina')) || 1));
        window.dispatchEvent(new CustomEvent('edu-book:navigate', { detail: { bookId, page: currentBookPage } }));
    });

    section.querySelectorAll('[data-practice]').forEach((panel) => {
        const practiceIndex = Number(panel.dataset.practice);
        const mode = generatorModes[practiceIndex];
        if (noWaveModes.includes(mode)) return;
        const path = panel.querySelector('[data-wave]');
        const freq = panel.querySelector('[data-freq]');
        const pulse = panel.querySelector('[data-pulse]');
        const level = panel.querySelector('[data-level]');
        const freqOut = panel.querySelector('[data-freq-out]');
        const levelOut = panel.querySelector('[data-level-out]');
        const freqReadout = panel.querySelector('[data-frequency-readout]');
        const levelReadout = panel.querySelector('[data-level-readout]');
        const previewNote = panel.querySelector('[data-preview-note]');
        const marker = panel.querySelector('[data-marker]');

        const update = () => {
            const selectedPulse = pulseOptions[mode]?.[Number(pulse.value)];
            const [f, cycles, polarity] = selectedPulse ?? [Number(freq.value), 0, 1];
            const vpp = Number(level.value);
            const signal = selectedPulse ? describePulse(selectedPulse) : `${fmt(f, 0)} Hz · Senoide`;
            if (freqOut) freqOut.textContent = `${fmt(f, 0)} Hz`;
            levelOut.textContent = `${fmt(vpp, 3)} Vpp`;
            freqReadout.textContent = signal;
            levelReadout.textContent = `${fmt(vpp, 3)} Vpp · simulado`;
            previewNote.textContent = cycles > 24
                ? 'O retângulo marca a envoltória do burst. Veja os ciclos individuais nos eventos mais curtos. A escala horizontal se adapta ao evento.'
                : cycles ? 'A linha tracejada marca o disparo. A escala horizontal se adapta ao evento.'
                    : 'A frequência e a tensão ajustam somente a forma de onda ilustrativa.';
            createWave(path, f, vpp, cycles, polarity);
            marker?.setAttribute('visibility', cycles ? 'visible' : 'hidden');
            path.closest('svg').setAttribute('aria-label', `Prévia didática do sinal configurado: ${signal}. Não há conexão ao hardware.`);
        };
        freq?.addEventListener('input', update);
        level.addEventListener('input', update);
        pulse?.addEventListener('change', update);
        update();
    });
}
