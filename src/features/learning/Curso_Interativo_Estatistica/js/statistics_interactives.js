const percent = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 });

// Yes/no answers to “Você usaria uma feira de troca de livros?”
const nearLibrary = [true, false, true, true, true, false, true, true];
const elsewhere = [false, true, false, false, false, false, true, false];
const students = [...nearLibrary, ...elsewhere];

function drawStudentIndices(size) {
  const indices = students.map((_, index) => index);

  for (let index = 0; index < size; index += 1) {
    const chosen = index + Math.floor(Math.random() * (indices.length - index));
    [indices[index], indices[chosen]] = [indices[chosen], indices[index]];
  }

  return indices.slice(0, size);
}

function studentTiles(answers) {
  return answers.map((answer) => `
    <span class="stat-widget-student ${answer ? "stat-widget-student-yes" : ""}">
      ${answer ? "Sim" : "Não"}
    </span>`).join("");
}

function mountSampling(widget) {
  widget.innerHTML = `
    <h2>Quem usaria uma feira de troca de livros?</h2>
    <p>Imagine uma escola com 16 estudantes. Oito estão na biblioteca. Vamos tentar estimar quantos responderiam “sim”.</p>
    <div class="stat-widget-population" aria-hidden="true">
      <div><strong>Na biblioteca</strong><div>${studentTiles(nearLibrary)}</div></div>
      <div><strong>Em outros locais</strong><div>${studentTiles(elsewhere)}</div></div>
    </div>
    <p>Na biblioteca, 6 de 8 disseram sim. Em outros locais, 2 de 8. Na escola inteira, são <strong>8 de 16 (50%)</strong>.</p>
    <div class="stat-widget-actions">
      <button type="button" data-size="4" data-method="library">Ouvir 4 na biblioteca</button>
      <button type="button" data-size="8" data-method="library">Ouvir 8 na biblioteca</button>
      <button type="button" data-size="4" data-method="random">Sortear 4 na escola</button>
      <button type="button" data-size="8" data-method="random">Sortear 8 na escola</button>
    </div>
    <p class="stat-widget-status" role="status">Escolha como montar a amostra. O contorno destaca quem entrou no grupo.</p>
    <p>Repita o sorteio com o mesmo tamanho e compare os resultados. Na biblioteca, ouvir mais estudantes ainda deixa quem está em outros locais de fora.</p>`;

  const tiles = widget.querySelectorAll(".stat-widget-student");
  const status = widget.querySelector("[role='status']");

  widget.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const size = Number(button.dataset.size);
      const fromLibrary = button.dataset.method === "library";
      const chosen = fromLibrary
        ? Array.from({ length: size }, (_, index) => index)
        : drawStudentIndices(size);
      const yes = chosen.filter((index) => students[index]).length;
      const fromLibraryCount = chosen.filter((index) => index < nearLibrary.length).length;
      const method = fromLibrary ? "Amostra por conveniência" : "Amostra sorteada";

      tiles.forEach((tile, index) => tile.classList.toggle("stat-widget-picked", chosen.includes(index)));
      status.textContent = `${method}. ${yes} de ${size} responderam sim (${percent.format(yes / size)}). A amostra tem ${fromLibraryCount} da biblioteca e ${size - fromLibraryCount} de outros locais.`;
    });
  });
}

function dotPlot(values, min, max, ticks, { moveLast = false, mean } = {}) {
  const position = (value) => `${(100 * (value - min)) / (max - min)}%`;
  const stacks = new Map();
  const dots = values.map((value, index) => {
    const stack = stacks.get(value) ?? 0;
    const movable = moveLast && index === values.length - 1;
    stacks.set(value, stack + 1);
    return `<span class="stat-widget-dot ${movable ? "stat-widget-dot-movable" : ""}"
      style="--point-x: ${position(value)}; --point-stack: ${stack}"></span>`;
  }).join("");
  const labels = ticks.map((tick) => `<span class="stat-widget-tick" style="--point-x: ${position(tick)}">${tick}</span>`).join("");
  const meanMarker = mean === undefined ? "" : `
    <span class="stat-widget-mean-line" style="--point-x: ${position(mean)}" hidden></span>`;

  return `<div class="stat-widget-plot" aria-hidden="true">
    <div class="stat-widget-axis">${meanMarker}${dots}${labels}</div>
  </div>`;
}

function mountOutlier(widget) {
  widget.innerHTML = `
    <h2>O que um valor distante muda?</h2>
    <p>Antes de trocar o último valor, preveja quais medidas vão mudar. Dois pontos empilhados indicam um número repetido.</p>
    ${dotPlot([2, 3, 3, 4, 8], 2, 18, [2, 6, 10, 14, 18], { moveLast: true })}
    <button class="stat-widget-action" type="button">Trocar 8 por 18</button>
    <div class="stat-widget-results" aria-live="polite" aria-atomic="true">
      <p>Valores em ordem: <strong data-values>2, 3, 3, 4, 8</strong></p>
      <dl class="stat-widget-metrics">
        <div><dt>Média</dt><dd data-mean>4</dd></div>
        <div><dt>Mediana</dt><dd>3</dd></div>
      </dl>
    </div>`;

  const button = widget.querySelector("button");
  const dot = widget.querySelector(".stat-widget-dot-movable");
  const values = widget.querySelector("[data-values]");
  const mean = widget.querySelector("[data-mean]");
  let hasOutlier = false;

  button.addEventListener("click", () => {
    hasOutlier = !hasOutlier;
    const last = hasOutlier ? 18 : 8;
    dot.style.setProperty("--point-x", `${(100 * (last - 2)) / (18 - 2)}%`);
    values.textContent = `2, 3, 3, 4, ${last}`;
    mean.textContent = (12 + last) / 5;
    button.textContent = hasOutlier ? "Voltar ao valor 8" : "Trocar 8 por 18";
  });
}

function mountSpread(widget) {
  const ticks = [1, 3, 5, 7, 9, 11];
  widget.innerHTML = `
    <h2>Mesma média, espalhamentos diferentes</h2>
    <p>Compare os dois grupos na mesma escala. Quanto espaço existe entre o menor e o maior ponto de cada um?</p>
    <div class="stat-widget-group">
      <p><strong>Grupo A</strong> · 4, 5, 6 e 7 · amplitude 3</p>
      ${dotPlot([4, 5, 6, 7], 1, 11, ticks, { mean: 5.5 })}
    </div>
    <div class="stat-widget-group">
      <p><strong>Grupo B</strong> · 1, 2, 8 e 11 · amplitude 10</p>
      ${dotPlot([1, 2, 8, 11], 1, 11, ticks, { mean: 5.5 })}
    </div>
    <label class="stat-widget-checkbox">
      <input type="checkbox"> Mostrar a média nos dois grupos
    </label>
    <p class="stat-widget-status" role="status"></p>`;

  const checkbox = widget.querySelector("input");
  const lines = widget.querySelectorAll(".stat-widget-mean-line");
  const status = widget.querySelector("[role='status']");

  checkbox.addEventListener("change", () => {
    lines.forEach((line) => { line.hidden = !checkbox.checked; });
    status.textContent = checkbox.checked
      ? "A média dos dois grupos é 5,5. O Grupo B se espalha por um intervalo mais amplo."
      : "Marcas da média escondidas.";
  });
}

function mountCoin(widget) {
  widget.innerHTML = `
    <h2>Lance uma moeda justa</h2>
    <p>A chance teórica de cara é 50% a cada lançamento. Veja o que acontece com a proporção observada ao acrescentar lotes.</p>
    <div class="stat-widget-actions">
      <button type="button" data-size="10">Lançar 10 vezes</button>
      <button type="button" data-size="100">Lançar 100 vezes</button>
      <button type="button" data-size="1000">Lançar 1.000 vezes</button>
      <button type="button" data-reset>Recomeçar</button>
    </div>
    <div class="stat-widget-coin-visual" aria-hidden="true">
      <div class="stat-widget-coin-track"><div class="stat-widget-coin-fill"></div></div>
      <div class="stat-widget-coin-axis"><span>0%</span><span>50% teórico</span><span>100%</span></div>
    </div>
    <p class="stat-widget-status" role="status">Escolha o tamanho do primeiro lote.</p>
    <p>A proporção pode se afastar de 50% em um lote e voltar a se aproximar em outro. Cada lançamento continua com a mesma chance.</p>`;

  const fill = widget.querySelector(".stat-widget-coin-fill");
  const status = widget.querySelector("[role='status']");
  let total = 0;
  let heads = 0;

  widget.querySelectorAll("[data-size]").forEach((button) => {
    button.addEventListener("click", () => {
      const size = Number(button.dataset.size);
      let batchHeads = 0;

      for (let index = 0; index < size; index += 1) {
        if (Math.random() < 0.5) batchHeads += 1;
      }

      total += size;
      heads += batchHeads;
      fill.style.width = `${100 * heads / total}%`;
      status.textContent = `Último lote: ${batchHeads} caras em ${size}. No total: ${heads} caras e ${total - heads} coroas em ${total} lançamentos. Proporção de caras: ${percent.format(heads / total)}.`;
    });
  });

  widget.querySelector("[data-reset]").addEventListener("click", () => {
    total = 0;
    heads = 0;
    fill.style.width = "0%";
    status.textContent = "Contagem zerada. Escolha o tamanho de um novo lote.";
  });
}

const widgetMounts = new Map([
  ["sampling", mountSampling],
  ["outlier", mountOutlier],
  ["spread", mountSpread],
  ["coin", mountCoin],
]);
const mountedWidgets = new WeakSet();

export function mountStatisticsInteractives(root) {
  root.querySelectorAll("[data-stat-widget]").forEach((widget) => {
    const mount = widgetMounts.get(widget.dataset.statWidget);
    if (!mount || mountedWidgets.has(widget)) return;

    widget.classList.add("stat-widget");
    mount(widget);
    mountedWidgets.add(widget);
  });
}
