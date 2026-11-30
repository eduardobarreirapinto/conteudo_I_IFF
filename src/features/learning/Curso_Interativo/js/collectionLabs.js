const pythonLiteral = (value) => typeof value === 'string' ? JSON.stringify(value) : String(value);
const listLiteral = (items) => `[${items.map(pythonLiteral).join(', ')}]`;
const operationLabels = {
    read: 'Consultar item',
    append: 'Acrescentar ao final',
    replace: 'Alterar item',
    pop: 'Retirar por índice',
    slice: 'Fatiar',
};

function integer(field) {
    const raw = field.value.trim();
    if (!/^-?\d+$/.test(raw)) return null;
    const value = Number(raw);
    return Number.isSafeInteger(value) && value >= -99 && value <= 99 ? value : null;
}

function listResult(items, fields) {
    const operation = fields.operation.value;
    const index = integer(fields.index);
    const item = fields.namedItem('title').value.trim();

    if (['read', 'replace', 'pop', 'slice'].includes(operation) && index === null) {
        return { message: 'Informe um índice inteiro entre −99 e 99.' };
    }
    if (['append', 'replace'].includes(operation) && !item) {
        return { message: 'Informe o título do livro.' };
    }
    const actualIndex = index < 0 ? items.length + index : index;
    if (['read', 'replace', 'pop'].includes(operation) && (actualIndex < 0 || actualIndex >= items.length)) {
        const expressions = {
            read: `print(titulos[${index}])`,
            replace: `titulos[${index}] = ${pythonLiteral(item)}`,
            pop: `print(titulos.pop(${index}))`,
        };
        return { command: expressions[operation], message: 'IndexError. Esse índice não indica nenhum item na lista atual.' };
    }

    switch (operation) {
        case 'read':
            return {
                command: `print(titulos[${index}])`,
                message: `Saída: ${items[actualIndex]}. Consultar um índice mantém a lista como estava.`,
            };
        case 'append':
            if (items.length >= 12) {
                return { message: 'O laboratório mostra até 12 títulos. Retire um item ou reinicie para continuar.' };
            }
            items.push(item);
            return {
                command: `titulos.append(${pythonLiteral(item)})`,
                message: `O título ${item} foi acrescentado no índice ${items.length - 1}. A instrução não imprime uma saída.`,
            };
        case 'replace':
            items[actualIndex] = item;
            return {
                command: `titulos[${index}] = ${pythonLiteral(item)}`,
                message: `O índice ${index} agora contém ${item}. A lista mantém a mesma quantidade de itens.`,
            };
        case 'pop': {
            const [removed] = items.splice(actualIndex, 1);
            return {
                command: `print(titulos.pop(${index}))`,
                message: `Saída: ${removed}. Além de devolver o item, pop() o retira da lista e os itens seguintes mudam de índice.`,
            };
        }
        case 'slice': {
            const end = integer(fields.end);
            if (end === null) return { message: 'Informe um índice final inteiro entre −99 e 99.' };
            return {
                command: `print(titulos[${index}:${end}])`,
                message: `Saída: ${listLiteral(items.slice(index, end))}. A fatia vai do índice inicial até antes do final. A lista original permanece igual.`,
            };
        }
    }
    return { message: 'Escolha uma operação.' };
}

function dictionaryResult(pairs, fields) {
    const key = fields.key.value;
    const pythonKey = pythonLiteral(key);
    const value = pairs.get(key);

    if (fields.operation.value === 'read') {
        return {
            command: `print(cadastro[${pythonKey}])`,
            message: pairs.has(key)
                ? `Saída: ${value}. A consulta mantém os pares do dicionário.`
                : `KeyError. A chave "${key}" não existe. Experimente a consulta com get().`,
        };
    }

    if (fields.operation.value === 'get') {
        const fallback = 'Não informada';
        return {
            command: `print(cadastro.get(${pythonKey}, ${pythonLiteral(fallback)}))`,
            message: pairs.has(key)
                ? `Saída: ${value}. O método get() encontrou a chave.`
                : `Saída: ${fallback}. Como a chave falta, get() devolve o valor alternativo sem inserir um par.`,
        };
    }

    const text = fields.value.value.trim();
    if (!text) return { message: 'Informe um valor para a chave escolhida.' };
    const numeric = key === 'idade';
    if (numeric && (!/^\d+$/.test(text) || Number(text) > 130)) {
        return { message: 'Para idade, informe um número inteiro de 0 a 130.' };
    }

    const updated = numeric ? Number(text) : text;
    const existed = pairs.has(key);
    pairs.set(key, updated);
    return {
        command: `cadastro[${pythonKey}] = ${pythonLiteral(updated)}`,
        message: existed
            ? `A chave "${key}" agora guarda ${pythonLiteral(updated)}, no lugar de ${pythonLiteral(value)}.`
            : `A atribuição inseriu a chave "${key}" com o valor ${pythonLiteral(updated)}.`,
    };
}

function renderSnapshot(panel, rows) {
    const entries = panel.querySelector('dl');
    entries.replaceChildren();
    panel.querySelector('[data-empty]').hidden = rows.length > 0;

    for (const [name, value] of rows) {
        const key = document.createElement('dt');
        const item = document.createElement('dd');
        key.textContent = name;
        item.textContent = pythonLiteral(value);
        entries.append(key, item);
    }
}

for (const lab of document.querySelectorAll('[data-collection-lab]')) {
    const list = lab.dataset.collectionLab === 'list';
    const form = lab.querySelector('form');
    const fields = form.elements;
    const command = lab.querySelector('[data-command]');
    const feedback = lab.querySelector('[role="status"]');
    const before = lab.querySelector('[data-before]');
    const after = lab.querySelector('[data-after]');
    const reset = form.querySelector('[data-clear]');
    let collection;

    const entries = () => list
        ? collection.map((item, index) => [`Índice ${index}`, item])
        : Array.from(collection, ([key, value]) => [pythonLiteral(key), value]);

    function showFields(keys) {
        for (const label of form.querySelectorAll('[data-field]')) {
            const show = keys.includes(label.dataset.field);
            label.hidden = !show;
            fields.namedItem(label.dataset.field).disabled = !show;
        }
    }

    function refreshFields() {
        const operation = fields.operation.value;
        const submit = form.querySelector('[type="submit"]');
        if (list) {
            const visible = {
                read: ['index'],
                append: ['title'],
                replace: ['index', 'title'],
                pop: ['index'],
                slice: ['index', 'end'],
            };
            showFields(visible[operation]);
            form.querySelector('[data-index-label]').textContent = operation === 'slice' ? 'Índice inicial' : 'Índice';
            submit.textContent = operationLabels[operation];
        } else {
            showFields(operation === 'write' ? ['value'] : []);
            submit.textContent = operation === 'write' ? 'Guardar valor' : 'Consultar valor';
            form.querySelector('[data-value-label]').textContent = fields.key.value === 'idade'
                ? 'Nova idade (número inteiro)'
                : `Novo valor de ${fields.key.value} (texto)`;
            fields.value.inputMode = fields.key.value === 'idade' ? 'numeric' : 'text';
        }
    }

    function resetLab(message) {
        form.reset();
        refreshFields();
        collection = list ? ['Atlas', 'Contos', 'Poesia'] : new Map([
            ['nome', 'João'],
            ['idade', 25],
            ['cidade', 'São Paulo'],
        ]);
        renderSnapshot(before, entries());
        renderSnapshot(after, entries());
        after.classList.remove('collection-snapshot-updated');
        command.textContent = list
            ? 'titulos = ["Atlas", "Contos", "Poesia"]'
            : 'cadastro = {"nome": "João", "idade": 25, "cidade": "São Paulo"}';
        feedback.textContent = message;
    }

    fields.operation.addEventListener('change', refreshFields);
    fields.key?.addEventListener('change', refreshFields);
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const original = entries();
        const result = list ? listResult(collection, fields) : dictionaryResult(collection, fields);
        renderSnapshot(before, original);
        renderSnapshot(after, entries());
        after.classList.toggle('collection-snapshot-updated', Boolean(result.command));
        command.textContent = result.command ?? 'Nenhuma operação aplicada';
        feedback.textContent = result.message;
    });

    reset.addEventListener('click', () => resetLab('Estado inicial restaurado.'));
    // These arrows control inputs inside the lab. The lesson listens to them globally.
    lab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation();
    });
    resetLab('Escolha uma operação e preveja o resultado antes de aplicar.');
    form.parentElement.hidden = false;
}
