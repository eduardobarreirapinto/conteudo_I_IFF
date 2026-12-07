const section = document.querySelector('.book-section[data-book]');
const bookId = section?.dataset.book ?? 'metrologia';
const { lessons } = bookId === 'python-metrologia'
    ? await import('./python_para_metrologia_content.js')
    : await import('./metrologia_basica_content.js');
const book = section?.querySelector('.book');
document.querySelectorAll('[data-topic-total]').forEach((node) => { node.textContent = String(lessons.length); });

const minimumIndexPages = Math.ceil(lessons.length / 5);
// Um número ímpar de páginas de índice faz o conceito cair à esquerda e a prática à direita.
const indexPageCount = minimumIndexPages % 2 === 0 ? minimumIndexPages + 1 : minimumIndexPages;
const topicsPerIndexPage = Math.floor(lessons.length / indexPageCount);
const extraTopics = lessons.length % indexPageCount;
const topicGroups = Array.from({ length: indexPageCount }, (_, pageIndex) => {
    const count = topicsPerIndexPage + (pageIndex < extraTopics ? 1 : 0);
    const first = pageIndex * topicsPerIndexPage + Math.min(pageIndex, extraTopics);
    return {
        title: `Tópicos ${String(first + 1).padStart(2, '0')}–${String(first + count).padStart(2, '0')}`,
        topics: Array.from({ length: count }, (_, offset) => first + offset)
    };
});
const firstModulePage = topicGroups.length + 2;
const totalBookPages = firstModulePage + lessons.length * 2 - 1;
const svgNS = 'http://www.w3.org/2000/svg';
const format = (value, digits = 2) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: digits }).format(value);
const escapeText = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

if (section && book) {
    const query = new URLSearchParams(location.search);
    const requestedTopic = Number(query.get('topico')) - 1;
    const initialTopicPage = Number.isInteger(requestedTopic) && requestedTopic >= 0
        ? firstModulePage + requestedTopic * 2
        : 1;
    const initialPage = Math.max(1, Math.min(totalBookPages, Number(query.get('pagina')) || initialTopicPage));

    function appendPage(markup, pageClass = '') {
        const paper = document.createElement('div');
        paper.className = 'paper';
        paper.innerHTML = `<div class="front"><div class="front-content estatistica-page ${pageClass}">${markup}</div></div><div class="back"></div>`;
        paper.querySelector('.estatistica-page').tabIndex = -1;
        book.append(paper);
    }

    function pageHeader(kicker, title, lead = '') {
        return `<header class="estatistica-page-head"><span class="estatistica-page-kicker">${kicker}</span><h2>${title}</h2>${lead ? `<p class="estatistica-lead">${lead}</p>` : ''}</header>`;
    }

    function renderIndexPage(group, pageIndex) {
        const items = group.topics.map((lessonIndex) => {
            const lesson = lessons[lessonIndex];
            const targetPage = firstModulePage + lessonIndex * 2;
            return `<button class="estatistica-topic-button" type="button" data-topic-index="${lessonIndex}" data-book-page="${targetPage}" aria-label="Abrir tópico ${lessonIndex + 1}: ${escapeText(lesson.title)}"><span>${String(lessonIndex + 1).padStart(2, '0')}</span><span>${escapeText(lesson.title)}</span></button>`;
        }).join('');
        return `${pageHeader(`ÍNDICE DO LIVRO · PÁGINA ${pageIndex + 1}`, group.title)}<div class="estatistica-toc-grid">${items}</div>`;
    }

    function renderConcept(lesson, index) {
        const number = String(index + 1).padStart(2, '0');
        const pythonRows = lesson.pythonCode ? Math.max(5, Math.min(14, lesson.pythonCode.split('\n').length + 1)) : 0;
        const pythonCell = lesson.pythonCode ? `<section class="python-notebook-cell" data-python-cell>
                <header class="python-notebook-header"><span class="python-notebook-prompt">[ ]</span><div><strong>Notebook Python 3</strong><span>Execução no navegador</span></div><span class="python-notebook-version">Pyodide</span></header>
                <div class="python-notebook-toolbar"><button type="button" data-run-python aria-controls="python-output-${index + 1}"><span aria-hidden="true">▶</span> Executar célula</button><span data-python-status role="status">Pronto para executar</span></div>
                <label class="python-notebook-label" for="python-code-${index + 1}">Código editável</label>
                <textarea id="python-code-${index + 1}" data-python-code rows="${pythonRows}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="Código Python do tópico ${number}">${escapeText(lesson.pythonCode)}</textarea>
                <div class="python-notebook-output"><span>Saída da célula</span><pre id="python-output-${index + 1}" data-python-output aria-live="polite">Clique em Executar célula para rodar este exemplo em Python.</pre></div>
                ${lesson.pythonResult ? `<details class="python-notebook-reference"><summary>Ver saída de referência</summary><pre>${escapeText(lesson.pythonResult)}</pre></details>` : ''}
            </section>` : '';
        return `<div class="estatistica-module-label">MÓDULO ${number} · CONCEITO</div>
            ${pageHeader(`LEITURA ${number} · ${lesson.subtitle}`, lesson.title, lesson.lead)}
            <section class="estatistica-card"><h3>A ideia central</h3><p>${lesson.idea}</p></section>
            <div class="estatistica-formula" role="math"><strong>${lesson.formula}</strong><span>${lesson.formulaNote}</span></div>
            ${pythonCell}
            <section class="estatistica-worked"><h3>Exemplo explicado, passo a passo</h3><ol>${lesson.example.map((step) => `<li>${step}</li>`).join('')}</ol></section>
            <p class="estatistica-note"><strong>Fique atento:</strong> ${lesson.caution}</p>
            ${lesson.references ? `<section class="estatistica-card metrologia-reference-card"><h3>Documentos consultados</h3><ul>${lesson.references.map((name) => `<li><code>${escapeText(name)}</code></li>`).join('')}</ul></section>` : ''}`;
    }

    function renderConceptGallery(lesson, index) {
        const cards = (lesson.concepts || []).map((concept, conceptIndex) => `
            <button class="metrologia-concept-card${conceptIndex === 0 ? ' is-selected' : ''}" type="button"
                data-concept-card data-concept-title="${escapeText(concept.title)}"
                data-concept-detail="${escapeText(concept.detail)}" aria-pressed="${conceptIndex === 0}"
                aria-controls="metrologia-concept-detail-${index}">
                <span class="metrologia-concept-card-title">${escapeText(concept.title)}</span>
                <span class="metrologia-concept-card-summary">${escapeText(concept.summary)}</span>
            </button>`).join('');
        const first = lesson.concepts?.[0] || { title: '', detail: '' };
        return `<div class="estatistica-module-label">MÓDULO ${String(index + 1).padStart(2, '0')} · CONCEITOS EM CONTEXTO</div>
            <div class="estatistica-lab-title"><h2>${escapeText(lesson.labTitle)}</h2><span class="estatistica-lab-badge">EXPLORE</span></div>
            <p class="estatistica-page-lead">${escapeText(lesson.labIntro)}</p>
            <section class="metrologia-concept-gallery" data-concept-gallery aria-label="Conceitos relacionados">
                <div class="metrologia-concept-grid" role="group" aria-label="Selecione um conceito">${cards}</div>
                <article class="metrologia-concept-detail" id="metrologia-concept-detail-${index}" aria-live="polite">
                    <span class="estatistica-overline">EM FOCO</span>
                    <h3 data-concept-detail-title>${escapeText(first.title)}</h3>
                    <p data-concept-detail-text>${escapeText(first.detail)}</p>
                </article>
            </section>
            <p class="estatistica-note"><strong>Conexão entre conceitos:</strong> ${escapeText(lesson.labMeaning)}</p>
            <details class="estatistica-lab-question"><summary>${escapeText(lesson.challenge)}</summary><p>${escapeText(lesson.answer)}</p></details>`;
    }

    function setupConceptGallery(gallery) {
        const detailTitle = gallery.querySelector('[data-concept-detail-title]');
        const detailText = gallery.querySelector('[data-concept-detail-text]');
        gallery.querySelectorAll('[data-concept-card]').forEach((button) => {
            button.addEventListener('click', () => {
                gallery.querySelectorAll('[data-concept-card]').forEach((card) => {
                    const selected = card === button;
                    card.classList.toggle('is-selected', selected);
                    card.setAttribute('aria-pressed', String(selected));
                });
                detailTitle.textContent = button.dataset.conceptTitle || '';
                detailText.textContent = button.dataset.conceptDetail || '';
            });
        });
    }

    function renderLab(lesson, index) {
        if (lesson.visual === 'concepts') return renderConceptGallery(lesson, index);
        const number = String(index + 1).padStart(2, '0');
        const slider = lesson.slider;
        const sliderId = `metrologia-slider-${index + 1}`;
        const showAnimation = !['rangeFilter', 'expiry'].includes(lesson.visual);
        const actions = `${showAnimation ? '<button type="button" data-animate aria-pressed="false">Animar variação</button>' : ''}<button type="button" data-reset>Restaurar</button>`;
        const legend = lesson.visual === 'expiry'
            ? '<span class="estatistica-legend-item"><i class="estatistica-legend-dot estatistica-legend-dot--coral"></i>vencido</span><span class="estatistica-legend-item"><i class="estatistica-legend-dot estatistica-legend-dot--violet"></i>dentro do aviso</span><span class="estatistica-legend-item"><i class="estatistica-legend-dot"></i>além do horizonte</span>'
            : lesson.visual === 'rangeFilter'
                ? '<span class="estatistica-legend-item"><i class="estatistica-legend-dot"></i>dentro do filtro</span><span class="estatistica-legend-item"><i class="estatistica-legend-dot estatistica-legend-dot--coral"></i>fora do filtro</span><span class="estatistica-legend-item"><i class="estatistica-legend-dot estatistica-legend-dot--violet"></i>limites</span>'
                : '<span class="estatistica-legend-item"><i class="estatistica-legend-dot"></i>dados ou referência</span><span class="estatistica-legend-item"><i class="estatistica-legend-dot estatistica-legend-dot--violet"></i>modelo ou limite</span><span class="estatistica-legend-item"><i class="estatistica-legend-dot estatistica-legend-dot--coral"></i>valor explorado</span>';
        return `<div class="estatistica-module-label">MÓDULO ${number} · LABORATÓRIO METROLÓGICO</div>
            <div class="estatistica-lab-title"><h2>${lesson.labTitle}</h2><span class="estatistica-lab-badge">INTERATIVO</span></div>
            <p class="estatistica-page-lead">${lesson.labIntro}</p>
            <div class="estatistica-plot-card metrologia-plot-card"><svg class="estatistica-plot metrologia-plot" viewBox="0 0 640 330" role="img" aria-label="Visualização interativa: ${escapeText(lesson.labTitle)}" aria-describedby="metrologia-caption-${index} metrologia-meaning-${index}"></svg>
                <div class="estatistica-chart-legend">${legend}</div>
            </div>
            <div class="estatistica-controls metrologia-controls" data-lesson-index="${index}">
                <div class="estatistica-control-line"><label for="${sliderId}">${slider.label}</label><input id="${sliderId}" type="range" min="${slider.min}" max="${slider.max}" step="${slider.step}" value="${slider.value}" data-slider aria-describedby="${sliderId}-value"><output id="${sliderId}-value" for="${sliderId}" data-slider-value></output></div>
                <div class="estatistica-control-actions">${actions}</div>
                <div class="estatistica-readout metrologia-readout" data-readout aria-live="off"></div>
                <span class="metrologia-sr-only" data-readout-status role="status" aria-live="polite"></span>
            </div>
            <section class="estatistica-table-card metrologia-table-card" aria-label="Tabela de dados metrológicos">
                <div class="estatistica-table-heading"><div><span class="estatistica-overline">CADERNO DE DADOS</span><h3>${lesson.title}</h3></div><button type="button" data-sort aria-pressed="false">Ordenar leituras</button></div>
                <div class="estatistica-table-tabs" role="tablist" aria-label="Visualização dos dados"><button type="button" role="tab" aria-selected="true" data-table-mode="raw">Leituras</button><button type="button" role="tab" aria-selected="false" data-table-mode="summary">Resumo</button><button type="button" role="tab" aria-selected="false" data-table-mode="record">Registro</button></div>
                <div class="estatistica-table-scroll"><table><caption id="metrologia-caption-${index}" data-table-caption>Série ilustrativa</caption><thead data-table-head></thead><tbody data-table-body></tbody></table></div>
            </section>
            <p class="estatistica-note" id="metrologia-meaning-${index}" data-lab-meaning><strong>O que observar:</strong> ${lesson.labMeaning}</p>
            <details class="estatistica-lab-question"><summary>${lesson.challenge}</summary><p>${lesson.answer}</p></details>`;
    }

    topicGroups.forEach((group, index) => appendPage(renderIndexPage(group, index), 'estatistica-index-page'));
    lessons.forEach((lesson, index) => {
        appendPage(renderConcept(lesson, index), 'estatistica-lesson-page estatistica-content-page');
        appendPage(renderLab(lesson, index), 'estatistica-lesson-page estatistica-lab-page');
    });
    section.querySelectorAll('[data-concept-gallery]').forEach(setupConceptGallery);
    section.dataset.initialPage = String(initialPage);

    // A importação da navegação é independente dos laboratórios visuais.
    await import('./book_navigation.js');

    if (bookId === 'python-metrologia') {
        const { attachPythonNotebook } = await import('./python_notebook.js');
        attachPythonNotebook(section);
    }

    const node = (name, attributes = {}, text = '') => {
        const item = document.createElementNS(svgNS, name);
        Object.entries(attributes).forEach(([key, value]) => item.setAttribute(key, String(value)));
        if (text) item.textContent = text;
        return item;
    };
    const mean = (values) => values.reduce((sum, value) => sum + value, 0) / (values.length || 1);
    const sampleSd = (values) => values.length > 1
        ? Math.sqrt(values.reduce((sum, value) => sum + (value - mean(values)) ** 2, 0) / (values.length - 1))
        : 0;
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

    function drawAxes(svg, xLabel, yLabel = '') {
        const plot = { left: 58, top: 24, width: 536, height: 226 };
        for (let tick = 0; tick <= 4; tick += 1) {
            const y = plot.top + plot.height * tick / 4;
            svg.append(node('line', { x1: plot.left, x2: plot.left + plot.width, y1: y, y2: y, class: 'metrologia-grid-line' }));
        }
        svg.append(node('line', { x1: plot.left, x2: plot.left + plot.width, y1: plot.top + plot.height, y2: plot.top + plot.height, class: 'metrologia-axis-line' }));
        svg.append(node('text', { x: plot.left + plot.width / 2, y: 305, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, xLabel));
        if (yLabel) svg.append(node('text', { x: 17, y: 140, class: 'metrologia-axis-title', 'text-anchor': 'middle', transform: 'rotate(-90 17 140)' }, yLabel));
        return plot;
    }

    function drawSequence(svg, lesson, value) {
        const isStructure = lesson.visual === 'structure';
        const traceNames = ['Realização da unidade', 'Padrão nacional', 'Padrão de referência', 'Padrão de trabalho', 'Instrumento em uso'];
        const structureNames = lesson.title.includes('brasileiro')
            ? ['Sinmetro', 'Conmetro', 'Inmetro', 'Laboratórios e serviços']
            : lesson.title.includes('Sistema Internacional')
                ? ['Hz = s⁻¹', 'N = kg·m·s⁻²', 'Pa = N·m⁻²', 'J = N·m']
                : ['CGPM', 'CIPM e BIPM', 'Institutos nacionais', 'Comparações e KCDB'];
        const names = isStructure ? structureNames : lesson.visual === 'traceability' ? traceNames : lesson.stages ? lesson.stages :
            lesson.title.includes('global') ? ['Referência comum', 'Padrão', 'Comparação', 'Resultado equivalente', 'Confiança'] :
            lesson.title.includes('calibração, verificação') ? ['Caracterizar', 'Comparar', 'Decidir', 'Ajustar, se necessário', 'Confirmar'] :
            lesson.title.includes('conceito') ? ['Mensurando', 'Indicação', 'Correção', 'Modelo', 'Resultado'] :
            lesson.title.includes('VIM') ? ['Mensurando', 'Calibração', 'Erro', 'Incerteza', 'Resultado'] :
            lesson.title.includes('Próximos') ? ['Pergunta', 'Método', 'Dados', 'Incerteza', 'Comunicação'] :
            ['Definir a pergunta', 'Escolher o método', 'Obter dados', 'Avaliar evidências', 'Comunicar resultado'];
        const count = isStructure ? 4 : lesson.stages?.length ?? 5;
        const selected = clamp(Math.round(value) - 1, 0, count - 1);
        const boxWidth = isStructure ? 420 : 420;
        const boxHeight = 36;
        const x = isStructure ? 110 : 110;
        const y0 = 42;
        names.slice(0, count).forEach((name, index) => {
            const y = y0 + index * 48;
            if (index < count - 1) svg.append(node('line', { x1: x + boxWidth / 2, x2: x + boxWidth / 2, y1: y + boxHeight, y2: y + 48, class: 'metrologia-connector' }));
            svg.append(node('rect', { x, y, width: boxWidth, height: boxHeight, rx: 12, class: `metrologia-stage${index === selected ? ' is-active' : ''}` }));
            svg.append(node('text', { x: x + boxWidth / 2, y: y + 23, class: 'metrologia-stage-label', 'text-anchor': 'middle' }, name));
        });
        svg.append(node('text', { x: 320, y: 300, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `Etapa ${selected + 1} de ${count}: ${names[selected]}`));
    }

    function drawUnits(svg, value) {
        const mm = Number(value);
        const rows = [
            { label: `${format(mm, 2)} mm`, proportion: mm / 100, hint: `${format(mm / 1000, 5)} m` },
            { label: `${format(mm / 1000, 5)} m`, proportion: mm / 100, hint: 'comprimento equivalente' },
            { label: `${format(mm * 1000, 1)} µm`, proportion: mm / 100, hint: 'mesma grandeza, nova escala' }
        ];
        rows.forEach((row, index) => {
            const y = 66 + index * 72;
            svg.append(node('text', { x: 64, y: y + 4, class: 'metrologia-visual-label' }, row.label));
            svg.append(node('rect', { x: 235, y: y - 14, width: 320, height: 20, rx: 10, class: 'metrologia-track' }));
            svg.append(node('rect', { x: 235, y: y - 14, width: clamp(row.proportion, 0.02, 1) * 320, height: 20, rx: 10, class: index === 1 ? 'metrologia-bar metrologia-bar--violet' : 'metrologia-bar' }));
            svg.append(node('text', { x: 235, y: y + 24, class: 'metrologia-axis-title' }, row.hint));
        });
        svg.append(node('text', { x: 320, y: 295, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, 'O comprimento físico é o mesmo nas três unidades.'));
    }

    function drawMeter(svg, value, lesson) {
        const min = Number(lesson.slider.min);
        const max = Number(lesson.slider.max);
        const y = 155;
        svg.append(node('line', { x1: 90, x2: 550, y1: y, y2: y, class: 'metrologia-ruler' }));
        for (let index = 0; index <= 10; index += 1) {
            const x = 90 + index * 46;
            svg.append(node('line', { x1: x, x2: x, y1: y - (index % 2 ? 9 : 17), y2: y + 16, class: 'metrologia-tick' }));
            svg.append(node('text', { x, y: y + 40, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, format(min + (max - min) * index / 10, 2)));
        }
        const x = 90 + (Number(value) - min) / (max - min || 1) * 460;
        svg.append(node('line', { x1: x, x2: x, y1: y - 70, y2: y + 8, class: 'metrologia-marker' }));
        svg.append(node('circle', { cx: x, cy: y, r: 10, class: 'metrologia-marker-dot' }));
        svg.append(node('text', { x, y: 66, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `Indicação explorada: ${format(Number(value), 2)} ${lesson.unit || ''}`));
        svg.append(node('text', { x: 320, y: 260, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, 'Cada divisão do visor representa um passo de indicação.'));
    }

    function drawDistribution(svg, lesson, value) {
        const data = [...lesson.data];
        if (lesson.title.includes('Tipo B')) {
            const halfWidth = Number(value);
            svg.append(node('line', { x1: 95, x2: 545, y1: 210, y2: 210, class: 'metrologia-axis-line' }));
            svg.append(node('rect', { x: 170, y: 91, width: 300, height: 119, rx: 7, class: 'metrologia-uniform-shape' }));
            svg.append(node('line', { x1: 170, x2: 170, y1: 82, y2: 219, class: 'metrologia-marker' }));
            svg.append(node('line', { x1: 470, x2: 470, y1: 82, y2: 219, class: 'metrologia-marker' }));
            svg.append(node('text', { x: 320, y: 64, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `distribuição retangular: faixa ±${format(halfWidth, 2)}`));
            svg.append(node('text', { x: 320, y: 263, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, `u = a/√3 = ${format(halfWidth / Math.sqrt(3), 4)} ${lesson.unit}`));
            return;
        }
        const meanValue = mean(data);
        let values = data;
        let highlighted = null;
        if (lesson.title.includes('Valores atípicos') || lesson.title.includes('Valide entradas')) { values[values.length - 1] = Number(value); highlighted = values.length - 1; }
        else if (lesson.title.includes('Tipo A')) {
            const count = Math.round(value);
            values = Array.from({ length: count }, (_, index) => meanValue + (data[index % data.length] - meanValue));
        }
        else if (lesson.title.includes('Tipo B')) { highlighted = null; }
        else values = data.map((item) => meanValue + (item - meanValue) * Number(value));
        const low = Math.min(...values, meanValue) - 0.08 * (Math.max(...values) - Math.min(...values) || 1);
        const high = Math.max(...values, meanValue) + 0.08 * (Math.max(...values) - Math.min(...values) || 1);
        const x = (item) => 78 + (item - low) / (high - low || 1) * 490;
        const baseY = 212;
        svg.append(node('line', { x1: 76, x2: 568, y1: baseY, y2: baseY, class: 'metrologia-axis-line' }));
        const stacks = new Map();
        values.forEach((item, index) => {
            const rounded = Math.round(item / ((high - low) / 16 || 1));
            const stack = stacks.get(rounded) || 0;
            stacks.set(rounded, stack + 1);
            const circle = node('circle', { cx: x(item), cy: baseY - 15 - stack * 25, r: 8, class: index === highlighted ? 'metrologia-point metrologia-point--coral' : 'metrologia-point' });
            circle.append(node('title', {}, `${format(item, 3)} ${lesson.unit}`));
            svg.append(circle);
        });
        const center = x(mean(values));
        svg.append(node('line', { x1: center, x2: center, y1: 58, y2: baseY + 2, class: 'metrologia-mean-line' }));
        svg.append(node('text', { x: center, y: 45, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `média ${format(mean(values), 3)} ${lesson.unit}`));
        svg.append(node('text', { x: 320, y: 272, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, `n = ${values.length}  ·  s = ${format(sampleSd(values), 4)} ${lesson.unit}`));
    }

    function drawBudget(svg, value, lesson) {
        const title = lesson.title;
        const components = bookId === 'python-metrologia'
            ? (title.toLowerCase().includes('combine')
                ? [Number(value), ...lesson.data.slice(1)]
                : [lesson.data[0], Number(value), ...lesson.data.slice(2)])
            : title.includes('Combinação')
                ? [Number(value), 0.4, 0.2, 0.15]
                : [0.08, Number(value), 0.05, 0.1];
        const labels = bookId === 'python-metrologia'
            ? ['Repetibilidade', 'Certificado', 'Resolução', 'Ambiente']
            : ['Repetição', 'Calibração', 'Resolução', 'Ambiente'];
        const max = Math.max(...components) * 1.2;
        const left = 185;
        components.forEach((item, index) => {
            const y = 48 + index * 52;
            svg.append(node('text', { x: 55, y: y + 15, class: 'metrologia-visual-label' }, labels[index]));
            svg.append(node('rect', { x: left, y, width: 350, height: 22, rx: 9, class: 'metrologia-track' }));
            svg.append(node('rect', { x: left, y, width: item / max * 350, height: 22, rx: 9, class: index === 1 ? 'metrologia-bar metrologia-bar--violet' : 'metrologia-bar' }));
            svg.append(node('text', { x: left + 360, y: y + 16, class: 'metrologia-axis-title' }, format(item, 3)));
        });
        const combined = Math.sqrt(components.reduce((sum, item) => sum + item ** 2, 0));
        svg.append(node('text', { x: 320, y: 280, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `Combinação ilustrativa em quadratura: ${format(combined, 4)} ${lesson.unit}`));
    }

    function drawNormal(svg, value, lesson) {
        const meanX = 320;
        const sigma = 75;
        const k = Number(value);
        const yBase = 236;
        const points = [];
        for (let px = 70; px <= 570; px += 4) {
            const z = (px - meanX) / sigma;
            const py = yBase - 156 * Math.exp(-0.5 * z * z);
            points.push(`${px},${py}`);
        }
        const start = meanX - k * sigma;
        const end = meanX + k * sigma;
        const selected = points.filter((_, index) => 70 + index * 4 >= start && 70 + index * 4 <= end);
        const fillPath = `M ${start} ${yBase} L ${selected.join(' L ')} L ${end} ${yBase} Z`;
        svg.append(node('path', { d: fillPath, class: 'metrologia-normal-fill' }));
        svg.append(node('polyline', { points: points.join(' '), class: 'metrologia-curve' }));
        svg.append(node('line', { x1: meanX, x2: meanX, y1: yBase - 165, y2: yBase, class: 'metrologia-mean-line' }));
        svg.append(node('line', { x1: start, x2: start, y1: yBase - 12, y2: yBase + 4, class: 'metrologia-marker' }));
        svg.append(node('line', { x1: end, x2: end, y1: yBase - 12, y2: yBase + 4, class: 'metrologia-marker' }));
        svg.append(node('text', { x: 320, y: 282, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `Intervalo ilustrado: média ± ${format(k, 1)} uᴄ`));
        svg.append(node('text', { x: 320, y: 45, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, lesson.title.includes('Relate') ? `Resultado: (20,17 ± ${format(Number(value), 2)}) ${lesson.unit}` : `O fator k amplia a faixa reportada.`));
    }

    function drawTolerance(svg, value) {
        const min = 9.85;
        const max = 10.15;
        const scale = (item) => 70 + (item - min) / (max - min) * 500;
        const y = 160;
        svg.append(node('rect', { x: scale(9.85), y: y - 23, width: scale(9.90) - scale(9.85), height: 46, rx: 8, class: 'metrologia-reject-zone' }));
        svg.append(node('rect', { x: scale(9.90), y: y - 23, width: scale(10.10) - scale(9.90), height: 46, rx: 8, class: 'metrologia-tolerance-zone' }));
        svg.append(node('rect', { x: scale(10.10), y: y - 23, width: scale(10.15) - scale(10.10), height: 46, rx: 8, class: 'metrologia-reject-zone' }));
        svg.append(node('rect', { x: scale(9.92), y: y - 14, width: scale(10.08) - scale(9.92), height: 28, rx: 7, class: 'metrologia-accept-zone' }));
        const x = scale(Number(value));
        svg.append(node('line', { x1: x, x2: x, y1: y - 65, y2: y + 36, class: 'metrologia-marker' }));
        svg.append(node('circle', { cx: x, cy: y, r: 9, class: 'metrologia-marker-dot' }));
        [[9.85, '9,85'], [9.90, '9,90'], [9.92, '9,92'], [10.08, '10,08'], [10.10, '10,10'], [10.15, '10,15']].forEach(([tick, label]) => {
            svg.append(node('line', { x1: scale(tick), x2: scale(tick), y1: y + 38, y2: y + 47, class: 'metrologia-tick' }));
            svg.append(node('text', { x: scale(tick), y: y + 66, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, label));
        });
        const accepted = Number(value) >= 9.92 && Number(value) <= 10.08;
        svg.append(node('text', { x: 320, y: 65, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `${format(Number(value), 2)} mm · ${accepted ? 'na faixa de aceitação desta regra' : 'fora da faixa de aceitação desta regra'}`));
    }

    function drawCalibration(svg, value) {
        const plot = drawAxes(svg, 'temperatura de referência (°C)', 'indicação do sensor (°C)');
        const x = (v) => plot.left + v / 20 * plot.width;
        const y = (v) => plot.top + plot.height - v / 21 * plot.height;
        svg.append(node('line', { x1: x(0), y1: y(0), x2: x(20), y2: y(20), class: 'metrologia-reference-line' }));
        svg.append(node('polyline', { points: [[0, 0.1], [10, 10.2], [20, 20.2]].map(([a, b]) => `${x(a)},${y(b)}`).join(' '), class: 'metrologia-curve' }));
        [[0, 0.1], [10, 10.2], [20, 20.2]].forEach(([a, b]) => svg.append(node('circle', { cx: x(a), cy: y(b), r: 7, class: 'metrologia-point' })));
        const ref = Number(value);
        const indication = ref + (ref <= 10 ? 0.1 + ref * 0.01 : 0.2);
        svg.append(node('line', { x1: x(ref), x2: x(ref), y1: y(indication), y2: y(ref), class: 'metrologia-marker' }));
        svg.append(node('circle', { cx: x(ref), cy: y(indication), r: 9, class: 'metrologia-marker-dot' }));
        svg.append(node('text', { x: 320, y: 285, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `Erro ≈ +${format(indication - ref, 2)} °C  ·  correção ≈ −${format(indication - ref, 2)} °C`));
    }

    function drawTrend(svg, value, lesson) {
        const source = lesson.data?.length ? lesson.data : [22.1, 22.3, 22.0, 22.4, 22.6];
        const sliderLabel = lesson.slider?.label || '';
        const count = sliderLabel.includes('Número de observações') ? clamp(Math.round(Number(value)), 2, source.length) : source.length;
        const displayed = source.slice(0, count);
        const center = mean(displayed);
        const scalesVariation = sliderLabel.includes('Ampliação da variação') || sliderLabel.includes('Intensidade da tendência') || sliderLabel.includes('Escala vertical') || sliderLabel.includes('Escala de variação');
        const values = displayed.map((item) => scalesVariation ? center + (item - center) * Number(value) : item);
        const plot = drawAxes(svg, 'observação', lesson.unit ? `leitura (${lesson.unit})` : 'valor');
        const min = Math.min(...values) - 0.15;
        const max = Math.max(...values) + 0.15;
        const x = (i) => plot.left + i / (values.length - 1) * plot.width;
        const y = (v) => plot.top + plot.height - (v - min) / (max - min) * plot.height;
        svg.append(node('polyline', { points: values.map((v, i) => `${x(i)},${y(v)}`).join(' '), class: 'metrologia-curve' }));
        values.forEach((v, i) => svg.append(node('circle', { cx: x(i), cy: y(v), r: 7, class: 'metrologia-point' })));
        const caption = scalesVariation
            ? `Ampliação da dispersão: ${format(Number(value), 1)}× · ${lesson.unit || 'unidade ilustrativa'}`
            : `${values.length} observações · ${lesson.unit || 'valores ilustrativos'}`;
        svg.append(node('text', { x: 320, y: 282, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, caption));
    }

    function drawExpiry(svg, lesson, value) {
        const values = lesson.data || [];
        const min = Math.min(-15, ...values);
        const max = Math.max(90, ...values);
        const x = (days) => 145 + (days - min) / (max - min) * 405;
        const axisY = 242;
        svg.append(node('line', { x1: 145, x2: 550, y1: axisY, y2: axisY, class: 'metrologia-axis-line' }));
        const zeroX = x(0);
        svg.append(node('line', { x1: zeroX, x2: zeroX, y1: 72, y2: axisY + 4, class: 'metrologia-reference-line' }));
        const warningX = x(Number(value));
        svg.append(node('line', { x1: warningX, x2: warningX, y1: 82, y2: axisY + 5, class: 'metrologia-uncertainty' }));
        const names = ['T-17', 'M-02', 'P-03', 'M-08', 'S-04'];
        values.forEach((days, index) => {
            const y = 98 + index * 31;
            const klass = days < 0 ? 'metrologia-point metrologia-point--coral' : days <= Number(value) ? 'metrologia-point metrologia-point--violet' : 'metrologia-point';
            svg.append(node('text', { x: 128, y: y + 4, class: 'metrologia-axis-title', 'text-anchor': 'end' }, names[index] || `Item ${index + 1}`));
            svg.append(node('circle', { cx: x(days), cy: y, r: 8, class: klass }));
            svg.append(node('text', { x: 605, y: y + 4, class: 'metrologia-axis-title', 'text-anchor': 'end' }, `${days} d`));
        });
        svg.append(node('text', { x: warningX, y: 63, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `aviso: ${format(Number(value), 0)} dias`));
        svg.append(node('text', { x: zeroX, y: 282, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, 'validade'));
        svg.append(node('text', { x: 320, y: 307, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, '● vencido  ·  ● aviso  ·  ● além do horizonte'));
    }

    function drawRangeFilter(svg, lesson, value) {
        const data = lesson.data || [];
        const center = 10;
        const halfWidth = Number(value);
        const lower = center - halfWidth;
        const upper = center + halfWidth;
        const axisMin = 9.85;
        const axisMax = 10.15;
        const x = (item) => 88 + (item - axisMin) / (axisMax - axisMin) * 470;
        const yStart = 85;
        const rowGap = 36;
        svg.append(node('rect', { x: x(lower), y: 67, width: x(upper) - x(lower), height: data.length * rowGap + 24, rx: 9, class: 'metrologia-accept-zone' }));
        svg.append(node('line', { x1: x(lower), x2: x(lower), y1: 61, y2: 265, class: 'metrologia-marker' }));
        svg.append(node('line', { x1: x(upper), x2: x(upper), y1: 61, y2: 265, class: 'metrologia-marker' }));
        data.forEach((item, index) => {
            const y = yStart + index * rowGap;
            const selected = item >= lower && item <= upper;
            svg.append(node('text', { x: 72, y: y + 4, class: 'metrologia-axis-title', 'text-anchor': 'end' }, `A${index + 1}`));
            const point = node('circle', { cx: x(item), cy: y, r: 8, class: selected ? 'metrologia-point' : 'metrologia-point metrologia-point--coral' });
            point.append(node('title', {}, `${format(item, 3)} ${lesson.unit} · ${selected ? 'dentro' : 'fora'} do intervalo`));
            svg.append(point);
            svg.append(node('text', { x: 570, y: y + 4, class: 'metrologia-axis-title' }, `${format(item, 3)} ${lesson.unit}`));
        });
        svg.append(node('text', { x: (x(lower) + x(upper)) / 2, y: 292, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `filtro inclusivo: ${format(lower, 2)} a ${format(upper, 2)} ${lesson.unit}`));
    }

    function drawChecklist(svg, value) {
        const items = ['Método e revisão identificados', 'Instrumento e padrão adequados', 'Condições ambientais registradas', 'Dados brutos preservados', 'Cálculos conferidos', 'Relatório revisado'];
        items.forEach((text, index) => {
            const y = 40 + index * 39;
            const checked = index < Math.round(value);
            svg.append(node('rect', { x: 70, y, width: 500, height: 30, rx: 9, class: `metrologia-check-row${checked ? ' is-checked' : ''}` }));
            svg.append(node('circle', { cx: 91, cy: y + 15, r: 8, class: checked ? 'metrologia-check is-checked' : 'metrologia-check' }));
            svg.append(node('text', { x: 113, y: y + 20, class: 'metrologia-stage-label' }, text));
        });
        svg.append(node('text', { x: 320, y: 295, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `${Math.round(value)} de ${items.length} controles documentados`));
    }

    function drawCertificate(svg, value, lesson) {
        const center = 320;
        const uncertainty = bookId === 'python-metrologia' ? Number(value) * 0.12 : Number(value);
        const range = clamp(uncertainty * 270, 18, 150);
        svg.append(node('line', { x1: 105, x2: 535, y1: 160, y2: 160, class: 'metrologia-axis-line' }));
        svg.append(node('line', { x1: center - range, x2: center + range, y1: 160, y2: 160, class: 'metrologia-uncertainty' }));
        svg.append(node('line', { x1: center - range, x2: center - range, y1: 140, y2: 180, class: 'metrologia-marker' }));
        svg.append(node('line', { x1: center + range, x2: center + range, y1: 140, y2: 180, class: 'metrologia-marker' }));
        svg.append(node('circle', { cx: center, cy: 160, r: 9, class: 'metrologia-marker-dot' }));
        svg.append(node('text', { x: center, y: 106, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `(20,17 ± ${format(uncertainty, 2)}) ${lesson.unit}`));
        svg.append(node('text', { x: center, y: 228, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, 'valor relatado ± incerteza expandida'));
        svg.append(node('text', { x: center, y: 270, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, 'Declare k, método, unidade e condições.'));
    }

    function drawMean(svg, value) {
        const names = ['Aritmética', 'Ponderada', 'Geométrica', 'Harmônica'];
        const results = [14 / 3, 4.5, 4, 24 / 7];
        const active = clamp(Math.round(Number(value)) - 1, 0, 3);
        const maxHeight = 150;
        results.forEach((result, index) => {
            const x = 102 + index * 118;
            const height = result / 5 * maxHeight;
            svg.append(node('rect', { x, y: 225 - height, width: 66, height, rx: 8, class: `metrologia-mean-bar${index === active ? ' is-active' : ''}` }));
            svg.append(node('text', { x: x + 33, y: 215 - height, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, format(result, 3)));
            svg.append(node('text', { x: x + 33, y: 248, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, names[index]));
        });
        svg.append(node('text', { x: 320, y: 290, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `Fatores explorados: 2, 4 e 8 · ${names[active]}`));
    }

    function drawCompareSpread(svg, lesson, value) {
        const data = [...lesson.data];
        const center = mean(data);
        const factor = Number(value);
        const second = data.map((item) => center + (item - center) * factor);
        const spread = Math.max(...data.map((item) => Math.abs(item - center)), 0.001) * 4.4;
        const x = (item) => 82 + (item - (center - spread)) / (2 * spread) * 476;
        const rows = [{ label: 'Série A', values: data, y: 106 }, { label: 'Série B', values: second, y: 202 }];
        rows.forEach(({ label, values, y }) => {
            svg.append(node('line', { x1: 82, x2: 558, y1: y, y2: y, class: 'metrologia-axis-line' }));
            values.forEach((item) => svg.append(node('circle', { cx: x(item), cy: y, r: 8, class: 'metrologia-point' })));
            svg.append(node('text', { x: 70, y: y - 22, class: 'metrologia-visual-caption', 'text-anchor': 'end' }, label));
            svg.append(node('text', { x: 565, y: y + 4, class: 'metrologia-axis-title' }, `s = ${format(sampleSd(values), 4)} mm`));
        });
        svg.append(node('text', { x: 320, y: 278, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `mesmo centro: ${format(center, 3)} mm · sᵦ/sₐ = ${format(factor, 1)}`));
    }

    function drawCorrection(svg, value) {
        const min = 99.5;
        const max = 100.5;
        const x = (item) => 82 + (item - min) / (max - min) * 476;
        const y = 164;
        svg.append(node('rect', { x: x(99.5), y: y - 20, width: x(100) - x(99.5), height: 40, rx: 8, class: 'metrologia-tolerance-zone' }));
        svg.append(node('rect', { x: x(100), y: y - 20, width: x(100.5) - x(100), height: 40, rx: 8, class: 'metrologia-accept-zone' }));
        svg.append(node('line', { x1: 82, x2: 558, y1: y, y2: y, class: 'metrologia-axis-line' }));
        [99.5, 99.75, 100, 100.25, 100.5].forEach((tick) => {
            svg.append(node('line', { x1: x(tick), x2: x(tick), y1: y + 28, y2: y + 38, class: 'metrologia-tick' }));
            svg.append(node('text', { x: x(tick), y: y + 59, class: 'metrologia-axis-title', 'text-anchor': 'middle' }, format(tick, 2)));
        });
        const marker = x(Number(value));
        svg.append(node('line', { x1: x(100), x2: marker, y1: 83, y2: 83, class: 'metrologia-uncertainty' }));
        svg.append(node('line', { x1: marker, x2: marker, y1: 91, y2: y + 4, class: 'metrologia-marker' }));
        svg.append(node('circle', { cx: marker, cy: y, r: 9, class: 'metrologia-marker-dot' }));
        svg.append(node('text', { x: 320, y: 54, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `referência: 100,00 kPa · indicação: ${format(Number(value), 2)} kPa`));
        svg.append(node('text', { x: 320, y: 273, class: 'metrologia-visual-caption', 'text-anchor': 'middle' }, `erro ${format(Number(value) - 100, 2)} kPa · correção ${format(100 - Number(value), 2)} kPa`));
    }

    function drawChart(svg, lesson, value) {
        svg.replaceChildren();
        if (lesson.visual === 'sequence' || lesson.visual === 'structure' || lesson.visual === 'traceability') drawSequence(svg, lesson, value);
        else if (lesson.visual === 'mean') drawMean(svg, value);
        else if (lesson.visual === 'compareSpread') drawCompareSpread(svg, lesson, value);
        else if (lesson.visual === 'units') drawUnits(svg, value);
        else if (lesson.visual === 'meter') drawMeter(svg, value, lesson);
        else if (lesson.visual === 'distribution') drawDistribution(svg, lesson, value);
        else if (lesson.visual === 'budget') drawBudget(svg, value, lesson);
        else if (lesson.visual === 'normal') drawNormal(svg, value, lesson);
        else if (lesson.visual === 'tolerance') drawTolerance(svg, value);
        else if (lesson.visual === 'calibration') drawCalibration(svg, value);
        else if (lesson.visual === 'trend') drawTrend(svg, value, lesson);
        else if (lesson.visual === 'checklist') drawChecklist(svg, value);
        else if (lesson.visual === 'certificate') drawCertificate(svg, value, lesson);
        else if (lesson.visual === 'correction') drawCorrection(svg, value);
        else if (lesson.visual === 'expiry') drawExpiry(svg, lesson, value);
        else if (lesson.visual === 'rangeFilter') drawRangeFilter(svg, lesson, value);
    }

    function readoutFor(lesson, value) {
        const number = Number(value);
        if (lesson.visual === 'expiry') {
            const expired = lesson.data.filter((days) => days < 0).length;
            const soon = lesson.data.filter((days) => days >= 0 && days <= number).length;
            const later = lesson.data.length - expired - soon;
            return `Com aviso de ${format(number, 0)} dias: ${expired} vencido(s), ${soon} próximo(s) e ${later} fora do horizonte. Verifique os documentos originais.`;
        }
        if (lesson.visual === 'rangeFilter') {
            const lower = 10 - number;
            const upper = 10 + number;
            const selected = lesson.data.filter((item) => item >= lower && item <= upper).length;
            return `${selected} de ${lesson.data.length} leituras ficam entre ${format(lower, 2)} e ${format(upper, 2)} ${lesson.unit}. O filtro seleciona linhas; não avalia conformidade.`;
        }
        if (bookId === 'python-metrologia' && lesson.visual === 'budget') {
            const components = lesson.title.toLowerCase().includes('combine')
                ? [number, ...lesson.data.slice(1)]
                : [lesson.data[0], number, ...lesson.data.slice(2)];
            const combined = Math.sqrt(components.reduce((sum, item) => sum + item ** 2, 0));
            return `Incerteza combinada ilustrativa: ${format(combined, 4)} ${lesson.unit}. Revise as hipóteses e possíveis correlações.`;
        }
        if (bookId === 'python-metrologia' && lesson.visual === 'certificate') {
            return `U = k·uᶜ = ${format(number, 2)} × 0,12 = ${format(number * 0.12, 3)} ${lesson.unit}; declare k e o método de cobertura.`;
        }
        if (lesson.visual === 'units') return `${format(number, 2)} mm = ${format(number / 1000, 6)} m = ${format(number * 1000, 1)} µm. Em área: ${format(number * number / 1e6, 6)} m².`;
        if (lesson.visual === 'mean') {
            const names = ['média aritmética', 'média ponderada', 'média geométrica', 'média harmônica'];
            const results = [14 / 3, 4.5, 4, 24 / 7];
            const selected = clamp(Math.round(number) - 1, 0, 3);
            return `${names[selected]} dos valores 2, 4 e 8: ${format(results[selected], 4)}.`;
        }
        if (lesson.visual === 'compareSpread') return `Centro de ambas: ${format(mean(lesson.data), 3)} ${lesson.unit}. A série B tem ${format(number, 1)} vezes o desvio padrão da série A e ${format(number ** 2, 1)} vezes sua variância.`;
        if (lesson.title.includes('erro, correção')) return `Erro estimado: ${format(number - 100, 2)} kPa. Correção estimada: ${format(100 - number, 2)} kPa.`;
        if (lesson.title.includes('atípicos')) return `Leitura explorada: ${format(number, 2)} °C. Verifique registro e condições antes de considerar qualquer rejeição.`;
        if (lesson.title.includes('Tipo A')) return `Com n = ${Math.round(number)}: u da média ≈ s/√n, usando s = ${format(sampleSd(lesson.data), 4)} ${lesson.unit}.`;
        if (lesson.title.includes('Tipo B')) return `Distribuição retangular: u = a/√3 = ${format(number / Math.sqrt(3), 4)} ${lesson.unit}.`;
        if (lesson.title.includes('Orçamento')) return `Componente selecionado: ${format(number, 3)} ${lesson.unit}. Compare sua contribuição com as demais fontes.`;
        if (lesson.title.includes('Combinação')) return `uᴄ ilustrativa = √(${format(number, 2)}² + 0,40² + 0,20² + 0,15²) = ${format(Math.sqrt(number ** 2 + 0.4 ** 2 + 0.2 ** 2 + 0.15 ** 2), 4)} ${lesson.unit}.`;
        if (lesson.title.includes('expandida')) return `Para uc = 0,12 °C: U = k·uc = ${format(number * 0.12, 3)} °C.`;
        if (lesson.visual === 'certificate') return `Resultado didático: (20,17 ± ${format(number, 2)}) ${lesson.unit}; k = 2.`;
        if (lesson.visual === 'tolerance') return `Valor indicado: ${format(number, 2)} mm. Critério ilustrativo: aceitação entre 9,92 e 10,08 mm.`;
        if (lesson.visual === 'calibration') {
            const error = number <= 10 ? 0.1 + number * 0.01 : 0.2;
            return `Referência ${format(number, 1)} °C; indicação simulada ${format(number + error, 2)} °C; correção estimada −${format(error, 2)} °C.`;
        }
        return `${lesson.slider.label}: ${format(number, 2)}. ${lesson.labMeaning}`;
    }

    function fillTable(lab, lesson, mode) {
        const head = lab.querySelector('[data-table-head]');
        const body = lab.querySelector('[data-table-body]');
        const caption = lab.querySelector('[data-table-caption]');
        const values = [...lesson.data];
        if (lab.dataset.sorted === 'true') values.sort((a, b) => a - b);
        const sliderValue = Number(lab.closest('.estatistica-lab-page')?.querySelector('[data-slider]')?.value || 0);
        if (lesson.visual === 'rangeFilter' && mode === 'raw') {
            const low = 10 - sliderValue;
            const high = 10 + sliderValue;
            const rows = lesson.data.map((value, index) => ({ value, index })).sort((a, b) => lab.dataset.sorted === 'true' ? a.value - b.value : a.index - b.index);
            caption.textContent = `Filtro inclusivo · ${format(low, 2)} a ${format(high, 2)} ${lesson.unit}`;
            head.innerHTML = '<tr><th scope="col">Amostra</th><th scope="col">Leitura</th><th scope="col">Filtro</th></tr>';
            body.innerHTML = rows.map(({ value, index }) => `<tr><th scope="row">A${index + 1}</th><td>${format(value, 4)} ${lesson.unit}</td><td>${value >= low && value <= high ? 'Selecionada' : 'Fora do intervalo'}</td></tr>`).join('');
            return;
        }
        if (lesson.visual === 'rangeFilter' && mode === 'summary') {
            const selected = lesson.data.filter((value) => value >= 10 - sliderValue && value <= 10 + sliderValue).length;
            caption.textContent = 'Contagem do filtro numérico';
            head.innerHTML = '<tr><th scope="col">Grupo</th><th scope="col">Quantidade</th></tr>';
            body.innerHTML = `<tr><th scope="row">Dentro do intervalo</th><td>${selected}</td></tr><tr><th scope="row">Fora do intervalo</th><td>${lesson.data.length - selected}</td></tr><tr><th scope="row">Total de registros</th><td>${lesson.data.length}</td></tr>`;
            return;
        }
        if (lesson.visual === 'expiry' && mode === 'raw') {
            const labels = ['T-17', 'M-02', 'P-03', 'M-08', 'S-04'];
            const rows = lesson.data.map((days, index) => ({ days, index })).sort((a, b) => lab.dataset.sorted === 'true' ? a.days - b.days : a.index - b.index);
            caption.textContent = `Dias relativos à validade · horizonte de aviso ${format(sliderValue, 0)} dias`;
            head.innerHTML = '<tr><th scope="col">Instrumento</th><th scope="col">Dias</th><th scope="col">Situação por data</th></tr>';
            body.innerHTML = rows.map(({ days, index }) => `<tr><th scope="row">${labels[index] || `Item ${index + 1}`}</th><td>${days}</td><td>${days < 0 ? 'Vencido' : days <= sliderValue ? 'Dentro do aviso' : 'Além do horizonte'}</td></tr>`).join('');
            return;
        }
        if (lesson.visual === 'expiry' && mode === 'summary') {
            const expired = lesson.data.filter((days) => days < 0).length;
            const soon = lesson.data.filter((days) => days >= 0 && days <= sliderValue).length;
            caption.textContent = 'Resumo das datas em relação ao horizonte selecionado';
            head.innerHTML = '<tr><th scope="col">Situação por data</th><th scope="col">Quantidade</th></tr>';
            body.innerHTML = `<tr><th scope="row">Vencido</th><td>${expired}</td></tr><tr><th scope="row">Dentro do aviso</th><td>${soon}</td></tr><tr><th scope="row">Além do horizonte</th><td>${lesson.data.length - expired - soon}</td></tr>`;
            return;
        }
        if (mode === 'raw') {
            caption.textContent = `Série ilustrativa · ${lesson.unit}`;
            head.innerHTML = '<tr><th scope="col">Observação</th><th scope="col">Indicação</th><th scope="col">Unidade</th></tr>';
            body.innerHTML = values.map((value, index) => `<tr><th scope="row">${String(index + 1).padStart(2, '0')}</th><td>${format(value, 4)}</td><td>${lesson.unit}</td></tr>`).join('');
        } else if (mode === 'summary') {
            const sorted = [...values].sort((a, b) => a - b);
            const middle = Math.floor(sorted.length / 2);
            const median = sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
            caption.textContent = 'Resumo numérico da série';
            head.innerHTML = '<tr><th scope="col">Estatística</th><th scope="col">Valor</th><th scope="col">Unidade</th></tr>';
            body.innerHTML = [
                ['n', values.length], ['Média', mean(values)], ['Mediana', median],
                ['Desvio padrão amostral, s', sampleSd(values)], ['Amplitude', Math.max(...values) - Math.min(...values)]
            ].map(([name, value]) => `<tr><th scope="row">${name}</th><td>${format(value, 5)}</td><td>${lesson.unit}</td></tr>`).join('');
        } else {
            caption.textContent = 'Metadados para interpretar os dados';
            head.innerHTML = '<tr><th scope="col">Campo</th><th scope="col">Registro didático</th></tr>';
            body.innerHTML = [
                ['Tema', lesson.title], ['Unidade', lesson.unit], ['Fonte', 'série sintética para exploração didática'],
                ['Observação', 'valores simulados; não representam calibração real'], ['Próximo passo', 'definir mensurando, método e critério de uso']
            ].map(([name, value]) => `<tr><th scope="row">${name}</th><td>${value}</td></tr>`).join('');
        }
    }

    function setupLab(lab) {
        const index = Number(lab.dataset.lessonIndex);
        const lesson = lessons[index];
        const slider = lab.querySelector('[data-slider]');
        const sliderOutput = lab.querySelector('[data-slider-value]');
        const page = lab.closest('.estatistica-lab-page');
        const chart = page.querySelector('.metrologia-plot');
        const table = page.querySelector('.metrologia-table-card');
        const readout = lab.querySelector('[data-readout]');
        const readoutStatus = lab.querySelector('[data-readout-status]');
        const animateButton = lab.querySelector('[data-animate]');
        const announceReadout = (prefix = '') => {
            if (readoutStatus && readout) readoutStatus.textContent = `${prefix}${readout.textContent}`;
        };
        let animation = 0;
        let animationTimeout = 0;
        const stopAnimation = () => {
            if (animation) cancelAnimationFrame(animation);
            if (animationTimeout) window.clearTimeout(animationTimeout);
            animation = 0;
            animationTimeout = 0;
            animateButton?.setAttribute('aria-pressed', 'false');
            if (animateButton) animateButton.textContent = 'Animar variação';
        };

        const update = (refreshTable = false) => {
            const value = Number(slider.value);
            sliderOutput.textContent = format(value, 3);
            readout.textContent = readoutFor(lesson, value);
            drawChart(chart, lesson, value);
            if (refreshTable) {
                const mode = table.querySelector('[data-table-mode][aria-selected="true"]')?.dataset.tableMode || 'raw';
                fillTable(table, lesson, mode);
            }
            page.querySelectorAll('[data-lab-meaning]').forEach((item) => { item.dataset.active = 'true'; });
        };
        slider.addEventListener('input', () => { if (animation) stopAnimation(); update(true); });
        slider.addEventListener('change', () => announceReadout('Parâmetro atualizado. '));
        table.querySelectorAll('[data-table-mode]').forEach((button) => button.addEventListener('click', () => {
            table.querySelectorAll('[data-table-mode]').forEach((tab) => tab.setAttribute('aria-selected', String(tab === button)));
            fillTable(table, lesson, button.dataset.tableMode);
        }));
        table.querySelector('[data-sort]')?.addEventListener('click', (event) => {
            table.dataset.sorted = String(table.dataset.sorted !== 'true');
            event.currentTarget.setAttribute('aria-pressed', table.dataset.sorted);
            const selected = table.querySelector('[data-table-mode][aria-selected="true"]')?.dataset.tableMode || 'raw';
            fillTable(table, lesson, selected);
        });
        lab.querySelector('[data-reset]')?.addEventListener('click', () => {
            stopAnimation();
            table.dataset.sorted = 'false';
            table.querySelectorAll('[data-table-mode]').forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.tableMode === 'raw')));
            slider.value = lesson.slider.value;
            fillTable(table, lesson, 'raw');
            update();
            announceReadout('Valores restaurados. ');
        });
        lab.querySelector('[data-animate]')?.addEventListener('click', (event) => {
            const button = event.currentTarget;
            if (animation) {
                stopAnimation();
                announceReadout('Animação interrompida. ');
                return;
            }
            const from = Number(slider.min);
            const to = Number(slider.max);
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                slider.value = String(Number(slider.value) === to ? from : to);
                update();
                button.textContent = 'Alternar extremos';
                button.setAttribute('aria-pressed', 'false');
                announceReadout('Movimento reduzido: extremo alternado sem animação. ');
                return;
            }
            const start = performance.now();
            button.textContent = 'Parar animação';
            button.setAttribute('aria-pressed', 'true');
            const frame = (now) => {
                const progress = ((now - start) % 3000) / 3000;
                const eased = progress < 0.5 ? progress * 2 : (1 - progress) * 2;
                const raw = from + (to - from) * eased;
                const step = Number(slider.step) || 1;
                slider.value = String(Math.round(raw / step) * step);
                update();
                animation = requestAnimationFrame(frame);
            };
            animation = requestAnimationFrame(frame);
            animationTimeout = window.setTimeout(() => {
                cancelAnimationFrame(animation);
                animation = 0;
                animationTimeout = 0;
                button.setAttribute('aria-pressed', 'false');
                button.textContent = 'Animar variação';
                announceReadout('Animação concluída. ');
            }, 6400);
        });
        fillTable(table, lesson, 'raw');
        update();
    }

    section.querySelectorAll('.metrologia-controls').forEach(setupLab);

    function writePageLocation(page, push = false) {
        const url = new URL(location.href);
        url.searchParams.delete('topico');
        url.searchParams.set('pagina', String(page));
        if (push) history.pushState({ bookPage: page }, '', url);
        else history.replaceState({ bookPage: page }, '', url);
    }

    function navigateBookTo(page, push = true) {
        writePageLocation(page, push);
        window.dispatchEvent(new CustomEvent('edu-book:navigate', { detail: { bookId, page, animate: true } }));
    }

    section.addEventListener('click', (event) => {
        const topic = event.target.closest('[data-topic-index]');
        if (!topic) return;
        navigateBookTo(Number(topic.dataset.bookPage));
    });
    document.querySelector('[data-open-toc]')?.addEventListener('click', () => navigateBookTo(2));
    window.addEventListener('edu-book:pagechange', (event) => {
        if (event.detail?.bookId === bookId) writePageLocation(event.detail.page);
    });
    window.addEventListener('edu-book:navigationcomplete', (event) => {
        if (event.detail?.bookId !== bookId) return;
        section.querySelector(`[data-content-page="${event.detail.page}"] .estatistica-page`)?.focus({ preventScroll: true });
    });
    window.addEventListener('popstate', () => {
        const page = Number(new URLSearchParams(location.search).get('pagina')) || 1;
        window.dispatchEvent(new CustomEvent('edu-book:navigate', { detail: { bookId, page } }));
    });
}
