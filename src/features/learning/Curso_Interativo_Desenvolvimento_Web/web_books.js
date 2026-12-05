import { htmlBook, cssBook } from './html_css_books.js';
import javascriptBook from './javascript_book.js';
import { reactBook, angularBook } from './react_angular_books.js';

const htmlReferences = {
  documento: [{ label: 'MDN · Estrutura de documentos', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents' }],
  'conteudo-semantico': [{ label: 'MDN · Texto e semântica em HTML', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content' }],
  'listas-tabelas': [
    { label: 'MDN · Listas', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Lists' },
    { label: 'MDN · Tabelas de dados', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics' },
  ],
  formularios: [{ label: 'MDN · Formulários HTML', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms' }],
  acessibilidade: [{ label: 'MDN · HTML e acessibilidade', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML' }],
  projeto: [{ label: 'MDN · Referência de HTML', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' }],
};

const cssReferences = {
  'ligar-css': [{ label: 'MDN · Fundamentos de CSS', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics' }],
  'modelo-caixa': [{ label: 'MDN · Modelo de caixa', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model' }],
  'tipografia-cores': [{ label: 'MDN · Texto e tipografia em CSS', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling' }],
  'flex-grid': [{ label: 'MDN · Flexbox e Grid', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout' }],
  'responsivo-foco': [{ label: 'MDN · Media queries', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries' }],
  projeto: [{ label: 'MDN · Referência de CSS', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference' }],
};

const addReferences = (book, references) => ({
  ...book,
  lessons: book.lessons.map((lesson) => ({
    ...lesson,
    references: lesson.references?.length ? lesson.references : references[lesson.id] ?? Object.values(references).at(-1),
  })),
});

export const webBooks = Object.freeze({
  html: addReferences(htmlBook, htmlReferences),
  css: addReferences(cssBook, cssReferences),
  javascript: javascriptBook,
  react: reactBook,
  angular: angularBook,
});

export function getWebBook(id) {
  return webBooks[id] ?? null;
}
