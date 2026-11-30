const catalog = [{ id: 1, titulo: 'Python prático', ano: 2024 }];
const emptyMemory = 'Nenhuma variável definida.';

const labs = {
    colab_estado_runtime_reinicio: {
        title: 'Experimente a ordem das células',
        intro: 'Execute a célula B antes da A. Depois execute A uma vez e B duas vezes. Preveja o que muda ao reiniciar a sessão.',
        actions: [
            ['assign', 'Executar A', 'contador = 4'],
            ['increment', 'Executar B', 'contador += 1\nprint(contador)'],
            ['restart', 'Reiniciar sessão'],
        ],
        initial: { counter: null, output: 'A célula B ainda não foi executada.' },
        start: 'A sessão começa com a memória vazia.',
        update(state, action) {
            if (action === 'restart') {
                return [{ ...state, counter: null }, 'Memória limpa. A última saída exibida ainda pode aparecer no notebook.'];
            }
            if (action === 'assign') {
                return [{ ...state, counter: 4 }, 'A célula A definiu contador como 4.'];
            }
            if (state.counter === null) {
                return [{ ...state, output: "NameError: name 'contador' is not defined" }, 'A célula B parou porque contador ainda não existe.'];
            }
            const counter = state.counter + 1;
            return [{ counter, output: String(counter) }, 'A célula B atualizou contador e imprimiu ' + counter + '.'];
        },
        snapshot(state) {
            return [
                ['Memória da sessão', state.counter === null ? emptyMemory : 'contador = ' + state.counter],
                ['Última saída da célula B', state.output],
            ];
        },
        recap: 'B antes de A gera NameError. Depois de A, duas execuções de B imprimem 5 e 6. Reiniciar apaga contador da memória. Uma saída que permaneça visível no notebook não recria a variável.',
    },
    funcoes_geradores: {
        title: 'Pause e retome um gerador',
        intro: 'Imagine que você acabou de criar g = multiplos(3, 12). Descubra o que cada chamada a next(g) entrega e quando a sequência se esgota.',
        actions: [
            ['next', 'Pedir próximo valor', 'next(g)'],
            ['reset', 'Criar outro gerador', 'g = multiplos(3, 12)'],
        ],
        initial: { index: 0, exhausted: false },
        start: 'O gerador foi criado. Sua execução ainda vai começar.',
        update(state, action) {
            if (action === 'reset') return [this.initial, this.start];
            if (state.index === 4) {
                return [{ ...state, exhausted: true }, 'O gerador se esgotou. Esta chamada levantou StopIteration.'];
            }
            const index = state.index + 1;
            const value = index * 3;
            return [{ index, exhausted: false }, 'A chamada entregou ' + value + ' e pausou em yield.'];
        },
        snapshot(state) {
            const values = Array.from({ length: state.index }, (_, index) => (index + 1) * 3);
            const phase = state.exhausted ? 'Esgotado' : state.index ? 'Pausado em yield' : 'Aguardando início';
            return [
                ['Estado do gerador', phase],
                ['Histórico de valores entregues', values.join(' → ') || 'Nenhum valor entregue.'],
            ];
        },
        recap: 'As quatro primeiras chamadas entregam 3, 6, 9 e 12. A quinta retoma a execução e encontra o fim da função. Ela levanta StopIteration. O histórico é um registro da atividade. O gerador mantém o estado de execução entre chamadas.',
    },
    projeto_persistencia: {
        title: 'Acompanhe o catálogo da memória ao arquivo',
        intro: 'Tente carregar antes de salvar. Depois salve, remova a variável e carregue de novo. Observe onde os dados estão após cada ação.',
        actions: [
            ['save', 'Salvar JSON', 'json.dumps(livros) → arquivo'],
            ['clear', 'Remover variável', 'del livros'],
            ['load', 'Carregar JSON', 'arquivo → json.loads(texto)'],
            ['reset', 'Restaurar cenário'],
        ],
        initial: { memory: catalog, file: null },
        start: 'Há um catálogo na memória e o arquivo ainda não existe.',
        update(state, action) {
            if (action === 'reset') return [this.initial, this.start];
            if (action === 'clear') {
                if (state.memory === null) {
                    return [state, 'NameError. A variável livros já está ausente.'];
                }
                return [{ ...state, memory: null }, 'A referência livros foi removida. O arquivo continua como estava.'];
            }
            if (action === 'save') {
                if (state.memory === null) {
                    return [state, 'Não há um catálogo na memória para salvar. Carregue o arquivo ou restaure o cenário.'];
                }
                return [{ ...state, file: JSON.stringify(state.memory, null, 2) }, 'O catálogo foi serializado e gravado como texto JSON.'];
            }
            if (state.file === null) {
                return [state, 'A tentativa de leitura encontra FileNotFoundError. A memória continua como estava.'];
            }
            return [{ ...state, memory: JSON.parse(state.file) }, 'O texto JSON foi lido e convertido em uma nova lista de registros.'];
        },
        snapshot(state) {
            const book = state.memory?.[0];
            const memory = book
                ? "[{'id': " + book.id + ", 'titulo': '" + book.titulo + "', 'ano': " + book.ano + '}]'
                : 'Sem catálogo carregado.';
            return [
                ['Memória Python', memory],
                ['catalogo.json', state.file ?? 'Arquivo ausente.'],
            ];
        },
        recap: 'Gravar mantém os dados na memória e cria um arquivo separado. Remover a variável livros não apaga o arquivo. Ler e converter o JSON restaura os registros na memória. A atividade representa o arquivo na própria página e não grava dados no dispositivo.',
    },
};

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
}

export function mountIntermediateLab(placeholder, lessonId) {
    const lab = labs[lessonId];
    if (!lab) return;

    const section = createElement('section', 'intermediate-lab');
    const heading = createElement('h2', '', lab.title);
    heading.id = 'intermediate-lab-title';
    section.setAttribute('aria-labelledby', heading.id);

    const controls = createElement('div', 'lab-actions');
    const status = createElement('p', 'lab-status');
    status.setAttribute('role', 'status');
    const stateView = createElement('dl', 'lab-state');
    const recap = document.createElement('details');
    recap.append(createElement('summary', '', 'Ler a sequência explicada'), createElement('p', '', lab.recap));
    section.append(heading, createElement('p', '', lab.intro), controls, status, stateView, recap);

    let state = lab.initial;
    function renderSnapshot(message) {
        status.textContent = message;
        stateView.replaceChildren();
        for (const [title, value] of lab.snapshot(state)) {
            const card = createElement('div', 'lab-state-card');
            const description = document.createElement('dd');
            description.append(createElement('pre', '', value));
            card.append(createElement('dt', '', title), description);
            stateView.append(card);
        }
    }

    for (const [action, label, code] of lab.actions) {
        const button = createElement('button', '', label);
        button.type = 'button';
        if (code) button.append(' ', createElement('code', '', code));
        button.addEventListener('click', () => {
            const [updated, message] = lab.update(state, action);
            state = updated;
            renderSnapshot(message);
        });
        controls.append(button);
    }

    renderSnapshot(lab.start);
    placeholder.replaceWith(section);
}
