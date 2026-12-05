import { routeHref } from './routes.js';

const STORAGE_KEY = 'educacao-interativa:retorno-livro:v1';
const CONTEXT_VERSION = 1;
const MAX_CONTEXT_AGE_MS = 8 * 60 * 60 * 1000;

const BOOKS = Object.freeze({
  basico: { sectionId: 'livro-basico', label: 'Livro Básico' },
  intermediario: { sectionId: 'livro-intermediario', label: 'Livro Intermediário' },
  dados: { sectionId: 'livro-dados', label: 'Livro de Ciência de Dados' },
  metrologia: { sectionId: 'livro-metrologia', label: 'Livro de Metrologia' },
  aplicacoes: { sectionId: 'livro-aplicacoes', label: 'Livro de Desenvolvimento de Aplicações' },
  estatistica: { sectionId: 'livro-estatistica', label: 'Livro de Estatística' },
  matematica: { sectionId: 'livro-matematica', label: 'Livro de Matemática' },
  html: { sectionId: 'conteudo', label: 'Livro de HTML', web: true },
  css: { sectionId: 'conteudo', label: 'Livro de CSS', web: true },
  javascript: { sectionId: 'conteudo', label: 'Livro de JavaScript', web: true },
  react: { sectionId: 'conteudo', label: 'Livro de React', web: true },
  angular: { sectionId: 'conteudo', label: 'Livro de Angular', web: true },
});

function isLessonUrl(href) {
  try {
    const pathname = new URL(href, window.location.href).pathname.toLowerCase();
    return /\/curso_interativo(?:_(?:web|dados|metrologia|aplicacoes|estatistica|matematica|desenvolvimento_web))?\//.test(pathname);
  } catch {
    return false;
  }
}

function readContext() {
  try {
    const context = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null');
    if (
      !context ||
      context.version !== CONTEXT_VERSION ||
      !BOOKS[context.bookId] ||
      Date.now() - context.savedAt > MAX_CONTEXT_AGE_MS
    ) {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return context;
  } catch {
    return null;
  }
}

export function attachBookReturnCapture(section, getPageState) {
  section.addEventListener('click', (event) => {
    const link = event.target?.closest?.('a[href]');
    if (!link || !isLessonUrl(link.href)) return;

    const bookId = section.dataset.book;
    if (!BOOKS[bookId]) return;

    const context = {
      version: CONTEXT_VERSION,
      bookId,
      pageState: Number(getPageState(link)) || 1,
      sectionViewportTop: section.getBoundingClientRect().top,
      savedAt: Date.now(),
    };

    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(context));
    } catch {
      // A navegação da aula continua disponível se o armazenamento estiver bloqueado.
    }
  }, { capture: true });
}

export function attachLessonReturnLink() {
  const link = document.querySelector('a[data-book-return], a[href*="sala_de_aula_livro_python.html"]');
  const context = readContext();
  if (!link || !context) return;

  const book = BOOKS[context.bookId];
  if (book.web) return;
  const routeName = {
    estatistica: 'statisticsBook',
    matematica: 'mathematicsBook',
  }[context.bookId] ?? 'pythonBook';
  link.href = `${routeHref(routeName)}#${book.sectionId}`;

  const label = link.querySelector('h3');
  if (label) label.textContent = `Voltar ao ${book.label}`;
}

export function consumeBookReturnContext() {
  const context = readContext();
  if (!context) return null;

  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // A restauração da página não depende da limpeza do armazenamento.
  }
  return context;
}
