// The four traces describe fixed lesson examples. They never interpret or run Python.
const emptyState = 'Nenhum nome atribuído';
const intro = 'Avance uma vez para acompanhar o que a primeira linha faz.';

function createTrace() {
    const steps = [];
    const output = [];
    const record = (line, explanation, state, printed) => {
        if (printed !== undefined) output.push(String(printed));
        steps.push({ line, explanation, state, output: output.join('\n') });
    };
    return { steps, record };
}

function variables() {
    const { steps, record } = createTrace();
    record(1, 'O nome x passa a indicar o número 39.', 'x = 39');
    record(2, 'A soma produz 49 para a saída. Essa linha não atribui um novo valor a x.', 'x = 39', 49);
    record(3, 'A leitura de x ainda encontra 39.', 'x = 39', 39);
    record(4, 'Primeiro, Python calcula 39 + 39. Depois, a atribuição associa x ao resultado.', 'x = 78');
    record(5, 'Agora a leitura de x encontra 78.', 'x = 78', 78);
    return steps;
}

function decisions(value) {
    const { steps, record } = createTrace();
    const state = `livros = ${value}`;
    record(1, 'A atribuição registra a quantidade de livros disponíveis.', state);
    record(2, `A comparação ${value} == 0 dá ${value === 0 ? 'True' : 'False'}.`, state);
    if (value === 0) {
        record(3, 'Python executa o bloco de if e pula os outros ramos.', state, 'Prateleira vazia');
    } else {
        record(4, `Como a primeira condição foi falsa, Python testa ${value} == 1. O resultado é ${value === 1 ? 'True' : 'False'}.`, state);
        if (value === 1) {
            record(5, 'Python executa o bloco de elif e pula o else.', state, 'Último exemplar');
        } else {
            record(6, 'As duas condições foram falsas. O else não precisa de outra comparação.', state);
            record(7, 'Python executa o bloco de else.', state, 'Há exemplares');
        }
    }
    record(8, 'Esta linha está fora da decisão. Todos os caminhos chegam aqui.', state, 'Consulta encerrada');
    return steps;
}

function whileLoop(limit) {
    const { steps, record } = createTrace();
    record(1, 'Atribui a quantidade que será usada como limite.', `limite = ${limit}`);
    let count = 1;
    const state = () => `limite = ${limit}; contador = ${count}`;
    record(2, 'O contador começa em 1.', state());
    while (count <= limit) {
        record(3, `${count} <= ${limit} dá True. Python entra no bloco.`, state());
        record(4, 'Mostra o valor atual do contador.', state(), count);
        count += 1;
        record(5, 'A instrução += 1 aumenta o contador. Em seguida, volte ao teste.', state());
    }
    record(3, `${count} <= ${limit} dá False. Python pula o bloco.`, state());
    record(6, 'A execução continua depois do laço.', state(), 'Fim da contagem');
    return steps;
}

function forLoop() {
    const { steps, record } = createTrace();
    const books = ['Atlas', 'Contos', 'Poesia'];
    record(1, 'A lista tem três títulos em uma ordem definida.', 'titulos tem 3 itens');
    books.forEach((book, position) => {
        const state = `item ${position + 1} de ${books.length}\ntitulo = "${book}"`;
        record(2, `O for lê o próximo título, "${book}", e o associa ao nome titulo. A lista continua com três itens.`, state);
        record(3, 'O print() mostra o título desta rodada.', state, book);
    });
    record(2, 'Os itens acabaram. Python não entra no bloco novamente.', 'Lista percorrida; titulo = "Poesia"');
    record(4, 'Esta linha não está no bloco do for. Ela só roda uma vez.', 'Lista percorrida; titulo = "Poesia"', 'Catálogo conferido');
    return steps;
}

const traces = { variables, decisions, whileLoop, forLoop };

for (const controls of document.querySelectorAll('[data-basic-trace]')) {
    const trace = traces[controls.dataset.basicTrace];
    const code = controls.closest('.trace-lab').querySelector('.trace-code code');
    const source = code.textContent.split('\n');
    const choice = controls.querySelector('select');
    const previous = controls.querySelector('[data-trace-previous]');
    const next = controls.querySelector('[data-trace-next]');
    const reset = controls.querySelector('[data-trace-reset]');
    const progress = controls.querySelector('[data-trace-progress]');
    const stateView = controls.querySelector('[data-trace-state]');
    const outputView = controls.querySelector('[data-trace-output]');
    let steps = [];
    let lines = [];
    let active = null;
    let position = 0;

    function render() {
        const step = steps[position - 1];
        active?.classList.remove('trace-code-current');
        active = step ? lines[step.line - 1] : null;
        active?.classList.add('trace-code-current');

        stateView.textContent = step?.state ?? emptyState;
        outputView.textContent = step?.output || 'Ainda sem saída';
        const printed = step && step.output !== steps[position - 2]?.output && step.output
            ? ` Nova saída: ${step.output.split('\n').at(-1)}.`
            : '';
        progress.textContent = step
            ? `Passo ${position} de ${steps.length}, linha ${step.line}. ${step.explanation}${printed}`
            : `Passo 0 de ${steps.length}. ${intro}`;
        previous.setAttribute('aria-disabled', String(position === 0));
        next.setAttribute('aria-disabled', String(position === steps.length));
    }

    function changeExample() {
        const value = choice ? Number(choice.value) : undefined;
        steps = trace(value);
        const example = [...source];
        if (choice) example[0] = example[0].replace(/\d+$/, String(value));

        const fragment = document.createDocumentFragment();
        lines = example.map((line, index) => {
            const span = document.createElement('span');
            span.textContent = line;
            if (index) fragment.append('\n');
            fragment.append(span);
            return span;
        });
        code.replaceChildren(fragment);
        position = 0;
        render();
    }

    previous.addEventListener('click', () => {
        if (position === 0) return;
        position -= 1;
        render();
    });
    next.addEventListener('click', () => {
        if (position === steps.length) return;
        position += 1;
        render();
    });
    reset.addEventListener('click', () => {
        position = 0;
        render();
    });
    choice?.addEventListener('change', changeExample);

    changeExample();
    controls.hidden = false;
}

// Keep native selection and horizontal scrolling inside the activity.
document.querySelector('#conteudo-container')?.addEventListener('keydown', (event) => {
    if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') &&
        event.target.closest('.trace-code, .trace-controls')) {
        event.stopPropagation();
    }
});
