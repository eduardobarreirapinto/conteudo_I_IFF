// The preview accepts only examples and fixtures shipped with the course.
const frameCsp = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'";

const frameNavigation = [
  'document.addEventListener("submit", (event) => event.preventDefault());',
  'document.addEventListener("click", (event) => {',
  '  const link = event.target.closest("a[href]");',
  '  if (!link) return;',
  '  event.preventDefault();',
  '  const href = link.getAttribute("href");',
  '  if (href.length < 2 || !href.startsWith("#")) return;',
  '  const section = document.getElementById(href.slice(1));',
  '  if (!section) return;',
  '  section.setAttribute("tabindex", "-1");',
  '  section.focus();',
  '  section.scrollIntoView({ block: "nearest" });',
  '});',
].join('\n');

const imageSample = (art, width = 320, height = 144) => 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height
  + '" viewBox="0 0 ' + width + ' ' + height + '">' + art + '</svg>',
);

const picture = imageSample('<rect width="320" height="144" fill="#dcebf0"/><circle cx="251" cy="40" r="22" fill="#edbe5c"/><path fill="#7ca492" d="M0 124L91 53l75 51 51-34 103 55v19H0z"/><path fill="#375e56" d="M0 132l60-21 58 24 83-34 119 33v10H0z"/>');
const plant = imageSample('<rect width="320" height="144" fill="#eff3e9"/><path d="M160 107V37m0 48l40-39m-40 25l-32-30" fill="none" stroke="#35664c" stroke-width="4"/><path fill="#4a8759" d="M160 61c-28-2-34-22-34-31 18 0 34 9 34 31m5 10c2-29 23-39 41-36-2 20-17 35-41 36m-5-21c-10-25 0-34 14-43 7 20 2 32-14 43"/><path fill="#256393" d="M139 99h43l-8 36h-27z"/>');
const decoration = imageSample('<path d="M8 2l2 4 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1z" fill="#a16f28"/>', 16, 16);
const experiment = imageSample('<rect width="320" height="144" fill="#f7eadc"/><ellipse cx="160" cy="122" rx="104" ry="12" fill="#b78476"/><path fill="#935b46" d="M78 120l59-71h46l59 71z"/><path fill="#fff2df" d="M146 49q-8-15 4-20 9-4 13 3 18-15 26 3 2 13-9 17l-1 17-17-8-10 21-7-21z"/>');
const water = imageSample('<rect width="320" height="144" fill="#e8f4f6"/><path d="M40 59l65-40 68 40H40z" fill="#37796d"/><path d="M58 62h97v73H58z" fill="#b7d5c7"/><path d="M166 59h40v37h19" fill="none" stroke="#296c8a" stroke-width="5"/><rect x="224" y="82" width="44" height="48" rx="8" fill="#4189ac"/><path d="M199 17l-5 14m24-12l-5 14m24-12l-5 14" stroke="#70b1ce" stroke-width="3"/>');
const trophy = imageSample('<rect width="320" height="144" fill="#eef1e8"/><g fill="#54758a"><circle cx="89" cy="52" r="20"/><path d="M57 136V104a32 32 0 0164 0v32z"/><circle cx="229" cy="53" r="20"/><path d="M197 136v-32a32 32 0 0164 0v32z"/></g><path d="M126 36h68v14a34 34 0 01-29 33v24h22v9h-54v-9h22V83a34 34 0 01-29-33z" fill="#b98327"/>');
const exampleImages = {
  'muda.jpg': plant,
  'experimento.jpg': experiment,
  'captacao-chuva.jpg': water,
  'equipe.jpg': trophy,
  'linha-decorativa.svg': decoration,
  'estrela.svg': decoration,
  'divisor-floral.svg': decoration,
};

const markupStart = /^(?:<!|<[a-z])/i;
const visibleTag = /<(?:a|article|aside|audio|blockquote|button|canvas|caption|details|div|dl|fieldset|figure|footer|form|h[1-6]|header|img|input|label|main|nav|ol|p|section|select|span|table|tbody|tr|textarea|ul|video)\b/i;

function markupPreview(code, extraStyles = '', extraScript = '') {
  const tab = code.match(/<title>([^<]*)<\/title>/i)?.[1];
  // Preserve the visible markup of fragments and complete documents under the preview's secure head.
  let html = code
    .replace(/<!doctype[^>]*>|<\/?(?:html|head|body)\b[^>]*>/gi, '')
    .replace(/<title>[^<]*<\/title>|<meta\b[^>]*>|<link\b[^>]*>/gi, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .trim();
  if (/^<(?:tbody|tr)\b/i.test(html)) html = '<table>' + html + '</table>';

  let note = '';
  if (/<input\b[^>]*\brequired\b/i.test(html) && !/<form\b/i.test(html)) {
    html = '<form>' + html + ' <button>Validar campo</button></form>';
    note = 'Use o botão para experimentar a validação nativa do navegador.';
  }
  if (/<img\b/i.test(html)) {
    html = html.replace(/(<img\b[^>]*?\bsrc=")([^"]+)(")/gi, (_, start, src, end) => {
      const sample = exampleImages[src];
      if (!sample) return start + src + end;
      note = 'Imagem ilustrativa no lugar do arquivo local do exemplo.';
      return start + sample + end;
    });
    extraStyles = 'img { max-width: 100%; height: auto; vertical-align: middle; }' + extraStyles;
  }

  if (!visibleTag.test(html)) {
    return tab ? { label: 'Título do documento', tab } : null;
  }
  return {
    html, tab, note, css: extraStyles, js: extraScript,
    tall: html.length > 700,
  };
}

const flexMenu = '<nav class="menu" aria-label="Clube"><a href="#agenda">Programação</a> <a href="#projetos">Projetos dos estudantes</a> <a href="#inscricao">Inscrição na feira</a></nav>';
const cards = '<section class="cards"><article>Robótica</article><article>Meio ambiente</article><article>Astronomia</article></section>';
const form = '<form class="formulario"><label for="nome">Seu nome</label><input id="nome" required><label for="turno">Turno</label><select id="turno"><option>Manhã</option><option>Tarde</option></select><button>Inscrever-se</button></form>';
const pageHeader = '<header class="site-header"><div class="container"><h1>Mostra de Ideias</h1><nav class="site-nav" aria-label="Evento"><a href="#agenda">Programação</a> <a href="#projetos">Projetos</a> <a href="#inscricao">Inscrição</a></nav></div></header>';
const projects = '<section id="projetos" class="projetos"><article class="projeto"><h2>Captação de chuva</h2><img src="' + water + '" alt="Maquete de captação de chuva"><p>Água para o jardim da escola.</p></article><article class="projeto"><h2>Modelos do céu</h2><p>Descubra as fases da Lua.</p></article><article class="projeto"><h2>Robótica</h2><p>Conheça o trabalho do clube.</p></article></section>';
const agenda = '<ol class="agenda"><li><time datetime="09:00">9 h</time> · Abertura</li><li><time datetime="10:00">10 h</time> · Apresentações</li><li><time datetime="12:00">12 h</time> · Encerramento</li></ol>';
const samplePage = pageHeader + '<main class="container">' + projects + '</main>';
const sampleArticle = '<article class="artigo"><h1>Jardim da escola</h1><h2>Projeto de cultivo</h2><p>As turmas acompanham a germinação das sementes e registram as mudanças durante a semana. Depois, cada grupo apresenta suas observações.</p><p class="apoio">Encontro na quarta-feira, às 15 h.</p><p class="aviso">Traga o caderno de anotações.</p><a href="#agenda">Ver agenda</a></article>';
const layoutCss = '.card,.container,.painel,main { background: #e8eff5; } .card,.painel { border: 1px dashed #7691a6; } .lista > li,.cards > *, .conteudo > * { background: #e5eef5; padding: .65rem; } nav a { display: inline-block; }';

const cssContext = {
  'ligar-css': {
    html: '<main id="principal"><h1>Clube de Ciências</h1><h2>Feira escolar</h2><nav><a href="#projetos">Projetos</a></nav><p class="aviso destaque">Inscrições abertas.</p><p>Participe da próxima feira.</p></main>',
  },
  'modelo-caixa': {
    html: '<main class="container"><div class="card">Robótica para iniciantes</div><div class="card">Astronomia na escola</div><div class="painel">Agenda da feira</div><ul class="lista"><li>Abertura</li><li>Oficinas</li></ul></main>',
    css: layoutCss,
    responsive: true,
  },
  'tipografia-cores': {
    html: sampleArticle + '<button type="button">Programação</button>',
  },
  'flex-grid': {
    html: flexMenu + cards,
    css: layoutCss,
    responsive: true,
  },
  'responsivo-foco': {
    html: '<article class="artigo"><div class="conteudo"><section><h2>Horta da escola</h2><p>Conheça as atividades da turma.</p></section><aside><h2>Visitas</h2><button type="button">Ver horários</button></aside></div></article>',
    css: layoutCss + '.conteudo { display: grid; }',
    responsive: true,
  },
  projeto: {
    html: samplePage,
    css: '.projeto img { max-width: 100%; }',
    tall: true,
    responsive: true,
  },
};

const cssSpecific = {
  'Caixa previsível': { html: '<div class="card">Robótica para iniciantes</div>' },
  'Conteúdo fluido': { html: '<section class="container"><h2>Agenda da feira</h2><p>Apresentações às 10 h.</p></section>' },
  'Navegação flexível': { html: flexMenu },
  'Cartões em grade': { html: cards },
  '04 · Alinhamento': { html: '<nav class="menu"><a href="#programacao">Programação</a><button type="button" style="height:3rem">Inscrever-se</button></nav>', css: layoutCss + '.menu { display: flex; gap: 1rem; }' },
  '07 · Espaço da grade': { html: cards, css: layoutCss + '.cards { display: grid; grid-template-columns: repeat(2, 1fr); }' },
  'Imagem que cabe': { html: '<h2>Visita à natureza</h2><img width="700" src="' + picture + '" alt="Ilustração de uma paisagem">', css: '' },
  '01 · Imagem fluida': { html: '<h2>Visita à natureza</h2><img width="700" src="' + picture + '" alt="Ilustração de uma paisagem">', css: '' },
  '06 · Estado hover': { html: '<button type="button">Ver horários</button>' },
  '07 · Foco de teclado': { html: '<a href="#agenda">Agenda</a> <button type="button">Ver horários</button>' },
  '08 · Movimento reduzido': { html: '<button type="button">Passe o mouse aqui</button>', css: 'button { transition: transform .35s; } button:hover { transform: translateX(1rem); }' },
  '10 · Revisão em vários modos': { html: cards + '<button>Ver programação</button>' },
  '05 · Navegação': { html: pageHeader },
  '06 · Agenda': { html: agenda },
  '09 · Formulário e foco': { html: form },
};

function cssPreview(lessonId, code, title) {
  const context = cssContext[lessonId];
  if (!context) return null;
  const parts = code.split('/* styles.css */');
  if (parts.length === 1 && markupStart.test(code)) {
    return markupPreview(code, title === '03 · Use a classe' ? '.destaque { color: seagreen; }' : '');
  }
  const css = (parts[1] ?? code).trim();
  if (!/^[^{}]*\{/.test(css)) return null;
  const fixture = { ...context, ...cssSpecific[title] };
  return {
    ...fixture,
    css: (fixture.css ?? '') + '\n' + css,
    note: 'As regras do exemplo foram aplicadas a um HTML de apoio.',
  };
}

const domCss = '.favorito,.selecionado,.cheio { background: #dcf3e4; border: 2px solid #3c7956; padding: .55rem; } .oculto { display: none; }';
const domFixtures = {
  'Troque um texto ao clicar': '<button id="saudar">Saudar</button><p id="mensagem" aria-live="polite">Aguardando clique.</p>',
  'Encontre um título': '<main><h1 id="resumo">Resumo da atividade</h1><p id="estado" aria-live="polite">Aguardando seleção.</p></main>',
  'Alternar uma classe': '<p class="cartao">Robótica · favorito</p>',
  'Mude uma mensagem': '<p id="aviso">Aguardando inscrição.</p>',
  'Responda a um clique': '<button id="somar">+1</button><p id="valor" aria-live="polite">0</p>',
  'Adicione uma classe': '<button id="marcar">Alternar destaque</button><p id="perfil">Perfil de Lia</p>',
  'Exiba o campo digitado': '<label for="apelido">Apelido</label> <input id="apelido"> <button id="mostrar">Mostrar</button><p id="saida" aria-live="polite"></p>',
  'Conte cliques': '<button id="contar">Contar</button><p id="contador" aria-live="polite">Cliques: 0</p>',
  'Mostre ou esconda': '<button id="detalhes">Alternar detalhes</button><p id="texto-extra">Inscrições até sexta-feira.</p>',
  'Evite erro de elemento ausente': '<p id="resultado">Aguardando.</p>',
  'Trate um formulário': '<form id="cadastro"><label for="nome">Nome</label> <input id="nome" required> <button>Enviar</button></form><p id="estado" aria-live="polite"></p>',
  'Combine várias ações': '<button id="ganhar">Ganhar ponto</button><p id="painel" aria-live="polite">Pontos: 0</p>',
  'Mostre mensagem por formulário': '<form id="inscricao"><label for="email">E-mail</label> <input id="email" type="email"> <button>Conferir</button></form><p id="estado" aria-live="polite"></p>',
};

function plannerPreview(lesson, code, title) {
  if (title === 'Salve as tarefas' || title === 'Carregue com proteção') {
    return storagePreview(code, title);
  }
  const [structure, styles, tasks, storage] = lesson.examples;
  if (code === structure.code) return markupPreview(code);
  if (markupStart.test(code)) return markupPreview(code);
  const app = markupPreview(structure.code, styles.code, code === tasks.code ? code : '');
  app.tall = true;
  if (code === styles.code || code === tasks.code) return app;

  if (code === storage.code) {
    return {
      ...app,
      label: 'Representação visual',
      note: 'A lista começa com uma tarefa de apoio. A prévia usa memória temporária. Confira a persistência entre recargas no seu projeto local.',
      js: [
        'const cache = new Map([["plano-estudos", JSON.stringify([{ id: "t1", titulo: "Ler HTML", feita: false }])]]);',
        'const localStorage = { getItem: (key) => cache.get(key) ?? null, setItem: (key, value) => cache.set(key, value) };',
        tasks.code,
        code,
        'formulario.addEventListener("submit", salvar);',
      ].join('\n'),
    };
  }

  if (title === 'Renderize texto com segurança') {
    return {
      ...app,
      js: 'const lista = document.querySelector("#lista-tarefas");\nconst tarefa = { titulo: "<b>Ler HTML</b>" };\n' + code,
      note: 'A tarefa de apoio contém sinais de marcação. Observe que a lista os exibe como texto.',
    };
  }
  if (title === 'Rejeite texto vazio') {
    return {
      ...app,
      js: [
        'const campo = document.querySelector("#nova-tarefa");',
        'const lista = document.querySelector("#lista-tarefas");',
        'campo.form.addEventListener("submit", (event) => {',
        'event.preventDefault();', code,
        'const item = document.createElement("li");',
        'item.textContent = titulo;',
        'lista.append(item); campo.value = "";',
        '});',
      ].join('\n'),
      note: 'Envie espaços em branco e depois tente um título válido. O exercício roda dentro do formulário de apoio.',
    };
  }
  if (title === 'Alterne uma tarefa') {
    return {
      ...app,
      html: '<main class="planner"><h1>Meu plano de estudos</h1><button>Alternar: Ler HTML</button><ul aria-live="polite"></ul></main>',
      js: [
        'const id = "html";',
        'let tarefas = [{ id, titulo: "Ler HTML", feita: false }, { id: "css", titulo: "Praticar CSS", feita: false }];',
        'const lista = document.querySelector("ul");',
        'function desenhar() {',
        '  lista.replaceChildren(...tarefas.map((tarefa) => {',
        '    const item = document.createElement("li");',
        '    item.textContent = tarefa.titulo + (tarefa.feita ? " · concluída" : " · pendente");',
        '    return item;',
        '  }));',
        '}',
        'document.querySelector("button").onclick = () => {', code, 'desenhar(); };',
        'desenhar();',
      ].join('\n'),
      note: 'O botão aplica a solução ao primeiro item de uma lista de apoio.',
    };
  }
  if (title === 'Adicione um filtro') {
    return {
      ...app,
      html: '<main class="planner"><h1>Meu plano de estudos</h1><label>Mostrar <select><option value="todas">Todas</option><option value="pendentes">Pendentes</option><option value="concluidas">Concluídas</option></select></label><ul aria-live="polite"></ul></main>',
      js: [
        code,
        'const tarefas = [{ titulo: "Ler HTML", feita: true }, { titulo: "Praticar CSS", feita: false }];',
        'const seletor = document.querySelector("select");',
        'const lista = document.querySelector("ul");',
        'function desenhar() {',
        '  lista.replaceChildren(...filtrar(tarefas, seletor.value).map((tarefa) => {',
        '    const item = document.createElement("li"); item.textContent = tarefa.titulo; return item;',
        '  }));',
        '}',
        'seletor.addEventListener("change", desenhar); desenhar();',
      ].join('\n'),
      note: 'Mude a seleção para conferir o que a função devolve em cada estado.',
    };
  }
  return null;
}

function javascriptPreview(lesson, code, title) {
  if (lesson.id === 'projeto') return plannerPreview(lesson, code, title);
  if (/\blocalStorage\s*\./.test(code)) return storagePreview(code, title);
  if (title === 'Verifique campo vazio') {
    return {
      html: '<label for="nome">Nome</label> <input id="nome"> <button>Verificar</button><p>Console: <output aria-live="polite"></output></p>',
      js: [
        'const console = { log: (message) => { document.querySelector("output").value = message; } };',
        'document.querySelector("button").onclick = () => {', code, '};',
      ].join('\n'),
      note: 'Clique em Verificar com o campo vazio e depois com um nome. A saída do console fica visível na prévia.',
    };
  }
  const html = domFixtures[title];
  if (!html) return null;
  const result = title === 'Encontre um título'
    ? '\ndocument.querySelector("#estado").textContent = resumo ? "Título encontrado na página." : "Título não encontrado.";'
    : '';
  return { html, css: domCss, js: code + result, note: 'Experimente o trecho no HTML de apoio.' };
}

function storagePreview(code, title) {
  const initial = title === 'Remova um dado'
    ? { rascunho: 'Texto antigo para remover.' }
    : title === 'Trate JSON inválido'
      ? { tarefas: '{ JSON incompleto' }
      : title === 'Carregue com proteção'
        ? { 'plano-estudos': JSON.stringify([{ id: 't1', titulo: 'Ler HTML', feita: false }, { id: 't2', titulo: 'Praticar CSS', feita: true }]) }
      : {};
  const showTasks = title === 'Salve as tarefas' || title === 'Carregue com proteção';
  const html = '<main class="storage-preview"><h2>Armazenamento desta sessão</h2>'
    + '<p class="storage-console" id="storage-console" aria-live="polite"></p>'
    + (showTasks ? '<section class="stored-tasks"><h2>Tarefas restauradas na página</h2><ul id="stored-tasks" aria-live="polite"></ul></section>' : '')
    + '<table><caption>Chaves do localStorage simulado</caption><thead><tr><th scope="col">Chave</th><th scope="col">Valor salvo</th></tr></thead>'
    + '<tbody id="storage-rows"></tbody></table></main>';
  const js = [
    'const saved = new Map(Object.entries(' + JSON.stringify(initial) + '));',
    'Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {',
    '  getItem(key) { return saved.has(String(key)) ? saved.get(String(key)) : null; },',
    '  setItem(key, value) { saved.set(String(key), String(value)); },',
    '  removeItem(key) { saved.delete(String(key)); },',
    '  clear() { saved.clear(); },',
    '  key(index) { return Array.from(saved.keys())[index] ?? null; },',
    '  get length() { return saved.size; },',
    '} });',
    'const output = document.querySelector("#storage-console");',
    'globalThis.console = { log: (...values) => { output.textContent = values.map(String).join(" "); }, error: (...values) => { output.textContent = values.map(String).join(" "); } };',
    ...(title === 'Salve as tarefas' ? ['const tarefas = [{ id: "t1", titulo: "Ler HTML", feita: false }, { id: "t2", titulo: "Praticar CSS", feita: true }];'] : []),
    code,
    ...(showTasks ? [
      'let taskData = Array.isArray(typeof tarefas === "undefined" ? null : tarefas) ? tarefas : [];',
      'if (!taskData.length) { try { const parsed = JSON.parse(saved.get("plano-estudos") ?? "[]"); if (Array.isArray(parsed)) taskData = parsed; } catch { taskData = []; } }',
      'const taskList = document.querySelector("#stored-tasks");',
      'for (const task of taskData) { const item = document.createElement("li"); item.textContent = task.titulo + (task.feita ? " · concluída" : " · pendente"); taskList.append(item); }',
    ] : []),
    'const rows = document.querySelector("#storage-rows");',
    'const entries = Array.from(saved.entries());',
    'for (const [key, value] of entries) { const row = document.createElement("tr"); const name = document.createElement("th"); const cell = document.createElement("td"); name.scope = "row"; name.textContent = key; cell.textContent = value; row.append(name, cell); rows.append(row); }',
    'if (!entries.length) { const row = document.createElement("tr"); const cell = document.createElement("td"); cell.colSpan = 2; cell.textContent = "Nenhuma chave salva nesta sessão."; row.append(cell); rows.append(row); }',
  ].join('\n');
  return {
    html,
    css: '.storage-preview { font-family: system-ui, sans-serif; color: #25374d; } .storage-preview h2 { font-size: 1.1rem; } .storage-preview table { width: 100%; border-collapse: collapse; } .storage-preview caption { text-align: left; font-weight: 700; padding: .4rem 0; } .storage-preview th,.storage-preview td { border: 1px solid #ced9e4; padding: .4rem .55rem; text-align: left; overflow-wrap: anywhere; } .stored-tasks { margin-block: 1rem; padding: .7rem; border: 1px solid #ced9e4; border-radius: .5rem; } .stored-tasks ul { padding-left: 1.4rem; } .storage-console:empty { display: none; }',
    js,
    label: 'Estado visual do localStorage',
    note: title === 'Trate JSON inválido'
      ? 'A simulação começa com um valor corrompido; a solução mantém a lista em memória vazia e evita interromper a página.'
      : 'Simulação isolada em memória: observe as chaves depois de executar o trecho. Os dados não ficam gravados entre recargas.',
  };
}

const simple = (html) => ({ html });
const twoStates = (first, second) => simple(
  '<div class="preview-states"><section>' + first + '</section><section>' + second + '</section></div>',
);
const counter = (label) => ({
  html: '<button>' + label + '</button> <output aria-live="polite">0</output>',
  js: 'let value = 0; const count = document.querySelector("output"); document.querySelector("button").onclick = () => { count.value = ++value; };',
});
const controlled = (label, type = 'text') => ({
  html: '<label for="controlled">' + label + '</label> <input id="controlled" type="' + type + '"><p>Estado atual: <output>vazio</output></p>',
  js: 'document.querySelector("input").oninput = (event) => { document.querySelector("output").value = event.target.value || "vazio"; };',
});
const statusButton = (label, status) => ({
  html: '<button>' + label + '</button><p><output aria-live="polite"></output></p>',
  js: 'document.querySelector("button").onclick = () => { document.querySelector("output").value = ' + JSON.stringify(status) + '; };',
});
const requiredForm = (label) => ({
  html: '<form><label>' + label + ' <input required></label> <button>Enviar</button><p><output aria-live="polite"></output></p></form>',
  js: 'document.querySelector("form").onsubmit = () => { document.querySelector("output").value = "Formulário válido."; };',
});
const reactCard = simple('<article class="preview-card"><h2>React</h2><p>Web</p></article>');
const filteredCourses = {
  html: '<label for="search">Buscar curso</label> <input id="search" value="react"><ul aria-live="polite" id="courses"></ul><p id="no-courses" hidden>Nenhum curso encontrado.</p>',
  js: [
    'const input = document.querySelector("#search");',
    'const list = document.querySelector("#courses");',
    'const empty = document.querySelector("#no-courses");',
    'const names = ["HTML", "CSS", "React"];',
    'function draw() {',
    '  const filtered = names.filter((name) => name.toLowerCase().includes(input.value.toLowerCase()));',
    '  list.replaceChildren(...filtered.map((name) => {',
    '    const item = document.createElement("li"); item.textContent = name; return item;',
    '  }));',
    '  empty.hidden = filtered.length > 0;',
    '}',
    'input.addEventListener("input", draw); draw();',
  ].join('\n'),
};

const reactFixtures = {
  'Componente simples': simple('<h1>Olá!</h1>'),
  'JSX com expressão': simple('<p class="aviso">Bem-vinda, Lia!</p>'),
  'Função de componente': simple('<p>Olá, turma!</p>'),
  'Usar componente': simple('<p>Olá, turma!</p>'),
  'Raiz única': simple('<h1>A</h1><p>B</p>'),
  'Fechar elemento': simple('<img src="' + picture + '" width="180" alt="Imagem de apoio">'),
  'Interpolar variável': simple('<p>Local: Campos dos Goytacazes</p>'),
  'Separar componente': simple('<h2>Catálogo</h2>'),
  'Misturar texto e expressão': simple('<p>Total: 3</p>'),
  'Diagnosticar JSX': simple('<p class="x">Oi</p>'),
  'Receber props': simple('<p>Olá, Bia!</p>'),
  'Renderizar lista': simple('<ul><li>Ana</li><li>Bia</li></ul>'),
  'Prop textual': simple('<p>Olá, Bia!</p>'),
  'Enviar prop': simple('<p>Olá, Ivo!</p>'),
  'Desestruturar props': simple('<article class="preview-card"><h2>Introdução ao HTML</h2><p>Web</p></article>'),
  'Mapear array': simple('<ul><li>Ana</li><li>Bia</li></ul>'),
  'Adicionar key': simple('<ul><li>Caderno</li><li>Régua</li></ul>'),
  'Compor lista': simple('<ul><li>Caderno</li><li>Régua</li></ul>'),
  'Usar componente em map': simple('<article class="preview-card"><h2>HTML</h2></article><article class="preview-card"><h2>CSS</h2></article>'),
  'Contador': counter('Somar'),
  'Campo controlado': controlled('Nome'),
  'Exibir estado': controlled('Texto'),
  'Associar clique': statusButton('Salvar', 'Função salvar chamada.'),
  'Capturar formulário': requiredForm('Nome'),
  'Impedir envio padrão': requiredForm('Nome'),
  'Não chamar durante render': statusButton('Salvar', 'Função salvar chamada.'),
  'Combinar estado e campo': controlled('E-mail', 'email'),
  'Sincronizar título': {
    html: '<button>Adicionar item</button> <p>Aba: <output>Itens: 0</output></p>',
    js: 'let count = 0; document.querySelector("button").onclick = () => { document.title = "Itens: " + ++count; document.querySelector("output").value = document.title; };',
  },
  'Declarar efeito': {
    html: '<button>Incrementar</button> <p>Aba: <output>Contagem: 0</output></p>',
    js: 'let count = 0; document.querySelector("button").onclick = () => { document.title = "Contagem: " + ++count; document.querySelector("output").value = document.title; };',
  },
  'Dados e cartões': reactCard,
  'Filtrar coleção': filteredCourses,
  'Etapa 3: componente cartão': simple('<article class="preview-card"><h2>React</h2></article>'),
  'Etapa 4: renderizar lista': simple('<article class="preview-card"><h2>HTML</h2></article><article class="preview-card"><h2>React</h2></article>'),
  'Etapa 6: campo de busca': controlled('Buscar curso'),
  'Etapa 7: filtrar dados': filteredCourses,
  'Etapa 8: formulário': requiredForm('Nome do curso'),
  'Etapa 9: confirmar vazio': simple('<p>Nenhum curso encontrado.</p>'),
};

const courseRoutes = {
  html: '<nav aria-label="Catálogo"><button type="button" data-path="/cursos">Cursos</button> <button type="button" data-path="/curso/7">Ver detalhe</button></nav><p>Rota: <output>/cursos</output></p><main aria-live="polite"><h2>Cursos</h2><p>Angular e TypeScript</p></main>',
  js: [
    'const path = document.querySelector("output");',
    'const content = document.querySelector("main");',
    'for (const button of document.querySelectorAll("button")) {',
    '  button.onclick = () => {',
    '    path.value = button.dataset.path;',
    '    const title = document.createElement("h2");',
    '    const text = document.createElement("p");',
    '    const list = path.value === "/cursos";',
    '    title.textContent = list ? "Cursos" : "Detalhe do curso 7";',
    '    text.textContent = list ? "Angular e TypeScript" : "Angular · Curso de desenvolvimento Web";',
    '    content.replaceChildren(title, text);',
    '  };',
    '}',
  ].join('\n'),
};
const angularList = simple('<p>Angular</p><p>TypeScript</p>');
const angularCard = simple('<article class="preview-card"><h2>Angular</h2><p>Desenvolvimento Web</p></article>');
const angularFixtures = {
  'Componente standalone': simple('<h1>Olá</h1>'),
  'Property e event binding': {
    html: '<label><input type="checkbox" id="busy"> Ocupado</label> <button>Salvar</button><p><output aria-live="polite"></output></p>',
    js: 'const save = document.querySelector("button"); document.querySelector("#busy").onchange = (event) => { save.disabled = event.target.checked; }; save.onclick = () => { document.querySelector("output").value = "Função salvar chamada."; };',
  },
  'Interpolação': simple('<p>Lia</p>'),
  'Property binding': twoStates('<p>Disponível</p><button>Enviar</button>', '<p>Ocupado</p><button disabled>Enviar</button>'),
  'Event binding': statusButton('Salvar', 'Método salvar chamado.'),
  'Combinar bindings': {
    html: '<button>Enviar</button><p><output aria-live="polite"></output></p>',
    js: 'const send = document.querySelector("button"); send.onclick = () => { send.disabled = true; document.querySelector("output").value = "Enviando…"; };',
  },
  'Selector': angularCard,
  'Condição @if': twoStates('<p>Carregando...</p>', '<p>Pronto</p>'),
  'Lista @for': angularList,
  'Condição simples': twoStates('<p>vazio = verdadeiro</p><p>Sem dados</p>', '<p>vazio = falso</p>'),
  'Alternativa': twoStates('<p>Sem dados</p>', '<p>Há dados</p>'),
  'Iterar array': simple('<p>Caderno</p><p>Régua</p>'),
  'Lista vazia': simple('<p>Nenhum curso</p>'),
  'Carregamento': simple('<p>Carregando</p>'),
  'Lista de cartões': simple('<article class="preview-card"><h2>Angular</h2></article><article class="preview-card"><h2>TypeScript</h2></article>'),
  'Formulário reativo': requiredForm('Nome'),
  'Campo obrigatório': requiredForm('Nome'),
  'Definir rotas': courseRoutes,
  'Link e outlet': courseRoutes,
  'Rota inicial': courseRoutes,
  'Rota de detalhe': courseRoutes,
  'Outlet': courseRoutes,
  'Link': courseRoutes,
  'Rotas do catálogo': courseRoutes,
  'Etapa 6: template': courseRoutes,
  'Etapa 7: rotas': courseRoutes,
  'Etapa 8: outlet': courseRoutes,
  'Etapa 9: formulário': requiredForm('Título'),
};

const frameworkCss = [
  'body { font-family: system-ui, sans-serif; color: #25374d; padding: .4rem; }',
  '.preview-card,.preview-states > section { padding: .55rem .8rem; border: 1px solid #ced9e4; border-radius: .4rem; margin-block: .45rem; }',
  '.preview-card h2 { margin: 0; } .preview-states { display: flex; flex-wrap: wrap; gap: .65rem; }',
  '.preview-states > * { flex: 1 0 9rem; } output { font-weight: bold; }',
].join('\n');

function previewDocument({ html, css = '', js = '' }) {
  // Relative navigation and form submission stay inside the visual example.
  return [
    '<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta http-equiv="Content-Security-Policy" content="' + frameCsp + '">',
    '<style>' + css.replace(/<\/style/gi, '<\\/style') + '</style></head>',
    '<body>' + html,
    '<script>' + frameNavigation + '</script>',
    js ? '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>' : '',
    '</body></html>',
  ].join('\n');
}

export function buildWebPreview({ book, lesson, code, title }) {
  const snippet = code.trim();
  let view;
  if (book === 'html' && markupStart.test(snippet)) {
    view = markupPreview(snippet);
  } else if (book === 'css') {
    view = cssPreview(lesson.id, snippet, title);
    if (!view && /<link\b[^>]*\bhref=["']styles\.css["']/i.test(snippet)) {
      view = {
        html: samplePage,
        label: 'Página ligada à folha de estilos',
        note: 'A prévia confirma a página e o caminho styles.css. O arquivo externo não está carregado neste exemplo isolado.',
      };
    }
  } else if (book === 'javascript') {
    view = javascriptPreview(lesson, snippet, title);
  } else {
    const fixture = (book === 'react' ? reactFixtures : angularFixtures)[title];
    if (fixture) view = {
      ...fixture,
      css: frameworkCss,
      label: 'Representação visual',
      note: 'Demonstração do resultado esperado. Execute o código no projeto local para usar o framework.',
    };
  }
  if (!view) return null;
  return {
    ...view,
    label: view.label ?? (view.js ? 'Prévia interativa no navegador' : 'Prévia no navegador'),
    document: view.html ? previewDocument(view) : null,
  };
}
