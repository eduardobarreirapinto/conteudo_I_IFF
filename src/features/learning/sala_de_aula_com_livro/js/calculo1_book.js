import { lessons } from './calculo1_content.js';

const section = document.querySelector('#livro-calculo-i');
const book = section?.querySelector('.book');
document.querySelectorAll('[data-topic-total]').forEach((counter) => {
    counter.textContent = String(lessons.length);
});
const minimumIndexPages = Math.ceil(lessons.length / 5);
// Um número ímpar de páginas de índice faz o conceito cair à esquerda e o laboratório à direita.
const indexPageCount = minimumIndexPages % 2 === 0 ? minimumIndexPages + 1 : minimumIndexPages;
const topicsPerIndexPage = Math.floor(lessons.length / indexPageCount);
const extraTopics = lessons.length % indexPageCount;
const topicGroups = Array.from({ length: indexPageCount }, (_, pageIndex) => {
    const topicCount = topicsPerIndexPage + (pageIndex < extraTopics ? 1 : 0);
    const firstTopic = pageIndex * topicsPerIndexPage + Math.min(pageIndex, extraTopics);
    const lastTopic = firstTopic + topicCount;
    return {
        title: `Tópicos ${String(firstTopic + 1).padStart(2, '0')}–${String(lastTopic).padStart(2, '0')}`,
        topics: Array.from({ length: lastTopic - firstTopic }, (_, offset) => firstTopic + offset)
    };
});
const topicIndexPage = new Map(topicGroups.flatMap((group, groupIndex) =>
    group.topics.map((topicIndex) => [topicIndex, groupIndex + 2])
));
const firstModulePage = topicGroups.length + 2;
const totalBookPages = firstModulePage + lessons.length * 2 - 1;

if (section && book) {
    const initialParams = new URLSearchParams(location.search);
    const requestedTopic = Number(initialParams.get('topico')) - 1;
    const legacyPage = initialParams.get('modo') === 'leitura' && Number.isInteger(requestedTopic) && requestedTopic >= 0
        ? firstModulePage + requestedTopic * 2
        : 1;
    const pageParameter = Number(initialParams.get('pagina')) || legacyPage;

    function appendPage(markup, pageClass = '') {
        const paper = document.createElement('div');
        paper.className = 'paper';
        paper.innerHTML = `<div class="front"><div class="front-content calculo-page ${pageClass}">${markup}</div></div><div class="back"></div>`;
        paper.querySelector('.calculo-page').tabIndex = -1;
        book.append(paper);
        return paper;
    }

    function pageHeader(kicker, title, summary = '') {
        return `<header class="calculo-page-head"><span class="calculo-page-kicker">${kicker}</span><h2>${title}</h2>${summary ? `<p class="calculo-lead">${summary}</p>` : ''}</header>`;
    }

    function renderContentsPage(group, groupIndex) {
        const pageNumber = groupIndex + 2;
        const buttons = group.topics.map((index) => {
            const lesson = lessons[index];
            const contentPage = firstModulePage + index * 2;
            return `<button class="calculo-topic-button" type="button" data-topic-index="${index}" data-toc-page="${pageNumber}" data-book-page="${contentPage}" aria-label="Abrir tópico ${index + 1}: ${lesson.title}"><span>${String(index + 1).padStart(2, '0')}</span><span>${lesson.title}</span></button>`;
        }).join('');

        return `${pageHeader(`ÍNDICE DO LIVRO · PÁGINA ${pageNumber - 1}`, group.title)}
            <div class="calculo-toc-grid">${buttons}</div>`;
    }

    function renderLessonPage(lesson, index) {
        const number = String(index + 1).padStart(2, '0');
        const steps = lesson.example.map((step) => `<li>${step}</li>`).join('');
        return `<div class="calculo-module-label">MÓDULO ${number} · CONCEITO</div>
            ${pageHeader(`LEITURA ${number} · ${lesson.subtitle}`, lesson.title, lesson.lead)}
            <section class="calculo-card calculo-card--soft"><h3>A ideia central</h3><p>${lesson.idea}</p></section>
            <div class="calculo-formula" role="math"><strong>${lesson.formula}</strong><span>${lesson.formulaNote}</span></div>
            <section class="calculo-worked"><h3>Exemplo resolvido, passo a passo</h3><ol>${steps}</ol></section>
            <p class="calculo-note"><strong>Fique atento:</strong> ${lesson.caution}</p>`;
    }

    function renderLabPage(lesson, index) {
        const number = String(index + 1).padStart(2, '0');
        const sliderId = `calculo-slider-${index + 1}`;
        const slider = lesson.slider;
        const isApplication = lesson.visual === 'applications';
        const animationButton = lesson.animation
            ? `<button type="button" data-play aria-pressed="false">▶ Animar a aproximação</button>`
            : '';
        const sideControl = lesson.visual === 'onesided'
            ? `<div class="calculo-control-line"><label for="${sliderId}-side">Lado de aproximação</label><select id="${sliderId}-side" data-side><option value="right">Pela direita · x=+d</option><option value="left">Pela esquerda · x=−d</option></select></div>`
            : '';
        const modes = isApplication
            ? `<div class="calculo-control-actions calculo-app-tabs" role="tablist" aria-label="Escolha uma aplicação">
                <button class="calculo-tab-button" type="button" role="tab" aria-selected="true" data-mode="area">Área</button>
                <button class="calculo-tab-button" type="button" role="tab" aria-selected="false" data-mode="volume">Volume</button>
                <button class="calculo-tab-button" type="button" role="tab" aria-selected="false" data-mode="length">Comprimento de arco</button>
                <button class="calculo-tab-button" type="button" role="tab" aria-selected="false" data-mode="surface">Superfície</button>
                <button class="calculo-tab-button" type="button" role="tab" aria-selected="false" data-mode="centroid">Centroide</button>
            </div>`
            : '';

        return `<div class="calculo-module-label">MÓDULO ${number} · LABORATÓRIO VISUAL</div>
            <div class="calculo-lab-title"><h2>${lesson.labTitle}</h2><span class="calculo-lab-badge">INTERATIVO</span></div>
            <p class="calculo-page-lead">${lesson.labIntro}</p>
            <div class="calculo-plot-card">
                <svg class="calculo-plot" viewBox="0 0 600 310" role="img" aria-label="Gráfico interativo: ${lesson.labTitle}" aria-describedby="calculo-meaning-${index}"></svg>
                <div class="calculo-chart-legend" aria-label="Legenda do gráfico">
                    <span class="calculo-legend-item"><span class="calculo-legend-dot"></span>função / acumulação</span>
                    <span class="calculo-legend-item"><span class="calculo-legend-dot calculo-legend-dot--violet"></span>taxa, referência ou comparação</span>
                    <span class="calculo-legend-item"><span class="calculo-legend-dot calculo-legend-dot--coral"></span>ponto em exploração</span>
                </div>
            </div>
            ${modes}
            <div class="calculo-controls" data-visual="${lesson.visual}" data-lesson-index="${index}">
                <div class="calculo-control-line">
                    <label for="${sliderId}">${slider.label}</label>
                    <input id="${sliderId}" type="range" min="${slider.min}" max="${slider.max}" step="${slider.step}" value="${slider.value}" data-slider aria-describedby="${sliderId}-value">
                    <output id="${sliderId}-value" for="${sliderId}" data-slider-value></output>
                </div>
                ${sideControl}
                <div class="calculo-control-actions">${animationButton}<button type="button" data-reset>Restaurar valores</button></div>
                <div class="calculo-readout" data-readout aria-live="off"></div>
                <span class="calculo-sr-only" data-readout-status role="status" aria-live="polite"></span>
            </div>
            <p class="calculo-note" id="calculo-meaning-${index}" data-lab-meaning><strong>O que observar:</strong> ${lesson.labMeaning}</p>
            <details class="calculo-lab-question"><summary>${lesson.challenge}</summary><p>${lesson.answer}</p></details>`;
    }

    topicGroups.forEach((group, index) => appendPage(renderContentsPage(group, index), 'calculo-index-page'));
    lessons.forEach((lesson, index) => {
        appendPage(renderLessonPage(lesson, index), 'calculo-lesson-page calculo-content-page');
        appendPage(renderLabPage(lesson, index), 'calculo-lesson-page calculo-lab-page');
    });
    section.dataset.initialPage = String(Math.max(1, Math.min(totalBookPages, Number(pageParameter) || 1)));


    const svgNumber = (value, digits = 1) => {
        if (!Number.isFinite(value)) return '—';
        return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: digits }).format(value);
    };

    function graphSvg({ xMin, xMax, yMin, yMax, series = [], lines = [], shades = [], rectangles = [], guides = [], points = [], extra = '' }) {
        const width = 600;
        const height = 310;
        const margin = { left: 51, right: 18, top: 18, bottom: 38 };
        const plotWidth = width - margin.left - margin.right;
        const plotHeight = height - margin.top - margin.bottom;
        const sx = (x) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
        const sy = (y) => margin.top + ((yMax - y) / (yMax - yMin)) * plotHeight;
        const parts = [];
        const xSteps = 6;
        const ySteps = 4;

        for (let index = 0; index <= xSteps; index += 1) {
            const value = xMin + ((xMax - xMin) * index) / xSteps;
            const x = sx(value);
            parts.push(`<line class="grid-line" x1="${x}" y1="${margin.top}" x2="${x}" y2="${height - margin.bottom}" />`);
            parts.push(`<text x="${x}" y="${height - 13}" text-anchor="middle">${svgNumber(value, 1)}</text>`);
        }
        for (let index = 0; index <= ySteps; index += 1) {
            const value = yMin + ((yMax - yMin) * index) / ySteps;
            const y = sy(value);
            parts.push(`<line class="grid-line" x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" />`);
            parts.push(`<text x="${margin.left - 8}" y="${y + 4}" text-anchor="end">${svgNumber(value, 1)}</text>`);
        }

        if (xMin <= 0 && xMax >= 0) {
            parts.push(`<line class="axis-line" x1="${sx(0)}" y1="${margin.top}" x2="${sx(0)}" y2="${height - margin.bottom}" />`);
        }
        if (yMin <= 0 && yMax >= 0) {
            parts.push(`<line class="axis-line" x1="${margin.left}" y1="${sy(0)}" x2="${width - margin.right}" y2="${sy(0)}" />`);
        }
        parts.push(`<text x="${width - margin.right - 2}" y="${height - 17}" text-anchor="end">x</text>`);
        parts.push(`<text x="${margin.left + 6}" y="${margin.top + 11}">y</text>`);

        const makePath = (fn, from = xMin, to = xMax, samples = 180) => {
            let path = '';
            let active = false;
            for (let index = 0; index <= samples; index += 1) {
                const x = from + ((to - from) * index) / samples;
                let y;
                try { y = fn(x); } catch { y = Number.NaN; }
                if (!Number.isFinite(y) || y < yMin - (yMax - yMin) * .5 || y > yMax + (yMax - yMin) * .5) {
                    active = false;
                    continue;
                }
                const command = active ? 'L' : 'M';
                path += `${command}${sx(x).toFixed(2)},${sy(y).toFixed(2)} `;
                active = true;
            }
            return path.trim();
        };

        for (const shade of shades) {
            const count = 70;
            const upper = [];
            const lower = [];
            let valid = true;
            for (let index = 0; index <= count; index += 1) {
                const x = shade.x0 + ((shade.x1 - shade.x0) * index) / count;
                const topY = shade.top(x);
                const bottomY = shade.bottom(x);
                if (!Number.isFinite(topY) || !Number.isFinite(bottomY)) { valid = false; break; }
                upper.push(`${sx(x).toFixed(2)},${sy(topY).toFixed(2)}`);
                lower.push(`${sx(x).toFixed(2)},${sy(bottomY).toFixed(2)}`);
            }
            if (valid) parts.push(`<polygon class="${shade.className ?? 'plot-fill'}" points="${upper.concat(lower.reverse()).join(' ')}" />`);
        }

        for (const rectangleSet of rectangles) {
            const count = Math.max(1, Math.trunc(rectangleSet.count));
            const dx = (rectangleSet.x1 - rectangleSet.x0) / count;
            for (let index = 0; index < count; index += 1) {
                const left = rectangleSet.x0 + dx * index;
                const sample = rectangleSet.sample === 'midpoint' ? left + dx / 2 : left;
                const value = rectangleSet.fn(sample);
                const baseline = rectangleSet.baseline ?? 0;
                const clippedValue = Math.max(yMin, Math.min(yMax, value));
                const clippedBase = Math.max(yMin, Math.min(yMax, baseline));
                const top = Math.min(sy(clippedValue), sy(clippedBase));
                const rectHeight = Math.max(0, Math.abs(sy(clippedBase) - sy(clippedValue)));
                parts.push(`<rect class="plot-rect" x="${sx(left) + .5}" y="${top}" width="${Math.max(0, sx(left + dx) - sx(left) - 1)}" height="${rectHeight}" />`);
            }
        }

        for (const guide of guides) {
            if (guide.type === 'v') {
                parts.push(`<line class="guide-line" x1="${sx(guide.value)}" y1="${margin.top}" x2="${sx(guide.value)}" y2="${height - margin.bottom}" />`);
            } else if (guide.type === 'h') {
                parts.push(`<line class="guide-line" x1="${margin.left}" y1="${sy(guide.value)}" x2="${width - margin.right}" y2="${sy(guide.value)}" />`);
            }
        }

        for (const line of lines) {
            parts.push(`<path class="${line.className ?? 'tangent-line'}" d="${makePath(line.fn, line.x0 ?? xMin, line.x1 ?? xMax, 100)}" />`);
        }
        for (const item of series) {
            parts.push(`<path class="${item.className ?? 'series-main'}" d="${makePath(item.fn, item.x0 ?? xMin, item.x1 ?? xMax)}" />`);
        }
        for (const point of points) {
            if (point.x < xMin || point.x > xMax || point.y < yMin || point.y > yMax) continue;
            const klass = point.className ?? 'plot-point-main';
            parts.push(`<circle class="${klass}" cx="${sx(point.x)}" cy="${sy(point.y)}" r="${point.radius ?? 5.5}" />`);
            if (point.label) parts.push(`<text x="${sx(point.x) + 8}" y="${sy(point.y) - 8}">${point.label}</text>`);
        }
        if (extra) parts.push(extra);
        return parts.join('');
    }

    function chartFor(visual, value, mode = 'area', side = 'right') {
        const x = value;
        switch (visual) {
            case 'secant': {
                const f = (t) => t * t;
                const h = Math.max(.04, x);
                const a = 1;
                const secantSlope = (f(a + h) - f(a)) / h;
                return {
                    xMin: -.4, xMax: 3, yMin: -.8, yMax: 8.8,
                    series: [{ fn: f }],
                    lines: [{ fn: (t) => f(a) + secantSlope * (t - a), className: 'series-secondary', x0: .15, x1: 2.65 }, { fn: (t) => f(a) + 2 * (t - a), className: 'tangent-line', x0: .15, x1: 2.65 }],
                    guides: [{ type: 'v', value: a }, { type: 'v', value: a + h }],
                    points: [{ x: a, y: f(a), className: 'plot-point-main' }, { x: a + h, y: f(a + h), className: 'plot-point' }],
                    readout: `<strong>inclinação da secante = ${svgNumber(secantSlope, 3)}</strong><span>Quando h→0, ela tende à inclinação da tangente: 2.</span>`
                };
            }
            case 'tangent': {
                const f = (t) => t * t;
                const slope = 2 * x;
                return {
                    xMin: -2, xMax: 2.6, yMin: -1, yMax: 7,
                    series: [{ fn: f }],
                    lines: [{ fn: (t) => f(x) + slope * (t - x), className: 'tangent-line', x0: -2, x1: 2.6 }],
                    points: [{ x, y: f(x), className: 'plot-point' }],
                    readout: `<strong>f(${svgNumber(x, 2)}) = ${svgNumber(f(x), 3)}; &nbsp; f′(${svgNumber(x, 2)}) = ${svgNumber(slope, 3)}</strong><span>A tangente local tem inclinação ${svgNumber(slope, 3)}.</span>`
                };
            }
            case 'chain': {
                const f = (t) => (t * t + 1) ** 2;
                const df = (t) => 4 * t * (t * t + 1);
                return {
                    xMin: -1.6, xMax: 1.6, yMin: -3, yMax: 17,
                    series: [{ fn: f }, { fn: df, className: 'series-secondary' }],
                    points: [{ x, y: f(x), className: 'plot-point' }],
                    readout: `<strong>F(${svgNumber(x, 2)}) = ${svgNumber(f(x), 3)}; &nbsp; F′(${svgNumber(x, 2)}) = ${svgNumber(df(x), 3)}</strong><span>F′(x)=4x(x²+1): derivada externa × derivada interna.</span>`
                };
            }
            case 'limit': {
                const f = (t) => t + 1;
                return {
                    xMin: .2, xMax: 1.8, yMin: .6, yMax: 3,
                    series: [{ fn: f }],
                    points: [{ x: 1, y: 2, className: 'plot-point', radius: 6 }, ...(Math.abs(x - 1) > .035 ? [{ x, y: f(x), className: 'plot-point-main', radius: 5 }] : [])],
                    guides: [{ type: 'v', value: 1 }, { type: 'h', value: 2 }],
                    readout: `<strong>x = ${svgNumber(x, 3)}; &nbsp; f(x) ≈ ${svgNumber(f(x), 3)}</strong><span>O limite é 2, embora a função original não tenha valor em x=1.</span>`
                };
            }
            case 'onesided': {
                const d = Math.max(.04, x);
                const sample = side === 'left' ? -d : d;
                const result = 1 / sample;
                return {
                    xMin: -2.2, xMax: 2.2, yMin: -8, yMax: 8,
                    series: [{ fn: (t) => 1 / t }],
                    guides: [{ type: 'v', value: 0 }],
                    points: [{ x: sample, y: result, className: 'plot-point' }],
                    readout: `<strong>x = ${svgNumber(sample, 3)}; &nbsp; 1/x = ${svgNumber(result, 3)}</strong><span>Pela ${side === 'left' ? 'esquerda: os valores tendem a −∞' : 'direita: os valores tendem a +∞'}.</span>`
                };
            }
            case 'curve-study': {
                const f = (t) => t ** 3 - 3 * t;
                const df = (t) => 3 * t * t - 3;
                const slope = df(x);
                return {
                    xMin: -1.8, xMax: 1.8, yMin: -6.5, yMax: 6.5,
                    series: [{ fn: f }, { fn: df, className: 'series-secondary' }],
                    lines: [{ fn: (t) => f(x) + slope * (t - x), className: 'tangent-line', x0: Math.max(-1.8, x - .6), x1: Math.min(1.8, x + .6) }],
                    points: [{ x, y: f(x), className: 'plot-point' }],
                    readout: `<strong>f(${svgNumber(x, 2)})=${svgNumber(f(x), 3)}; &nbsp; f′(${svgNumber(x, 2)})=${svgNumber(slope, 3)}</strong><span>Curva sólida: f. Tracejada: f′. A reta coral mostra a tangente local.</span>`
                };
            }
            case 'rational': {
                const f = (t) => (2 * t + 1) / (t - 1);
                const valueAtX = Math.abs(x - 1) < .015 ? null : f(x);
                return {
                    xMin: -4, xMax: 5, yMin: -8, yMax: 8,
                    series: [{ fn: f }],
                    guides: [{ type: 'v', value: 1 }, { type: 'h', value: 2 }],
                    points: valueAtX === null ? [] : [{ x, y: valueAtX, className: 'plot-point' }],
                    readout: valueAtX === null
                        ? '<strong>x = 1: a função não está definida.</strong><span>A linha vertical é uma assíntota.</span>'
                        : `<strong>f(${svgNumber(x, 2)}) = ${svgNumber(valueAtX, 3)}</strong><span>Assíntotas: x=1 e y=2.</span>`
                };
            }
            case 'optimization': {
                const area = x * (10 - x);
                return {
                    xMin: 0, xMax: 10, yMin: 0, yMax: 28,
                    series: [{ fn: (t) => t * (10 - t) }],
                    guides: [{ type: 'v', value: 5 }, { type: 'h', value: 25 }],
                    points: [{ x, y: area, className: 'plot-point' }, { x: 5, y: 25, className: 'plot-point-main' }],
                    readout: `<strong>lados: ${svgNumber(x, 2)} e ${svgNumber(10 - x, 2)}; &nbsp; área = ${svgNumber(area, 3)}</strong><span>Máximo global: 25 unidades², quando x=5.</span>`
                };
            }
            case 'exponential': {
                const sequence = (t) => (1 + 1 / t) ** t;
                return {
                    xMin: 1, xMax: 40, yMin: 1.8, yMax: 2.9,
                    series: [{ fn: sequence }],
                    guides: [{ type: 'h', value: Math.E }],
                    points: [{ x, y: sequence(x), className: 'plot-point' }],
                    readout: `<strong>(1 + 1/${Math.round(x)})<sup>${Math.round(x)}</sup> ≈ ${svgNumber(sequence(x), 5)}</strong><span>Referência para o limite: e ≈ 2,71828.</span>`
                };
            }
            case 'exp-derivative': {
                const f = (t) => Math.exp(t);
                const slope = f(x);
                return {
                    xMin: -2, xMax: 1.6, yMin: 0, yMax: 5.2,
                    series: [{ fn: f }],
                    lines: [{ fn: (t) => f(x) + slope * (t - x), className: 'tangent-line', x0: Math.max(-2, x - .8), x1: Math.min(1.6, x + .8) }],
                    points: [{ x, y: f(x), className: 'plot-point' }],
                    readout: `<strong>e<sup>${svgNumber(x, 2)}</sup> ≈ ${svgNumber(f(x), 4)}; &nbsp; inclinação ≈ ${svgNumber(slope, 4)}</strong><span>Para f(x)=eˣ, f′(x)=f(x).</span>`
                };
            }
            case 'sine-limit': {
                const ratio = (t) => Math.abs(t) < .0001 ? 1 : Math.sin(t) / t;
                return {
                    xMin: -1.7, xMax: 1.7, yMin: .45, yMax: 1.15,
                    series: [{ fn: ratio, className: 'series-secondary' }],
                    guides: [{ type: 'h', value: 1 }],
                    points: [{ x, y: ratio(x), className: 'plot-point' }],
                    readout: `<strong>sen(${svgNumber(x, 3)})/${svgNumber(x, 3)} ≈ ${svgNumber(ratio(x), 5)}</strong><span>Quando x→0, a razão tende a 1.</span>`
                };
            }
            case 'trig-derivative': {
                return {
                    xMin: -Math.PI, xMax: Math.PI, yMin: -1.5, yMax: 1.5,
                    series: [{ fn: Math.sin }, { fn: Math.cos, className: 'series-secondary' }],
                    lines: [{ fn: (t) => Math.sin(x) + Math.cos(x) * (t - x), className: 'tangent-line', x0: Math.max(-Math.PI, x - .65), x1: Math.min(Math.PI, x + .65) }],
                    points: [{ x, y: Math.sin(x), className: 'plot-point' }],
                    readout: `<strong>sen(x)=${svgNumber(Math.sin(x), 3)}; &nbsp; inclinação cos(x)=${svgNumber(Math.cos(x), 3)}</strong><span>Curva sólida: sen(x). Tracejada: cos(x).</span>`
                };
            }
            case 'lhopital': {
                const quotient = (t) => Math.abs(t) < .0001 ? 1 : (Math.exp(t) - 1) / t;
                const pointX = Math.abs(x) < .025 ? Math.sign(x || 1) * .025 : x;
                return {
                    xMin: -1.6, xMax: 1.6, yMin: .35, yMax: 2.6,
                    series: [{ fn: quotient }],
                    guides: [{ type: 'h', value: 1 }],
                    points: [{ x: pointX, y: quotient(pointX), className: 'plot-point' }],
                    readout: `<strong>(eˣ−1)/x ≈ ${svgNumber(quotient(pointX), 5)}; &nbsp; eˣ ≈ ${svgNumber(Math.exp(pointX), 5)}</strong><span>A razão das derivadas tende a 1 quando x→0.</span>`
                };
            }
            case 'related': {
                const area = Math.PI * x * x;
                const rate = 2 * Math.PI * x;
                return {
                    xMin: 0, xMax: 4, yMin: 0, yMax: 54,
                    series: [{ fn: (t) => Math.PI * t * t }, { fn: (t) => 2 * Math.PI * t, className: 'series-secondary' }],
                    points: [{ x, y: area, className: 'plot-point' }],
                    readout: `<strong>r=${svgNumber(x, 2)} m; &nbsp; A=${svgNumber(area, 3)} m²; &nbsp; dA/dr=${svgNumber(rate, 3)} m</strong><span>Se dr/dt=0,5 m/s, então dA/dt=${svgNumber(rate * .5, 3)} m²/s.</span>`
                };
            }
            case 'antiderivative': {
                const primitive = (t) => t ** 3 / 3 + x;
                const derivative = (t) => t * t;
                return {
                    xMin: -2.4, xMax: 2.4, yMin: -7, yMax: 7,
                    series: [{ fn: primitive }, { fn: derivative, className: 'series-secondary' }],
                    points: [{ x: 1, y: primitive(1), className: 'plot-point' }],
                    readout: `<strong>F(x)=x³/3 + C, com C=${svgNumber(x, 2)}</strong><span>F′(x)=x² não muda quando C muda.</span>`
                };
            }
            case 'by-parts': {
                const f = (t) => t * Math.exp(t);
                const integral = Math.exp(x) * (x - 1) + 1;
                return {
                    xMin: 0, xMax: 2.6, yMin: 0, yMax: 33,
                    series: [{ fn: f }],
                    shades: [{ x0: 0, x1: x, top: f, bottom: () => 0 }],
                    guides: [{ type: 'v', value: x }],
                    points: [{ x, y: f(x), className: 'plot-point' }],
                    readout: `<strong>∫₀ᵇ t eᵗdt = ${svgNumber(integral, 4)}</strong><span>Forma exata: eᵇ(b−1)+1, com b=${svgNumber(x, 2)}.</span>`
                };
            }
            case 'riemann': {
                const exact = 8 / 3;
                const n = Math.round(x);
                const dx = 2 / n;
                let sum = 0;
                for (let index = 0; index < n; index += 1) sum += (index * dx) ** 2 * dx;
                return {
                    xMin: 0, xMax: 2.1, yMin: 0, yMax: 4.4,
                    series: [{ fn: (t) => t * t }],
                    rectangles: [{ x0: 0, x1: 2, count: n, fn: (t) => t * t, sample: 'left' }],
                    points: [{ x: 2, y: 4, className: 'plot-point-main' }],
                    readout: `<strong>n=${n}; &nbsp; soma à esquerda ≈ ${svgNumber(sum, 5)}</strong><span>Valor exato: 8/3 ≈ ${svgNumber(exact, 5)}; erro atual ≈ ${svgNumber(Math.abs(exact - sum), 5)}.</span>`
                };
            }
            case 'ftc': {
                const f = (t) => t * t;
                const accumulation = x ** 3 / 3;
                return {
                    xMin: 0, xMax: 2.1, yMin: 0, yMax: 4.6,
                    series: [{ fn: f }],
                    shades: [{ x0: 0, x1: x, top: f, bottom: () => 0 }],
                    guides: [{ type: 'v', value: x }],
                    points: [{ x, y: f(x), className: 'plot-point' }],
                    readout: `<strong>A(${svgNumber(x, 2)})=${svgNumber(accumulation, 4)}; &nbsp; A′(x)=f(x)=${svgNumber(f(x), 4)}</strong><span>A área acumulada muda a uma taxa igual à altura atual da curva.</span>`
                };
            }
            case 'substitution': {
                const f = (t) => 2 * t * Math.cos(t * t);
                const integral = Math.sin(x * x);
                return {
                    xMin: 0, xMax: 1.9, yMin: -3.8, yMax: 3.8,
                    series: [{ fn: f }],
                    shades: [{ x0: 0, x1: x, top: f, bottom: () => 0 }],
                    guides: [{ type: 'v', value: x }],
                    points: [{ x, y: f(x), className: 'plot-point' }],
                    readout: `<strong>u=b²=${svgNumber(x * x, 4)}; &nbsp; integral exata = sen(b²)=${svgNumber(integral, 5)}</strong><span>O fator 2x dx acompanha du=d(x²).</span>`
                };
            }
            case 'rational-integral': {
                const f = (t) => 1 / (1 + t * t);
                const integral = Math.atan(x);
                return {
                    xMin: 0, xMax: 4.2, yMin: 0, yMax: 1.15,
                    series: [{ fn: f }],
                    shades: [{ x0: 0, x1: x, top: f, bottom: () => 0 }],
                    guides: [{ type: 'v', value: x }],
                    points: [{ x, y: f(x), className: 'plot-point' }],
                    readout: `<strong>∫₀ᵇ dx/(1+x²)=arctan(b)=${svgNumber(integral, 5)} rad</strong><span>A derivada de arctan(b) é 1/(1+b²).</span>`
                };
            }
            case 'applications': {
                const b = Math.max(.1, Math.min(1, x));
                if (mode === 'centroid') {
                    const f = (t) => t * t;
                    const xbar = 3 * b / 4;
                    const ybar = 3 * b * b / 10;
                    return {
                        xMin: 0, xMax: 1.1, yMin: 0, yMax: 1.1,
                        series: [{ fn: f }],
                        shades: [{ x0: 0, x1: b, top: f, bottom: () => 0 }],
                        points: [{ x: xbar, y: ybar, className: 'plot-point', radius: 7, label: 'centroide' }],
                        guides: [{ type: 'v', value: xbar }, { type: 'h', value: ybar }],
                        readout: `<strong>centroide ≈ (${svgNumber(xbar, 3)}, ${svgNumber(ybar, 3)})</strong><span>Região sob y=x², de 0 a b=${svgNumber(b, 2)}, com densidade uniforme.</span>`
                    };
                }
                const outer = (t) => t;
                const inner = (t) => t * t;
                if (mode === 'volume') {
                    const volume = Math.PI * (b ** 3 / 3 - b ** 5 / 5);
                    const inset = `<g transform="translate(485 55)"><ellipse cx="0" cy="0" rx="47" ry="15" fill="#b7e5dc" stroke="#1d7c81" stroke-width="2"/><ellipse cx="0" cy="0" rx="22" ry="7" fill="#fffefa" stroke="#7868ca" stroke-width="2"/><path d="M-47 0v60c0 9 21 16 47 16s47-7 47-16V0M-22 0v54c0 4 10 7 22 7s22-3 22-7V0" fill="#b7e5dc" fill-opacity=".38" stroke="#1d7c81" stroke-width="1.5"/><text x="0" y="96" text-anchor="middle">arruela em x=b</text></g>`;
                    return {
                        xMin: 0, xMax: 1.1, yMin: 0, yMax: 1.15,
                        series: [{ fn: outer }, { fn: inner, className: 'series-secondary' }],
                        shades: [{ x0: 0, x1: b, top: outer, bottom: inner, className: 'plot-fill' }],
                        guides: [{ type: 'v', value: b }],
                        points: [{ x: b, y: outer(b), className: 'plot-point' }, { x: b, y: inner(b), className: 'plot-point-main' }],
                        extra: inset,
                        readout: `<strong>V até b=${svgNumber(b, 2)}: ${svgNumber(volume, 5)} unidades³</strong><span>V=π∫₀ᵇ(x²−x⁴)dx; raios: R=b e r=b².</span>`
                    };
                }
                if (mode === 'surface') {
                    const surface = Math.PI * Math.SQRT2 * b * b;
                    const f = (t) => t;
                    const cone = `<g transform="translate(490 65)"><ellipse cx="0" cy="65" rx="39" ry="12" fill="#b7e5dc" fill-opacity=".42" stroke="#1d7c81" stroke-width="2"/><path d="M0 0L-39 65M0 0L39 65" fill="none" stroke="#1d7c81" stroke-width="2.5"/><path d="M0 0V65" stroke="#7868ca" stroke-dasharray="4 4"/><circle cx="0" cy="0" r="4" fill="#d76a52"/><text x="0" y="98" text-anchor="middle">superfície cônica</text></g>`;
                    return {
                        xMin: 0, xMax: 1.1, yMin: 0, yMax: 1.15,
                        series: [{ fn: f }],
                        shades: [{ x0: 0, x1: b, top: f, bottom: () => 0 }],
                        guides: [{ type: 'v', value: b }],
                        points: [{ x: b, y: b, className: 'plot-point' }],
                        extra: cone,
                        readout: `<strong>S até b=${svgNumber(b, 2)}: ${svgNumber(surface, 5)} unidades²</strong><span>S=2π∫₀ᵇ x√2 dx=π√2 b²; rotação de y=x em torno do eixo x.</span>`
                    };
                }
                if (mode === 'length') {
                    const length = Math.SQRT2 * b;
                    return {
                        xMin: 0, xMax: 1.1, yMin: 0, yMax: 1.15,
                        series: [{ fn: (t) => t, x0: 0, x1: b, className: 'series-secondary' }],
                        guides: [{ type: 'v', value: b }],
                        points: [{ x: b, y: b, className: 'plot-point' }],
                        readout: `<strong>L até b=${svgNumber(b, 2)}: ${svgNumber(length, 5)} unidades</strong><span>L=∫₀ᵇ√(1+(y′)²)dx; para y=x, L=√2 b.</span>`
                    };
                }
                const area = b * b / 2 - b ** 3 / 3;
                return {
                    xMin: 0, xMax: 1.1, yMin: 0, yMax: 1.15,
                    series: [{ fn: outer }, { fn: inner, className: 'series-secondary' }],
                    shades: [{ x0: 0, x1: b, top: outer, bottom: inner }],
                    guides: [{ type: 'v', value: b }],
                    points: [{ x: b, y: outer(b), className: 'plot-point' }],
                    readout: `<strong>área até b=${svgNumber(b, 2)}: ${svgNumber(area, 5)} unidades²</strong><span>A=∫₀ᵇ(x−x²)dx; no intervalo [0,1], a curva de cima é y=x.</span>`
                };
            }
            default:
                return { xMin: -1, xMax: 1, yMin: -1, yMax: 1, readout: '<strong>Gráfico interativo</strong>' };
        }
    }

    function setupLab(lab) {
        const slider = lab.querySelector('[data-slider]');
        const sliderValue = lab.querySelector('[data-slider-value]');
        const chart = lab.closest('.calculo-page')?.querySelector('.calculo-plot');
        const readout = lab.querySelector('[data-readout]');
        const readoutStatus = lab.querySelector('[data-readout-status]');
        const sideSelect = lab.querySelector('[data-side]');
        const type = lab.dataset.visual;
        const lesson = lessons[Number(lab.dataset.lessonIndex)];
        if (!slider || !chart || !readout || !lesson) return;

        let mode = 'area';
        let frame = 0;
        let hasPlayed = false;
        const playButton = lab.querySelector('[data-play]');

        function stopAnimation(label = '▶ Animar a aproximação') {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            playButton?.setAttribute('aria-pressed', 'false');
            if (playButton) playButton.textContent = label;
        }

        function update() {
            const value = Number(slider.value);
            if (sliderValue) sliderValue.textContent = `${svgNumber(value, 3)}${lesson.slider.unit ? ` ${lesson.slider.unit}` : ''}`;
            const config = chartFor(type, value, mode, sideSelect?.value ?? 'right');
            chart.innerHTML = graphSvg(config);
            readout.innerHTML = config.readout;
        }

        function announceReadout(prefix = '') {
            if (readoutStatus) readoutStatus.textContent = `${prefix}${readout.textContent}`;
        }

        slider.addEventListener('input', () => {
            if (frame) stopAnimation();
            update();
        });
        slider.addEventListener('change', () => announceReadout('Parâmetro atualizado. '));
        sideSelect?.addEventListener('change', () => { update(); announceReadout('Lado atualizado. '); });
        lab.querySelectorAll('[data-mode]').forEach((button) => {
            button.addEventListener('click', () => {
                mode = button.dataset.mode;
                lab.querySelectorAll('[data-mode]').forEach((tab) => tab.setAttribute('aria-selected', String(tab === button)));
                update();
                announceReadout('Visualização atualizada. ');
            });
        });

        lab.querySelector('[data-reset]')?.addEventListener('click', () => {
            stopAnimation();
            hasPlayed = false;
            slider.value = String(lesson.slider.value);
            if (sideSelect) sideSelect.value = 'right';
            mode = 'area';
            lab.querySelectorAll('[data-mode]').forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.mode === 'area')));
            update();
            announceReadout('Valores restaurados. ');
        });

        playButton?.addEventListener('click', () => {
            if (frame) {
                stopAnimation();
                announceReadout('Animação interrompida. ');
                return;
            }

            if (hasPlayed) {
                slider.value = String(lesson.slider.value);
                update();
                hasPlayed = false;
            }

            const start = Number(slider.value);
            const min = Number(slider.min);
            const max = Number(slider.max);
            const target = lesson.animation === 'approach-one' ? 1
                : lesson.animation === 'approach-zero' ? 0
                    : lesson.animation === 'approach-min' ? min : max;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                slider.value = String(target);
                update();
                hasPlayed = true;
                playButton.setAttribute('aria-pressed', 'false');
                playButton.textContent = '↻ Mostrar aproximação novamente';
                announceReadout('Movimento reduzido: ponto final mostrado sem animação. ');
                return;
            }
            const beginning = performance.now();
            const duration = lesson.animation === 'refine-max' ? 2400 : 1700;
            playButton.setAttribute('aria-pressed', 'true');
            playButton.textContent = '■ Parar animação';

            const tick = (now) => {
                const progress = Math.min(1, (now - beginning) / duration);
                const eased = 1 - (1 - progress) ** 3;
                slider.value = String(Math.max(min, Math.min(max, start + (target - start) * eased)));
                update();
                if (progress < 1) {
                    frame = requestAnimationFrame(tick);
                } else {
                    frame = 0;
                    hasPlayed = true;
                    playButton.setAttribute('aria-pressed', 'false');
                    playButton.textContent = '↻ Animar novamente';
                    announceReadout('Animação concluída. ');
                }
            };
            frame = requestAnimationFrame(tick);
        });

        update();
    }

    book.querySelectorAll('.calculo-controls[data-visual]').forEach(setupLab);
    await import('./book_navigation.js');

    let currentBookPage = Number(section.dataset.initialPage) || 1;

    function writePageLocation(page, { push = false } = {}) {
        const url = new URL(window.location.href);
        url.searchParams.delete('modo');
        url.searchParams.delete('topico');
        url.searchParams.delete('indice');
        url.searchParams.set('pagina', String(page));
        const method = push ? 'pushState' : 'replaceState';
        window.history[method]({ bookId: 'calculo-i', page }, '', `${url.pathname}${url.search}${url.hash}`);
    }

    function navigateBookTo(page, { push = true, animate = true } = {}) {
        const target = Math.max(1, Math.min(totalBookPages, Math.trunc(Number(page)) || 1));
        if (push) {
            if (!new URLSearchParams(window.location.search).has('pagina')) writePageLocation(currentBookPage);
            writePageLocation(target, { push: true });
        }
        window.dispatchEvent(new CustomEvent('edu-book:navigate', {
            detail: { bookId: 'calculo-i', page: target, animate }
        }));
    }

    book.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest('[data-topic-index]');
        if (button) navigateBookTo(Number(button.dataset.bookPage));
    });

    document.querySelector('[data-open-toc]')?.addEventListener('click', () => navigateBookTo(2));

    window.addEventListener('edu-book:pagechange', (event) => {
        if (event.detail?.bookId !== 'calculo-i') return;
        currentBookPage = Math.max(1, Math.min(totalBookPages, Number(event.detail.page) || 1));
        writePageLocation(currentBookPage);
    });

    window.addEventListener('edu-book:navigationcomplete', (event) => {
        if (event.detail?.bookId !== 'calculo-i') return;
        const destination = section.querySelector(`[data-content-page="${event.detail.page}"] .calculo-page`);
        destination?.focus({ preventScroll: true });
    });

    window.addEventListener('popstate', () => {
        const params = new URLSearchParams(window.location.search);
        const topicIndex = Number(params.get('topico')) - 1;
        const target = Number(params.get('pagina')) || (Number.isInteger(topicIndex) && topicIndex >= 0
            ? firstModulePage + topicIndex * 2
            : 1);
        window.dispatchEvent(new CustomEvent('edu-book:navigate', {
            detail: { bookId: 'calculo-i', page: target, animate: true }
        }));
    });
}
