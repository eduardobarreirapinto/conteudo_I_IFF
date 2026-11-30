function element(tag, content, className) {
    const node = document.createElement(tag);
    if (content) node.textContent = content;
    if (className) node.className = className;
    return node;
}

function table(caption, headings, rows, rowHeadings = false) {
    const node = element('table', '', 'data-lab-table');
    const header = element('tr');
    headings.forEach((label) => {
        const cell = element('th', label);
        cell.scope = 'col';
        header.append(cell);
    });
    const head = element('thead');
    head.append(header);
    const body = element('tbody');
    rows.forEach((row) => {
        const line = element('tr');
        row.forEach((value, index) => {
            const isHeading = rowHeadings && index === 0;
            const cell = element(isHeading ? 'th' : 'td', String(value));
            if (isHeading) cell.scope = 'row';
            line.append(cell);
        });
        body.append(line);
    });
    node.append(element('caption', caption), head, body);
    return node;
}

function selectField(panel, title, options) {
    const label = element('label', title);
    const select = element('select');
    for (const [value, text] of options) {
        const option = element('option', text);
        option.value = value;
        select.append(option);
    }
    label.append(select);
    panel.append(label);
    return select;
}

function labPanel(title, prompt, referenceTitle, referenceUrl) {
    const section = element('section', '', 'data-lab');
    const heading = element('h2', title);
    heading.id = 'data-lab-title';
    section.setAttribute('aria-labelledby', heading.id);

    const controls = element('div', '', 'data-lab-controls');
    const status = element('p', '', 'data-lab-status');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-atomic', 'true');
    const result = element('div', '', 'data-lab-result');
    const reference = element('a', referenceTitle, 'data-lab-reference');
    reference.href = referenceUrl;
    reference.target = '_blank';
    reference.rel = 'noopener noreferrer';
    section.append(heading, element('p', prompt), controls, status, result, reference);

    section.addEventListener('keydown', (event) => {
        // The shared player listens for these keys on window.
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation();
    });

    return { section, controls, status, result };
}

function broadcastingLab() {
    const readings = [[10, 20, 30], [40, 50, 60]];
    const columnNames = ['Turno', 'Sensor A', 'Sensor B', 'Sensor C'];
    const shifts = ['Manhã', 'Tarde'];
    const cases = {
        sensors: {
            shape: '(3,)',
            python: 'np.array([1, 2, 3])',
            explanation: 'A forma (3,) alinha com as três colunas. O mesmo ajuste por sensor é aplicado aos dois turnos.',
            adjustment: (_, column) => column + 1,
        },
        shifts: {
            shape: '(2, 1)',
            python: 'np.array([[1], [2]])',
            explanation: 'A forma (2, 1) tem uma linha para cada turno. A dimensão 1 permite usar o ajuste em todas as três colunas.',
            adjustment: (row) => row + 1,
        },
        mismatch: {
            shape: '(2,)',
            python: 'np.array([1, 2])',
            explanation: 'ValueError. Comparando a partir da direita, a última dimensão de A é 3 e a de B é 2. São diferentes e nenhuma vale 1.',
        },
    };
    const lab = labPanel(
        'Laboratório de broadcasting',
        'Uma matriz registra três sensores em dois turnos. Imagine o resultado da soma quando o ajuste é por sensor ou por turno. Depois escolha B para conferir.',
        'Guia de broadcasting do NumPy',
        'https://numpy.org/doc/stable/user/basics.broadcasting.html',
    );
    const choice = selectField(lab.controls, 'Forma do ajuste B', [
        ['sensors', 'Uma posição por sensor (3,)'],
        ['shifts', 'Uma linha por turno (2, 1)'],
        ['mismatch', 'Vetor de dois valores (2,)'],
    ]);
    lab.controls.after(table('A · leituras originais (2, 3)', columnNames, readings.map((row, index) => [shifts[index], ...row]), true));

    function render() {
        const scenario = cases[choice.value];
        const operation = element('code', 'A + ' + scenario.python, 'data-lab-command');
        lab.status.textContent = scenario.explanation;
        lab.result.replaceChildren(operation);
        if (scenario.adjustment) {
            const result = readings.map((row, index) => [
                shifts[index],
                ...row.map((value, column) => value + scenario.adjustment(index, column)),
            ]);
            lab.result.append(table('A + B · resultado (2, 3)', columnNames, result, true));
        } else {
            lab.result.append(element('p', 'A soma não produz um array para a forma ' + scenario.shape + '.'));
        }
    }

    choice.addEventListener('change', render);
    render();
    return lab.section;
}

function mergeLab() {
    const orders = [
        { id: '101', item: 'L01', quantity: 2 },
        { id: '102', item: 'L01', quantity: 1 },
        { id: '103', item: 'L99', quantity: 4 },
    ];
    const lab = labPanel(
        'Laboratório de junções',
        'Uma biblioteca cruza pedidos com seu catálogo. Preveja o destino do pedido 103 e o que acontece quando o catálogo repete a chave L01.',
        'Referência de DataFrame.merge no pandas',
        'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html',
    );
    const join = selectField(lab.controls, 'Tipo de junção', [
        ['left', 'left · manter todos os pedidos'],
        ['inner', 'inner · só as correspondências'],
    ]);
    const catalogMode = selectField(lab.controls, 'Chaves no catálogo', [
        ['unique', 'L01 aparece uma vez'],
        ['duplicate', 'L01 aparece duas vezes'],
    ]);
    const validate = element('input');
    validate.type = 'checkbox';
    validate.checked = true;
    const validation = element('label', '', 'data-lab-checkbox');
    validation.append(validate, ' Validar catálogo com many_to_one');
    lab.controls.append(validation);
    const source = element('div', '', 'data-lab-tables');
    const catalogTable = element('div');
    source.append(table('Tabela pedidos', ['Pedido', 'Chave', 'Quantidade'], orders.map((order) => [order.id, order.item, order.quantity]), true), catalogTable);
    lab.controls.after(source);

    function render() {
        const catalog = [
            { id: 'L01', title: 'Atlas da ciência' },
            { id: 'L02', title: 'Introdução aos dados' },
        ];
        if (catalogMode.value === 'duplicate') {
            catalog.push({ id: 'L01', title: 'Atlas da ciência (repetido)' });
        }
        catalogTable.replaceChildren(table('Tabela catalogo', ['Chave', 'Título'], catalog.map((item) => [item.id, item.title]), true));

        const args = validate.checked ? ', validate="many_to_one"' : '';
        lab.result.replaceChildren(element('code', 'pedidos.merge(catalogo, on="chave", how="' + join.value + '"' + args + ')', 'data-lab-command'));
        if (validate.checked && catalogMode.value === 'duplicate') {
            lab.status.textContent = 'MergeError. A chave L01 se repete na tabela da direita. many_to_one aceita vários pedidos para um livro, desde que a chave seja única no catálogo.';
            return;
        }

        const rows = orders.flatMap((order) => {
            const matched = catalog.filter((item) => item.id === order.item);
            if (matched.length) return matched.map((item) => [order.id, order.item, order.quantity, item.title]);
            return join.value === 'left' ? [[order.id, order.item, order.quantity, 'Ausente']] : [];
        });
        const sum = rows.reduce((total, row) => total + row[2], 0);
        const originalSum = orders.reduce((total, order) => total + order.quantity, 0);
        lab.result.append(table('Resultado da junção', ['Pedido', 'Chave', 'Quantidade', 'Título'], rows, true));
        const unmatched = join.value === 'left' ? 'Pedido 103 fica sem título.' : 'Pedido 103 fica fora do resultado.';
        const duplicates = catalogMode.value === 'duplicate' ? ' Os pedidos com L01 aparecem em duas linhas cada.' : '';
        lab.status.textContent = rows.length + ' linhas. A soma das quantidades foi de ' + originalSum + ' nos pedidos e ' + sum + ' no resultado. ' + unmatched + duplicates;
    }

    [join, catalogMode, validate].forEach((control) => control.addEventListener('change', render));
    render();
    return lab.section;
}

function svgNode(tag, attributes, value) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, attribute] of Object.entries(attributes)) node.setAttribute(name, attribute);
    if (value) node.textContent = value;
    return node;
}

function scaleChart(values, logarithmic) {
    const chart = svgNode('svg', { viewBox: '0 0 400 200', 'aria-hidden': 'true', focusable: 'false' });
    const x = [90, 218, 350];
    const y = logarithmic ? (value) => 160 - ((Math.log10(value) - 1) / 2) * 130 : (value) => 160 - (value / 1000) * 130;
    const ticks = logarithmic ? [10, 100, 1000] : [0, 250, 500, 750, 1000];
    chart.append(svgNode('text', { x: 18, y: 16, class: 'data-lab-axis-title' }, 'Acessos'));
    ticks.forEach((tick) => {
        chart.append(
            svgNode('line', { x1: 56, x2: 375, y1: y(tick), y2: y(tick), class: 'data-lab-gridline' }),
            svgNode('text', { x: 46, y: y(tick) + 4, 'text-anchor': 'end' }, String(tick)),
        );
    });
    chart.append(
        svgNode('line', { x1: 56, x2: 56, y1: 30, y2: 160, class: 'data-lab-axis' }),
        svgNode('line', { x1: 56, x2: 375, y1: 160, y2: 160, class: 'data-lab-axis' }),
        svgNode('polyline', { points: values.map((value, index) => x[index] + ',' + y(value)).join(' '), class: 'data-lab-curve' }),
    );
    values.forEach((value, index) => {
        chart.append(
            svgNode('circle', { cx: x[index], cy: y(value), r: 5, class: 'data-lab-marker' }),
            svgNode('text', { x: x[index], y: 183, 'text-anchor': 'middle' }, 'Dia ' + (index + 1)),
        );
    });
    return chart;
}

function scaleLab() {
    const values = [10, 100, 1000];
    const lab = labPanel(
        'Laboratório de escalas',
        'Um site de demonstração tem 10, 100 e 1.000 acessos em três dias. Em qual escala os dois saltos ficam da mesma altura? Alterne a escala e compare os dados.',
        'Exemplos de escalas logarítmicas do Matplotlib',
        'https://matplotlib.org/stable/gallery/scales/log_demo.html',
    );
    const choice = selectField(lab.controls, 'Escala do eixo vertical', [
        ['linear', 'Linear · passos de soma'],
        ['log', 'Logarítmica · passos de multiplicação'],
    ]);
    const figure = element('figure', '', 'data-lab-chart');
    const detail = element('details');
    detail.append(
        element('summary', 'Ver valores e comparar os saltos'),
        table('Acessos por dia (dados fictícios)', ['Dia', 'Acessos', 'Aumento em relação ao dia anterior', 'Fator'], [
            ['1', '10', '—', '—'],
            ['2', '100', '90', '10×'],
            ['3', '1.000', '900', '10×'],
        ], true),
    );
    lab.result.append(figure, detail);

    function render() {
        const logarithmic = choice.value === 'log';
        const caption = element('figcaption', logarithmic ? 'Eixo vertical logarítmico (base 10)' : 'Eixo vertical linear');
        figure.replaceChildren(scaleChart(values, logarithmic), caption);
        lab.status.textContent = logarithmic
            ? 'Os dois saltos têm a mesma altura porque cada passagem multiplica o valor por 10. Esta escala exige valores positivos para representar os pontos.'
            : 'O segundo salto é dez vezes mais alto. Os aumentos são de 90 e 900 acessos, medidos na mesma unidade.';
    }

    choice.addEventListener('change', render);
    render();
    return lab.section;
}

const labs = new Map([
    ['numpy_broadcasting_eixo', broadcastingLab],
    ['pandas_merge_concat', mergeLab],
    ['mpl_formatting', scaleLab],
]);

export function mountDataLab(lessonPage, lessonId) {
    const build = labs.get(lessonId);
    if (!lessonPage || !build || lessonPage.querySelector('.data-lab')) return;
    lessonPage.querySelector('.lesson-example')?.after(build());
}
