import { getWebBook } from './web_books.js';
import { buildWebPreview } from './web_previews.js';

const content = document.querySelector('#web-course-content');
const progress = document.querySelector('#course-progress');
const stepsElement = document.querySelector('#course-steps');
const titleElement = document.querySelector('#course-title');
const countElement = document.querySelector('#lesson-count');
const announcement = document.querySelector('#lesson-announcement');
const backLink = document.querySelector('#book-return');
const previousButton = document.querySelector('#lesson-previous');
const nextButton = document.querySelector('#lesson-next');
const footer = document.querySelector('#lesson-footer');

const bookFiles = {
  html: 'sala_de_aula_livro_html.html',
  css: 'sala_de_aula_livro_css.html',
  javascript: 'sala_de_aula_livro_javascript.html',
  react: 'sala_de_aula_livro_react.html',
  angular: 'sala_de_aula_livro_angular.html',
};

const vscodeGuides = {
  html: 'Abra a pasta do projeto no VS Code, edite o index.html e confira a página no navegador. Nos trechos de HTML, coloque a marcação no body ou no head, conforme a aula.',
  css: 'Abra a pasta do projeto no VS Code. Edite o styles.css ligado ao index.html, salve e atualize a página no navegador.',
  javascript: 'Abra a pasta do projeto no VS Code. Nos exemplos iniciais, edite script.js e execute node script.js no terminal integrado. Nos trechos ligados à página, confira a interação no navegador. Nos módulos e no projeto final, use os nomes de arquivo indicados, como modulo.js e app.js.',
  react: 'Abra a pasta do projeto React no VS Code. Edite os componentes em src e use o terminal integrado para iniciar o projeto. Abra no navegador o endereço indicado pelo terminal.',
  angular: 'Abra a pasta do projeto Angular no VS Code. Coloque o TypeScript e o template no componente, serviço ou rota indicados na aula. Inicie o projeto pelo terminal integrado e confira no navegador.',
};

const vscodeFiles = {
  html: 'index.html',
  css: 'styles.css',
  javascript: 'script.js',
  react: 'src/App.jsx',
  angular: 'arquivo .ts em src/app',
};

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

function formatInline(value) {
  return escapeHtml(value)
    .replace(/&lt;code&gt;([\s\S]*?)&lt;\/code&gt;/g, '<code>$1</code>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function currentRoute() {
  const parameters = new URLSearchParams(window.location.search);
  const book = getWebBook(parameters.get('livro'));
  const lessonId = parameters.get('aula');
  const view = parameters.get('tipo') === 'exercicios' ? 'exercicios' : 'conteudo';
  const lessonIndex = book?.lessons.findIndex((lesson) => lesson.id === lessonId) ?? -1;
  return { book, lessonIndex: lessonIndex >= 0 ? lessonIndex : 0, view };
}

let route = currentRoute();

function routeUrl(lesson, view = 'conteudo') {
  const url = new URL(window.location.href);
  url.searchParams.set('aula', lesson.id);
  if (view === 'exercicios') url.searchParams.set('tipo', 'exercicios');
  else url.searchParams.delete('tipo');
  return url;
}

function setRoute(lessonIndex, view = 'conteudo', replace = false) {
  const lesson = route.book.lessons[lessonIndex];
  if (!lesson) return;
  route = { ...route, lessonIndex, view };
  const url = routeUrl(lesson, view);
  window.history[replace ? 'replaceState' : 'pushState']({}, '', url);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderProgress() {
  stepsElement.replaceChildren();
  route.book.lessons.forEach((lesson, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.title = lesson.title;
    button.setAttribute('aria-label', `Abrir aula ${index + 1}: ${lesson.title}`);
    if (index === route.lessonIndex) button.setAttribute('aria-current', 'step');
    button.addEventListener('click', () => setRoute(index));
    stepsElement.append(button);
  });
}

function renderExplanation(paragraphs = []) {
  return paragraphs.map((paragraph) => `<p>${formatInline(paragraph)}</p>`).join('');
}

function renderReferences(references = []) {
  const allowed = references.filter((reference) => /^https?:\/\//i.test(reference.url));
  if (!allowed.length) return '';
  return `<aside class="web-references" aria-label="Referências e documentação oficial">
    <h2>Para consultar</h2>
    <ul>${allowed.map((reference) => `<li><a href="${escapeHtml(reference.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(reference.label)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
  </aside>`;
}

function codeLocation(code, file, kind) {
  const book = route.book.id;
  const snippet = code.trim();
  if (/^(?:npm|npx|ng|node|cd|code|mkdir)\s/.test(snippet)) {
    return { label: 'Terminal integrado', mode: 'terminal', expected: 'No terminal do VS Code' };
  }
  if (/^src\/\s*\n/.test(snippet) || /^(?:[\w-]+\/)+[\w.-]+\.[\w]+$/.test(snippet)) {
    return { label: 'Explorador de arquivos', mode: 'explorer', expected: 'Na pasta do projeto' };
  }
  if (kind === 'exercise' && !file && /^(?!.*\n)\p{Lu}[\p{L}\p{N}].*\s.*\.$/u.test(snippet)) {
    return { label: 'Anotações', mode: 'notes', expected: '' };
  }

  let defaultFile = vscodeFiles[book];
  const markup = /^(?:<!|<[a-z]|@(?:if|for|switch)\s*\()/i.test(snippet);
  if (book === 'angular' && markup) defaultFile = 'template do componente (.html)';
  if (book === 'css' && markup) defaultFile = code.includes('/* styles.css */') ? 'index.html + styles.css' : 'index.html';
  if (book === 'javascript') {
    if (markup) defaultFile = 'index.html';
    else if (/^(?:body\b|[.#][\w-]+)[^\n{]*\{\s*[\w-]+\s*:/m.test(code)) defaultFile = 'style.css';
    else if (/^export function\s+formatarNome\b/.test(code)) defaultFile = 'modulo.js';
    else if (route.book.lessons[route.lessonIndex]?.id === 'projeto' || /\bfrom\s+["']\.\/modulo\.js["']/.test(code)) defaultFile = 'app.js';
  }

  let expected = '';
  if (/\bconsole\.(log|error|warn|info|table)\s*\(/.test(code)) {
    const browserApi = /\b(?:window|document|localStorage|sessionStorage)\b/.test(code);
    expected = book === 'javascript' && !browserApi ? 'No terminal integrado' : 'No console do navegador';
  } else if (markup || book === 'html' || book === 'css' || book === 'react' || book === 'angular') {
    expected = 'No navegador';
  }

  return { label: file || defaultFile, mode: 'editor', expected };
}

function renderWebPreview(code, title, index, kind) {
  const lesson = route.book.lessons[route.lessonIndex];
  const preview = buildWebPreview({ book: route.book.id, lesson, code, title });
  if (!preview) return '';

  const frameTitle = `Prévia de ${title}`;
  const sizes = preview.responsive
    ? `<fieldset class="web-preview-widths"><legend>Largura da janela</legend>
        <label><input type="radio" name="preview-${kind}-${index}" value="fit" checked> Disponível</label>
        <label><input type="radio" name="preview-${kind}-${index}" value="narrow"> Estreita</label>
        <label><input type="radio" name="preview-${kind}-${index}" value="wide"> Larga</label>
      </fieldset>`
    : '';

  return `<figure class="web-preview">
    <figcaption><strong>${escapeHtml(preview.label)}</strong>${preview.tab ? ` <span class="web-preview-tab">Aba: ${escapeHtml(preview.tab)}</span>` : ''}</figcaption>
    ${preview.note ? `<p>${escapeHtml(preview.note)}</p>` : ''}
    ${preview.document ? `${sizes}<div class="web-preview-viewport"><iframe
      title="${escapeHtml(frameTitle)}"
      class="${preview.tall ? 'web-preview-tall' : ''}"
      loading="lazy"
      sandbox="allow-scripts allow-forms"
      referrerpolicy="no-referrer"
      srcdoc="${escapeHtml(preview.document)}"
    ></iframe></div>` : ''}
  </figure>`;
}

function renderCodePanel({ code, output, index, kind, file, title }) {
  const { label, mode, expected } = codeLocation(code, file, kind);
  const isExample = kind === 'example';
  const copyLabel = isExample ? 'Copiar código' : 'Copiar solução';
  const copyName = isExample ? `${copyLabel} do exemplo ${index + 1}` : `${copyLabel} do exercício ${index + 1}`;
  const lineNumbers = mode === 'editor'
    ? `<span class="web-code-line-numbers" aria-hidden="true">${code.split('\n').map((_, line) => line + 1).join('\n')}</span>`
    : '';

  return `<div class="web-code-panel web-code-panel--${mode}">
    <div class="web-code-toolbar">
      <div class="web-code-tab"><span class="web-code-tab-label">${escapeHtml(label)}</span><span class="web-code-app">VS Code</span></div>
      <div class="web-code-copy">
        <button type="button" data-copy-${kind}="${index}" aria-label="${copyName}">${copyLabel}</button>
        <span class="web-code-copy-status" role="status" aria-live="polite"></span>
      </div>
    </div>
    <div class="web-code-body" tabindex="0" role="region" aria-label="${escapeHtml(label)}">
      ${lineNumbers}<pre>${mode === 'notes' ? escapeHtml(code) : `<code>${escapeHtml(code)}</code>`}</pre>
    </div>
    <div class="web-code-result">
      <h4>Resultado esperado${expected ? ` · ${expected}` : ''}</h4>
      ${renderWebPreview(code, title, index, kind)}
      <pre>${escapeHtml(output)}</pre>
    </div>
  </div>`;
}

function renderVsCodeGuide() {
  return `<aside class="web-vscode-guide" aria-label="Como praticar no VS Code"><strong>Pratique no VS Code</strong><p>${vscodeGuides[route.book.id]}</p></aside>`;
}

function renderExample(example, index) {
  return `<article class="web-example" aria-label="Exemplo ${index + 1}: ${escapeHtml(example.title)}">
    <h3 class="web-example-title">Exemplo ${index + 1} · ${escapeHtml(example.title)}</h3>
    ${renderCodePanel({ code: example.code, output: example.output, index, kind: 'example', file: example.file, title: example.title })}
    <p class="web-example-comment">${escapeHtml(example.comment)}</p>
  </article>`;
}

function renderExercises(lesson) {
  const exercises = Array.isArray(lesson.exercises) ? lesson.exercises : [];
  const items = exercises.map((exercise, index) => `<details class="exercise-key">
    <summary aria-label="Exercício ${index + 1}: ${escapeHtml(exercise.title)}. Enunciado: ${escapeHtml(exercise.prompt)}">
      <span class="exercise-key-number">${String(index + 1).padStart(2, '0')}</span>
      <span class="exercise-key-text"><span class="exercise-key-title">Nível ${index + 1} · ${escapeHtml(exercise.title)}</span><span class="exercise-key-prompt">${escapeHtml(exercise.prompt)}</span></span>
      <span class="exercise-key-icon" aria-hidden="true"></span>
    </summary>
    <div class="exercise-answer">
      <h3 class="exercise-answer-title">Resolução comentada</h3>
      ${renderCodePanel({ code: exercise.solution, output: exercise.output, index, kind: 'exercise', file: exercise.file, title: exercise.title })}
      <aside class="exercise-comment"><strong>Comentário</strong><p>${escapeHtml(exercise.commentary)}</p></aside>
    </div>
  </details>`).join('');

  return `<section class="exercise-section" aria-labelledby="exercise-section-title">
    <h2 id="exercise-section-title">Exercícios</h2>
    <p class="exercise-section-note">Tente resolver antes de abrir cada tecla azul. Clique no + para ver a solução e o comentário. A dificuldade aumenta aos poucos.</p>
    <div class="exercise-key-list">${items}</div>
  </section>`;
}

function attachCopyHandlers(selector, sourceItems, getText) {
  content.querySelectorAll(selector).forEach((button) => {
    button.addEventListener('click', async () => {
      const index = Number(button.dataset[selector === '[data-copy-example]' ? 'copyExample' : 'copyExercise']);
      const status = button.parentElement.querySelector('.web-code-copy-status');
      try {
        await navigator.clipboard.writeText(getText(sourceItems[index]));
        status.textContent = 'Copiado.';
      } catch {
        status.textContent = 'Selecione o código e copie manualmente.';
      }
    });
  });
}

function renderLesson(lesson) {
  const examples = Array.isArray(lesson.examples) ? lesson.examples : [];
  const exerciseUrl = routeUrl(lesson, 'exercicios');
  content.innerHTML = `<article class="lesson-page web-lesson-page" aria-labelledby="web-lesson-title">
    <header class="lesson-heading"><p class="lesson-section">${escapeHtml(lesson.section)}</p><h1 id="web-lesson-title">${escapeHtml(lesson.title)}</h1></header>
    <section class="lesson-explanation" aria-label="Explicação">${renderExplanation(lesson.explanation)}</section>
    ${examples.length ? `<section class="web-examples" aria-label="Exemplos de código"><h2>Vamos observar</h2>${renderVsCodeGuide()}${examples.map(renderExample).join('')}</section>` : ''}
    ${lesson.mission ? `<aside class="mission-card"><strong>Missão prática</strong><span>${escapeHtml(lesson.mission)}</span></aside>` : ''}
    ${lesson.exercises?.length ? `<a class="web-exercises-cta" href="${escapeHtml(exerciseUrl.href)}">Exercícios <span>10 resolvidos e comentados</span><span aria-hidden="true">→</span></a>` : ''}
    ${renderReferences(lesson.references)}
  </article>`;

  attachCopyHandlers('[data-copy-example]', examples, (item) => item.code);
}

function renderExercisePage(lesson) {
  const exercises = Array.isArray(lesson.exercises) ? lesson.exercises : [];
  content.innerHTML = `<article class="lesson-page web-exercise-page" aria-labelledby="web-lesson-title">
    <header class="lesson-heading"><p class="lesson-section">${escapeHtml(lesson.section)}</p><h1 id="web-lesson-title">Exercícios · ${escapeHtml(lesson.title)}</h1></header>
    <section class="lesson-explanation" aria-label="Orientação"><p>Resolva cada desafio antes de abrir a resposta. As soluções comentadas mostram um caminho possível; depois, compare com a sua.</p></section>
    ${renderVsCodeGuide()}
    ${renderExercises(lesson)}
    ${renderReferences(lesson.references)}
  </article>`;
  attachCopyHandlers('[data-copy-exercise]', exercises, (item) => item.solution);
}

function render() {
  if (!route.book) {
    content.innerHTML = '<article class="lesson-page"><h1>Livro não encontrado</h1><p>Volte ao catálogo Web e escolha um livro.</p><a href="../sala_de_aula_com_livro/sala_de_aula_livro_web.html">Abrir catálogo Web</a></article>';
    progress.hidden = true;
    footer.hidden = true;
    return;
  }

  const lesson = route.book.lessons[route.lessonIndex];
  const exerciseView = route.view === 'exercicios' && Array.isArray(lesson.exercises) && lesson.exercises.length > 0;
  document.body.classList.toggle('web-exercise-only', exerciseView);
  titleElement.textContent = `${route.book.title} · Educação Interativa`;
  backLink.href = `../sala_de_aula_com_livro/${bookFiles[route.book.id]}#conteudo`;
  document.title = `${exerciseView ? 'Exercícios · ' : ''}${lesson.title} · ${route.book.title}`;
  countElement.textContent = exerciseView ? '' : `${route.lessonIndex + 1} / ${route.book.lessons.length}`;
  announcement.textContent = exerciseView
    ? `Exercícios de ${lesson.title}: ${lesson.exercises.length} resoluções comentadas.`
    : `Aula ${route.lessonIndex + 1} de ${route.book.lessons.length}: ${lesson.title}`;

  if (exerciseView) {
    progress.hidden = true;
    footer.hidden = true;
    renderExercisePage(lesson);
    return;
  }

  progress.hidden = false;
  footer.hidden = false;
  renderProgress();
  renderLesson(lesson);
  previousButton.disabled = route.lessonIndex === 0;
  nextButton.disabled = route.lessonIndex === route.book.lessons.length - 1;
  nextButton.textContent = route.lessonIndex === route.book.lessons.length - 1 ? 'Fim do livro ✓' : 'Próxima aula →';
}

previousButton?.addEventListener('click', () => {
  if (route.lessonIndex > 0) setRoute(route.lessonIndex - 1);
});
nextButton?.addEventListener('click', () => {
  if (route.lessonIndex < route.book.lessons.length - 1) setRoute(route.lessonIndex + 1);
});
window.addEventListener('popstate', () => {
  route = currentRoute();
  render();
});
window.addEventListener('keydown', (event) => {
  if (!route.book || route.view === 'exercicios' || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target instanceof HTMLElement && event.target.matches('input, textarea, select, button, a, [contenteditable="true"]')) return;
  if (event.key === 'ArrowLeft' && route.lessonIndex > 0) setRoute(route.lessonIndex - 1);
  if (event.key === 'ArrowRight' && route.lessonIndex < route.book.lessons.length - 1) setRoute(route.lessonIndex + 1);
});

if (route.book) {
  const params = new URLSearchParams(window.location.search);
  if (!params.has('aula') || !route.book.lessons.some((lesson) => lesson.id === params.get('aula'))) {
    setRoute(0, route.view, true);
  } else {
    render();
  }
} else {
  render();
}
