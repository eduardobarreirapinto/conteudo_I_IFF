const PYODIDE_VERSION = '314.0.8';
const PYODIDE_ROOT = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
let pyodidePromise;
let executionCount = 0;

async function getPyodide(id) {
    if (!pyodidePromise) {
        pyodidePromise = import(`${PYODIDE_ROOT}pyodide.mjs`).then(({ loadPyodide }) => loadPyodide({ indexURL: PYODIDE_ROOT })).catch((error) => {
            pyodidePromise = null;
            throw error;
        });
    }
    return pyodidePromise;
}

self.addEventListener('message', async ({ data }) => {
    const { id, code } = data;
    try {
        const pyodide = await getPyodide(id);
        self.postMessage({ id, status: 'Carregando bibliotecas usadas por esta célula…' });
        await pyodide.loadPackagesFromImports(code);

        const stdout = [];
        const stderr = [];
        pyodide.setStdout({ batched: (chunk) => stdout.push(chunk) });
        pyodide.setStderr({ batched: (chunk) => stderr.push(chunk) });

        self.postMessage({ id, status: 'Executando o código Python…' });
        pyodide.runPython(`
import sys
if "matplotlib.pyplot" in sys.modules:
    import matplotlib.pyplot as plt
    plt.close("all")
`);
        await pyodide.runPythonAsync(code);
        const plotOutput = pyodide.runPython(`
import sys
_figures = []
if "matplotlib.pyplot" in sys.modules:
    import io, base64, matplotlib.pyplot as plt
    for _number in plt.get_fignums():
        _buffer = io.BytesIO()
        plt.figure(_number).savefig(_buffer, format="svg", bbox_inches="tight")
        _figures.append(base64.b64encode(_buffer.getvalue()).decode("ascii"))
    plt.close("all")
_figures
`);
        const figures = plotOutput.toJs();
        plotOutput.destroy();
        executionCount += 1;
        self.postMessage({
            id,
            stdout: stdout.join(''),
            stderr: stderr.join(''),
            executionCount,
            pythonVersion: pyodide.runPython('import sys; sys.version.split()[0]'),
            figures,
        });
    } catch (error) {
        self.postMessage({ id, error: error?.message || String(error) });
    }
});
