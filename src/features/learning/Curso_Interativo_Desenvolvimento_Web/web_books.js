import { htmlBook, cssBook } from './html_css_books.js';
import javascriptBook from './javascript_book.js';
import { reactBook, angularBook } from './react_angular_books.js';

const htmlReferences = [
  [{ label: 'MDN · Estrutura de documentos', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents' }],
  [{ label: 'MDN · HTML e acessibilidade', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML' }],
  [{ label: 'MDN · Tabelas de dados', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics' }],
  [{ label: 'MDN · Formulários HTML', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms' }],
  [{ label: 'MDN · HTML e acessibilidade', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML' }],
  [{ label: 'MDN · Referência de HTML', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' }],
];

const cssReferences = [
  [{ label: 'MDN · Fundamentos de CSS', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics' }],
  [{ label: 'MDN · Modelo de caixa', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model' }],
  [{ label: 'MDN · Texto e tipografia em CSS', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling' }],
  [{ label: 'MDN · Flexbox e Grid', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout' }],
  [{ label: 'MDN · Media queries', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries' }],
  [{ label: 'MDN · Referência de CSS', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference' }],
];

const addReferences = (book, references) => ({
  ...book,
  lessons: book.lessons.map((lesson, index) => ({
    ...lesson,
    references: lesson.references?.length ? lesson.references : references[index] ?? references.at(-1),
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
