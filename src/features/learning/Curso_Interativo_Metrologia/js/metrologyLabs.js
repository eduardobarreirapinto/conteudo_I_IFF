const correlationNumber = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1, signDisplay: 'exceptZero' });
const hundredths = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const thousandths = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const mm = (micrometres) => `${hundredths.format(micrometres / 1000)} mm`;

function createLab(title, body) {
    const lab = document.createElement('section');
    lab.className = 'metrology-lab';
    lab.setAttribute('aria-labelledby', 'metrology-lab-title');
    lab.innerHTML = `<h2 id="metrology-lab-title">${title}</h2>${body}`;

    // Preserva a operação de controles e links diante das setas do player.
    lab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation();
    });
    return lab;
}

function bindControls(lab, render) {
    const status = lab.querySelector('[role="status"]');
    lab.addEventListener('input', () => render());
    lab.addEventListener('change', () => { status.textContent = render(); });
    render();
}

function setText(lab, key, value) {
    lab.querySelector(`[data-value="${key}"]`).textContent = value;
}

function showSlider(lab, slider, value) {
    setText(lab, slider.id, value);
    slider.setAttribute('aria-valuetext', value);
}

function setInterval(element, min, max, domainMin, domainMax) {
    const toPercent = (value) => `${100 * (value - domainMin) / (domainMax - domainMin)}%`;
    element.hidden = min > max;
    if (element.hidden) return;
    element.style.setProperty('--from', toPercent(min));
    element.style.setProperty('--to', toPercent(max));
    element.classList.toggle('metrology-point', min === max);
}

function decisionLab() {
    const lower = 9900;
    const upper = 10100;
    const lab = createLab('Bancada de decisão', `
        <p>Uma peça fictícia deve ter entre <strong>9,90 e 10,10 mm</strong>, incluindo os limites. Com a leitura em 10,04 mm, preveja a maior incerteza expandida <var>U</var> que ainda permite aceitar a peça pela regra com guarda.</p>
        <p>A regra simples aceita quando a estimativa <var>y</var> está na especificação. Neste exercício, a regra com guarda aceita quando todo o intervalo <var>y</var> ± <var>U</var> está na especificação. A guarda em cada extremo vale <var>U</var>. O exercício fornece <var>U</var> como entrada e não estima a probabilidade de erro da decisão. “Não aceitar por esta regra” não prova, por si só, que a peça é não conforme; outras classificações dependem da regra acordada e do modelo de risco.</p>
        <div class="metrology-controls">
            <div>
                <label for="measure-y">Estimativa do diâmetro (<var>y</var>)</label>
                <input id="measure-y" type="range" min="9820" max="10180" step="10" value="10040">
                <span class="metrology-reading" data-value="measure-y" aria-hidden="true"></span>
            </div>
            <div>
                <label for="measure-U">Incerteza expandida (<var>U</var>)</label>
                <input id="measure-U" type="range" min="0" max="120" step="10" value="50">
                <span class="metrology-reading" data-value="measure-U" aria-hidden="true"></span>
            </div>
        </div>
        <div class="metrology-plot" aria-hidden="true">
            <div>Especificação</div>
            <div class="metrology-track"><span class="metrology-band metrology-spec"></span></div>
            <div>Zona de aceitação com guarda</div>
            <div class="metrology-track"><span class="metrology-band metrology-acceptance"></span></div>
            <div>Intervalo da medição (ponto em <var>y</var>)</div>
            <div class="metrology-track"><span class="metrology-band metrology-interval"></span><span class="metrology-marker"></span></div>
            <div class="metrology-axis"><span>9,70 mm</span><span>10,00 mm</span><span>10,30 mm</span></div>
        </div>
        <div class="metrology-table">
            <table>
                <caption>Como as regras se comparam</caption>
                <thead><tr><th scope="col">Regra</th><th scope="col">Zona de aceitação para <var>y</var></th><th scope="col">Decisão</th></tr></thead>
                <tbody>
                    <tr><th scope="row">Simples</th><td>9,90 a 10,10 mm</td><td data-value="simple"></td></tr>
                    <tr><th scope="row">Com guarda</th><td data-value="guard-zone"></td><td data-value="guard"></td></tr>
                </tbody>
            </table>
        </div>
        <p class="metrology-feedback">Intervalo <var>y</var> ± <var>U</var> de <span data-value="interval"></span>.</p>
        <p class="metrology-announce" role="status"></p>
        <details>
            <summary>Confira sua previsão</summary>
            <p>Se <var>y</var> = 10,04 mm, a distância até o limite mais próximo é 0,06 mm. Com <var>U</var> = 0,06 mm, o intervalo toca 10,10 mm e a peça é aceita pelas duas regras. Com <var>U</var> = 0,07 mm, só a regra simples aceita: o intervalo termina em 10,11 mm.</p>
        </details>
        <a href="https://www.bipm.org/en/doi/10.59161/jcgm106-2012">Referência sobre decisão de conformidade (JCGM 106, seção 8.3)</a>`);

    const reading = lab.querySelector('#measure-y');
    const uncertainty = lab.querySelector('#measure-U');
    const spec = lab.querySelector('.metrology-spec');
    const acceptance = lab.querySelector('.metrology-acceptance');
    const interval = lab.querySelector('.metrology-interval');
    const marker = lab.querySelector('.metrology-marker');
    const plotBand = (band, min, max) => setInterval(band, min, max, 9700, 10300);
    const limits = (min, max) => `${hundredths.format(min / 1000)} a ${mm(max)}`;
    plotBand(spec, lower, upper);

    bindControls(lab, () => {
        // Inteiros em micrômetros preservam a igualdade nos limites da regra.
        const y = reading.valueAsNumber;
        const U = uncertainty.valueAsNumber;
        const start = y - U;
        const end = y + U;
        const simple = y >= lower && y <= upper ? 'Aceitar' : 'Não aceitar pela regra';
        const guarded = start >= lower && end <= upper ? 'Aceitar' : 'Não aceitar pela regra';
        const guardMin = lower + U;
        const guardMax = upper - U;
        const guardZone = guardMin > guardMax ? 'Vazia' : guardMin === guardMax ? mm(guardMin) : limits(guardMin, guardMax);
        const measurementInterval = limits(start, end);

        showSlider(lab, reading, mm(y));
        showSlider(lab, uncertainty, mm(U));
        plotBand(acceptance, guardMin, guardMax);
        plotBand(interval, start, end);
        plotBand(marker, y, y);
        setText(lab, 'simple', simple);
        setText(lab, 'guard-zone', guardZone);
        setText(lab, 'guard', guarded);
        setText(lab, 'interval', measurementInterval);
        return `Intervalo de ${measurementInterval}. Regra simples, ${simple.toLowerCase()}. Regra com guarda, ${guarded.toLowerCase()}.`;
    });
    return lab;
}

function correlationLab() {
    const u1 = 0.20;
    const u2 = 0.30;
    const baseVariance = u1 ** 2 + u2 ** 2;
    const baseline = Math.sqrt(baseVariance);
    const lab = createLab('Bancada de correlação', `
        <p>Duas medições de comprimento têm incertezas padrão de 0,20 mm e 0,30 mm. Quando as duas usam a mesma referência, parte da variação pode ser compartilhada. Coloque a correlação em +0,5. Antes de trocar a soma pela diferença, preveja o que acontece com a incerteza combinada.</p>
        <div class="metrology-controls">
            <div>
                <label for="measurement-model">Modelo de medição</label>
                <select id="measurement-model">
                    <option value="1">Soma (x₁ + x₂)</option>
                    <option value="-1">Diferença (x₁ − x₂)</option>
                </select>
            </div>
            <div>
                <label for="measurement-rho">Correlação (ρ)</label>
                <input id="measurement-rho" type="range" min="-10" max="10" step="1" value="5">
                <span class="metrology-reading" data-value="measurement-rho" aria-hidden="true"></span>
            </div>
        </div>
        <p>Para esses modelos lineares, a variância combinada é <var>u</var>₁² + <var>u</var>₂² ± 2ρ<var>u</var>₁<var>u</var>₂. A soma usa o sinal +. A diferença usa o sinal −. O valor de ρ é um parâmetro do exercício.</p>
        <div class="metrology-plot" aria-hidden="true">
            <div>Com a correlação escolhida</div>
            <div class="metrology-track"><span class="metrology-band metrology-interval"></span></div>
            <div>Com ρ = 0</div>
            <div class="metrology-track"><span class="metrology-band metrology-spec"></span></div>
            <div class="metrology-axis"><span>0,00 mm</span><span>0,25 mm</span><span>0,50 mm</span></div>
        </div>
        <div class="metrology-table">
            <table>
                <caption>Incerteza padrão combinada</caption>
                <thead><tr><th scope="col">Cenário</th><th scope="col">Termo de covariância na variância</th><th scope="col">Incerteza combinada</th></tr></thead>
                <tbody>
                    <tr><th scope="row">Correlação escolhida</th><td data-value="term"></td><td data-value="combined"></td></tr>
                    <tr><th scope="row">ρ = 0</th><td>0,000 mm²</td><td>${thousandths.format(baseline)} mm</td></tr>
                </tbody>
            </table>
        </div>
        <p class="metrology-feedback" data-value="explanation"></p>
        <p class="metrology-announce" role="status"></p>
        <details>
            <summary>Confira sua previsão</summary>
            <p>Para ρ = +0,5, a soma recebe um termo positivo de 0,060 mm² e a diferença recebe −0,060 mm². As incertezas combinadas ficam em aproximadamente 0,436 mm e 0,265 mm, respectivamente.</p>
        </details>
        <a href="https://www.bipm.org/en/doi/10.59161/jcgm100-2008e">Referência sobre entradas correlacionadas (JCGM 100, seção 5.2)</a>`);

    const model = lab.querySelector('#measurement-model');
    const correlation = lab.querySelector('#measurement-rho');
    const reference = lab.querySelector('.metrology-spec');
    const correlated = lab.querySelector('.metrology-interval');
    setInterval(reference, 0, baseline, 0, 0.50);

    bindControls(lab, () => {
        const rho = correlation.valueAsNumber / 10;
        const covarianceTerm = rho === 0 ? 0 : 2 * Number(model.value) * rho * u1 * u2;
        const combined = Math.sqrt(baseVariance + covarianceTerm);
        const combinedText = `${thousandths.format(combined)} mm`;
        const rhoText = correlationNumber.format(rho);
        const explanation = covarianceTerm > 0
            ? 'O termo é positivo e aumenta a incerteza combinada em relação a ρ = 0.'
            : covarianceTerm < 0
                ? 'O termo é negativo e reduz a incerteza combinada em relação a ρ = 0.'
                : 'Com ρ = 0, o termo de covariância desaparece.';
        showSlider(lab, correlation, rhoText);
        setInterval(correlated, 0, combined, 0, 0.50);
        setText(lab, 'term', `${thousandths.format(covarianceTerm)} mm²`);
        setText(lab, 'combined', combinedText);
        setText(lab, 'explanation', explanation);
        return `Incerteza combinada de ${combinedText}. ${explanation}`;
    });
    return lab;
}

const labs = new Map([
    ['dec_tolerancia_guardband', decisionLab],
    ['inc_covariancia', correlationLab],
]);

export function mountMetrologyLab(lessonPage, lessonId) {
    const create = labs.get(lessonId);
    if (!create || !lessonPage || lessonPage.querySelector('.metrology-lab')) return;
    lessonPage.querySelector('.lesson-example')?.after(create());
}
