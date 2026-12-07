import { lessons } from './ds360_content.js';
import { routeHref } from '../../../../navigation/routes.js';
import frontPanelUrl from '../img/capa-ds360.svg';

const section = document.querySelector('#livro-ds360');
const book = section?.querySelector('.book');
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const fmt = (value, digits = 2) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: digits }).format(value);
const svgNS = 'http://www.w3.org/2000/svg';
const manualUrl = 'https://www.thinksrs.com/downloads/pdfs/manuals/DS360m.pdf';
const timeWindowMs = 3;
const animatedLabs = new Set(['wave', 'amplitude', 'offset', 'setup', 'spectrum', 'two-tone', 'noise', 'band-noise', 'balance', 'load', 'sweep', 'burst', 'noise-burst']);
const missionInstructions = [
    'Defina o que a bancada precisa descobrir.',
    'Escolha forma, frequência, nível e terminação.',
    'Conecte BNC e referência com a saída desligada.',
    'Prepare o 3458A e sincronize a aquisição.',
    'Registre valores, carga, método e gráfico.'
];
const panelAreas = [
    { value: 'function', label: 'FUNCTION', bounds: [44.2, 33.5, 3.7, 37.5], description: 'As setas selecionam seno, quadrada, ruído branco, ruído rosa ou 2-TONE.' },
    { value: 'frequency', label: 'FREQ', bounds: [47.9, 37.0, 2.9, 8.5], description: 'Seleciona a frequência do sinal periódico para edição. Confira se a unidade indicada é Hz ou kHz.' },
    { value: 'amplitude', label: 'AMPL', bounds: [47.9, 45.5, 2.9, 8.5], description: 'Seleciona o nível para edição. Confira a unidade e a impedância selecionada.' },
    { value: 'offset', label: 'OFFST', bounds: [47.9, 54.0, 2.9, 8.5], description: 'Seleciona a tensão contínua de offset na saída não balanceada.' },
    { value: 'trigger', label: 'TRIGR', bounds: [51.6, 62.5, 3.0, 8.2], description: 'A tecla TRIGR inicia uma varredura ou burst armado para disparo único. A faixa superior indica a fonte selecionada.' },
    { value: 'impedance', label: 'IMPEDANCE', bounds: [35.5, 18.5, 3.9, 14.8], description: 'A faixa de indicadores mostra a impedância selecionada: 50 Ω, 150 Ω, 600 Ω ou Hi-Z.' }
];

document.querySelector('[data-return-library]')?.setAttribute('href', `${routeHref('library')}?from=home`);
document.querySelectorAll('[data-topic-total]').forEach((node) => { node.textContent = String(lessons.length); });

const indexPageCountRaw = Math.ceil(lessons.length / 5);
// No desktop, cada leitura começa na página ímpar à esquerda da prática.
const indexPageCount = indexPageCountRaw % 2 === 0 ? indexPageCountRaw + 1 : indexPageCountRaw;
const baseTopicsPerPage = Math.floor(lessons.length / indexPageCount);
const extraTopics = lessons.length % indexPageCount;
const topicGroups = Array.from({ length: indexPageCount }, (_, pageIndex) => {
    const count = baseTopicsPerPage + (pageIndex < extraTopics ? 1 : 0);
    const first = pageIndex * baseTopicsPerPage + Math.min(pageIndex, extraTopics);
    return {
        title: `Tópicos ${String(first + 1).padStart(2, '0')}–${String(first + count).padStart(2, '0')}`,
        topics: Array.from({ length: count }, (_, offset) => first + offset)
    };
});
const firstLessonPage = indexPageCount + 2;
const totalPages = firstLessonPage + lessons.length * 2 - 1;

function pageHeader(kicker, title, lead = '') {
    return `<header class="ds360-page-head"><span class="ds360-kicker">${escapeHtml(kicker)}</span><h2>${escapeHtml(title)}</h2>${lead ? `<p>${escapeHtml(lead)}</p>` : ''}</header>`;
}

function appendPage(markup, pageClass = '') {
    const paper = document.createElement('div');
    paper.className = 'paper';
    paper.innerHTML = `<div class="front"><div class="front-content estatistica-page ds360-page ${pageClass}">${markup}</div></div><div class="back"></div>`;
    paper.querySelector('.ds360-page').tabIndex = -1;
    book.append(paper);
}

function renderIndexPage(group, pageIndex) {
    const items = group.topics.map((lessonIndex) => {
        const lesson = lessons[lessonIndex];
        const targetPage = firstLessonPage + lessonIndex * 2;
        return `<button class="ds360-topic-button" type="button" data-page="${targetPage}" aria-label="Abrir módulo ${lessonIndex + 1}: ${escapeHtml(lesson.title)}">
            <span class="ds360-topic-number">${String(lessonIndex + 1).padStart(2, '0')}</span>
            <span><strong>${escapeHtml(lesson.title)}</strong><small>${escapeHtml(lesson.subtitle)}</small></span>
            <span class="ds360-topic-arrow" aria-hidden="true">→</span>
        </button>`;
    }).join('');
    return `${pageHeader(`ÍNDICE · PÁGINA ${pageIndex + 2}`, group.title, 'Escolha um tópico. Cada módulo apresenta primeiro o conceito e depois uma bancada visual para explorar a operação.')}
        <div class="ds360-toc-list">${items}</div>
        <p class="ds360-index-note">A sequência avança dos sinais básicos até configurações, sincronismo, burst e controle por computador.</p>`;
}

function renderConcept(lesson, index) {
    const number = String(index + 1).padStart(2, '0');
    return `<div class="ds360-module-label">MÓDULO ${number} · CONCEITO</div>
        ${pageHeader(`LEITURA ${number} · ${lesson.subtitle}`, lesson.title, lesson.lead)}
        <section class="ds360-concept-card"><h3>A ideia central</h3><p>${escapeHtml(lesson.idea)}</p></section>
        <div class="ds360-formula" role="math"><strong>${escapeHtml(lesson.formula)}</strong><span>${escapeHtml(lesson.formulaNote)}</span></div>
        <section class="ds360-worked"><h3>Exemplo explicado</h3><ol>${lesson.example.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol></section>
        <section class="ds360-operation"><h3>Operação no equipamento</h3><ol>${lesson.operation.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol></section>
        <p class="ds360-caution"><strong>Limite e cuidado:</strong> ${escapeHtml(lesson.caution)}</p>
        <p class="ds360-source"><strong>Manual:</strong> <a href="${manualUrl}" target="_blank" rel="noreferrer">${escapeHtml(lesson.source)} · abrir PDF oficial</a></p>`;
}

function selectControl(id, label, options, value) {
    return `<label class="ds360-control"><span>${escapeHtml(label)}</span><select data-control="${id}" data-default="${escapeHtml(value)}" aria-label="${escapeHtml(label)}">${options.map(([option, text]) => `<option value="${option}" ${option === value ? 'selected' : ''}>${escapeHtml(text)}</option>`).join('')}</select></label>`;
}

function rangeControl(id, label, min, max, step, value, unit, digits = 0) {
    return `<label class="ds360-control ds360-control--range"><span>${escapeHtml(label)}</span><input type="range" data-control="${id}" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${escapeHtml(label)}"><output data-value-for="${id}" data-unit="${escapeHtml(unit)}" data-digits="${digits}">${fmt(value, digits)} ${escapeHtml(unit)}</output></label>`;
}

function renderLabControls(lesson) {
    const kind = lesson.visualKind;
    if (kind === 'burst' || kind === 'trigger' || kind === 'noise-burst') {
        const noise = kind === 'noise-burst';
        return `${noise
            ? `${rangeControl('onTime', 'Tempo ON', 0.1, 2, 0.1, 0.4, 's', 1)}${rangeControl('repeatTime', 'Período total', 0.2, 3, 0.1, 1, 's', 1)}`
            : `${rangeControl('count', 'Ciclos ON · Count', 1, 8, 1, 3, 'ciclos')}${rangeControl('rate', 'Ciclos totais · Rate', 2, 12, 1, 8, 'ciclos')}${rangeControl('depth', 'Nível OFF · Depth', 0, 100, 1, 10, '%')}`}
            ${kind === 'trigger' ? `${selectControl('trigger', 'Fonte de trigger', [['internal', 'Interno'], ['external', 'Externo'], ['single', 'Single'], ['gate', 'Gate']], 'single')}
            <button type="button" class="ds360-action-button" data-fire-trigger>Simular tecla TRIGR</button><div class="ds360-readout-pill" data-special-readout role="status"></div>` : ''}`;
    }
    if (kind === 'sweep') {
        return `${selectControl('sweepMode', 'Escala', [['linear', 'Linear'], ['log', 'Logarítmica']], 'log')}
            ${rangeControl('startFrequency', 'Start', 10, 2000, 10, 100, 'Hz')}
            ${rangeControl('stopFrequency', 'Stop', 100, 10000, 100, 5000, 'Hz')}
            ${rangeControl('sweepRate', 'Rate', 1, 10, 1, 4, 'Hz')}`;
    }
    if (kind === 'two-tone') {
        return `${rangeControl('toneOne', 'Tone 1', 100, 3000, 50, 1000, 'Hz')}
            ${rangeControl('toneTwo', 'Tone 2', 100, 3000, 50, 1100, 'Hz')}
            ${rangeControl('amplitude', 'Amplitude ilustrativa', 0.2, 2, 0.1, 1, 'Vpp', 1)}`;
    }
    if (kind === 'noise' || kind === 'band-noise') {
        return `${selectControl('noiseType', 'Função', [['white', 'Ruído branco'], ['pink', 'Ruído rosa']], 'white')}
            ${kind === 'band-noise' ? `${rangeControl('centerFrequency', 'Frequência central', 100, 5000, 100, 1000, 'Hz')}${selectControl('bandwidth', 'Largura de banda', [['100', '100 Hz'], ['400', '400 Hz'], ['1600', '1,6 kHz'], ['3200', '3,2 kHz'], ['12800', '12,8 kHz']], '3200')}` : rangeControl('amplitude', 'Nível visual', 0.2, 2, 0.1, 1, 'Vrms', 1)}`;
    }
    if (kind === 'load') {
        return `${selectControl('sourceImpedance', 'Impedância selecionada', [['50', '50 Ω'], ['150', '150 Ω'], ['600', '600 Ω'], ['hiz', 'Hi-Z']], '50')}
            ${selectControl('loadImpedance', 'Carga conectada', [['matched', 'Casada'], ['high', 'Alta impedância']], 'matched')}
            ${rangeControl('amplitude', 'Amplitude indicada', 0.2, 2, 0.1, 1, 'Vpp', 1)}`;
    }
    if (kind === 'balance') {
        return `${selectControl('outputMode', 'Modo de saída', [['unbalanced', 'Não balanceada'], ['balanced', 'Balanceada']], 'unbalanced')}
            ${rangeControl('amplitude', 'Amplitude', 0.2, 2, 0.1, 1, 'Vpp', 1)}
            <div class="ds360-readout-pill" data-special-readout>Meça em relação ao comum.</div>`;
    }
    if (kind === 'memory') {
        return `${selectControl('memorySlot', 'Memória', [['1', 'Memória 1'], ['2', 'Memória 2'], ['3', 'Memória 3']], '1')}
            ${selectControl('function', 'Função', [['sine', 'Seno'], ['square', 'Quadrada']], 'sine')}
            ${rangeControl('frequency', 'Frequência', 100, 5000, 100, 1000, 'Hz')}
            ${rangeControl('amplitude', 'Amplitude', 0.2, 2, 0.1, 1, 'Vpp', 1)}
            <div class="ds360-control-actions"><button type="button" data-memory-save>Salvar</button><button type="button" data-memory-recall>Recuperar</button></div>
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite">Nenhuma memória salva nesta demonstração.</div>`;
    }
    if (kind === 'panel') {
        return `${selectControl('panelArea', 'Área do painel', panelAreas.map(({ value, label }) => [value, label]), 'function')}
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite">Selecione uma área para ver o que ela indica.</div>`;
    }
    if (kind === 'gpib' || kind === 'commands' || kind === 'python') {
        return `${selectControl('commandDemo', 'Sequência demonstrada', [['read', 'Consultar frequência'], ['configure', 'Configurar seno de teste'], ['burst', 'Preparar burst'], ['trigger', 'Disparar modo Single']], 'configure')}
            <div class="ds360-command-preview" data-command-preview aria-live="polite"></div>
            <button type="button" class="ds360-action-button" data-send-command>Simular envio</button>
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite">Simulação local: nenhum instrumento físico será acessado.</div>`;
    }
    if (kind === 'acquisition') {
        return `${selectControl('digitizingMode', 'Modo do 3458A', [['dcv', 'DCV'], ['direct', 'Amostragem direta'], ['subsample', 'Subamostragem']], 'direct')}
            ${rangeControl('sampleRate', 'Taxa de amostragem', 1, 10, 1, 5, 'kS/s')}
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite">BNC: sinal analógico. GPIB: amostras digitais.</div>`;
    }
    if (kind === 'diagnostic') {
        return `${selectControl('errorMessage', 'Mensagem simulada', [['BUR.RAT.ER', 'BUR.RAT.ER'], ['UNITS ER', 'UNITS ER'], ['NOT APPL', 'NOT APPL'], ['SYN ERR', 'SYN ERR']], 'BUR.RAT.ER')}
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite">Compare a mensagem com a tabela do manual antes de corrigir.</div>`;
    }
    if (kind === 'mission') {
        return `<button type="button" class="ds360-action-button" data-next-mission>Avançar etapa</button>
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite">Etapa 1 de 5: defina o que a bancada precisa descobrir.</div>`;
    }
    if (kind === 'step') {
        return `${selectControl('frequencyStep', 'Passo FSTP', [['10', '10 Hz'], ['100', '100 Hz'], ['1000', '1 kHz']], '100')}
            ${rangeControl('baseFrequency', 'Frequência inicial', 100, 5000, 100, 1000, 'Hz')}
            ${rangeControl('stepCount', 'Avanços do knob', 0, 6, 1, 3, 'passos')}
            ${rangeControl('relativeDb', 'Variação relativa', -12, 12, 1, -6, 'dB')}
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite"></div>`;
    }
    if (kind === 'signal-path') {
        return `${selectControl('signalPath', 'Objetivo da conexão', [['analog', 'Medir sinal analógico'], ['sync', 'Sincronizar evento'], ['audio', 'Saída digital de áudio']], 'analog')}
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite"></div>`;
    }
    if (kind === 'status') {
        return `${selectControl('remoteAction', 'Ação remota', [['query', 'Consultar frequência'], ['single', 'Disparar burst em Single'], ['status', 'Consultar estado/erro']], 'query')}
            <button type="button" class="ds360-action-button" data-run-remote>Simular ciclo remoto</button>
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite">A sequência ainda não foi executada.</div>`;
    }
    if (kind === 'performance') {
        return `${selectControl('performanceTest', 'Ensaio de referência', [['frequency', 'Frequência'], ['amplitude', 'Amplitude'], ['waveform', 'Forma / harmônicas'], ['sweep-burst', 'Sweep / burst'], ['offset', 'Offset / impedância']], 'frequency')}
            <label class="ds360-check-item"><input type="checkbox" data-performance-check="warmup"> Aquecimento e autoteste conferidos</label>
            <label class="ds360-check-item"><input type="checkbox" data-performance-check="reference"> Instrumento de referência adequado</label>
            <label class="ds360-check-item"><input type="checkbox" data-performance-check="load"> Carga e conexão verificadas</label>
            <label class="ds360-check-item"><input type="checkbox" data-performance-check="measure"> Procedimento e condições do ensaio definidos</label>
            <label class="ds360-check-item"><input type="checkbox" data-performance-check="record"> Limite e registro preparados</label>
            <button type="button" class="ds360-action-button" data-check-performance>Conferir prontidão</button>
            <div class="ds360-readout-pill" data-special-readout role="status" aria-live="polite">Marque os requisitos antes de iniciar.</div>`;
    }
    return `${selectControl('function', 'Função', [['sine', 'Seno'], ['square', 'Quadrada'], ['two-tone', 'Dois tons']], 'sine')}
        ${rangeControl('frequency', 'Frequência', 100, 5000, 100, 1000, 'Hz')}
        ${rangeControl('amplitude', 'Amplitude', 0.2, 2, 0.1, 1, 'Vpp', 1)}
        ${rangeControl('offset', 'Offset', -1, 1, 0.1, 0, 'V', 1)}
        ${kind === 'wave' ? rangeControl('phase', 'Fase inicial', 0, 360, 15, 0, '°') : ''}`;
}

function renderLab(lesson, index) {
    const number = String(index + 1).padStart(2, '0');
    const isPanel = lesson.visualKind === 'panel';
    const customVisual = renderSpecialVisual(lesson.visualKind);
    const hideGenericGraphs = ['step', 'signal-path', 'status', 'performance', 'mission'].includes(lesson.visualKind);
    const pythonExample = lesson.visualKind === 'python' ? `<details class="ds360-code-details" open><summary>Exemplo Python · comandos do DS360</summary><pre><code>import pyvisa&#10;&#10;rm = pyvisa.ResourceManager()&#10;generator = rm.open_resource(&quot;GPIB0::8::INSTR&quot;)  # troque 8 pelo endereço real&#10;generator.write_termination = &quot;\\n&quot;&#10;&#10;try:&#10;    generator.write(&quot;OUTD0&quot;)   # seleciona saída analógica&#10;    generator.write(&quot;OUTE0&quot;)   # deixa a saída desligada&#10;    generator.write(&quot;FUNC0&quot;)   # seno&#10;    generator.write(&quot;FREQ1000&quot;)&#10;    generator.write(&quot;AMPL0.2VP&quot;)&#10;    generator.write(&quot;OFFS0&quot;)&#10;    generator.write(&quot;TERM3&quot;)   # Hi-Z&#10;    print(&quot;Frequência:&quot;, generator.query(&quot;FREQ?&quot;))&#10;    print(&quot;Amplitude:&quot;, generator.query(&quot;AMPL?VP&quot;))&#10;    generator.write(&quot;OUTE1&quot;)   # habilite somente após conferir a bancada&#10;finally:&#10;    generator.write(&quot;OUTE0&quot;)&#10;    generator.close()&#10;    rm.close()</code></pre><p>Os comandos são ASCII próprios do DS360. O endereço, o driver VISA e as terminações dependem da bancada.</p></details>` : '';
    return `<div class="ds360-module-label">MÓDULO ${number} · BANCADA INTERATIVA</div>
        ${pageHeader(`EXPLORAÇÃO ${number} · ${lesson.subtitle}`, lesson.title, lesson.visualIntro)}
        ${pythonExample}
        <section class="ds360-lab" data-ds360-lab data-kind="${lesson.visualKind}" aria-label="Simulação didática: ${escapeHtml(lesson.title)}">
            <div class="ds360-lab-visual">
                <div class="ds360-display-heading"><span class="ds360-display-light" aria-hidden="true"></span><span>${isPanel ? 'DS360 · PAINEL FRONTAL' : lesson.visualKind === 'mission' ? 'ROTEIRO DE BANCADA' : 'GRÁFICO DE BANCADA'}</span><span data-output-state>${isPanel ? 'FOTO DE REFERÊNCIA' : lesson.visualKind === 'mission' ? '5 ETAPAS' : 'SAÍDA SIMULADA'}</span></div>
                ${customVisual}
                ${isPanel ? '' : `<svg class="ds360-wave ${hideGenericGraphs ? 'is-hidden' : ''}" viewBox="0 0 600 250" role="img" aria-label="Visualização simplificada do sinal no domínio do tempo"><g data-grid></g><path data-wave-path></path><path data-wave-path-secondary></path><line data-trigger-marker x1="317" y1="35" x2="317" y2="215"></line><text data-graph-label x="20" y="22">tensão × tempo</text></svg>
                <svg class="ds360-spectrum ${hideGenericGraphs ? 'is-hidden' : ''}" viewBox="0 0 600 135" role="img" aria-label="Espectro ilustrativo do sinal"><g data-spectrum-bars></g><text x="20" y="20">componentes ilustrativas</text></svg>
                <div class="ds360-visual-readouts ${hideGenericGraphs ? 'is-hidden' : ''}"><span data-main-readout>f = 1 kHz</span><span data-secondary-readout>Vpp = 1,0 V</span><span data-tertiary-readout>offset = 0 V</span></div>`}
            </div>
            <div class="ds360-lab-controls"><div class="ds360-controls-heading"><span>PAINEL DA EXPLORAÇÃO</span><span>valores simulados</span></div>
                <div class="ds360-control-grid">${renderLabControls(lesson)}</div>
                <div class="ds360-control-actions ds360-main-actions">${animatedLabs.has(lesson.visualKind) ? '<button type="button" data-animate-wave aria-pressed="false">Animar sinal</button>' : ''}<button type="button" data-reset-lab>Restaurar</button></div>
                <p class="ds360-live-summary" data-live-summary role="status" aria-live="polite"></p>
            </div>
        </section>
        <p class="ds360-simulation-note">${isPanel ? 'A foto permite localizar as teclas e os indicadores. O valor que aparece no visor pertence à fotografia.' : hideGenericGraphs ? 'Esta exploração é didática. As ações acontecem apenas nesta página.' : 'O gráfico reproduz a visualização didática que seria observada com um instrumento de medição. Os valores são simulados.'}</p>
        <details class="ds360-steps-details"><summary>Passos no painel real</summary><ol>${lesson.operation.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol></details>
        <p class="ds360-source"><strong>Manual:</strong> <a href="${manualUrl}" target="_blank" rel="noreferrer">${escapeHtml(lesson.source)} · abrir PDF oficial</a></p>`;
}

function renderSpecialVisual(kind) {
    if (kind === 'panel') {
        const hotspots = panelAreas.map(({ value, label, bounds: [left, top, width, height] }) =>
            `<button type="button" class="ds360-panel-hotspot" data-panel-area="${value}" aria-label="${label}" aria-pressed="false" style="left:${left}%;top:${top}%;width:${width}%;height:${height}%"></button>`
        ).join('');
        return `<figure class="ds360-front-panel">
            <div class="ds360-front-panel-photo">
                <img src="${frontPanelUrl}" alt="Frente do DS360 com conectores à esquerda, visor numérico acima do teclado e seletor rotativo à direita.">
                ${hotspots}
            </div>
            <figcaption>Selecione uma área destacada na foto ou na lista abaixo.</figcaption>
        </figure>`;
    }
    if (kind === 'step') return `<div class="ds360-frequency-step-visual"><span>FREQUÊNCIA · PASSOS IGUAIS</span><div>${Array.from({ length: 7 }, (_, index) => `<div data-step-node="${index}" class="${index === 0 ? 'is-current is-in-range' : ''}"><b>${index}</b><small>— Hz</small></div>`).join('')}</div><small>O knob avança de um ponto ao seguinte quando STPE está ligado.</small></div>`;
    if (kind === 'signal-path') return `<div class="ds360-flow-visual" data-path-diagram>
        <div class="ds360-route-card is-active" data-route-card="analog"><span>01 · SINAL DE ENSAIO</span><div><b>DS360 · BNC</b><i>→</i><b>Circuito / carga</b><i>→</i><b>3458A · entrada analógica</b></div><small>Leituras do multímetro seguem por GPIB até o computador, que monta o gráfico.</small></div>
        <div class="ds360-route-card" data-route-card="sync"><span>02 · MARCA DE TEMPO</span><div><b>DS360 · Sweep Out / Burst Trig Out</b><i>→</i><b>Entrada TTL compatível</b><i>→</i><b>captura sincronizada</b></div><small>É uma referência temporal TTL; não é a forma de onda analógica.</small></div>
        <div class="ds360-route-card" data-route-card="audio"><span>03 · ÁUDIO DIGITAL</span><div><b>DS360 · AES/EBU ou S/PDIF</b><i>→</i><b>Receptor de áudio digital</b></div><small>Não conecte essa saída à entrada analógica do 3458A.</small></div>
    </div>`;
    if (kind === 'status') return `<div class="ds360-status-visual" data-status-diagram><div class="ds360-status-step">PC / VISA</div><i>→</i><div class="ds360-status-step">Comando ASCII</div><i>→</i><div class="ds360-status-step">DS360</div><i>→</i><div class="ds360-status-step">Resposta / status</div></div><div class="ds360-status-console" data-status-console>Pronto · nenhum comando enviado</div>`;
    if (kind === 'performance') return `<div class="ds360-performance-visual"><div class="ds360-performance-track"><span data-performance-stage="0" class="is-active">Preparar</span><span data-performance-stage="1">Referência</span><span data-performance-stage="2">Configurar</span><span data-performance-stage="3">Medir</span><span data-performance-stage="4">Registrar</span></div><p>Autoteste → equipamento de referência → condição controlada → leitura → registro comparável</p><div class="ds360-performance-instruments"><b>DS360</b><i>→</i><b>Contador / DVM / osciloscópio / analisador</b><i>→</i><b>folha de resultados</b></div></div>`;
    if (kind === 'mission') return `<div class="ds360-mission-steps" data-mission-steps><span class="is-active" aria-current="step">Pergunta</span><span>Configuração</span><span>Conexão</span><span>Aquisição</span><span>Registro</span></div>`;
    return '';
}

function createSvgElement(name, attributes = {}, text = '') {
    const element = document.createElementNS(svgNS, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
    if (text) element.textContent = text;
    return element;
}

function addSvgGrid(svg) {
    const grid = svg?.querySelector('[data-grid]');
    if (!grid) return;
    grid.replaceChildren();
    for (let x = 0; x <= 600; x += 50) grid.append(createSvgElement('line', { x1: x, y1: 32, x2: x, y2: 218, class: 'ds360-grid-line' }));
    for (let y = 40; y <= 210; y += 34) grid.append(createSvgElement('line', { x1: 44, y1: y, x2: 590, y2: y, class: 'ds360-grid-line' }));
    grid.append(createSvgElement('line', { x1: 44, y1: 125, x2: 590, y2: 125, class: 'ds360-axis-line' }));
}

function controlValue(root, name, fallback) {
    const control = root.querySelector(`[data-control="${name}"]`);
    return control ? control.value : fallback;
}

function deterministicNoise(index, seed) {
    const x = Math.sin((index + seed * 31) * 12.9898) * 43758.5453;
    return (x - Math.floor(x)) * 2 - 1;
}

function updateSpectrum(root, kind) {
    const group = root.querySelector('[data-spectrum-bars]');
    if (!group) return;
    const spectrum = root.querySelector('.ds360-spectrum');
    spectrum.classList.toggle('is-hidden', !['spectrum', 'two-tone', 'noise', 'band-noise'].includes(kind));
    group.replaceChildren();
    const bars = kind === 'spectrum' && controlValue(root, 'function', 'sine') === 'sine' ? [82, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        : kind === 'two-tone' ? [0, 0, 65, 0, 0, 45, 0, 0, 0, 0, 0]
        : kind === 'noise' || kind === 'band-noise' ? Array.from({ length: 22 }, (_, i) => 18 + Math.abs(Math.sin(i * 1.73)) * 61)
            : [72, 0, 24, 0, 14, 0, 9, 0, 6, 0, 4];
    bars.forEach((height, index) => {
        const x = 60 + index * 46;
        group.append(createSvgElement('rect', { x, y: 112 - height, width: 17, height, rx: 4, class: 'ds360-spectrum-bar' }));
    });
}

function updateLab(root, phase = 0, waveformOnly = false) {
    const kind = root.dataset.kind;
    if (kind === 'panel') {
        const selectedArea = controlValue(root, 'panelArea', 'function');
        root.querySelector('[data-special-readout]').textContent = panelAreas.find(({ value }) => value === selectedArea)?.description ?? '';
        root.querySelector('[data-live-summary]').textContent = 'O valor no visor deve ser lido com o indicador do parâmetro e a unidade.';
        root.querySelectorAll('[data-panel-area]').forEach((button) => {
            button.setAttribute('aria-pressed', String(button.dataset.panelArea === selectedArea));
        });
        return;
    }
    const path = root.querySelector('[data-wave-path]');
    const pathSecondary = root.querySelector('[data-wave-path-secondary]');
    const frequency = Number(controlValue(root, 'frequency', 1000));
    const amplitude = Number(controlValue(root, 'amplitude', 1));
    const offset = Number(controlValue(root, 'offset', 0));
    const maxCount = Number(controlValue(root, 'count', 3));
    const rate = Math.max(maxCount + 1, Number(controlValue(root, 'rate', 8)));
    const depth = Number(controlValue(root, 'depth', 10));
    const trigger = controlValue(root, 'trigger', 'single');
    const triggerEvent = root.dataset.triggerEvent;
    const f1 = Number(controlValue(root, 'toneOne', 1000));
    const f2 = Number(controlValue(root, 'toneTwo', 1100));
    const waveType = controlValue(root, 'function', 'sine');
    const waveformPhase = phase + Number(controlValue(root, 'phase', 0)) * Math.PI / 180;
    const maxAmplitude = 2.5;
    const offsetY = offset / 2 * 68;
    const points = [];
    const secondaryPoints = [];
    let smoothedNoise = 0;
    for (let i = 0; i <= 520; i += 1) {
        const u = i / 520;
        const x = 44 + u * 546;
        const time = u * timeWindowMs / 1000;
        let signal;
        if (kind === 'sweep') {
            const start = Number(controlValue(root, 'startFrequency', 100));
            const stop = Math.max(start + 10, Number(controlValue(root, 'stopFrequency', 5000)));
            const sweepMode = controlValue(root, 'sweepMode', 'log');
            const ratio = stop / start;
            const normalizedPhase = sweepMode === 'log' && Math.abs(ratio - 1) > 0.001
                ? (Math.pow(ratio, u) - 1) / (ratio - 1)
                : (start * u + 0.5 * (stop - start) * u * u) / ((start + stop) / 2);
            signal = Math.sin(2 * Math.PI * (normalizedPhase * 6) + phase);
        } else if (kind === 'burst' || kind === 'trigger') {
            const cycles = u * rate * 2;
            const within = cycles % rate;
            const cyclesSinceTrigger = cycles - rate;
            const afterTrigger = cyclesSinceTrigger >= 0;
            const active = kind === 'burst' || trigger === 'internal' ? within < maxCount
                : trigger === 'gate' ? triggerEvent === 'high' && afterTrigger
                    : triggerEvent === 'fired' && afterTrigger && cyclesSinceTrigger < maxCount;
            const residual = depth / 100;
            const carrier = Math.sin(2 * Math.PI * cycles + phase);
            signal = carrier * (active ? 1 : residual);
        } else if (kind === 'noise-burst') {
            const onTime = Number(controlValue(root, 'onTime', 0.4));
            const period = Math.max(onTime + 0.1, Number(controlValue(root, 'repeatTime', 1)));
            signal = (u * period * 2) % period < onTime ? deterministicNoise(i, 3 + phase) : 0;
        } else if (kind === 'noise' || kind === 'band-noise') {
            const raw = deterministicNoise(i, (controlValue(root, 'noiseType', 'white') === 'pink' ? 3 : 1) + phase);
            smoothedNoise = smoothedNoise * 0.82 + raw * 0.18;
            signal = controlValue(root, 'noiseType', 'white') === 'pink' ? smoothedNoise * 1.8 : raw * 0.62;
        } else if (kind === 'two-tone') {
            signal = (Math.sin(2 * Math.PI * f1 * time + phase) + Math.sin(2 * Math.PI * f2 * time + phase)) / 2;
        } else if (waveType === 'two-tone') {
            signal = (Math.sin(2 * Math.PI * frequency * time + waveformPhase) + Math.sin(2 * Math.PI * (frequency + 100) * time + waveformPhase)) / 2;
        } else if (waveType === 'square') {
            signal = Math.sin(2 * Math.PI * frequency * time + waveformPhase) >= 0 ? 0.76 : -0.76;
        } else {
            signal = Math.sin(2 * Math.PI * frequency * time + waveformPhase);
        }
        const activeAmp = Math.max(.08, Math.min(maxAmplitude, amplitude));
        const y = 125 - signal * activeAmp / maxAmplitude * 78 - offsetY;
        points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`);
        if (kind === 'balance') {
            const secondY = 125 + signal * activeAmp / maxAmplitude * 66 - offsetY;
            secondaryPoints.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${secondY.toFixed(2)}`);
        }
    }
    path.setAttribute('d', points.join(' '));
    pathSecondary.setAttribute('d', secondaryPoints.join(' '));
    pathSecondary.classList.toggle('is-visible', kind === 'balance');
    if (waveformOnly) return;
    root.querySelector('[data-main-readout]').textContent = kind === 'burst' || kind === 'trigger'
        ? `Count ${maxCount} / Rate ${rate}`
        : kind === 'two-tone' ? `f₁ ${fmt(f1, 0)} Hz · f₂ ${fmt(f2, 0)} Hz`
            : kind === 'noise-burst' ? `ON ${fmt(Number(controlValue(root, 'onTime', .4)), 1)} s`
                : `f = ${fmt(frequency, 0)} Hz`;
    root.querySelector('[data-secondary-readout]').textContent = kind === 'burst' || kind === 'trigger'
        ? `OFF = ${fmt(depth, 0)}% do ON`
        : `Vpp = ${fmt(amplitude, 1)} V`;
    root.querySelector('[data-tertiary-readout]').textContent = `offset = ${fmt(offset, 1)} V`;
    const summary = root.querySelector('[data-live-summary]');
    if (summary) {
        if (kind === 'trigger') {
            const triggerButton = root.querySelector('[data-fire-trigger]');
            const triggerLabel = { internal: 'Disparo automático', external: 'Aplicar borda TTL', single: 'Simular tecla TRIGR', gate: triggerEvent === 'high' ? 'Baixar nível TTL' : 'Elevar nível TTL' };
            const triggerMessage = {
                internal: 'O DS360 repete os bursts no intervalo definido por Rate.',
                external: triggerEvent === 'fired' ? 'A borda de subida iniciou um burst; depois o sinal voltou ao nível OFF.' : 'Aguardando a borda de subida em TRIGGER/GATE IN.',
                single: triggerEvent === 'fired' ? 'A tecla TRIGR iniciou um burst; depois o sinal voltou ao nível OFF.' : 'Aguardando a tecla TRIGR ou um comando remoto.',
                gate: triggerEvent === 'high' ? 'TTL alto mantém o sinal no nível ON à direita do marcador.' : 'TTL baixo mantém o sinal no nível OFF.'
            };
            triggerButton.textContent = triggerLabel[trigger];
            triggerButton.disabled = trigger === 'internal';
            root.querySelector('[data-trigger-marker]').classList.toggle('is-active', triggerEvent === 'fired' || triggerEvent === 'high');
            const feedback = root.querySelector('[data-special-readout]');
            if (feedback.textContent !== triggerMessage[trigger]) feedback.textContent = triggerMessage[trigger];
            summary.textContent = Number(controlValue(root, 'rate', 8)) <= maxCount
                ? 'Rate precisa ser maior que Count; o gráfico mostra a menor configuração válida.'
                : 'O marcador indica quando o evento simulado chega. O nível OFF é definido por Depth.';
        } else if (kind === 'burst' && Number(controlValue(root, 'rate', 8)) <= Number(controlValue(root, 'count', 3))) {
            summary.textContent = 'Rate precisa ser maior que Count; o simulador mostra a menor configuração válida.';
        } else if (kind === 'burst') {
            summary.textContent = `A cada ${rate} ciclos, ${maxCount} ficam ON e ${rate - maxCount} ficam OFF. O nível OFF é ${fmt(depth, 0)}% do nível ON.`;
        } else if (kind === 'noise-burst') {
            const onTime = Number(controlValue(root, 'onTime', 0.4));
            const total = Math.max(onTime + .1, Number(controlValue(root, 'repeatTime', 1)));
            summary.textContent = `Ruído ativo por ${fmt(onTime, 1)} s; período total ${fmt(total, 1)} s; pausa ${fmt(total - onTime, 1)} s.`;
        } else if (kind === 'load') {
            const source = controlValue(root, 'sourceImpedance', '50');
            const load = controlValue(root, 'loadImpedance', 'matched');
            const doubled = source !== 'hiz' && load === 'high';
            root.querySelector('[data-secondary-readout]').textContent = `Leitura ilustrativa = ${fmt(amplitude * (doubled ? 2 : 1), 1)} Vpp`;
            summary.textContent = doubled ? 'Carga alta com seleção diferente de Hi-Z: o manual alerta que a amplitude pode ficar em dobro.' : 'Com a carga correspondente à seleção, a amplitude indicada é a esperada pela carga.';
        } else if (kind === 'balance') {
            const balanced = controlValue(root, 'outputMode', 'unbalanced') === 'balanced';
            root.querySelector('[data-special-readout]').textContent = balanced ? 'Meça entre + e −; offset não se aplica.' : 'Meça em relação ao comum.';
            summary.textContent = balanced ? 'O traço secundário ilustra a polaridade oposta entre as duas pernas.' : 'A tensão é referida ao comum da saída.';
        } else if (kind === 'diagnostic') {
            const messages = { 'BUR.RAT.ER': 'Compare Burst Count e Burst Rate Count.', 'UNITS ER': 'Revise o sufixo e a unidade do parâmetro.', 'NOT APPL': 'Confira se o parâmetro existe no modo selecionado.', 'SYN ERR': 'Revise mnemônico, valor e terminador.' };
            root.querySelector('[data-special-readout]').textContent = messages[controlValue(root, 'errorMessage', 'BUR.RAT.ER')];
            summary.textContent = 'Consulte a página de erros do manual e corrija a causa antes de repetir.';
        } else if (kind === 'acquisition') {
            const mode = controlValue(root, 'digitizingMode', 'direct');
            const messages = { dcv: 'DCV: até 100 kS/s; banda depende da faixa.', direct: 'Direta: até 50 kS/s; 12 MHz de banda especificada.', subsample: 'Subamostragem: exige sinal repetitivo; até 100 MS/s efetivos.' };
            root.querySelector('[data-special-readout]').textContent = messages[mode];
            summary.textContent = 'O multímetro envia amostras numéricas. O computador constrói o gráfico com tempo e leituras.';
        } else if (kind === 'sweep') {
            const mode = controlValue(root, 'sweepMode', 'log');
            const start = Number(controlValue(root, 'startFrequency', 100));
            const stop = Math.max(start + 10, Number(controlValue(root, 'stopFrequency', 5000)));
            const sweepRate = Number(controlValue(root, 'sweepRate', 4));
            const periodMs = 1000 / sweepRate;
            root.querySelector('[data-main-readout]').textContent = `${fmt(start, 0)} → ${fmt(stop, 0)} Hz`;
            root.querySelector('[data-secondary-readout]').textContent = `Rate = ${fmt(sweepRate, 0)} Hz`;
            root.querySelector('[data-tertiary-readout]').textContent = `Período = ${fmt(periodMs, 1)} ms`;
            summary.textContent = `${mode === 'log' ? 'Logarítmica' : 'Linear'}: um ciclo da varredura dura ${fmt(periodMs, 1)} ms. Reduza Rate se o circuito precisar de mais tempo para responder.`;
        } else if (kind === 'two-tone') {
            summary.textContent = `Diferença entre tons: ${fmt(Math.abs(f2 - f1), 0)} Hz. A envoltória de batimentos acelera quando essa diferença aumenta.`;
        } else if (kind === 'band-noise') {
            const center = Number(controlValue(root, 'centerFrequency', 1000));
            const width = Number(controlValue(root, 'bandwidth', 3200));
            root.querySelector('[data-main-readout]').textContent = `centro = ${fmt(center, 0)} Hz`;
            summary.textContent = `A faixa idealizada fica em torno de ${fmt(Math.max(0, center - width / 2), 0)} a ${fmt(center + width / 2, 0)} Hz; o filtro real tem transição.`;
        } else if (kind === 'step') {
            const start = Number(controlValue(root, 'baseFrequency', 1000));
            const step = Number(controlValue(root, 'frequencyStep', 100));
            const count = Number(controlValue(root, 'stepCount', 3));
            const db = Number(controlValue(root, 'relativeDb', -6));
            const end = start + step * count;
            const ratio = 10 ** (db / 20);
            root.querySelectorAll('[data-step-node]').forEach((node) => {
                const index = Number(node.dataset.stepNode);
                node.classList.toggle('is-current', index === count);
                node.classList.toggle('is-in-range', index <= count);
                node.querySelector('small').textContent = `${fmt(start + step * index, 0)} Hz`;
            });
            root.querySelector('[data-main-readout]').textContent = `${fmt(start, 0)} → ${fmt(end, 0)} Hz`;
            root.querySelector('[data-secondary-readout]').textContent = `${fmt(db, 0)} dB · ${fmt(ratio * 100, 0)}% Vref`;
            root.querySelector('[data-special-readout]').textContent = `${count} avanços de ${fmt(step, 0)} Hz: frequência final ${fmt(end, 0)} Hz.`;
            summary.textContent = `STPE habilitado: o knob percorre passos iguais. ${fmt(db, 0)} dB equivale a ${fmt(ratio * 100, 0)}% da tensão de referência (mesma carga).`;
        } else if (kind === 'signal-path') {
            const selectedPath = controlValue(root, 'signalPath', 'analog');
            const descriptions = {
                analog: 'BNC analógico → circuito/carga → entrada do 3458A; os dados lidos seguem por GPIB ao computador.',
                sync: 'Sweep Out ou Burst Trig Out envia marca TTL para uma entrada de sincronismo compatível; não é a saída analógica.',
                audio: 'AES/EBU ou S/PDIF vai para um receptor digital compatível, não para a entrada analógica do multímetro.'
            };
            root.querySelectorAll('[data-route-card]').forEach((card) => card.classList.toggle('is-active', card.dataset.routeCard === selectedPath));
            root.querySelector('[data-special-readout]').textContent = descriptions[selectedPath];
            summary.textContent = 'Escolha o conector pelo tipo de informação que precisa chegar ao próximo equipamento.';
        } else if (kind === 'status') {
            summary.textContent = 'Uma automação confiável lê a resposta/status e confirma o efeito físico antes de seguir.';
        } else if (kind === 'performance') {
            const stageMap = { warmup: 0, reference: 1, load: 2, measure: 3, record: 4 };
            const checked = [...root.querySelectorAll('[data-performance-check]:checked')].map((input) => input.dataset.performanceCheck);
            const firstMissing = [...root.querySelectorAll('[data-performance-check]')].find((input) => !input.checked)?.dataset.performanceCheck;
            root.querySelectorAll('[data-performance-stage]').forEach((stage) => {
                const stageIndex = Number(stage.dataset.performanceStage);
                stage.classList.toggle('is-done', checked.some((key) => stageMap[key] === stageIndex));
                stage.classList.toggle('is-active', stageIndex === (firstMissing ? stageMap[firstMissing] : 4));
            });
            const testNames = { frequency: 'frequência', amplitude: 'amplitude', waveform: 'forma de onda/distorção', 'sweep-burst': 'sweep/burst', offset: 'offset/impedância' };
            summary.textContent = `Ensaio selecionado: ${testNames[controlValue(root, 'performanceTest', 'frequency')]}. Marque somente o que foi realmente preparado na bancada.`;
        } else if (kind === 'spectrum') {
            summary.textContent = controlValue(root, 'function', 'sine') === 'square'
                ? 'A quadrada contém a fundamental e harmônicas ímpares; o gráfico mostra um espectro idealizado.'
                : 'A senoide ideal concentra energia na fundamental; o espectro mostrado é ilustrativo.';
        } else if (kind === 'wave' && waveType === 'two-tone') {
            summary.textContent = `O traço soma dois tons de ${fmt(frequency, 0)} Hz e ${fmt(frequency + 100, 0)} Hz. Ajuste cada tom no módulo Dois tons e batimentos.`;
        } else if (root.querySelector('[data-control="frequency"]')) {
            const periodMs = 1000 / frequency;
            const visibleCycles = frequency * timeWindowMs / 1000;
            summary.textContent = `Período: ${fmt(periodMs, 3)} ms. Na janela de ${timeWindowMs} ms cabem ${fmt(visibleCycles, 2)} ciclo(s).`;
        } else {
            summary.textContent = 'Ajuste os controles e compare o gráfico com a previsão escrita na página conceitual.';
        }
    }
    updateSpectrum(root, kind);
}

function addLabControls() {
    document.querySelectorAll('[data-ds360-lab]').forEach((root) => {
        addSvgGrid(root.querySelector('.ds360-wave'));
        const label = root.querySelector('[data-graph-label]');
        if (label && ['burst', 'trigger'].includes(root.dataset.kind)) label.textContent = 'amplitude × ciclos';
        if (label && root.dataset.kind === 'sweep') label.textContent = 'tensão × tempo · f varia';
        if (label && !['burst', 'trigger', 'noise-burst', 'noise', 'band-noise', 'sweep'].includes(root.dataset.kind)) {
            label.textContent = `tensão × tempo · janela de 0 a ${timeWindowMs} ms`;
        }
        const updateRangeReadout = (input) => {
            const output = root.querySelector(`[data-value-for="${input.dataset.control}"]`);
            if (output) output.textContent = `${fmt(Number(input.value), Number(output.dataset.digits))} ${output.dataset.unit}`;
        };
        const specialReadout = root.querySelector('[data-special-readout]');
        const initialReadout = specialReadout?.textContent;
        const memorySlot = root.querySelector('[data-control="memorySlot"]');
        const memoryParameters = memorySlot ? [...root.querySelectorAll('[data-control]:not([data-control="memorySlot"])')] : [];
        const memories = new Map();
        const missionButton = root.querySelector('[data-next-mission]');
        const missionStages = [...root.querySelectorAll('[data-mission-steps] span')];
        let missionStep = 0;
        const showMissionStep = (step) => {
            missionStep = step;
            missionStages.forEach((stage, index) => {
                stage.classList.toggle('is-active', index === step);
                if (index === step) stage.setAttribute('aria-current', 'step');
                else stage.removeAttribute('aria-current');
            });
            missionButton.textContent = step === missionStages.length - 1 ? 'Reiniciar roteiro' : 'Avançar etapa';
            specialReadout.textContent = `Etapa ${step + 1} de ${missionStages.length}: ${missionInstructions[step]}`;
        };
        const animationButton = root.querySelector('[data-animate-wave]');
        const animationSummary = root.querySelector('[data-live-summary]');
        const displayState = root.querySelector('[data-output-state]');
        const sweepMarker = root.dataset.kind === 'sweep' ? root.querySelector('[data-trigger-marker]') : null;
        let animationFrame = null;
        const stopAnimation = () => {
            if (animationFrame === null) return;
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
            animationButton.textContent = 'Animar sinal';
            animationButton.setAttribute('aria-pressed', 'false');
            displayState.textContent = 'SAÍDA SIMULADA';
            sweepMarker?.classList.remove('is-active');
        };
        root.addEventListener('input', (event) => {
            if (!event.target.matches('input[type="range"]')) return;
            updateRangeReadout(event.target);
            updateLab(root);
        });
        root.addEventListener('change', (event) => {
            if (event.target.dataset.control === 'trigger') delete root.dataset.triggerEvent;
            if (event.target === memorySlot) {
                specialReadout.textContent = memories.has(memorySlot.value)
                    ? `Memória ${memorySlot.value}: configuração disponível para recuperar.`
                    : `Memória ${memorySlot.value}: vazia.`;
            }
            updateLab(root);
        });
        const panelSelect = root.querySelector('[data-control="panelArea"]');
        root.querySelectorAll('[data-panel-area]').forEach((button) => {
            button.addEventListener('click', () => {
                panelSelect.value = button.dataset.panelArea;
                updateLab(root);
            });
        });
        root.querySelector('[data-reset-lab]')?.addEventListener('click', () => {
            stopAnimation();
            memories.clear();
            delete root.dataset.triggerEvent;
            root.querySelectorAll('input[type="range"]').forEach((input) => {
                input.value = input.defaultValue;
                updateRangeReadout(input);
            });
            root.querySelectorAll('select').forEach((select) => { select.value = select.dataset.default ?? select.options[0]?.value; });
            root.querySelectorAll('[data-performance-check]').forEach((input) => { input.checked = false; });
            if (root.dataset.kind !== 'panel' && root.dataset.kind !== 'mission') displayState.textContent = 'SAÍDA SIMULADA';
            root.querySelector('[data-status-console]')?.replaceChildren('Pronto · nenhum comando enviado');
            root.querySelector('[data-command-preview]')?.replaceChildren();
            if (specialReadout) specialReadout.textContent = initialReadout;
            if (missionButton) showMissionStep(0);
            updateLab(root);
        });
        animationButton?.addEventListener('click', () => {
            if (animationFrame !== null) {
                stopAnimation();
                updateLab(root);
                animationSummary.textContent = 'Animação interrompida. O traço estático continua disponível.';
                return;
            }
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                animationSummary.textContent = 'Movimento reduzido. Ajuste os controles para explorar o traço estático.';
                animationButton.setAttribute('aria-pressed', 'false');
                return;
            }
            animationButton.textContent = 'Parar animação';
            animationButton.setAttribute('aria-pressed', 'true');
            displayState.textContent = 'TRAÇO EM MOVIMENTO';
            animationSummary.textContent = 'Animação iniciada.';
            const start = performance.now();
            // Na varredura, mostre um período com a mesma desaceleração em todos os Rates.
            const duration = sweepMarker ? 6000 / Number(controlValue(root, 'sweepRate', 4)) : 1700;
            const animate = (now) => {
                const progress = Math.min(1, (now - start) / duration);
                if (progress < 1) {
                    if (sweepMarker) {
                        const x = String(44 + progress * 546);
                        sweepMarker.setAttribute('x1', x);
                        sweepMarker.setAttribute('x2', x);
                        sweepMarker.classList.add('is-active');
                    } else {
                        updateLab(root, progress * Math.PI * 4, true);
                    }
                    animationFrame = requestAnimationFrame(animate);
                }
                else {
                    stopAnimation();
                    updateLab(root);
                    animationSummary.textContent = `Animação concluída. ${animationSummary.textContent}`;
                }
            };
            animationFrame = requestAnimationFrame(animate);
        });
        root.querySelector('[data-send-command]')?.addEventListener('click', () => {
            const selected = controlValue(root, 'commandDemo', 'configure');
            const previews = {
                read: 'FREQ?  →  1000.00 Hz',
                configure: 'OUTD0 · OUTE0 · FUNC0 · FREQ1000 · AMPL0.2VP · OFFS0 · TERM3 · OUTE1',
                burst: 'MENA0 · MTYP2 · TSRC2 · RCNT8 · BCNT3 · DPTH10PR · MENA1',
                trigger: 'TSRC2 · MENA1 · *TRG  →  disparo único'
            };
            root.querySelector('[data-command-preview]').textContent = previews[selected];
            root.querySelector('[data-special-readout]').textContent = 'Comandos ilustrativos foram enviados apenas à simulação local.';
            root.querySelector('[data-live-summary]').textContent = 'No equipamento real, confira o endereço e leia os valores de retorno antes de habilitar a saída.';
        });
        root.querySelector('[data-run-remote]')?.addEventListener('click', () => {
            const selected = controlValue(root, 'remoteAction', 'query');
            const console = root.querySelector('[data-status-console]');
            const results = {
                query: { command: 'FREQ?  →  1000.00 Hz', message: 'Consulta ASCII respondida; confira o terminador e a unidade.', state: 'RESPOSTA SIMULADA' },
                single: { command: 'TSRC2 · MENA1 · *TRG  →  burst disparado', message: 'O comando *TRG funciona quando a fonte está em Single e o burst está armado.', state: 'TRIGGER SIMULADO' },
                status: { command: '*STB? / *ESR?  →  estado consultado', message: 'Leia o status e a fila; corrija erros antes de continuar a automação.', state: 'STATUS SIMULADO' }
            };
            console.textContent = results[selected].command;
            root.querySelector('[data-special-readout]').textContent = results[selected].message;
            root.querySelector('[data-live-summary]').textContent = 'Comandos simulados localmente. Nenhuma conexão com GPIB ou equipamento físico foi aberta.';
            root.querySelector('[data-output-state]').textContent = results[selected].state;
        });
        root.querySelector('[data-check-performance]')?.addEventListener('click', () => {
            const checks = [...root.querySelectorAll('[data-performance-check]')];
            const ready = checks.every((input) => input.checked);
            root.querySelector('[data-special-readout]').textContent = ready
                ? 'Roteiro preparado. Registre leituras reais e compare com os limites do manual; esta tela não declara aprovação.'
                : `Ainda faltam ${checks.filter((input) => !input.checked).length} requisito(s) de preparação.`;
            root.querySelector('[data-live-summary]').textContent = ready
                ? 'Pronto para iniciar o procedimento documentado. A simulação não substitui padrões, medições nem certificado de calibração.'
                : 'Complete a preparação; não avance para um ensaio de desempenho sem os instrumentos e limites adequados.';
            updateLab(root);
        });
        root.querySelector('[data-fire-trigger]')?.addEventListener('click', () => {
            const selectedTrigger = controlValue(root, 'trigger', 'single');
            if (selectedTrigger === 'internal') return;
            const repeatPulse = selectedTrigger !== 'gate' && root.dataset.triggerEvent === 'fired';
            root.dataset.triggerEvent = selectedTrigger === 'gate'
                ? root.dataset.triggerEvent === 'high' ? 'low' : 'high'
                : 'fired';
            updateLab(root);
            if (repeatPulse && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                root.querySelector('[data-trigger-marker]').animate?.([{ opacity: .2 }, { opacity: 1 }], 350);
            }
        });
        root.querySelector('[data-memory-save]')?.addEventListener('click', () => {
            memories.set(memorySlot.value, memoryParameters.map((input) => input.value));
            specialReadout.textContent = `Função, frequência e amplitude salvas na Memória ${memorySlot.value}.`;
        });
        root.querySelector('[data-memory-recall]')?.addEventListener('click', () => {
            const saved = memories.get(memorySlot.value);
            if (!saved) {
                specialReadout.textContent = `Memória ${memorySlot.value} vazia. Salve uma configuração primeiro.`;
                return;
            }
            memoryParameters.forEach((input, index) => {
                input.value = saved[index];
                if (input.matches('input[type="range"]')) updateRangeReadout(input);
            });
            specialReadout.textContent = `Função, frequência e amplitude recuperadas da Memória ${memorySlot.value}.`;
            updateLab(root);
        });
        missionButton?.addEventListener('click', () => {
            showMissionStep((missionStep + 1) % missionStages.length);
        });
        updateLab(root);
    });
}

if (section && book) {
    const firstTopic = Number(new URLSearchParams(location.search).get('topico')) - 1;
    const requestedPage = Number(new URLSearchParams(location.search).get('pagina'));
    const firstPage = Number.isInteger(firstTopic) && firstTopic >= 0 && firstTopic < lessons.length
        ? firstLessonPage + firstTopic * 2 : 1;
    section.dataset.initialPage = String(Math.max(1, Math.min(totalPages, requestedPage || firstPage)));

    topicGroups.forEach((group, index) => appendPage(renderIndexPage(group, index), 'ds360-index-page'));
    lessons.forEach((lesson, index) => {
        appendPage(renderConcept(lesson, index), 'ds360-concept-page');
        appendPage(renderLab(lesson, index), 'ds360-lab-page');
    });

    await import('./book_navigation.js');
    addLabControls();

    let currentBookPage = Number(section.dataset.initialPage) || 1;
    function writePageLocation(page, push = false) {
        const url = new URL(location.href);
        url.searchParams.delete('topico');
        url.searchParams.set('pagina', String(page));
        history[push ? 'pushState' : 'replaceState']({ bookId: 'ds360', page }, '', `${url.pathname}${url.search}${url.hash}`);
    }
    function navigateBookTo(page, push = true) {
        const target = Math.max(1, Math.min(totalPages, Math.trunc(Number(page)) || 1));
        if (push) {
            if (!new URLSearchParams(location.search).has('pagina')) writePageLocation(currentBookPage);
            writePageLocation(target, true);
        }
        window.dispatchEvent(new CustomEvent('edu-book:navigate', { detail: { bookId: 'ds360', page: target, animate: true } }));
    }

    document.querySelector('[data-open-toc]')?.addEventListener('click', () => navigateBookTo(2));
    book.addEventListener('click', (event) => {
        const topic = event.target.closest('[data-page]');
        if (!topic) return;
        navigateBookTo(Number(topic.dataset.page));
    });
    window.addEventListener('edu-book:pagechange', (event) => {
        if (event.detail?.bookId !== 'ds360') return;
        currentBookPage = Number(event.detail.page) || currentBookPage;
        writePageLocation(currentBookPage);
    });
    window.addEventListener('popstate', () => {
        currentBookPage = Math.max(1, Math.min(totalPages, Number(new URLSearchParams(location.search).get('pagina')) || 1));
        window.dispatchEvent(new CustomEvent('edu-book:navigate', { detail: { bookId: 'ds360', page: currentBookPage } }));
    });
}
