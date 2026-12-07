const EXECUTION_TIMEOUT_MS = 90000;
let worker = null;
let nextExecutionId = 0;
let executionQueue = Promise.resolve();
const pending = new Map();

function getWorker() {
    if (worker) return worker;

    worker = new Worker(new URL('./python_notebook_worker.js', import.meta.url), { type: 'module' });
    worker.addEventListener('message', (event) => {
        const message = event.data;
        const request = pending.get(message.id);
        if (!request) return;
        if (message.status) {
            request.onStatus(message.status);
            return;
        }
        clearTimeout(request.timeout);
        pending.delete(message.id);
        if (message.error) request.reject(new Error(message.error));
        else request.resolve(message);
    });
    worker.addEventListener('error', (event) => {
        const reason = new Error(event.message || 'O ambiente Python encontrou um erro inesperado.');
        for (const request of pending.values()) {
            clearTimeout(request.timeout);
            request.reject(reason);
        }
        pending.clear();
        worker?.terminate();
        worker = null;
    });
    return worker;
}

function executePython(code, onStatus) {
    const run = () => new Promise((resolve, reject) => {
        const id = ++nextExecutionId;
        const activeWorker = getWorker();
        const timeout = window.setTimeout(() => {
            const request = pending.get(id);
            if (!request) return;
            pending.delete(id);
            request.reject(new Error('A execução ultrapassou 90 segundos e foi interrompida. O ambiente Python será reiniciado.'));
            activeWorker.terminate();
            if (worker === activeWorker) worker = null;
        }, EXECUTION_TIMEOUT_MS);

        pending.set(id, { resolve, reject, onStatus, timeout });
        activeWorker.postMessage({ id, code });
    });

    const result = executionQueue.then(run, run);
    executionQueue = result.catch(() => {});
    return result;
}

export function attachPythonNotebook(section) {
    section.querySelectorAll('[data-python-cell]').forEach((cell) => {
        const button = cell.querySelector('[data-run-python]');
        const editor = cell.querySelector('[data-python-code]');
        const status = cell.querySelector('[data-python-status]');
        const output = cell.querySelector('[data-python-output]');
        if (!button || !editor || !status || !output) return;

        const figures = document.createElement('div');
        figures.className = 'python-notebook-figures';
        output.insertAdjacentElement('afterend', figures);
        output.removeAttribute('aria-live');

        editor.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                button.click();
            }
        });

        button.addEventListener('click', async () => {
            button.disabled = true;
            button.setAttribute('aria-busy', 'true');
            status.textContent = 'Iniciando Python no navegador…';
            output.textContent = 'Carregando o interpretador e preparando esta célula…';
            figures.replaceChildren();
            delete cell.dataset.executionCount;

            try {
                const result = await executePython(editor.value, (message) => {
                    status.textContent = message;
                });
                const stdout = [result.stdout, result.stderr].filter(Boolean).join('');
                output.textContent = stdout.trimEnd() || '(A célula terminou sem imprimir uma saída.)';
                result.figures?.forEach((source, index) => {
                    const image = document.createElement('img');
                    image.src = `data:image/svg+xml;base64,${source}`;
                    image.alt = `Gráfico Python, figura ${index + 1}`;
                    figures.append(image);
                });
                status.textContent = `Execução ${result.executionCount} concluída · Python ${result.pythonVersion}`;
                cell.dataset.executionCount = String(result.executionCount);
            } catch (error) {
                output.textContent = error.message;
                status.textContent = 'A execução falhou. Consulte a saída da célula.';
            } finally {
                button.disabled = false;
                button.removeAttribute('aria-busy');
            }
        });
    });
}
