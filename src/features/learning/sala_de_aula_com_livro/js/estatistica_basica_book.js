import { lessons } from './estatistica_basica_content.js';

const section = document.querySelector('#livro-estatistica');
const book = section?.querySelector('.book');
document.querySelectorAll('[data-topic-total]').forEach((node) => { node.textContent = String(lessons.length); });

const minimumIndexPages = Math.ceil(lessons.length / 5);
// Um número ímpar de páginas de índice faz o conceito cair à esquerda e o laboratório à direita.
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
            return `<button class="estatistica-topic-button" type="button" data-topic-index="${lessonIndex}" data-book-page="${targetPage}" aria-label="Abrir tópico ${lessonIndex + 1}: ${lesson.title}"><span>${String(lessonIndex + 1).padStart(2, '0')}</span><span>${lesson.title}</span></button>`;
        }).join('');
        return `${pageHeader(`ÍNDICE DO LIVRO · PÁGINA ${pageIndex + 1}`, group.title)}<div class="estatistica-toc-grid">${items}</div>`;
    }

    function renderConcept(lesson, index) {
        const number = String(index + 1).padStart(2, '0');
        return `<div class="estatistica-module-label">MÓDULO ${number} · CONCEITO</div>
            ${pageHeader(`LEITURA ${number} · ${lesson.subtitle}`, lesson.title, lesson.lead)}
            <section class="estatistica-card"><h3>A ideia central</h3><p>${lesson.idea}</p></section>
            <div class="estatistica-formula" role="math"><strong>${lesson.formula}</strong><span>${lesson.formulaNote}</span></div>
            <section class="estatistica-worked"><h3>Exemplo resolvido, passo a passo</h3><ol>${lesson.example.map((step) => `<li>${step}</li>`).join('')}</ol></section>
            <p class="estatistica-note"><strong>Fique atento:</strong> ${lesson.caution}</p>`;
    }

    function renderLab(lesson, index) {
        const number = String(index + 1).padStart(2, '0');
        const slider = lesson.slider;
        const sliderId = `estatistica-slider-${index + 1}`;
        const tableLabels = ['sample-error', 'interval'].includes(lesson.visual)
            ? ['Dados', 'Intervalos', 'Resumo']
            : ['binomial', 'normal', 'hypothesis'].includes(lesson.visual)
                ? ['Valores', 'Distribuição', 'Resumo']
                : ['scatter', 'regression'].includes(lesson.visual)
                    ? ['Pares de dados', 'Por faixa', 'Resumo']
                    : lesson.visual === 'compare' && lesson.data.groups
                        ? ['Valores', 'Comparar', 'Resumo']
                : ['Dados', 'Frequências', 'Resumo'];
        return `<div class="estatistica-module-label">MÓDULO ${number} · LABORATÓRIO DE DADOS</div>
            <div class="estatistica-lab-title"><h2>${lesson.labTitle}</h2><span class="estatistica-lab-badge">INTERATIVO</span></div>
            <p class="estatistica-page-lead">${lesson.labIntro}</p>
            <div class="estatistica-plot-card"><svg class="estatistica-plot" viewBox="0 0 600 310" role="img" aria-label="Gráfico interativo: ${lesson.labTitle}" aria-describedby="estatistica-caption-${index} estatistica-meaning-${index}"></svg>
                <div class="estatistica-chart-legend"><span class="estatistica-legend-item"><i class="estatistica-legend-dot"></i>dados observados</span><span class="estatistica-legend-item"><i class="estatistica-legend-dot estatistica-legend-dot--violet"></i>resumo ou referência</span><span class="estatistica-legend-item"><i class="estatistica-legend-dot estatistica-legend-dot--coral"></i>valor em exploração</span></div>
            </div>
            <div class="estatistica-controls" data-lesson-index="${index}">
                <div class="estatistica-control-line"><label for="${sliderId}">${slider.label}</label><input id="${sliderId}" type="range" min="${slider.min}" max="${slider.max}" step="${slider.step}" value="${slider.value}" data-slider aria-describedby="${sliderId}-value"><output id="${sliderId}-value" for="${sliderId}" data-slider-value></output></div>
                <div class="estatistica-control-actions"><button type="button" data-animate aria-pressed="false">Animar variação</button><button type="button" data-reset>Restaurar</button></div>
                <div class="estatistica-readout" data-readout aria-live="off"></div>
                <span class="estatistica-sr-only" data-readout-status role="status" aria-live="polite"></span>
            </div>
            <section class="estatistica-table-card" aria-label="Tabela interativa de dados">
                <div class="estatistica-table-heading"><div><span class="estatistica-overline">EXPLORADOR DE TABELAS</span><h3>${lesson.variable}</h3></div><button type="button" data-sort aria-pressed="false">Ordenar valores</button></div>
                <div class="estatistica-table-tabs" role="tablist" aria-label="Formato da tabela"><button type="button" role="tab" aria-selected="true" data-table-mode="raw">${tableLabels[0]}</button><button type="button" role="tab" aria-selected="false" data-table-mode="frequency">${tableLabels[1]}</button><button type="button" role="tab" aria-selected="false" data-table-mode="summary">${tableLabels[2]}</button></div>
                <div class="estatistica-table-scroll"><table><caption id="estatistica-caption-${index}" data-table-caption>Dados observados</caption><thead data-table-head></thead><tbody data-table-body></tbody></table></div>
            </section>
            <p class="estatistica-note" id="estatistica-meaning-${index}" data-lab-meaning><strong>O que observar:</strong> ${lesson.labMeaning}</p>
            <details class="estatistica-lab-question"><summary>${lesson.challenge}</summary><p>${lesson.answer}</p></details>`;
    }

    topicGroups.forEach((group, index) => appendPage(renderIndexPage(group, index), 'estatistica-index-page'));
    lessons.forEach((lesson, index) => {
        appendPage(renderConcept(lesson, index), 'estatistica-lesson-page estatistica-content-page');
        appendPage(renderLab(lesson, index), 'estatistica-lesson-page estatistica-lab-page');
    });
    section.dataset.initialPage = String(initialPage);

    // A navegação precisa estar pronta mesmo que um laboratório tenha um
    // problema isolado ao desenhar seu gráfico ou tabela.
    await import('./book_navigation.js');

    const svgElement = (name, attributes = {}, text = '') => {
        const element = document.createElementNS(svgNS, name);
        Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
        if (text) element.textContent = text;
        return element;
    };
    const fmt = (value, digits = 1) => Number.isFinite(value)
        ? new Intl.NumberFormat('pt-BR', { maximumFractionDigits: digits }).format(value)
        : '—';
    const mean = (values) => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
    const median = (values) => {
        if (!values.length) return 0;
        const sorted = [...values].sort((a, b) => a - b);
        const middle = Math.floor(sorted.length / 2);
        return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
    };
    const quantile = (values, proportion) => {
        const sorted = [...values].sort((a, b) => a - b);
        if (!sorted.length) return 0;
        const position = (sorted.length - 1) * proportion;
        const lower = Math.floor(position);
        const fraction = position - lower;
        return sorted[lower] + (sorted[Math.min(lower + 1, sorted.length - 1)] - sorted[lower]) * fraction;
    };
    const variance = (values) => values.length > 1
        ? values.reduce((sum, value) => sum + (value - mean(values)) ** 2, 0) / (values.length - 1)
        : 0;
    const populationStandardDeviation = (values) => {
        if (!values.length) return 0;
        const center = mean(values);
        return Math.sqrt(values.reduce((sum, value) => sum + (value - center) ** 2, 0) / values.length);
    };
    const scaleCounts = (counts, total) => {
        const originalTotal = counts.reduce((sum, value) => sum + value, 0) || 1;
        const exact = counts.map((value) => (value / originalTotal) * total);
        const scaled = exact.map(Math.floor);
        let remainder = total - scaled.reduce((sum, value) => sum + value, 0);
        const order = exact.map((value, index) => ({ index, fraction: value - scaled[index] })).sort((a, b) => b.fraction - a.fraction);
        for (let i = 0; i < remainder; i += 1) scaled[order[i % order.length].index] += 1;
        return scaled;
    };

    function currentData(lesson, parameter) {
        const source = lesson.data;
        const data = { ...source, values: source.values ? [...source.values] : undefined, counts: source.counts ? [...source.counts] : undefined };
        const mode = lesson.slider.mode;
        if (source.kind === 'categorical') {
            if (mode === 'sample-size') {
                data.counts = scaleCounts(source.counts, Math.round(parameter));
                if (source.groupCounts) data.groupCounts = source.groupCounts.map((counts) => scaleCounts(counts, Math.round(parameter)));
            }
            if (mode === 'bias') data.counts[data.counts.length - 1] = Math.round(parameter);
            if (mode === 'missing') data.counts[2] = Math.max(0, source.counts[2] - Math.round(parameter / 2));
            return data;
        }
        if (mode === 'trials') {
            const total = Math.round(parameter);
            let state = 417;
            let successes = 0;
            for (let i = 0; i < total; i += 1) {
                state = (state * 48271) % 2147483647;
                if (state / 2147483647 < lesson.slider.probability) successes += 1;
            }
            return { kind: 'categorical', labels: ['Sucesso', 'Não sucesso'], counts: [successes, total - successes], unit: 'ensaios' };
        }
        if (mode === 'sample-size' && lesson.visual !== 'sample-error' && lesson.visual !== 'interval' && lesson.visual !== 'sampling') {
            const total = Math.round(parameter);
            data.values = Array.from({ length: total }, (_, index) => source.values[index % source.values.length]);
        }
        if (mode === 'outlier' && data.values.length) data.values[data.values.length - 1] = Number(parameter);
        if (mode === 'bin-width') data.binWidth = Number(parameter);
        if (mode === 'spread' && data.values.length) {
            const center = mean(data.values);
            data.values = data.values.map((value) => center + (value - center) * Number(parameter));
        }
        if (mode === 'group-spread' && source.groups) {
            const center = mean(source.groups[1]);
            data.groups = [source.groups[0], source.groups[1].map((value) => center + (value - center) * Number(parameter))];
        }
        return data;
    }

    function plotFrame(svg, xMin, xMax, yMax, xLabel, yLabel = 'frequência', yMin = 0) {
        const plot = { left: 66, top: 24, width: 480, height: 218 };
        const x = (value) => plot.left + ((value - xMin) / (xMax - xMin || 1)) * plot.width;
        const y = (value) => plot.top + plot.height - ((value - yMin) / (yMax - yMin || 1)) * plot.height;
        for (let tick = 0; tick <= 4; tick += 1) {
            const value = yMin + ((yMax - yMin) * tick) / 4;
            const yy = y(value);
            svg.append(svgElement('line', { x1: plot.left, x2: plot.left + plot.width, y1: yy, y2: yy, class: 'estatistica-grid-line' }));
            svg.append(svgElement('text', { x: plot.left - 10, y: yy + 4, class: 'estatistica-axis-label', 'text-anchor': 'end' }, fmt(value, 1)));
        }
        svg.append(svgElement('line', { x1: plot.left, x2: plot.left + plot.width, y1: plot.top + plot.height, y2: plot.top + plot.height, class: 'estatistica-axis-line' }));
        svg.append(svgElement('text', { x: plot.left + plot.width / 2, y: 294, class: 'estatistica-axis-title', 'text-anchor': 'middle' }, xLabel));
        svg.append(svgElement('text', { x: 17, y: plot.top + plot.height / 2, class: 'estatistica-axis-title', 'text-anchor': 'middle', transform: `rotate(-90 17 ${plot.top + plot.height / 2})` }, yLabel));
        return { plot, x, y };
    }

    function drawBars(svg, labels, counts, xLabel, options = {}) {
        const max = options.max ? Number(options.max) : Math.max(1, ...counts) * 1.15;
        const frame = plotFrame(svg, 0, labels.length, max, xLabel, options.yLabel || 'frequência');
        const slot = frame.plot.width / labels.length;
        counts.forEach((count, index) => {
            const x = frame.x(index + 0.16);
            const visibleCount = Math.min(count, max);
            const y = frame.y(visibleCount);
            svg.append(svgElement('rect', { x, y, width: slot * 0.68, height: frame.y(0) - y, rx: 5, class: index % 2 ? 'estatistica-bar estatistica-bar--violet' : 'estatistica-bar' }));
            svg.append(svgElement('text', { x: x + slot * 0.34, y: Math.max(frame.plot.top + 12, y - 7), class: 'estatistica-value-label', 'text-anchor': 'middle' }, fmt(count, 0) + (count > max ? ' ↑' : '')));
            svg.append(svgElement('text', { x: x + slot * 0.34, y: frame.plot.top + frame.plot.height + 19, class: 'estatistica-axis-label', 'text-anchor': 'middle' }, String(labels[index]).slice(0, 12)));
        });
    }

    function drawDotplot(svg, values, unit) {
        const min = Math.min(...values, 0);
        const max = Math.max(...values, 1);
        const pad = (max - min || 1) * 0.12;
        const low = min - pad;
        const high = max + pad;
        const stackCounts = new Map();
        const frame = plotFrame(svg, low, high, Math.max(3, values.length / 2), unit, 'observações');
        values.forEach((value) => {
            const stack = stackCounts.get(value) || 0;
            stackCounts.set(value, stack + 1);
            svg.append(svgElement('circle', { cx: frame.x(value), cy: frame.y(stack + 0.6), r: 6, class: 'estatistica-point' }));
        });
        [mean(values), median(values)].forEach((value, index) => {
            svg.append(svgElement('line', { x1: frame.x(value), x2: frame.x(value), y1: frame.plot.top, y2: frame.plot.top + frame.plot.height, class: index ? 'estatistica-reference-line' : 'estatistica-marker-line' }));
        });
        svg.append(svgElement('text', { x: frame.plot.left + 6, y: frame.plot.top + 14, class: 'estatistica-value-label' }, `média ${fmt(mean(values))} · mediana ${fmt(median(values))}`));
    }

    function drawHistogram(svg, values, binWidth) {
        const min = Math.floor(Math.min(...values) / binWidth) * binWidth;
        const max = Math.ceil(Math.max(...values) / binWidth) * binWidth || min + binWidth;
        const bins = Math.max(1, Math.ceil((max - min) / binWidth));
        const counts = Array(bins).fill(0);
        values.forEach((value) => counts[Math.min(bins - 1, Math.floor((value - min) / binWidth))] += 1);
        const frame = plotFrame(svg, 0, bins, Math.max(...counts, 1) * 1.15, `classes · largura ${fmt(binWidth, 1)}`, 'frequência');
        const slot = frame.plot.width / bins;
        counts.forEach((count, index) => {
            const y = frame.y(count);
            svg.append(svgElement('rect', { x: frame.x(index), y, width: slot - 1, height: frame.y(0) - y, class: 'estatistica-bar' }));
            svg.append(svgElement('text', { x: frame.x(index) + slot / 2, y: frame.plot.top + frame.plot.height + 19, class: 'estatistica-axis-label', 'text-anchor': 'middle' }, fmt(min + index * binWidth, 0)));
        });
    }

    function drawBoxplot(svg, values) {
        const sorted = [...values].sort((a, b) => a - b);
        const low = sorted[0];
        const high = sorted.at(-1);
        const q1 = quantile(sorted, 0.25);
        const q2 = median(sorted);
        const q3 = quantile(sorted, 0.75);
        const pad = (high - low || 1) * 0.12;
        const frame = plotFrame(svg, low - pad, high + pad, 4, 'observação', 'resumo', 0);
        const midY = frame.y(2);
        svg.append(svgElement('line', { x1: frame.x(low), x2: frame.x(high), y1: midY, y2: midY, class: 'estatistica-marker-line' }));
        svg.append(svgElement('line', { x1: frame.x(low), x2: frame.x(low), y1: midY - 17, y2: midY + 17, class: 'estatistica-marker-line' }));
        svg.append(svgElement('line', { x1: frame.x(high), x2: frame.x(high), y1: midY - 17, y2: midY + 17, class: 'estatistica-marker-line' }));
        svg.append(svgElement('rect', { x: frame.x(q1), y: midY - 31, width: Math.max(2, frame.x(q3) - frame.x(q1)), height: 62, rx: 4, class: 'estatistica-box' }));
        svg.append(svgElement('line', { x1: frame.x(q2), x2: frame.x(q2), y1: midY - 31, y2: midY + 31, class: 'estatistica-reference-line' }));
        svg.append(svgElement('text', { x: frame.plot.left, y: frame.plot.top + 17, class: 'estatistica-value-label' }, `Q₁ ${fmt(q1)} · mediana ${fmt(q2)} · Q₃ ${fmt(q3)} · AIQ ${fmt(q3 - q1)}`));
        sorted.forEach((value) => svg.append(svgElement('circle', { cx: frame.x(value), cy: midY + 48, r: 4, class: 'estatistica-point' })));
    }

    function drawNormal(svg, marker, hypothesis = false) {
        const frame = plotFrame(svg, -3.5, 3.5, 0.5, 'escore z', 'densidade');
        const points = [];
        for (let z = -3.5; z <= 3.5; z += 0.08) points.push([frame.x(z), frame.y(Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI))]);
        const path = points.map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
        svg.append(svgElement('path', { d: path, class: 'estatistica-curve' }));
        const markerX = hypothesis ? marker : marker;
        svg.append(svgElement('line', { x1: frame.x(markerX), x2: frame.x(markerX), y1: frame.plot.top, y2: frame.plot.top + frame.plot.height, class: 'estatistica-marker-line' }));
        if (hypothesis) [-1.96, 1.96].forEach((z) => svg.append(svgElement('line', { x1: frame.x(z), x2: frame.x(z), y1: frame.plot.top + 15, y2: frame.plot.top + frame.plot.height, class: 'estatistica-reference-line', 'stroke-dasharray': '5 5' })));
        svg.append(svgElement('text', { x: frame.plot.left + 8, y: frame.plot.top + 15, class: 'estatistica-value-label' }, hypothesis ? `efeito ${fmt(marker)} erros padrão` : `z = ${fmt(marker)}`));
    }

    function drawSampling(svg, values, sampleSize, unit = '') {
        if (!values.length) return;
        const n = Math.max(1, Math.round(sampleSize));
        const populationSd = populationStandardDeviation(values);
        let seed = 2166136261;
        for (const character of `${values.join('|')}|${n}`) seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
        const random = () => {
            seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
            return seed / 4294967296;
        };
        const replicateCount = 200;
        const means = Array.from({ length: replicateCount }, () => {
            const sample = Array.from({ length: n }, () => values[Math.floor(random() * values.length)]);
            return mean(sample);
        });
        const min = Math.min(...values);
        const max = Math.max(...values);
        const domainMin = min === max ? min - 1 : min;
        const domainMax = min === max ? max + 1 : max;
        const bins = 8;
        const span = domainMax - domainMin;
        const binWidth = span / bins;
        const counts = Array(bins).fill(0);
        means.forEach((value) => counts[Math.min(bins - 1, Math.floor(((value - domainMin) / span) * bins))] += 1);
        const frame = plotFrame(svg, 0, bins, Math.max(...counts) * 1.15, `média da amostra${unit ? ` (${unit})` : ''}`, 'amostras simuladas');
        const slot = frame.plot.width / bins;
        counts.forEach((count, index) => {
            const y = frame.y(count);
            const x = frame.x(index + 0.08);
            svg.append(svgElement('rect', { x, y, width: slot * 0.84, height: frame.y(0) - y, class: index > bins / 2 ? 'estatistica-bar estatistica-bar--violet' : 'estatistica-bar' }));
            svg.append(svgElement('text', { x: x + slot * 0.42, y: Math.max(frame.plot.top + 12, y - 5), class: 'estatistica-value-label', 'text-anchor': 'middle' }, String(count)));
            const binStart = domainMin + index * binWidth;
            const binEnd = binStart + binWidth;
            svg.append(svgElement('text', { x: x + slot * 0.42, y: frame.plot.top + frame.plot.height + 18, class: 'estatistica-axis-label', 'text-anchor': 'middle' }, `${fmt(binStart, 1)}–${fmt(binEnd, 1)}`));
        });
        svg.append(svgElement('text', { x: frame.plot.left + 7, y: frame.plot.top + 15, class: 'estatistica-value-label' }, `${replicateCount} amostras com reposição · erro-padrão teórico ≈ ${fmt(populationSd / Math.sqrt(n), 2)}`));
    }

    function drawIntervals(svg, sampleSize, estimate, isMargin = false) {
        const sizes = [25, 100, 400, Math.round(sampleSize)]
            .filter((value, index, all) => all.indexOf(value) === index)
            .sort((a, b) => a - b);
        const estimateValue = isMargin ? 0.5 : estimate;
        const errors = sizes.map((n) => isMargin
            ? 1.96 * Math.sqrt(0.25 / n)
            : 1.96 * Math.sqrt(estimateValue * (1 - estimateValue) / n));
        const plot = { left: 100, top: 31, width: 438, height: 205 };
        const x = (value) => plot.left + value * plot.width;
        const y = (index) => plot.top + ((index + 0.5) / sizes.length) * plot.height;
        [0, 0.25, 0.5, 0.75, 1].forEach((value) => {
            const xx = x(value);
            svg.append(svgElement('line', { x1: xx, x2: xx, y1: plot.top, y2: plot.top + plot.height, class: 'estatistica-grid-line' }));
            svg.append(svgElement('text', { x: xx, y: plot.top + plot.height + 18, class: 'estatistica-axis-label', 'text-anchor': 'middle' }, fmt(value, 2)));
        });
        svg.append(svgElement('line', { x1: plot.left, x2: plot.left + plot.width, y1: plot.top + plot.height, y2: plot.top + plot.height, class: 'estatistica-axis-line' }));
        svg.append(svgElement('text', { x: plot.left + plot.width / 2, y: 292, class: 'estatistica-axis-title', 'text-anchor': 'middle' }, 'proporção estimada'));
        svg.append(svgElement('text', { x: 23, y: plot.top + plot.height / 2, class: 'estatistica-axis-title', 'text-anchor': 'middle', transform: 'rotate(-90 23 ' + (plot.top + plot.height / 2) + ')' }, 'tamanho da amostra'));
        sizes.forEach((n, index) => {
            const left = Math.max(0, estimateValue - errors[index]);
            const right = Math.min(1, estimateValue + errors[index]);
            const yy = y(index);
            svg.append(svgElement('line', { x1: plot.left, x2: plot.left + plot.width, y1: yy, y2: yy, class: 'estatistica-grid-line' }));
            svg.append(svgElement('text', { x: plot.left - 10, y: yy + 4, class: 'estatistica-axis-label', 'text-anchor': 'end' }, 'n=' + n));
            svg.append(svgElement('line', { x1: x(left), x2: x(right), y1: yy, y2: yy, class: 'estatistica-marker-line' }));
            svg.append(svgElement('line', { x1: x(left), x2: x(left), y1: yy - 6, y2: yy + 6, class: 'estatistica-marker-line' }));
            svg.append(svgElement('line', { x1: x(right), x2: x(right), y1: yy - 6, y2: yy + 6, class: 'estatistica-marker-line' }));
            svg.append(svgElement('circle', { cx: x(estimateValue), cy: yy, r: 5, class: 'estatistica-point' }));
        });
        svg.append(svgElement('text', { x: plot.left + 7, y: plot.top + 15, class: 'estatistica-value-label' }, 'estimativa ' + fmt(estimateValue) + ' · intervalo aproximado de 95%'));
    }
    function scatterPoints(xValues, intensity, regression = false) {
        const xMean = mean(xValues);
        const xSpread = Math.sqrt(variance(xValues)) || 1;
        const rawNoise = xValues.map((_, index) => [1.8, -1.1, 0.6, -1.5, 1.2, -0.4, 1.5, -1.8][index % 8]);
        const centeredNoise = rawNoise.map((value) => value - mean(rawNoise));
        const projection = xValues.reduce((sum, x, index) => sum + (x - xMean) * centeredNoise[index], 0) / ((xValues.length - 1) * variance(xValues) || 1);
        const residuals = xValues.map((x, index) => centeredNoise[index] - projection * (x - xMean));
        const residualSpread = Math.sqrt(variance(residuals)) || 1;
        if (regression) return xValues.map((x, index) => ({ x, y: 2 + intensity * 0.65 * x + residuals[index] / residualSpread * 1.5 }));
        return xValues.map((x, index) => ({
            x,
            y: 6 + 3 * (intensity * ((x - xMean) / xSpread) + Math.sqrt(Math.max(0, 1 - intensity ** 2)) * (residuals[index] / residualSpread))
        }));
    }

    function drawScatter(svg, lesson, parameter, regression = false) {
        const xValues = lesson.data.values;
        const intensity = Number(parameter);
        const xMin = Math.min(...xValues) - 1;
        const xMax = Math.max(...xValues) + 1;
        const points = scatterPoints(xValues, intensity, regression);
        const valuesY = points.map((point) => point.y);
        const yMin = regression ? Math.min(0, Math.floor(Math.min(...valuesY) - 2)) : 0;
        const yMax = regression ? Math.ceil(Math.max(...valuesY) + 2) : 12;
        const frame = plotFrame(svg, xMin, xMax, yMax, 'variável explicativa', 'resposta', yMin);
        if (regression) {
            const slope = intensity * 0.65;
            const intercept = 2;
            svg.append(svgElement('line', { x1: frame.x(xMin), x2: frame.x(xMax), y1: frame.y(intercept + slope * xMin), y2: frame.y(intercept + slope * xMax), class: 'estatistica-curve' }));
            svg.append(svgElement('text', { x: frame.plot.left + 8, y: frame.plot.top + 16, class: 'estatistica-value-label' }, 'inclinação visual ≈ ' + fmt(slope)));
        } else {
            svg.append(svgElement('text', { x: frame.plot.left + 8, y: frame.plot.top + 16, class: 'estatistica-value-label' }, 'associação simulada r ≈ ' + fmt(intensity)));
        }
        points.forEach(({ x, y }) => svg.append(svgElement('circle', { cx: frame.x(x), cy: frame.y(y), r: 5, class: 'estatistica-point' })));
    }
    function drawTimeSeries(svg, values, amplitude) {
        const adjusted = values.map((value, index) => value + amplitude * Math.sin((index / 12) * Math.PI * 4));
        const min = Math.min(...adjusted) - 2;
        const max = Math.max(...adjusted) + 2;
        const frame = plotFrame(svg, 0, adjusted.length - 1, max, 'mês', 'índice', min);
        const path = adjusted.map((value, index) => `${index ? 'L' : 'M'}${frame.x(index).toFixed(1)},${frame.y(value).toFixed(1)}`).join(' ');
        svg.append(svgElement('path', { d: path, class: 'estatistica-curve' }));
        adjusted.forEach((value, index) => svg.append(svgElement('circle', { cx: frame.x(index), cy: frame.y(value), r: 4, class: 'estatistica-point' })));
    }

    function drawChart(svg, lesson, data, parameter) {
        svg.replaceChildren();
        svg.append(svgElement('title', {}, lesson.labTitle));
        if (data.kind === 'categorical') {
            if (lesson.visual === 'conditional' && lesson.data.groupCounts) {
                const labels = ['Aprovou', 'Não aprovou'];
                const groups = data.groupCounts || lesson.data.groupCounts;
                const max = Math.max(...groups.flat()) * 1.15;
                const frame = plotFrame(svg, 0, 2, max, 'grupo', 'frequência');
                const slot = frame.plot.width / 2;
                groups.forEach((counts, groupIndex) => counts.forEach((count, categoryIndex) => {
                    const x = frame.x(groupIndex + 0.12 + categoryIndex * 0.36);
                    const y = frame.y(count);
                    svg.append(svgElement('rect', { x, y, width: slot * 0.28, height: frame.y(0) - y, class: categoryIndex ? 'estatistica-bar estatistica-bar--violet' : 'estatistica-bar' }));
                }));
                ['Estudou', 'Não estudou'].forEach((label, index) => svg.append(svgElement('text', { x: frame.x(index + 0.5), y: 267, class: 'estatistica-axis-label', 'text-anchor': 'middle' }, label)));
                svg.append(svgElement('text', { x: 76, y: 18, class: 'estatistica-value-label' }, `${labels[0]} / ${labels[1]}`));
            } else {
                if (lesson.slider.mode === 'axis') return drawBars(svg, data.labels, data.counts, lesson.variable, { yLabel: 'contagens', max: Number(parameter) });
                drawBars(svg, data.labels, data.counts, lesson.variable, { yLabel: lesson.visual === 'probability' ? 'ensaios' : 'frequência' });
                if (lesson.visual === 'probability') svg.append(svgElement('text', { x: 75, y: 18, class: 'estatistica-value-label' }, `probabilidade teórica de sucesso: ${fmt(lesson.slider.probability * 100, 0)}%`));
            }
            return;
        }
        if (lesson.visual === 'histogram') return drawHistogram(svg, data.values, Number(parameter));
        if (lesson.visual === 'boxplot') return drawBoxplot(svg, data.values);
        if (lesson.visual === 'normal') return drawNormal(svg, Number(parameter));
        if (lesson.visual === 'hypothesis') return drawNormal(svg, Number(parameter), true);
        if (lesson.visual === 'sampling') return drawSampling(svg, lesson.data.values, Number(parameter), lesson.data.unit);
        if (lesson.visual === 'sample-error') return drawIntervals(svg, Number(parameter), 0.5, true);
        if (lesson.visual === 'interval') return drawIntervals(svg, Number(parameter), 0.52, false);
        if (lesson.visual === 'scatter') return drawScatter(svg, lesson, parameter, false);
        if (lesson.visual === 'regression') return drawScatter(svg, lesson, parameter, true);
        if (lesson.visual === 'timeseries') return drawTimeSeries(svg, lesson.data.values, Number(parameter));
        if (lesson.visual === 'binomial') {
            const n = 12;
            const p = Number(parameter);
            const probabilities = Array.from({ length: n + 1 }, (_, k) => {
                let choose = 1;
                for (let i = 1; i <= k; i += 1) choose = (choose * (n - i + 1)) / i;
                return choose * p ** k * (1 - p) ** (n - k);
            });
            return drawBars(svg, probabilities.map((_, index) => String(index)), probabilities.map((value) => value * 100), 'número de sucessos', { yLabel: 'probabilidade (%)' });
        }
        if (lesson.visual === 'compare') {
            const groups = data.groups || lesson.data.groups || [data.values, data.values.map((value, index) => value + (index % 2 ? 2 : -2))];
            const all = groups.flat();
            const low = Math.min(...all) - 2;
            const high = Math.max(...all) + 2;
            const frame = plotFrame(svg, low, high, 4, lesson.data.unit || 'valor', 'grupo', 0);
            groups.forEach((values, groupIndex) => values.forEach((value, index) => svg.append(svgElement('circle', { cx: frame.x(value), cy: frame.y(groupIndex + 1 + (index % 3) * 0.12), r: 5, class: index % 2 ? 'estatistica-point estatistica-point--violet' : 'estatistica-point' }))));
            ['A', 'B'].forEach((label, index) => svg.append(svgElement('text', { x: 45, y: frame.y(index + 1) + 4, class: 'estatistica-axis-label', 'text-anchor': 'end' }, `Grupo ${label}`)));
            return;
        }
        drawDotplot(svg, data.values, data.unit || 'valor');
    }

    function normalCdf(z) {
        const value = Math.abs(z);
        const t = 1 / (1 + 0.2316419 * value);
        const density = Math.exp(-0.5 * value * value) / Math.sqrt(2 * Math.PI);
        const tail = density * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
        return z >= 0 ? 1 - tail : tail;
    }

    function tableRows(lesson, data, mode, parameter) {
        if (lesson.visual === 'conditional' && data.groupCounts) {
            const groups = data.groupCounts;
            const labels = lesson.data.labels;
            if (mode === 'raw') {
                const rows = [];
                groups.forEach((counts, groupIndex) => counts.forEach((count, resultIndex) => {
                    for (let item = 0; item < Math.min(count, 30 - rows.length); item += 1) rows.push([labels[groupIndex], resultIndex === 0 ? 'Aprovou' : 'Não aprovou']);
                }));
                return { headers: ['Grupo', 'Resultado'], rows, caption: 'Registros de cada grupo (até 30 linhas)' };
            }
            const rates = groups.map((counts) => counts[0] / (counts[0] + counts[1] || 1));
            if (mode === 'frequency') return {
                headers: ['Grupo', 'Aprovou', 'Não aprovou', 'Taxa de aprovação'],
                rows: groups.map((counts, index) => [labels[index], String(counts[0]), String(counts[1]), fmt(rates[index] * 100, 1) + '%']),
                caption: 'Frequências e taxas por grupo'
            };
            return { headers: ['Indicador', 'Resultado'], rows: [
                ['Tamanho por grupo', String(Math.round(parameter))], ['Taxa · estudou', fmt(rates[0] * 100, 1) + '%'],
                ['Taxa · não estudou', fmt(rates[1] * 100, 1) + '%'], ['Diferença entre taxas', fmt((rates[0] - rates[1]) * 100, 1) + ' pontos percentuais']
            ], caption: 'Resumo da comparação condicional' };
        }

        if (lesson.visual === 'sample-error' || lesson.visual === 'interval') {
            const estimate = lesson.visual === 'sample-error' ? 0.5 : 0.52;
            const sizes = [25, 100, 400, Math.round(parameter)].filter((value, index, all) => all.indexOf(value) === index).sort((a, b) => a - b);
            const rows = sizes.map((n) => {
                const standardError = Math.sqrt(estimate * (1 - estimate) / n);
                const margin = 1.96 * standardError;
                return [String(n), fmt(estimate * 100, 1) + '%', fmt(standardError * 100, 2), fmt(Math.max(0, estimate - margin) * 100, 1) + '%–' + fmt(Math.min(1, estimate + margin) * 100, 1) + '%'];
            });
            if (mode === 'raw') return { headers: ['n', 'Estimativa', 'Erro padrão (p.p.)', 'IC aproximado de 95%'], rows, caption: 'Cenários calculados para proporção' };
            if (mode === 'frequency') return { headers: ['n', 'Limite inferior', 'Estimativa', 'Limite superior'], rows: rows.map(([n, center, , interval]) => {
                const [lower, upper] = interval.split('–');
                return [n, lower, center, upper];
            }), caption: 'Intervalos em escala percentual' };
            const selected = Math.round(parameter);
            const standardError = Math.sqrt(estimate * (1 - estimate) / selected);
            const margin = 1.96 * standardError;
            return { headers: ['Medida', 'Resultado'], rows: [
                ['n escolhido', String(selected)], ['Estimativa', fmt(estimate * 100, 1) + '%'],
                ['Erro padrão', fmt(standardError * 100, 2) + ' pontos percentuais'], ['Margem aproximada de 95%', '±' + fmt(margin * 100, 1) + ' pontos percentuais'],
                ['Intervalo', fmt(Math.max(0, estimate - margin) * 100, 1) + '% a ' + fmt(Math.min(1, estimate + margin) * 100, 1) + '%']
            ], caption: 'Resumo do intervalo ilustrativo' };
        }

        if (lesson.visual === 'binomial') {
            const n = 12;
            const p = Number(parameter);
            const probabilities = Array.from({ length: n + 1 }, (_, k) => {
                let choose = 1;
                for (let i = 1; i <= k; i += 1) choose = (choose * (n - i + 1)) / i;
                return choose * p ** k * (1 - p) ** (n - k);
            });
            if (mode === 'raw') return { headers: ['Sucessos k', 'P(X = k)', 'Acumulada'], rows: probabilities.map((value, index) => [String(index), fmt(value * 100, 2) + '%', fmt(probabilities.slice(0, index + 1).reduce((sum, item) => sum + item, 0) * 100, 1) + '%']), caption: 'Distribuição binomial teórica · n = 12' };
            if (mode === 'frequency') return { headers: ['Sucessos k', 'Esperados em 1.000 ensaios', 'Probabilidade'], rows: probabilities.map((value, index) => [String(index), fmt(value * 1000, 1), fmt(value * 100, 2) + '%']), caption: 'Frequências esperadas pelo modelo' };
            return { headers: ['Medida', 'Resultado'], rows: [['n', String(n)], ['p', fmt(p, 2)], ['Esperança np', fmt(n * p)], ['Variância np(1−p)', fmt(n * p * (1 - p))], ['Desvio padrão', fmt(Math.sqrt(n * p * (1 - p)))]], caption: 'Resumo do modelo binomial' };
        }

        if (lesson.visual === 'normal' || lesson.visual === 'hypothesis') {
            const zValues = [-3, -2, -1, 0, 1, 2, 3];
            const rows = zValues.map((z) => [String(z), fmt(Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI), 4), fmt(normalCdf(z) * 100, 2) + '%']);
            if (mode === 'raw') return { headers: ['Escore z', 'Densidade normal', 'Área acumulada'], rows, caption: 'Referências da normal padrão' };
            if (mode === 'frequency') return { headers: ['Faixa de z', 'Área aproximada', 'Leitura'], rows: [['−1 a +1', '68%', 'aproximadamente central'], ['−2 a +2', '95%', 'aproximadamente central'], ['−3 a +3', '99,7%', 'aproximadamente central']], caption: 'Regra aproximada para o modelo normal' };
            if (lesson.visual === 'hypothesis') {
                const z = Math.abs(Number(parameter));
                const pValue = Math.min(1, 2 * (1 - normalCdf(z)));
                return { headers: ['Indicador', 'Resultado'], rows: [['Estatística z', fmt(Number(parameter), 2)], ['Valor-p bilateral aproximado', fmt(pValue, 4)], ['Referência de 5%', '|z| ≈ 1,96'], ['Leitura', pValue < 0.05 ? 'incompatibilidade maior com H₀' : 'evidência insuficiente para rejeitar H₀']], caption: 'A aproximação supõe normal padrão e teste bilateral' };
            }
            const z = Number(parameter);
            return { headers: ['Indicador', 'Resultado'], rows: [['z explorado', fmt(z, 2)], ['Densidade em z', fmt(Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI), 4)], ['Área acumulada P(Z ≤ z)', fmt(normalCdf(z) * 100, 2) + '%'], ['Distância da média', fmt(Math.abs(z), 2) + ' desvios padrão']], caption: 'Cálculos ilustrativos para a normal padrão' };
        }

        if (lesson.visual === 'scatter' || lesson.visual === 'regression') {
            const xValues = lesson.data.values;
            const xMean = mean(xValues);
            const intensity = Number(parameter);
            const regression = lesson.visual === 'regression';
            const points = scatterPoints(xValues, intensity, regression);
            const fittedSlope = regression ? intensity * 0.65 : 0;
            const fittedIntercept = regression ? 2 : mean(points.map((point) => point.y));
            const fitted = (x) => fittedIntercept + fittedSlope * x;
            if (mode === 'raw') return {
                headers: ['Observação', 'x', 'y observado', 'ŷ ajustado', 'Resíduo'],
                rows: points.slice(0, 30).map(({ x, y }, index) => [String(index + 1), fmt(x), fmt(y), fmt(fitted(x)), fmt(y - fitted(x))]),
                caption: regression ? 'Dados simulados e valores previstos pela reta' : 'Pares observados; a reta não é ajustada neste laboratório'
            };
            if (mode === 'frequency') {
                const xMin = Math.min(...xValues);
                const xMax = Math.max(...xValues);
                const band = (xMax - xMin || 1) / 3;
                return {
                    headers: ['Faixa de x', 'n', 'Média de x', 'Média de y'],
                    rows: Array.from({ length: 3 }, (_, bucket) => {
                        const subset = points.filter(({ x }) => x >= xMin + band * bucket && (bucket === 2 ? x <= xMax : x < xMin + band * (bucket + 1)));
                        return [fmt(xMin + band * bucket, 1) + '–' + fmt(xMin + band * (bucket + 1), 1), String(subset.length), subset.length ? fmt(mean(subset.map((point) => point.x))) : '—', subset.length ? fmt(mean(subset.map((point) => point.y))) : '—'];
                    }),
                    caption: 'Resumo descritivo dos pares por faixa de x'
                };
            }
            const yMean = mean(points.map((point) => point.y));
            const covariance = points.reduce((sum, point) => sum + (point.x - xMean) * (point.y - yMean), 0) / Math.max(1, points.length - 1);
            const r = covariance / (Math.sqrt(variance(xValues)) * Math.sqrt(variance(points.map((point) => point.y))) || 1);
            return {
                headers: ['Indicador', 'Resultado'],
                rows: [['Pares observados', String(points.length)], ['Média de x', fmt(xMean)], ['Média de y', fmt(yMean)], ['Correlação amostral aproximada', fmt(r, 3)], ['Inclinação visual', regression ? fmt(fittedSlope, 3) : 'não ajustada'], ['Intercepto visual', regression ? fmt(fittedIntercept, 3) : 'não ajustado']],
                caption: 'Resumo recalculado para o controle atual'
            };
        }

        if (lesson.visual === 'compare' && data.groups) {
            const [groupA, groupB] = data.groups;
            const statsFor = (values) => ({ n: values.length, average: mean(values), middle: median(values), deviation: Math.sqrt(variance(values)), range: Math.max(...values) - Math.min(...values) });
            const a = statsFor(groupA);
            const b = statsFor(groupB);
            if (mode === 'raw') return {
                headers: ['Grupo', 'Observação', 'Valor', 'Unidade'],
                rows: [...groupA.map((value, index) => ['A', String(index + 1), fmt(value), lesson.data.unit || '']), ...groupB.map((value, index) => ['B', String(index + 1), fmt(value), lesson.data.unit || ''])],
                caption: 'Valores individuais dos dois grupos'
            };
            if (mode === 'frequency') return {
                headers: ['Medida', 'Grupo A', 'Grupo B', 'Diferença B − A'],
                rows: [['Média', a.average, b.average], ['Mediana', a.middle, b.middle], ['Desvio padrão', a.deviation, b.deviation], ['Amplitude', a.range, b.range]].map(([label, first, second]) => [label, fmt(first), fmt(second), fmt(second - first)]),
                caption: 'Comparação de centro e dispersão'
            };
            return {
                headers: ['Indicador', 'Grupo A', 'Grupo B'],
                rows: [['Tamanho', a.n, b.n], ['Média', fmt(a.average), fmt(b.average)], ['Mediana', fmt(a.middle), fmt(b.middle)], ['Desvio padrão', fmt(a.deviation), fmt(b.deviation)], ['Amplitude', fmt(a.range), fmt(b.range)]],
                caption: 'Resumo recalculado para o controle de dispersão'
            };
        }

        if (data.kind === 'categorical') {
            if (mode === 'raw') {
                const rows = [];
                data.labels.forEach((label, index) => {
                    for (let item = 0; item < Math.min(data.counts[index], 30 - rows.length); item += 1) rows.push([String(rows.length + 1), label]);
                });
                return { headers: ['Registro', 'Categoria'], rows, caption: `Respostas individuais (exibição limitada a 30 linhas)` };
            }
            const total = data.counts.reduce((sum, count) => sum + count, 0);
            if (mode === 'frequency') {
                const total = data.counts.reduce((sum, count) => sum + count, 0);
                return {
                    headers: ['Categoria', 'Frequência', 'Percentual'],
                    rows: data.labels.map((label, index) => [
                        label, String(data.counts[index]), fmt(data.counts[index] * 100 / (total || 1), 1) + '%'
                    ]),
                    caption: 'Frequências · total ' + total
                };
            }
            const top = Math.max(...data.counts);
            return { headers: ['Indicador', 'Resultado'], rows: [['Total observado', String(total)], ['Categoria mais frequente', data.labels[data.counts.indexOf(top)]], ['Maior frequência', String(top)], ['Categorias', String(data.labels.length)]], caption: 'Resumo das respostas' };
        }
        const values = [...data.values];
        if (mode === 'raw') {
            const listed = values.slice(0, 30).map((value, index) => [String(index + 1), fmt(value), lesson.data.unit || '']);
            return { headers: ['Observação', 'Valor', 'Unidade'], rows: listed, caption: values.length > 30 ? `Primeiras 30 observações de ${values.length}` : 'Dados observados' };
        }
        if (mode === 'frequency') {
            const min = Math.min(...values);
            const max = Math.max(...values);
            const width = Number(data.binWidth) || (max - min || 1) / 5;
            const binCount = Math.max(1, Math.ceil((max - min || width) / width));
            const counts = Array(binCount).fill(0);
            values.forEach((value) => counts[Math.min(binCount - 1, Math.floor((value - min) / width))] += 1);
            let cumulative = 0;
            return { headers: ['Intervalo', 'Frequência', 'Acumulada'], rows: counts.map((count, index) => {
                cumulative += count;
                return [`[${fmt(min + index * width)}; ${fmt(min + (index + 1) * width)}${index === binCount - 1 ? ']' : ')'}`, String(count), String(cumulative)];
            }), caption: `Tabela de classes · largura ≈ ${fmt(width)}` };
        }
        const sorted = [...values].sort((a, b) => a - b);
        const counts = new Map();
        values.forEach((value) => counts.set(value, (counts.get(value) || 0) + 1));
        const maxFrequency = Math.max(...counts.values());
        const modes = [...counts.entries()].filter(([, frequency]) => frequency === maxFrequency && frequency > 1).map(([value]) => value);
        const modeText = modes.length ? modes.map((value) => fmt(value)).join(', ') : 'sem moda única';
        const sd = Math.sqrt(variance(values));
        return { headers: ['Medida', 'Valor', 'Interpretação'], rows: [
            ['n', String(values.length), 'observações'], ['Média', fmt(mean(values)), lesson.data.unit || ''], ['Mediana', fmt(median(values)), lesson.data.unit || ''],
            ['Moda', modeText, 'valor mais frequente'], ['Mínimo / máximo', `${fmt(sorted[0])} / ${fmt(sorted.at(-1))}`, lesson.data.unit || ''],
            ['Amplitude', fmt(sorted.at(-1) - sorted[0]), lesson.data.unit || ''], ['Desvio padrão amostral', fmt(sd), lesson.data.unit || ''],
            ['Q₁ / Q₃', `${fmt(quantile(values, 0.25))} / ${fmt(quantile(values, 0.75))}`, lesson.data.unit || '']
        ], caption: 'Resumo descritivo (quantis pelo método interpolado)' };
    }

    function fillTable(lab, lesson, data, parameter) {
        const mode = lab.dataset.tableMode || 'raw';
        const result = tableRows(lesson, data, mode, parameter);
        const table = lab.closest('.estatistica-lab-page')?.querySelector('.estatistica-table-card') ?? lab;
        const head = table.querySelector('[data-table-head]');
        const body = table.querySelector('[data-table-body]');
        const caption = table.querySelector('[data-table-caption]');
        const sortButton = table.querySelector('[data-sort]');
        if (!head || !body || !caption || !sortButton) throw new Error('A tabela deste módulo está incompleta.');
        const rows = [...result.rows];
        if (lab.dataset.sorted === 'true' && mode === 'raw' && data.kind === 'numeric' && lesson.visual !== 'compare') rows.sort((a, b) => Number(a[1].replace(',', '.')) - Number(b[1].replace(',', '.')));
        head.replaceChildren();
        body.replaceChildren();
        const headerRow = document.createElement('tr');
        result.headers.forEach((label) => { const cell = document.createElement('th'); cell.scope = 'col'; cell.textContent = label; headerRow.append(cell); });
        head.append(headerRow);
        rows.forEach((row) => { const tr = document.createElement('tr'); row.forEach((value) => { const cell = document.createElement('td'); cell.textContent = value; tr.append(cell); }); body.append(tr); });
        caption.textContent = result.caption;
        sortButton.hidden = mode !== 'raw' || data.kind !== 'numeric' || lesson.visual === 'compare' || ['sample-error', 'interval', 'binomial', 'normal', 'hypothesis'].includes(lesson.visual);
        sortButton.setAttribute('aria-pressed', String(lab.dataset.sorted === 'true'));
        sortButton.textContent = lab.dataset.sorted === 'true' ? 'Ordem original' : 'Ordenar valores';
        table.querySelectorAll('[data-table-mode]').forEach((button) => button.setAttribute('aria-selected', String(button.dataset.tableMode === mode)));
    }

    function setupLab(lab) {
        const index = Number(lab.dataset.lessonIndex);
        const lesson = lessons[index];
        const slider = lab.querySelector('[data-slider]');
        const sliderOutput = lab.querySelector('[data-slider-value]');
        const table = lab.closest('.estatistica-lab-page')?.querySelector('.estatistica-table-card') ?? lab;
        const chart = section.querySelector(`[data-lesson-index="${index}"]`)?.closest('.estatistica-lab-page')?.querySelector('.estatistica-plot');
        if (!slider || !sliderOutput || !chart) return;
        let animationFrame = 0;
        const animateButton = lab.querySelector('[data-animate]');
        const readout = lab.querySelector('[data-readout]');
        const readoutStatus = lab.querySelector('[data-readout-status]');
        const announceReadout = (prefix = '') => {
            if (readoutStatus && readout) readoutStatus.textContent = `${prefix}${readout.textContent}`;
        };
        const stopAnimation = (label = 'Animar variação') => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
            animationFrame = 0;
            animateButton?.setAttribute('aria-pressed', 'false');
            if (animateButton) animateButton.textContent = label;
        };
        const update = () => {
            const parameter = Number(slider.value);
            const mode = lesson.slider.mode;
            const data = currentData(lesson, parameter);
            sliderOutput.textContent = fmt(parameter, 2) + (mode === 'spread' || mode === 'group-spread' ? '×' : '');
            drawChart(chart, lesson, data, parameter);
            fillTable(lab, lesson, data, parameter);
            if (data.kind === 'categorical') {
                const total = data.counts.reduce((sum, count) => sum + count, 0);
                const largest = Math.max(...data.counts);
                readout.textContent = total + ' respostas · categoria mais frequente: ' + data.labels[data.counts.indexOf(largest)] + ' (' + fmt(largest * 100 / (total || 1), 1) + '%)';
            } else if (mode === 'sample-size' && lesson.visual === 'sampling') {
                const error = populationStandardDeviation(lesson.data.values) / Math.sqrt(parameter);
                readout.textContent = 'n em cada amostra = ' + Math.round(parameter) + ' · erro padrão ilustrativo ≈ ' + fmt(error) + (lesson.data.unit ? ' ' + lesson.data.unit : '');
            } else if (mode === 'sample-size' && lesson.visual === 'sample-error') {
                const margin = 1.96 * Math.sqrt(0.25 / parameter);
                readout.textContent = 'n = ' + Math.round(parameter) + ' · margem aproximada de 95% no caso conservador: ±' + fmt(margin * 100, 1) + ' pontos percentuais';
            } else if (mode === 'sample-size' && lesson.visual === 'interval') {
                const margin = 1.96 * Math.sqrt(0.52 * 0.48 / parameter);
                readout.textContent = 'n = ' + Math.round(parameter) + ' · estimativa ilustrativa 52% ± ' + fmt(margin * 100, 1) + ' pontos percentuais';
            } else if (lesson.visual === 'compare' && data.groups) {
                const [groupA, groupB] = data.groups;
                readout.textContent = 'Grupo A: media ' + fmt(mean(groupA)) + ', s = ' + fmt(Math.sqrt(variance(groupA))) + ' | Grupo B: media ' + fmt(mean(groupB)) + ', s = ' + fmt(Math.sqrt(variance(groupB)));
            } else if (lesson.visual === 'scatter' || lesson.visual === 'regression') {
                const xs = lesson.data.values;
                const center = mean(xs);
                const points = scatterPoints(xs, parameter, lesson.visual === 'regression');
                const yValues = points.map((point) => point.y);
                const covariance = points.reduce((sum, point) => sum + (point.x - center) * (point.y - mean(yValues)), 0) / Math.max(1, xs.length - 1);
                const r = covariance / (Math.sqrt(variance(xs)) * Math.sqrt(variance(yValues)) || 1);
                readout.textContent = 'n = ' + xs.length + ' pares | correlacao amostral aproximada r = ' + fmt(r, 3) + (lesson.visual === 'regression' ? ' | inclinacao da reta = ' + fmt(parameter * 0.65, 3) : '');
            } else if (lesson.visual === 'normal') {
                readout.textContent = 'z = ' + fmt(parameter, 2) + ' · área acumulada aproximada = ' + fmt(normalCdf(parameter) * 100, 2) + '%';
            } else if (lesson.visual === 'hypothesis') {
                const pValue = Math.min(1, 2 * (1 - normalCdf(Math.abs(parameter))));
                readout.textContent = 'z = ' + fmt(parameter, 2) + ' · valor-p bilateral aproximado = ' + fmt(pValue, 4) + ' · a relevância prática depende do tamanho do efeito';
            } else {
                readout.textContent = 'n = ' + data.values.length + ' · média ' + fmt(mean(data.values)) + ' ' + (lesson.data.unit || '') + ' · mediana ' + fmt(median(data.values)) + ' ' + (lesson.data.unit || '') + ' · desvio padrão s = ' + fmt(Math.sqrt(variance(data.values)));
            }
        };
        slider.addEventListener('input', () => { if (animationFrame) stopAnimation(); update(); });
        slider.addEventListener('change', () => announceReadout('Parâmetro atualizado. '));
        table.querySelectorAll('[data-table-mode]').forEach((button) => button.addEventListener('click', () => { lab.dataset.tableMode = button.dataset.tableMode; update(); }));
        table.querySelector('[data-sort]')?.addEventListener('click', () => { lab.dataset.sorted = String(lab.dataset.sorted !== 'true'); update(); });
        lab.querySelector('[data-reset]')?.addEventListener('click', () => { stopAnimation(); slider.value = lesson.slider.value; lab.dataset.sorted = 'false'; update(); announceReadout('Valores restaurados. '); });
        lab.querySelector('[data-animate]')?.addEventListener('click', (event) => {
            const button = event.currentTarget;
            const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
            if (animationFrame) { stopAnimation(motionPreference.matches ? 'Alternar extremos' : 'Animar variação'); announceReadout('Animação interrompida. '); return; }
            const start = Number(slider.value);
            const min = Number(slider.min);
            const max = Number(slider.max);
            if (motionPreference.matches) {
                slider.value = String(start === max ? min : max);
                update();
                button.textContent = 'Alternar extremos';
                button.setAttribute('aria-pressed', 'false');
                announceReadout('Movimento reduzido: extremo alternado sem animação. ');
                return;
            }
            const began = performance.now();
            const tick = (now) => {
                const progress = Math.min(1, (now - began) / 2600);
                const wave = (1 - Math.cos(progress * Math.PI * 2)) / 2;
                slider.value = String(min + (max - min) * wave);
                update();
                if (progress < 1) animationFrame = requestAnimationFrame(tick);
                else { slider.value = String(start); update(); stopAnimation(motionPreference.matches ? 'Alternar extremos' : 'Animar variação'); announceReadout('Animação concluída; valor inicial restaurado. '); }
            };
            button.textContent = 'Parar animação';
            button.setAttribute('aria-pressed', 'true');
            animationFrame = requestAnimationFrame(tick);
        });
        update();
    }

    section.querySelectorAll('.estatistica-controls').forEach((lab) => {
        try {
            setupLab(lab);
        } catch (error) {
            console.error(`Falha ao preparar o laboratório ${Number(lab.dataset.lessonIndex) + 1}:`, error);
            const readout = lab.querySelector('[data-readout]');
            if (readout) readout.textContent = 'Este painel encontrou um problema ao carregar. Os demais módulos continuam disponíveis.';
        }
    });
    let currentBookPage = initialPage;

    function writePageLocation(page, push = false) {
        const url = new URL(location.href);
        url.searchParams.delete('topico');
        url.searchParams.delete('indice');
        url.searchParams.set('pagina', String(page));
        history[push ? 'pushState' : 'replaceState']({ bookId: 'estatistica', page }, '', `${url.pathname}${url.search}${url.hash}`);
    }

    function navigateBookTo(page, push = true) {
        const target = Math.max(1, Math.min(totalBookPages, Math.trunc(Number(page)) || 1));
        if (push) {
            if (!new URLSearchParams(location.search).has('pagina')) writePageLocation(currentBookPage);
            writePageLocation(target, true);
        }
        window.dispatchEvent(new CustomEvent('edu-book:navigate', { detail: { bookId: 'estatistica', page: target, animate: true } }));
    }

    book.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;
        const topic = event.target.closest('[data-topic-index]');
        if (topic) navigateBookTo(Number(topic.dataset.bookPage));
    });
    document.querySelector('[data-open-toc]')?.addEventListener('click', () => navigateBookTo(2));
    window.addEventListener('edu-book:pagechange', (event) => {
        if (event.detail?.bookId !== 'estatistica') return;
        currentBookPage = Math.max(1, Math.min(totalBookPages, Number(event.detail.page) || 1));
        writePageLocation(currentBookPage);
    });
    window.addEventListener('edu-book:navigationcomplete', (event) => {
        if (event.detail?.bookId !== 'estatistica') return;
        section.querySelector(`[data-content-page="${event.detail.page}"] .estatistica-page`)?.focus({ preventScroll: true });
    });
    window.addEventListener('popstate', () => {
        const target = Number(new URLSearchParams(location.search).get('pagina')) || 1;
        window.dispatchEvent(new CustomEvent('edu-book:navigate', { detail: { bookId: 'estatistica', page: target, animate: true } }));
    });
}
