import { attachLessonReturnLink } from '../../../navigation/bookReturn.js';
import { LESSON_CODE_COMMENTS } from './lessonCodeComments.js';
import { getLessonArrowDirection } from './lessonKeyboard.js';

const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const pythonKeywords = /^(?:False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)$/;

function highlightPython(source) {
    const tokenPattern = /#.*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\s*\()/g;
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

function renderInlineCode(text) {
    return escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');
}

function renderIntro(intro) {
    return String(intro || '')
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph) => `<p class="lesson-lead">${renderInlineCode(paragraph).replaceAll('\n', '<br>')}</p>`)
        .join('');
}

function copyText(text) {
    if (typeof navigator.clipboard?.writeText === 'function') return navigator.clipboard.writeText(text);

    return new Promise((resolve, reject) => {
        const temporary = document.createElement('textarea');
        temporary.value = text;
        temporary.setAttribute('readonly', '');
        temporary.style.position = 'fixed';
        temporary.style.opacity = '0';
        document.body.appendChild(temporary);
        temporary.select();
        const copied = document.execCommand('copy');
        temporary.remove();
        if (copied) resolve();
        else reject(new Error('Não foi possível copiar o código.'));
    });
}

const chartPalette = ['#514cc4', '#268d99', '#e08a31', '#b85476'];

function formatTick(value) {
    if (Math.abs(value) < 0.01 && value !== 0) return value.toExponential(1);
    const digits = Math.abs(value - Math.round(value)) < 1e-8 ? 0 : Math.abs(value) < 10 ? 1 : 0;
    return Number(value.toFixed(digits)).toString();
}

function quantile(values, probability) {
    const sorted = [...values].sort((a, b) => a - b);
    const position = (sorted.length - 1) * probability;
    const lower = Math.floor(position);
    const fraction = position - lower;
    return sorted[lower] + (sorted[Math.min(lower + 1, sorted.length - 1)] - sorted[lower]) * fraction;
}

function renderChartPanel(panel, panelIndex) {
    const width = 380;
    const height = 270;
    const left = 58;
    const right = 18;
    const top = 40;
    const bottom = 55;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;
    let type = panel.type || 'line';
    let xValues = Array.isArray(panel.x) ? [...panel.x] : [];
    let yValues = Array.isArray(panel.y) ? [...panel.y].map(Number) : [];
    let categoryLabels = null;

    if (type === 'histogram') {
        const values = (panel.values || []).map(Number);
        const requestedEdges = Array.isArray(panel.binEdges) ? panel.binEdges.map(Number) : [];
        const bins = Math.max(1, requestedEdges.length > 1 ? requestedEdges.length - 1 : Number(panel.bins) || 5);
        let min = Math.min(...values);
        let max = Math.max(...values);
        if (min === max) max = min + 1;
        const edges = requestedEdges.length > 1 ? requestedEdges : Array.from({ length: bins + 1 }, (_, index) => min + ((max - min) * index) / bins);
        const frequencies = Array(bins).fill(0);
        values.forEach((value) => {
            if (value < edges[0] || value > edges.at(-1)) return;
            const index = value === edges.at(-1)
                ? bins - 1
                : edges.findIndex((edge, edgeIndex) => edgeIndex < bins && value >= edge && value < edges[edgeIndex + 1]);
            if (index >= 0 && index < bins) frequencies[index] += 1;
        });
        categoryLabels = frequencies.map((_, index) => {
            const start = edges[index];
            const end = edges[index + 1];
            return `${formatTick(start)}–${formatTick(end)}`;
        });
        xValues = frequencies.map((_, index) => index);
        yValues = frequencies;
        type = 'bar';
    }

    if (type === 'boxplot') {
        yValues = (panel.values || []).map(Number);
        xValues = [0];
        categoryLabels = [''];
    }

    const hasCategories = Array.isArray(categoryLabels) || (type === 'bar' && xValues.some((value) => typeof value === 'string'));
    if (!categoryLabels && hasCategories) categoryLabels = xValues.map(String);
    if (xValues.length === 0) xValues = yValues.map((_, index) => index + 1);

    const xNumbers = hasCategories ? xValues.map((_, index) => index) : xValues.map(Number);
    if (!hasCategories && panel.xError) {
        panel.xError.forEach((error, index) => {
            const value = Number(xValues[index]);
            const extent = Number(error) || 0;
            xNumbers.push(value - extent, value + extent);
        });
    }
    let xMin = Math.min(...xNumbers);
    let xMax = Math.max(...xNumbers);
    if (!Number.isFinite(xMin) || !Number.isFinite(xMax)) { xMin = 0; xMax = 1; }
    if (xMin === xMax) { xMin -= 1; xMax += 1; }

    let yMin = Math.min(...yValues);
    let yMax = Math.max(...yValues);
    if (type === 'bar') yMin = Math.min(0, yMin);
    if (type === 'boxplot') {
        yMin = Math.min(...yValues);
        yMax = Math.max(...yValues);
    }
    if (panel.yError) {
        yMin = Math.min(yMin, ...yValues.map((value, index) => value - Number(panel.yError[index] || 0)));
        yMax = Math.max(yMax, ...yValues.map((value, index) => value + Number(panel.yError[index] || 0)));
    }
    const logScale = panel.yScale === 'log';
    if (logScale) {
        const positives = yValues.filter((value) => value > 0);
        yMin = Math.min(...positives);
        yMax = Math.max(...positives);
        if (yMin === yMax) { yMin /= 10; yMax *= 10; }
        yMin = 10 ** Math.floor(Math.log10(yMin));
        yMax = 10 ** Math.ceil(Math.log10(yMax));
    } else {
        if (!Number.isFinite(yMin) || !Number.isFinite(yMax)) { yMin = 0; yMax = 1; }
        if (type !== 'bar' && type !== 'boxplot' && yMin !== yMax) {
            const padding = (yMax - yMin) * 0.12;
            yMin -= padding;
            yMax += padding;
        }
        if (yMin === yMax) { yMin -= 1; yMax += 1; }
        if (type === 'bar' && yMax > 0) yMax *= 1.12;
    }

    const requestedYLimits = Array.isArray(panel.yLimits) ? panel.yLimits.map(Number) : null;
    if (requestedYLimits?.length === 2
        && requestedYLimits.every(Number.isFinite)
        && requestedYLimits[0] < requestedYLimits[1]
        && (!logScale || requestedYLimits[0] > 0)) {
        [yMin, yMax] = requestedYLimits;
    }

    const yTransform = (value) => logScale ? Math.log10(value) : value;
    const transformedMin = yTransform(yMin);
    const transformedMax = yTransform(yMax);
    const xPosition = (value, index) => hasCategories
        ? left + ((index + 0.5) / Math.max(1, xValues.length)) * plotWidth
        : left + ((Number(value) - xMin) / (xMax - xMin)) * plotWidth;
    const yPosition = (value) => top + plotHeight - ((yTransform(Number(value)) - transformedMin) / (transformedMax - transformedMin)) * plotHeight;
    const yTicks = logScale
        ? Array.from({ length: Math.max(1, Math.round(Math.log10(yMax) - Math.log10(yMin)) + 1) }, (_, index) => 10 ** (Math.log10(yMin) + index))
        : Array.from({ length: 5 }, (_, index) => yMin + ((yMax - yMin) * index) / 4);

    let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(panel.title || 'Gráfico esperado')}">`;
    svg += `<text class="chart-title" x="${width / 2}" y="20" text-anchor="middle">${escapeHtml(panel.title || 'Gráfico esperado')}</text>`;
    yTicks.forEach((tick) => {
        const y = yPosition(tick);
        svg += `<line class="chart-gridline" x1="${left}" y1="${y}" x2="${width - right}" y2="${y}" />`;
        svg += `<text class="chart-tick" x="${left - 8}" y="${y + 4}" text-anchor="end">${escapeHtml(formatTick(tick))}</text>`;
    });
    svg += `<line class="chart-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top + plotHeight}" />`;
    svg += `<line class="chart-axis" x1="${left}" y1="${top + plotHeight}" x2="${width - right}" y2="${top + plotHeight}" />`;

    if (hasCategories) {
        categoryLabels.forEach((label, index) => {
            const x = xPosition(xValues[index], index);
            svg += `<line class="chart-gridline chart-gridline--vertical" x1="${x}" y1="${top + plotHeight}" x2="${x}" y2="${top + plotHeight + 4}" />`;
            svg += `<text class="chart-tick" x="${x}" y="${top + plotHeight + 17}" text-anchor="middle">${escapeHtml(label)}</text>`;
        });
    } else {
        const tickLabels = Array.isArray(panel.xTicks) && panel.xTicks.length === xValues.length
            ? panel.xTicks.map((label, index) => ({ x: xPosition(xValues[index], index), label }))
            : Array.from({ length: 5 }, (_, index) => {
                const value = xMin + ((xMax - xMin) * index) / 4;
                return { x: xPosition(value, index), label: formatTick(value) };
            });
        tickLabels.forEach(({ x, label }) => {
            svg += `<line class="chart-gridline chart-gridline--vertical" x1="${x}" y1="${top + plotHeight}" x2="${x}" y2="${top + plotHeight + 4}" />`;
            svg += `<text class="chart-tick" x="${x}" y="${top + plotHeight + 17}" text-anchor="middle">${escapeHtml(label)}</text>`;
        });
    }

    const color = chartPalette[panelIndex % chartPalette.length];
    if (type === 'line' || type === 'scatter') {
        const points = xValues.map((value, index) => [xPosition(value, index), yPosition(yValues[index])]);
        if (type === 'line') {
            svg += `<polyline class="chart-line" stroke="${color}" points="${points.map(([x, y]) => `${x},${y}`).join(' ')}" />`;
        }
        points.forEach(([x, y]) => {
            svg += `<circle class="chart-point" cx="${x}" cy="${y}" r="4" fill="${color}" />`;
        });
    } else if (type === 'bar') {
        const slotWidth = plotWidth / Math.max(1, yValues.length);
        const barWidth = slotWidth * 0.58;
        const baseline = yPosition(0);
        yValues.forEach((value, index) => {
            const x = xPosition(xValues[index], index) - barWidth / 2;
            const y = yPosition(value);
            const height = Math.max(1, baseline - y);
            svg += `<rect class="chart-bar" x="${x}" y="${y}" width="${barWidth}" height="${height}" fill="${color}" />`;
        });
    } else if (type === 'boxplot') {
        const sorted = [...yValues].sort((a, b) => a - b);
        const low = sorted[0];
        const high = sorted[sorted.length - 1];
        const q1 = quantile(sorted, 0.25);
        const median = quantile(sorted, 0.5);
        const q3 = quantile(sorted, 0.75);
        const x = left + plotWidth / 2;
        const boxWidth = 58;
        svg += `<line class="chart-whisker" x1="${x}" y1="${yPosition(high)}" x2="${x}" y2="${yPosition(q3)}" />`;
        svg += `<line class="chart-whisker" x1="${x}" y1="${yPosition(q1)}" x2="${x}" y2="${yPosition(low)}" />`;
        svg += `<line class="chart-whisker" x1="${x - boxWidth / 3}" y1="${yPosition(high)}" x2="${x + boxWidth / 3}" y2="${yPosition(high)}" />`;
        svg += `<line class="chart-whisker" x1="${x - boxWidth / 3}" y1="${yPosition(low)}" x2="${x + boxWidth / 3}" y2="${yPosition(low)}" />`;
        svg += `<rect class="chart-box" x="${x - boxWidth / 2}" y="${yPosition(q3)}" width="${boxWidth}" height="${Math.max(1, yPosition(q1) - yPosition(q3))}" fill="${color}" />`;
        svg += `<line class="chart-median" x1="${x - boxWidth / 2}" y1="${yPosition(median)}" x2="${x + boxWidth / 2}" y2="${yPosition(median)}" />`;
    } else if (type === 'errorbar') {
        yValues.forEach((value, index) => {
            const x = xPosition(xValues[index], index);
            const y = yPosition(value);
            if (panel.yError) {
                const error = Number(panel.yError[index] || 0);
                const yHigh = yPosition(value + error);
                const yLow = yPosition(value - error);
                svg += `<line class="chart-errorbar" x1="${x}" y1="${yHigh}" x2="${x}" y2="${yLow}" />`;
                svg += `<line class="chart-errorbar" x1="${x - 5}" y1="${yHigh}" x2="${x + 5}" y2="${yHigh}" />`;
                svg += `<line class="chart-errorbar" x1="${x - 5}" y1="${yLow}" x2="${x + 5}" y2="${yLow}" />`;
            }
            if (panel.xError) {
                const error = Number(panel.xError[index] || 0);
                const xLow = xPosition(xValues[index] - error, index);
                const xHigh = xPosition(xValues[index] + error, index);
                svg += `<line class="chart-errorbar" x1="${xLow}" y1="${y}" x2="${xHigh}" y2="${y}" />`;
                svg += `<line class="chart-errorbar" x1="${xLow}" y1="${y - 5}" x2="${xLow}" y2="${y + 5}" />`;
                svg += `<line class="chart-errorbar" x1="${xHigh}" y1="${y - 5}" x2="${xHigh}" y2="${y + 5}" />`;
            }
            svg += `<circle class="chart-point" cx="${x}" cy="${y}" r="4" fill="${color}" />`;
        });
    }

    if (panel.annotation && Number.isFinite(Number(panel.annotation.x)) && Number.isFinite(Number(panel.annotation.y))) {
        const x = xPosition(Number(panel.annotation.x), 0);
        const y = yPosition(Number(panel.annotation.y));
        svg += `<line class="chart-annotation-line" x1="${x - 22}" y1="${y + 23}" x2="${x - 3}" y2="${y + 3}" />`;
        svg += `<text class="chart-annotation" x="${x - 28}" y="${y + 31}" text-anchor="end">${escapeHtml(panel.annotation.text || '')}</text>`;
    }
    if (panel.legend) {
        svg += `<line class="chart-line" stroke="${color}" x1="${width - 104}" y1="${top + 10}" x2="${width - 84}" y2="${top + 10}" />`;
        svg += `<text class="chart-legend" x="${width - 78}" y="${top + 14}">${escapeHtml(panel.legend)}</text>`;
    }
    svg += `<text class="chart-axis-label" x="${left + plotWidth / 2}" y="${height - 7}" text-anchor="middle">${escapeHtml(panel.xLabel || '')}</text>`;
    svg += `<text class="chart-axis-label" transform="translate(14 ${top + plotHeight / 2}) rotate(-90)" text-anchor="middle">${escapeHtml(panel.yLabel || '')}</text>`;
    svg += '</svg>';

    return `<figure class="chart-panel">${svg}<figcaption>Gráfico esperado a partir dos dados do exemplo</figcaption></figure>`;
}

function renderChart(chart) {
    const panels = Array.isArray(chart.panels) ? chart.panels : [chart];
    return `<div class="chart-preview${panels.length > 1 ? ' chart-preview--grid' : ''}">${panels.map(renderChartPanel).join('')}</div>`;
}

function renderTable(table) {
    if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return '';

    const headers = table.headers.map((header) => String(header));
    const rows = table.rows.map((row) => Array.isArray(row)
        ? row
        : headers.map((header) => row?.[header] ?? null));
    const caption = String(table.caption ?? 'Tabela do exemplo');
    const head = headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join('');
    const body = rows.map((row) => `<tr>${headers.map((_, index) => {
        const value = row[index];
        const isMissing = value === null || value === undefined;
        return `<td${isMissing ? ' class="visual-table-missing"' : ''}>${isMissing ? 'NaN' : escapeHtml(value)}</td>`;
    }).join('')}</tr>`).join('');

    return `<div class="visual-table-scroll" role="region" aria-label="${escapeHtml(caption)}" tabindex="0"><table class="visual-table"><caption>${escapeHtml(caption)}<span>${rows.length} ${rows.length === 1 ? 'linha' : 'linhas'}</span></caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function renderExpectedVisuals({ table, chart } = {}) {
    const tables = Array.isArray(table) ? table : table ? [table] : [];
    return `${tables.map(renderTable).join('')}${chart ? renderChart(chart) : ''}`;
}

function renderSolvedExercises(exercises = []) {
    const cards = exercises.map((exercise, index) => {
        const code = String(exercise.code ?? '');
        const output = String(exercise.output ?? '');
        const codeLanguage = String(exercise.codeLanguage ?? 'python');
        const isPython = codeLanguage.toLowerCase() === 'python';
        const number = String(index + 1).padStart(2, '0');
        const codeCell = code ? `
            <article class="lesson-exercise-cell" aria-label="Solução em ${escapeHtml(codeLanguage)} do exercício ${index + 1}">
                <div class="lesson-exercise-cell-head">
                    <span class="lesson-exercise-prompt" aria-hidden="true">${isPython ? `In&nbsp;[${index + 1}]:` : escapeHtml(codeLanguage)}</span>
                    <button class="lesson-exercise-copy" type="button" data-copy-exercise="${index}" aria-label="Copiar solução do exercício ${index + 1}">Copiar solução</button>
                    <span class="lesson-exercise-copy-status" role="status"></span>
                </div>
                <pre class="lesson-exercise-code" tabindex="0"><code>${isPython ? highlightPython(code) : escapeHtml(code)}</code></pre>
                <div class="lesson-exercise-output">
                    <span class="lesson-exercise-output-prompt" aria-hidden="true">Out&nbsp;[${index + 1}]:</span>
                    <div><h3>${exercise.table || exercise.chart ? 'Resultado visual e saída' : 'Saída esperada'}</h3>${renderExpectedVisuals(exercise)}<pre>${escapeHtml(output)}</pre></div>
                </div>
            </article>` : `<div class="lesson-exercise-solution">${escapeHtml(exercise.solution ?? output)}</div>`;
        return `
            <details class="lesson-exercise-key">
                <summary>
                    <span class="lesson-exercise-number">${number}</span>
                    <span class="lesson-exercise-label"><strong>${escapeHtml(exercise.title ?? `Exercício ${index + 1}`)}</strong><span>${escapeHtml(exercise.prompt ?? '')}</span></span>
                    <span class="lesson-exercise-toggle" aria-hidden="true"></span>
                </summary>
                <div class="lesson-exercise-answer">
                    <h3>Resolução comentada</h3>
                    ${codeCell}
                    <aside class="lesson-exercise-comment"><strong>Por que funciona</strong><p>${escapeHtml(exercise.comment ?? '')}</p></aside>
                </div>
            </details>`;
    }).join('');

    return `
        <section class="lesson-exercise-panel" aria-labelledby="exercise-panel-title">
            <h2 id="exercise-panel-title">Exercícios resolvidos e comentados</h2>
            <p class="lesson-exercise-note">Tente cada enunciado antes de abrir a tecla azul. As soluções aparecem aos poucos, do desafio mais simples ao mais elaborado.</p>
            <div class="lesson-exercise-list">${cards}</div>
        </section>`;
}

export function initializeLessonPlayer(lessons, { guidance = '' } = {}) {
    const container = document.querySelector('#conteudo-container');
    const indicators = document.querySelector('.botoes');
    const lessonCount = document.querySelector('.lesson-count');
    const backButton = document.querySelector('#item-footer-voltar');
    const nextButton = document.querySelector('#item-footer-continuar');
    if (!container || !Array.isArray(lessons) || lessons.length === 0) return;

    attachLessonReturnLink();

    const requestedLesson = new URLSearchParams(window.location.search).get('aula');
    const requestedIndex = lessons.findIndex((lesson) => lesson.id === requestedLesson);
    const selectedLesson = lessons[requestedIndex >= 0 ? requestedIndex : 0];
    const selectedSection = selectedLesson.section;
    const itemLessons = Array.isArray(selectedLesson.exercises)
        ? [selectedLesson]
        : lessons.filter((lesson) => lesson.section === selectedSection && !Array.isArray(lesson.exercises));
    let currentIndex = Math.max(0, itemLessons.findIndex((lesson) => lesson.id === requestedLesson));

    function renderExampleCell(lesson, example, index) {
        if (typeof example.content === 'string') {
            const title = String(example.label ?? `Exemplo resolvido ${index + 1}`);
            const steps = example.content
                .split(/\n\s*\n/)
                .map((step) => step.trim())
                .filter(Boolean)
                .map((step) => `<p>${renderInlineCode(step)}</p>`)
                .join('');
            return `
                <article class="lesson-worked-example" aria-label="${escapeHtml(title)}">
                    <h3>${escapeHtml(title)}</h3>
                    <div class="lesson-worked-example-steps">${steps}</div>
                </article>`;
        }
        const rawCode = String(example.code ?? '');
        const codeLanguage = String(example.codeLanguage ?? lesson.codeLanguage ?? 'python');
        const lessonComments = LESSON_CODE_COMMENTS[lesson.id];
        const comment = example.comment ?? (Array.isArray(lessonComments) ? lessonComments[index] : index === 0 ? lessonComments : '');
        const isPython = codeLanguage.toLowerCase() === 'python';
        const commentLine = comment && isPython ? `${String(comment).startsWith('#') ? comment : `# ${comment}`}\n` : '';
        const code = `${commentLine}${rawCode}`;
        const output = String(example.output ?? '');
        const chart = example.chart ?? (index === 0 ? lesson.chart : null);
        const table = example.table ?? (index === 0 ? lesson.table : null);
        const isVisual = Boolean(chart || table) || /\b(?:gráfico|figura|visualização)\b|\[plot/i.test(output);
        const codeLabel = String(example.label ?? (index === 0 ? lesson.codeLabel ?? (codeLanguage === 'python' ? 'Exemplo de código Python' : `Exemplo de código ${codeLanguage}`) : `Exemplo ${index + 1}`));
        const highlightedCode = codeLanguage.toLowerCase() === 'python' ? highlightPython(code) : escapeHtml(code);

        return `
            <article class="lesson-example" aria-label="${escapeHtml(codeLabel)}">
                <div class="example-topline">
                    <span>${escapeHtml(codeLabel)}</span>
                    <button class="copy-code" type="button" data-copy-example="${index}" aria-label="Copiar código do exemplo ${index + 1}">Copiar código</button>
                </div>
                <pre class="code-source"><code>${highlightedCode}</code></pre>
                ${comment && !isPython ? `<p class="lesson-example-note">${escapeHtml(comment)}</p>` : ''}
                <div class="expected-output" aria-label="Saída esperada do exemplo">
                    <h2 class="output-heading">${isVisual ? 'Visualização esperada' : 'Resultado esperado'}</h2>
                    ${renderExpectedVisuals({ table, chart })}
                    <pre class="output-text${isVisual ? ' is-visual' : ''}">${escapeHtml(output)}</pre>
                </div>
            </article>`;
    }

    function renderLesson(lesson, index) {
        const isExerciseLesson = Array.isArray(lesson.exercises);
        document.body.classList.toggle('exercise-only-view', isExerciseLesson);
        const firstExample = lesson.code !== undefined || lesson.output !== undefined || lesson.chart || lesson.table
            ? { code: lesson.code, output: lesson.output, chart: lesson.chart, table: lesson.table, codeLabel: lesson.codeLabel, codeLanguage: lesson.codeLanguage }
            : null;
        const examples = isExerciseLesson ? [] : [firstExample, ...(Array.isArray(lesson.examples) ? lesson.examples : [])].filter(Boolean);

        container.innerHTML = `
            <article class="lesson-page" aria-labelledby="lesson-title">
                <div class="lesson-heading">
                    <div>
                        <p class="lesson-section">${escapeHtml(lesson.section)}</p>
                        <h1 id="lesson-title">${escapeHtml(lesson.title)}</h1>
                    </div>
                </div>
                ${isExerciseLesson ? renderSolvedExercises(lesson.exercises) : `<div class="lesson-spread"><section class="lesson-reading" aria-label="Leitura do conceito"><span class="lesson-spread-label">LEITURA</span>${renderIntro(lesson.intro)}</section><section class="lesson-examples" aria-labelledby="examples-heading"><h2 id="examples-heading">Vamos experimentar</h2>${examples.map((example, exampleIndex) => renderExampleCell(lesson, example, exampleIndex)).join('')}</section></div>`}
                ${lesson.mission ? `<aside class="mission-card"><strong>Missão prática</strong><span>${renderInlineCode(lesson.mission)}</span></aside>` : ''}
                <p class="lesson-guidance">${escapeHtml(guidance)}</p>
            </article>`;

        const copyCode = async (button, codeText, copiedLabel = 'Código copiado') => {
            try {
                await copyText(codeText);
                button.textContent = copiedLabel;
            } catch {
                button.textContent = 'Selecione para copiar';
            }
            window.setTimeout(() => { button.textContent = button.dataset.copyExercise === undefined ? 'Copiar código' : 'Copiar solução'; }, 1600);
        };
        container.querySelectorAll('[data-copy-example]').forEach((button) => {
            const example = examples[Number(button.dataset.copyExample)];
            const comment = example?.comment ?? (Array.isArray(LESSON_CODE_COMMENTS[lesson.id]) ? LESSON_CODE_COMMENTS[lesson.id][Number(button.dataset.copyExample)] : Number(button.dataset.copyExample) === 0 ? LESSON_CODE_COMMENTS[lesson.id] : '');
            const codeLanguage = String(example?.codeLanguage ?? lesson.codeLanguage ?? 'python');
            const commentLine = comment && codeLanguage.toLowerCase() === 'python' ? `${String(comment).startsWith('#') ? comment : `# ${comment}`}\n` : '';
            button.addEventListener('click', () => copyCode(button, `${commentLine}${String(example?.code ?? '')}`));
        });
        container.querySelectorAll('[data-copy-exercise]').forEach((button) => {
            const exercise = lesson.exercises[Number(button.dataset.copyExercise)];
            button.addEventListener('click', () => copyCode(button, String(exercise?.code ?? ''), 'Solução copiada'));
        });

        const params = new URLSearchParams(window.location.search);
        params.set('aula', lesson.id);
        window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
        if (lessonCount) lessonCount.textContent = `${index + 1} / ${itemLessons.length}`;
        if (backButton) backButton.disabled = index === 0;
        if (nextButton) {
            nextButton.disabled = index === itemLessons.length - 1;
            nextButton.textContent = index === itemLessons.length - 1 ? 'Item concluído ✓' : 'Continuar →';
        }
        if (indicators) {
            [...indicators.children].forEach((button, lessonIndex) => {
                if (lessonIndex === index) button.setAttribute('aria-current', 'step');
                else button.removeAttribute('aria-current');
            });
        }
        document.querySelector('main')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    indicators?.replaceChildren();
    itemLessons.forEach((lesson, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', `Ir para a etapa ${index + 1}: ${lesson.title}`);
        button.title = lesson.title;
        button.addEventListener('click', () => {
            currentIndex = index;
            renderLesson(itemLessons[currentIndex], currentIndex);
        });
        indicators?.appendChild(button);
    });

    backButton?.addEventListener('click', () => {
        if (currentIndex > 0) renderLesson(itemLessons[--currentIndex], currentIndex);
    });
    nextButton?.addEventListener('click', () => {
        if (currentIndex < itemLessons.length - 1) renderLesson(itemLessons[++currentIndex], currentIndex);
    });
    window.addEventListener('keydown', (event) => {
        if (document.body.classList.contains('exercise-only-view')) return;
        const direction = getLessonArrowDirection(event);
        const nextIndex = currentIndex + direction;
        if (!direction || nextIndex < 0 || nextIndex >= itemLessons.length) return;
        event.preventDefault();
        currentIndex = nextIndex;
        renderLesson(itemLessons[currentIndex], currentIndex);
    });

    renderLesson(itemLessons[currentIndex], currentIndex);
}
