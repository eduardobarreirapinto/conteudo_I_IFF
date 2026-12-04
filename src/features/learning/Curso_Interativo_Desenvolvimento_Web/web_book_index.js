import { getWebBook } from './web_books.js';

const root = document.querySelector('[data-web-book-id]');
const book = root ? getWebBook(root.dataset.webBookId) : null;

function linkToCourse(bookId, lessonId, view = 'conteudo') {
  const url = new URL('./web_course.html', import.meta.url);
  url.searchParams.set('livro', bookId);
  url.searchParams.set('aula', lessonId);
  if (view === 'exercicios') url.searchParams.set('tipo', 'exercicios');
  return url.href;
}

function createAction(label, href, className) {
  const link = document.createElement('a');
  link.className = className;
  link.href = href;
  link.textContent = label;
  return link;
}

function renderBookIndex() {
  if (!root) return;
  if (!book) {
    root.innerHTML = '<p>Este livro não foi encontrado. <a href="./sala_de_aula_livro_web.html">Volte ao catálogo Web</a>.</p>';
    return;
  }

  document.title = `${book.title} · Educação Interativa`;
  const coverMark = {
    html: '</>', css: '{ }', javascript: 'ƒ(x)', react: '<App />', angular: '@Component',
  }[book.id] ?? '</>';
  const coverColor = `web-book-cover--${book.id}`;

  const header = document.createElement('header');
  header.className = 'web-book-topbar';
  header.innerHTML = `
    <a class="web-back" href="./sala_de_aula_livro_web.html"><span aria-hidden="true">←</span> Coleção Web</a>
    <span class="web-book-series">Livro ${['html', 'css', 'javascript', 'react', 'angular'].indexOf(book.id) + 1} de 5</span>
    <a class="web-back web-back-library" href="../../../pages/biblioteca.html">Biblioteca</a>`;

  const hero = document.createElement('section');
  hero.className = 'web-book-hero';
  hero.innerHTML = `
    <div class="web-book-cover ${coverColor}" aria-hidden="true">
      <span class="web-cover-topline">EDUCAÇÃO INTERATIVA · WEB</span>
      <span class="web-cover-mark">${coverMark}</span>
      <span class="web-cover-title"></span>
      <span class="web-cover-subtitle">Aprenda passo a passo</span>
      <span class="web-cover-spine"></span>
    </div>
    <div class="web-book-intro">
      <p class="web-eyebrow">Livro ${['html', 'css', 'javascript', 'react', 'angular'].indexOf(book.id) + 1} · Desenvolvimento Web</p>
      <h1></h1>
      <p class="web-book-subtitle"></p>
      <p class="web-book-guidance">Avance em etapas curtas: leia, observe os exemplos, tente prever o resultado e só então abra a resolução.</p>
      <a class="web-start-button" href="#conteudo">Ver conteúdo do livro <span aria-hidden="true">↓</span></a>
    </div>`;
  hero.querySelector('.web-cover-title').textContent = book.title;
  hero.querySelector('.web-book-intro h1').textContent = book.title;
  hero.querySelector('.web-book-subtitle').textContent = book.subtitle;

  const contents = document.createElement('section');
  contents.className = 'web-book-contents';
  contents.id = 'conteudo';
  const contentsHeader = document.createElement('div');
  contentsHeader.className = 'web-contents-heading';
  contentsHeader.innerHTML = '<div><p class="web-eyebrow">Mapa do livro</p><h2>Conteúdo e exercícios</h2></div>';
  const count = document.createElement('p');
  count.className = 'web-contents-count';
  count.textContent = `${book.lessons.length} aulas · ${book.lessons.length * 10} exercícios resolvidos`;
  contentsHeader.append(count);

  const list = document.createElement('ol');
  list.className = 'web-lesson-list';
  book.lessons.forEach((lesson, index) => {
    const item = document.createElement('li');
    item.className = 'web-lesson-item';
    const lessonCard = document.createElement('div');
    lessonCard.className = 'web-lesson-card';
    const heading = document.createElement('div');
    heading.className = 'web-lesson-copy';
    const section = document.createElement('p');
    section.className = 'web-lesson-section';
    section.textContent = lesson.section;
    const title = document.createElement('h3');
    title.textContent = lesson.title;
    const lessonIndex = document.createElement('span');
    lessonIndex.className = 'web-lesson-number';
    lessonIndex.textContent = String(index + 1).padStart(2, '0');
    heading.append(section, title);
    const actions = document.createElement('div');
    actions.className = 'web-lesson-actions';
    actions.append(createAction('Abrir aula', linkToCourse(book.id, lesson.id), 'web-action web-action-primary'));
    if (Array.isArray(lesson.exercises) && lesson.exercises.length) {
      actions.append(createAction('Exercícios', linkToCourse(book.id, lesson.id, 'exercicios'), 'web-action web-action-exercises'));
    }
    lessonCard.append(lessonIndex, heading, actions);
    item.append(lessonCard);
    list.append(item);
  });

  const footer = document.createElement('footer');
  footer.className = 'web-book-footnote';
  footer.textContent = 'Os exemplos desta coleção são apresentados como células de estudo com saída esperada. Copie-os para seu projeto e execute no ambiente indicado em cada aula.';

  contents.append(contentsHeader, list, footer);
  root.replaceChildren(header, hero, contents);
}

renderBookIndex();
