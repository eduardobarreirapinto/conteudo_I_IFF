import { getWebBook } from './web_books.js';
import { buildWebPreview } from './web_previews.js';
import { downloadLessonSource } from './web_source_download.js';
import { getLessonArrowDirection } from '../shared/lessonKeyboard.js';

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

const syntaxToken = (name, value) => `<span class="web-token web-token--${name}">${escapeHtml(value)}</span>`;
const codeKeywords = new Set([
  'as', 'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
  'default', 'delete', 'do', 'else', 'export', 'extends', 'false', 'finally',
  'for', 'from', 'function', 'if', 'implements', 'import', 'in', 'instanceof',
  'interface', 'let', 'new', 'null', 'of', 'private', 'protected', 'public',
  'return', 'static', 'super', 'switch', 'this', 'throw', 'true', 'try', 'type',
  'typeof', 'undefined', 'var', 'void', 'while', 'yield',
]);
const codeTypes = new Set([
  'Array', 'Boolean', 'Date', 'Error', 'Function', 'Map', 'Number', 'Object',
  'Promise', 'Record', 'Set', 'String', 'Observable', 'HttpClient', 'FormControl',
  'FormGroup', 'Validators', 'Curso', 'StatusCurso', 'Routes', 'TestBed',
]);

function highlightHtml(source) {
  const tokens = source.match(/<!--[\s\S]*?-->|<!doctype\b[^>]*>|<style\b[^>]*>[\s\S]*?<\/style\s*>|<script\b[^>]*>[\s\S]*?<\/script\s*>|<\/?[a-z][\w:-]*|\/?>|\{\{[\s\S]*?\}\}|@[\w-]+|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|&(?:#\d+|#x[\da-f]+|[\w]+);|[^<>&=\s]+|=|\s+|[\s\S]/gi) ?? [];
  let insideTag = false;

  return tokens.map((part) => {
    if (/^<!--[\s\S]*-->$/.test(part)) return syntaxToken('comment', part);
    if (/^<!doctype\b/i.test(part)) return syntaxToken('keyword', part);
    if (/^<style\b/i.test(part)) {
      const match = part.match(/^(<style\b[^>]*>)([\s\S]*)(<\/style\s*>)$/i);
      return match ? `${highlightHtml(match[1])}${highlightCss(match[2])}${highlightHtml(match[3])}` : escapeHtml(part);
    }
    if (/^<script\b/i.test(part)) {
      const match = part.match(/^(<script\b[^>]*>)([\s\S]*)(<\/script\s*>)$/i);
      return match ? `${highlightHtml(match[1])}${highlightJavaScript(match[2], false)}${highlightHtml(match[3])}` : escapeHtml(part);
    }
    if (/^<\/?[a-z]/i.test(part)) {
      const prefix = part.startsWith('</') ? '</' : '<';
      const name = part.slice(prefix.length);
      insideTag = prefix === '<';
      return `${syntaxToken('punctuation', prefix)}${syntaxToken('tag', name)}`;
    }
    if (part === '>' || part === '/>') {
      insideTag = false;
      return syntaxToken('punctuation', part);
    }
    if (part.startsWith('{{') && part.endsWith('}}')) {
      return `${syntaxToken('punctuation', '{{')}${highlightJavaScript(part.slice(2, -2), false)}${syntaxToken('punctuation', '}}')}`;
    }
    if (/^@(if|for|switch|else|empty|case)\b/i.test(part)) return syntaxToken('keyword', part);
    if (/^&(?:#\d+|#x[\da-f]+|[\w]+);$/i.test(part)) return syntaxToken('constant', part);
    if (part === '=') return syntaxToken('operator', part);
    if (/^(?:"|')/.test(part)) return syntaxToken('string', part);
    if (insideTag && !/^\s+$/.test(part)) return syntaxToken('attribute', part);
    return escapeHtml(part);
  }).join('');
}

function highlightCss(source) {
  const tokens = source.match(/\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[\w-]+|!important|--[\w-]+|[-+]?(?:\d*\.)?\d+(?:%|[a-zA-Z]+)?|#[\da-f]{3,8}\b|[.#][\w-]+|[a-zA-Z_-][\w-]*|[{}:;,()]|\s+|[\s\S]/g) ?? [];
  let depth = 0;
  let expectsProperty = false;
  let inValue = false;

  return tokens.map((part) => {
    if (part.startsWith('/*')) return syntaxToken('comment', part);
    if (/^['"]/.test(part)) return syntaxToken('string', part);
    if (/^@[\w-]+$/.test(part)) return syntaxToken('keyword', part);
    if (part === '!important') return syntaxToken('keyword', part);
    if (/^[-+]?(?:\d*\.)?\d+(?:%|[a-zA-Z]+)?$/.test(part)) return syntaxToken('number', part);
    if (/^[{}:;,()]$/.test(part)) {
      if (part === '{') { depth += 1; expectsProperty = true; inValue = false; }
      else if (part === '}') { depth = Math.max(0, depth - 1); expectsProperty = depth > 0; inValue = false; }
      else if (part === ';') { expectsProperty = depth > 0; inValue = false; }
      else if (part === ':' && depth > 0) inValue = true;
      return syntaxToken('punctuation', part);
    }
    if (/^#[\da-f]{3,8}$/i.test(part)) return syntaxToken(inValue ? 'constant' : 'selector', part);
    if (/^[.#][\w-]+$/.test(part)) return syntaxToken('selector', part);
    if (/^[a-zA-Z_-][\w-]*$/.test(part)) {
      if (depth > 0 && expectsProperty) {
        expectsProperty = false;
        return syntaxToken('property', part);
      }
      if (/^(?:rgb|rgba|hsl|hsla|url|calc|var|clamp|min|max)$/i.test(part)) return syntaxToken('function', part);
      if (depth === 0) return syntaxToken('selector', part);
      if (inValue && /^(?:auto|block|flex|grid|none|solid|relative|absolute|center|cover|inherit|initial|unset)$/i.test(part)) return syntaxToken('keyword', part);
      return inValue ? syntaxToken('string', part) : escapeHtml(part);
    }
    return escapeHtml(part);
  }).join('');
}

function highlightJavaScript(source, jsx = false) {
  const tokens = source.match(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|<>|<\/>|<\/?[A-Za-z][\w:.-]*|[A-Za-z_$][\w$]*|\b\d+(?:\.\d+)?(?:n)?\b|\s+|===|!==|=>|==|!=|<=|>=|\?\.|&&|\|\||\+\+|--|\+=|-=|\*\*|\/>|[{}()[\].,;:?<>]|[^\s]/g) ?? [];
  const nextSignificantTokens = Array(tokens.length);
  let nextSignificant = '';
  for (let cursor = tokens.length - 1; cursor >= 0; cursor -= 1) {
    nextSignificantTokens[cursor] = nextSignificant;
    if (!/^\s+$/.test(tokens[cursor])) nextSignificant = tokens[cursor];
  }
  let inJsxTag = false;
  let jsxClosingTag = false;
  let jsxText = false;
  let jsxExpressionDepth = 0;
  let expressionReturn = '';

  return tokens.map((part, index) => {
    if (part.startsWith('/*') || part.startsWith('//')) return syntaxToken('comment', part);
    if (/^(?:`|"|')/.test(part)) return syntaxToken('string', part);
    if (jsx && part === '<>') {
      jsxText = true;
      jsxClosingTag = false;
      return syntaxToken('punctuation', part);
    }
    if (jsx && part === '</>') {
      jsxText = false;
      return syntaxToken('punctuation', part);
    }
    if (jsx && /^<\/?[A-Za-z]/.test(part)) {
      const prefix = part.startsWith('</') ? '</' : '<';
      jsxClosingTag = prefix === '</';
      inJsxTag = true;
      jsxText = false;
      return `${syntaxToken('punctuation', prefix)}${syntaxToken('tag', part.slice(prefix.length))}`;
    }

    if (jsxExpressionDepth > 0) {
      if (part === '{') jsxExpressionDepth += 1;
      if (part === '}') {
        jsxExpressionDepth -= 1;
        if (jsxExpressionDepth === 0) {
          inJsxTag = expressionReturn === 'tag';
          jsxText = expressionReturn === 'text';
          return syntaxToken('punctuation', part);
        }
      }
    } else if (jsx && (inJsxTag || jsxText) && part === '{') {
      expressionReturn = inJsxTag ? 'tag' : 'text';
      inJsxTag = false;
      jsxText = false;
      jsxExpressionDepth = 1;
      return syntaxToken('punctuation', part);
    }

    if (jsx && inJsxTag && (part === '>' || part === '/>')) {
      inJsxTag = false;
      jsxText = !jsxClosingTag && part === '>';
      return syntaxToken('punctuation', part);
    }
    if (jsx && inJsxTag && /^[A-Za-z_$][\w$.-]*$/.test(part)) return syntaxToken('attribute', part);
    if (jsx && jsxText) return escapeHtml(part);

    if (/^[A-Za-z_$][\w$]*$/.test(part)) {
      if (codeKeywords.has(part)) return syntaxToken('keyword', part);
      if (/^(?:NaN|Infinity)$/.test(part)) return syntaxToken('constant', part);
      if (codeTypes.has(part) || /^[A-Z][A-Za-z\d_$]*$/.test(part)) return syntaxToken('type', part);
      if (nextSignificantTokens[index] === '(' || tokens[index - 1] === 'function') return syntaxToken('function', part);
      return syntaxToken('variable', part);
    }
    if (/^\d/.test(part)) return syntaxToken('number', part);
    if (/^(?:=>|===|!==|==|!=|<=|>=|\?\.|&&|\|\||\+\+|--|\+=|-=|\*\*)$/.test(part)) return syntaxToken('operator', part);
    if (/^[{}()[\].,;:?]$/.test(part)) return syntaxToken('punctuation', part);
    return escapeHtml(part);
  }).join('');
}

function resolveCodeLanguage(code, file, mode, book) {
  if (mode === 'notes' || mode === 'explorer') return 'plain';
  if (mode === 'terminal') return 'shell';
  const filename = String(file ?? '').toLowerCase();
  if (/\.css$/.test(filename)) return 'css';
  if (/\.(?:tsx|jsx)$/.test(filename)) return 'jsx';
  if (/\.tsx?$/.test(filename)) return 'typescript';
  if (/\.jsx?$/.test(filename)) return 'javascript';
  if (/\.html?$/.test(filename) || /^\s*(?:<!doctype|<\/?[a-z]|@(?:if|for|switch)\b)/i.test(code)) return 'html';
  if (book === 'css' || /^(?:\/\*[^\n]*\*\/\s*)?(?:[.#][\w-]+|[a-z][\w-]*)[^\n]*\{/i.test(code)) return 'css';
  if (book === 'html') return 'html';
  if (book === 'react') return 'jsx';
  if (book === 'angular') return 'typescript';
  if (book === 'javascript') return 'javascript';
  return 'plain';
}

function highlightShell(source) {
  return source.split('\n').map((line) => {
    if (/^\s*#/.test(line)) return syntaxToken('comment', line);
    const parts = line.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\s+|[^\s]+/g) ?? [];
    let firstCommand = true;
    return parts.map((part) => {
      if (/^\s+$/.test(part)) return escapeHtml(part);
      if (/^(?:"|')/.test(part)) return syntaxToken('string', part);
      if (firstCommand) { firstCommand = false; return syntaxToken('function', part); }
      if (/^--?[\w-]+$/.test(part)) return syntaxToken('attribute', part);
      return escapeHtml(part);
    }).join('');
  }).join('\n');
}

function highlightCode(source, file, mode, book) {
  const language = resolveCodeLanguage(source, file, mode, book);
  if (language === 'html') return highlightHtml(source);
  if (language === 'css') return highlightCss(source);
  if (language === 'jsx') return highlightJavaScript(source, true);
  if (language === 'javascript' || language === 'typescript') return highlightJavaScript(source);
  if (language === 'shell') return highlightShell(source);
  return escapeHtml(source);
}

function formatInline(value) {
  return escapeHtml(value)
    .replace(/&lt;code&gt;([\s\S]*?)&lt;\/code&gt;/g, '<code>$1</code>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function currentRoute() {
  const parameters = new URLSearchParams(window.location.search);
  const book = getWebBook(parameters.get('livro'));
  const lessonId = parameters.get('aula');
  const lessonIndex = book?.lessons.findIndex((lesson) => lesson.id === lessonId) ?? -1;
  return { book, lessonIndex: lessonIndex >= 0 ? lessonIndex : 0 };
}

let route = currentRoute();
let progressBook;

function routeUrl(lesson) {
  const url = new URL(window.location.href);
  url.searchParams.set('aula', lesson.id);
  url.searchParams.delete('tipo');
  return url;
}

function setRoute(lessonIndex, replace = false) {
  const lesson = route.book.lessons[lessonIndex];
  if (!lesson || (!replace && lessonIndex === route.lessonIndex)) return;
  route = { ...route, lessonIndex };
  const url = routeUrl(lesson);
  window.history[replace ? 'replaceState' : 'pushState']({}, '', url);
  render({ announce: !replace });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderProgress() {
  if (progressBook !== route.book) {
    stepsElement.replaceChildren(...route.book.lessons.map((lesson, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.title = lesson.title;
      button.setAttribute('aria-label', `Abrir aula ${index + 1}: ${lesson.title}`);
      button.addEventListener('click', () => setRoute(index));
      return button;
    }));
    progressBook = route.book;
  }

  [...stepsElement.children].forEach((button, index) => {
    if (index === route.lessonIndex) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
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
  const highlightedCode = highlightCode(code, label, mode, route.book.id);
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
      ${lineNumbers}<pre>${mode === 'notes' ? escapeHtml(code) : `<code class="web-code-syntax">${highlightedCode}</code>`}</pre>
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
  const sourceFiles = Array.isArray(lesson.sourceFiles) ? lesson.sourceFiles : [];
  const hasGuideFile = sourceFiles.some((file) => /^(?:leia-me|readme)\.md$/i.test(file.path));
  const packageFileCount = sourceFiles.length + (hasGuideFile ? 0 : 1);
  content.innerHTML = `<article class="lesson-page web-lesson-page" aria-labelledby="web-lesson-title">
    <header class="lesson-heading"><p class="lesson-section">${escapeHtml(lesson.section)}</p><h1 id="web-lesson-title" tabindex="-1">${escapeHtml(lesson.title)}</h1></header>
    <section class="lesson-explanation" aria-label="Explicação">${renderExplanation(lesson.explanation)}</section>
    ${examples.length ? `<section class="web-examples" aria-label="Exemplos de código"><h2>Vamos observar</h2>${renderVsCodeGuide()}${examples.map(renderExample).join('')}</section>` : ''}
    ${lesson.mission ? `<aside class="mission-card"><strong>Missão prática</strong><span>${escapeHtml(lesson.mission)}</span></aside>` : ''}
    ${sourceFiles.length ? `<aside class="web-source-download" aria-label="Arquivos de código da aula">
      <div class="web-source-download-copy"><strong>Pratique esta aula no VS Code</strong><span>${packageFileCount} arquivos completos para abrir, executar e modificar.</span></div>
      <button type="button" data-download-source>Baixar projeto da aula (.zip) <span aria-hidden="true">↓</span></button>
      <span class="web-source-download-status" role="status" aria-live="polite"></span>
    </aside>` : ''}
    ${renderReferences(lesson.references)}
  </article>`;

  attachCopyHandlers('[data-copy-example]', examples, (item) => item.code);
  content.querySelector('[data-download-source]')?.addEventListener('click', (event) => {
    const status = event.currentTarget.parentElement.querySelector('.web-source-download-status');
    try {
      const count = downloadLessonSource(route.book, lesson, route.lessonIndex + 1);
      status.textContent = `Projeto baixado com ${count} arquivos.`;
    } catch (error) {
      status.textContent = error instanceof Error ? error.message : 'Não foi possível preparar o download.';
    }
  });
}

function render({ announce = false } = {}) {
  const focusedElement = document.activeElement;
  const focusInLesson = content.contains(focusedElement);
  const focusInFooter = footer.contains(focusedElement);
  const focusInProgress = progress.contains(focusedElement);

  if (!route.book) {
    content.innerHTML = '<article class="lesson-page"><h1 tabindex="-1">Livro não encontrado</h1><p>Volte ao catálogo Web e escolha um livro.</p><a href="../sala_de_aula_com_livro/sala_de_aula_livro_web.html">Abrir catálogo Web</a></article>';
    progress.hidden = true;
    footer.hidden = true;
    if (focusInLesson || focusInFooter || focusInProgress) content.querySelector('h1').focus();
    announcement.textContent = '';
    return;
  }

  const lesson = route.book.lessons[route.lessonIndex];
  document.body.classList.remove('web-exercise-only');
  titleElement.textContent = `${route.book.title} · Educação Interativa`;
  backLink.href = `../sala_de_aula_com_livro/${bookFiles[route.book.id]}#conteudo`;
  document.title = `${lesson.title} · ${route.book.title}`;
  countElement.textContent = `${route.lessonIndex + 1} / ${route.book.lessons.length}`;

  progress.hidden = false;
  footer.hidden = false;
  renderProgress();
  renderLesson(lesson);
  previousButton.disabled = route.lessonIndex === 0;
  nextButton.disabled = route.lessonIndex === route.book.lessons.length - 1;
  nextButton.textContent = route.lessonIndex === route.book.lessons.length - 1 ? 'Fim do livro ✓' : 'Próxima aula →';

  const focusHeading = focusInLesson || focusInFooter || (focusInProgress && !focusedElement.isConnected);
  if (focusHeading) content.querySelector('#web-lesson-title').focus({ preventScroll: true });
  announcement.textContent = announce && !focusHeading
    ? `Aula ${route.lessonIndex + 1} de ${route.book.lessons.length}: ${lesson.title}`
    : '';
}

previousButton?.addEventListener('click', () => {
  if (route.lessonIndex > 0) setRoute(route.lessonIndex - 1);
});
nextButton?.addEventListener('click', () => {
  if (route.lessonIndex < route.book.lessons.length - 1) setRoute(route.lessonIndex + 1);
});
window.addEventListener('popstate', () => {
  const nextRoute = currentRoute();
  if (nextRoute.book === route.book && nextRoute.lessonIndex === route.lessonIndex) return;
  route = nextRoute;
  render({ announce: true });
});
window.addEventListener('keydown', (event) => {
  if (!route.book) return;
  const direction = getLessonArrowDirection(event);
  const nextIndex = route.lessonIndex + direction;
  if (!direction || nextIndex < 0 || nextIndex >= route.book.lessons.length) return;
  event.preventDefault();
  setRoute(nextIndex);
});

if (route.book) {
  const params = new URLSearchParams(window.location.search);
  if (!params.has('aula') || !route.book.lessons.some((lesson) => lesson.id === params.get('aula'))) {
    setRoute(0, true);
  } else {
    if (params.has('tipo')) window.history.replaceState({}, '', routeUrl(route.book.lessons[route.lessonIndex]));
    render();
  }
} else {
  render();
}
