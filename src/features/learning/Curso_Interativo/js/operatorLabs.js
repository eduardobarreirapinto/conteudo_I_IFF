const pythonBool = (value) => value ? 'True' : 'False';

function initializeLogic(lab) {
    const controls = lab.querySelector('[data-operator-controls]');
    const aInput = controls.querySelector('[data-operand-a]');
    const bInput = controls.querySelector('[data-operand-b]');
    const status = controls.querySelector('[role="status"]');

    function render() {
        const a = aInput.value === 'true';
        const b = bInput.value === 'true';
        const values = {
            and: a && b,
            or: a || b,
            not: !a,
            eq: a === b,
            ne: a !== b,
        };
        for (const [name, value] of Object.entries(values)) {
            const cell = lab.querySelector(`[data-result="${name}"]`);
            cell.textContent = pythonBool(value);
            cell.dataset.truth = String(value);
        }
        status.textContent = `a é ${pythonBool(a)} e b é ${pythonBool(b)}. a and b: ${pythonBool(values.and)}. a or b: ${pythonBool(values.or)}. not a: ${pythonBool(values.not)}. a é igual a b: ${pythonBool(values.eq)}. a é diferente de b: ${pythonBool(values.ne)}.`;
    }

    aInput.addEventListener('change', render);
    bInput.addEventListener('change', render);
    render();
    controls.hidden = false;
}

function initializeArithmetic(lab) {
    const controls = lab.querySelector('[data-operator-controls]');
    const numbers = Array.from(controls.querySelectorAll('select'));
    const status = controls.querySelector('[role="status"]');
    const usual = controls.querySelector('[data-value="usual"]');
    const grouped = controls.querySelector('[data-value="grouped"]');
    const previous = controls.querySelector('[data-operator-previous]');
    const next = controls.querySelector('[data-operator-next]');
    const reset = controls.querySelector('[data-operator-reset]');
    let step = 0;

    function render() {
        const [a, b, c] = numbers.map((field) => Number(field.value));
        const panels = [
            [`${a} + ${b} * ${c}`, `(${a} + ${b}) * ${c}`,
                'Preveja qual parte se resolve primeiro em cada expressão.'],
            [`${a} + ${b * c}`, `${a + b} * ${c}`,
                `Sem parênteses, multiplique ${b} por ${c}. Com parênteses, some ${a} e ${b}.`],
            [String(a + b * c), String((a + b) * c),
                'Resolva a operação que falta.'],
        ];
        const [usualText, groupedText, explanation] = panels[step];
        usual.textContent = usualText;
        grouped.textContent = groupedText;
        status.textContent = `Etapa ${step + 1} de 3. ${explanation} Sem parênteses: ${usualText}. Com parênteses: ${groupedText}.`;
        previous.setAttribute('aria-disabled', String(step === 0));
        next.setAttribute('aria-disabled', String(step === 2));
    }

    previous.addEventListener('click', () => {
        if (step === 0) return;
        step -= 1;
        render();
    });
    next.addEventListener('click', () => {
        if (step === 2) return;
        step += 1;
        render();
    });
    function restart() {
        step = 0;
        render();
    }
    reset.addEventListener('click', restart);
    numbers.forEach((field) => field.addEventListener('change', restart));
    render();
    controls.hidden = false;
}

for (const lab of document.querySelectorAll('[data-operator-lab]')) {
    if (lab.dataset.operatorLab === 'logic') initializeLogic(lab);
    if (lab.dataset.operatorLab === 'arithmetic') initializeArithmetic(lab);
}

// Keep selection and horizontal code scrolling separate from lesson navigation.
document.querySelector('#conteudo-container')?.addEventListener('keydown', (event) => {
    if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') &&
        event.target.closest('.trace-code, .operator-lab')) {
        event.stopPropagation();
    }
});
