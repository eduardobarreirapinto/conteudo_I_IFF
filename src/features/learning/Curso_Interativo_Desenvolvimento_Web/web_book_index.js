import { appPath } from '../../../navigation/routes.js';
import { getWebBook } from './web_books.js';

const volumeIds = ['html', 'css', 'javascript', 'react', 'angular'];
const coverMarks = {
  html: '</>',
  css: '{ }',
  javascript: 'ƒ(x)',
  react: '<App />',
  angular: '@Component',
};

const root = document.querySelector('[data-web-book-id]');
const book = root ? getWebBook(root.dataset.webBookId) : null;

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function link(label, href, className) {
  const anchor = element('a', className, label);
  anchor.href = href;
  return anchor;
}

function courseUrl(bookId, lessonId, exercise = false) {
  const path = appPath('src/features/learning/Curso_Interativo_Desenvolvimento_Web/web_course.html');
  const parameters = new URLSearchParams({ livro: bookId, aula: lessonId });
  if (exercise) parameters.set('tipo', 'exercicios');
  return path + '?' + parameters;
}

function createPaper(frontContent, backContent) {
  const paper = element('div', 'paper');
  const front = element('div', 'front');
  const back = element('div', 'back');
  front.append(frontContent);
  back.append(backContent);
  paper.append(front, back);
  return paper;
}

function createPageButton(direction, label, symbol) {
  const button = element('button', direction + '-btn');
  button.type = 'button';
  button.setAttribute('aria-label', label);
  const icon = element('span', 'web-page-arrow', symbol);
  icon.setAttribute('aria-hidden', 'true');
  button.append(icon);
  return button;
}

function createCover(book, volume) {
  const cover = element('div', 'front-content web-book-cover web-book-cover--' + book.id);
  const mark = element('span', 'web-cover-mark', coverMarks[book.id]);
  mark.setAttribute('aria-hidden', 'true');
  cover.append(
    element('p', 'web-cover-kicker', 'DESENVOLVIMENTO WEB · LIVRO ' + volume),
    mark,
    element('h1', 'web-cover-title', book.title),
    element('p', 'web-cover-subtitle', book.subtitle),
  );
  return cover;
}

function createStudyGuide() {
  const guide = element('div', 'back-content web-book-note');
  const steps = element('ol', 'web-study-steps');
  [
    ['Observe', ' o exemplo e identifique o que ele faz.'],
    ['Preveja', ' o resultado antes de executar.'],
    ['Execute', ' no ambiente indicado e compare.'],
    ['Altere', ' um detalhe e explique o que mudou.'],
  ].forEach(([action, description]) => {
    const step = element('li');
    step.append(element('strong', '', action), description);
    steps.append(step);
  });
  guide.append(element('h2', '', 'Como estudar'), steps);
  return guide;
}

function createLessonPaper(book, lesson, index) {
  const front = element('div', 'front-content');
  const topic = element('div', 'flex');
  const title = lesson.section === lesson.title ? lesson.title : lesson.section;
  topic.append(element('h2', '', title));

  if (title !== lesson.title) {
    topic.append(element('p', 'web-topic-title', lesson.title));
  }

  const lessonItem = element('div', 'itens');
  const lessonLink = link('Abrir aula', courseUrl(book.id, lesson.id));
  lessonLink.setAttribute('aria-label', 'Abrir aula: ' + lesson.title);
  lessonItem.append(lessonLink);
  topic.append(lessonItem);

  if (lesson.exercises?.length) {
    const exercisesItem = element('div', 'itens');
    const exercisesLabel = 'Exercícios · ' + lesson.exercises.length + ' resolvidos';
    const exercisesLink = link(exercisesLabel, courseUrl(book.id, lesson.id, true));
    exercisesLink.setAttribute('aria-label', exercisesLabel + ' · ' + lesson.title);
    exercisesItem.append(exercisesLink);
    topic.append(exercisesItem);
  }

  if (index === 0) {
    const mobileGuide = element('details', 'web-mobile-guide');
    mobileGuide.append(element('summary', '', 'Como estudar'));
    mobileGuide.append(createStudyGuide().querySelector('ol'));
    topic.append(mobileGuide);
  }

  const back = element('div', 'back-content web-book-note');
  if (lesson.mission) {
    const mission = element('p', '', lesson.mission);
    back.append(element('h2', '', 'Missão prática'), mission);
    const mobileMission = element('p', 'web-mobile-mission');
    mobileMission.append(element('strong', '', 'Missão prática'), ' · ' + lesson.mission);
    topic.append(mobileMission);
  } else {
    back.append(element('h2', '', 'Revise o tópico'), element('p', '', 'Explique o que aprendeu e confira as resoluções dos exercícios.'));
  }
  front.append(topic);
  return createPaper(front, back);
}

function renderBook(book) {
  const volume = volumeIds.indexOf(book.id) + 1;
  document.title = book.title + ' · Educação Interativa';

  const navigation = element('nav', 'web-book-topbar');
  navigation.setAttribute('aria-label', 'Navegação da coleção Web');
  navigation.append(
    link('← Coleção Web', './sala_de_aula_livro_web.html', 'web-back'),
    element('span', 'web-book-series', 'Livro ' + volume + ' de ' + volumeIds.length),
    link('Biblioteca', '../../../pages/biblioteca.html', 'web-back'),
  );

  const section = element('section', 'book-section web-book-section');
  section.id = 'conteudo';
  section.dataset.book = book.id;
  section.dataset.manageBookFaces = '';
  section.setAttribute('aria-label', 'Livro digital de ' + book.title);

  const requestedTopic = new URLSearchParams(window.location.search).get('topico');
  const topicIndex = book.lessons.findIndex((lesson) => lesson.id === requestedTopic);
  if (topicIndex >= 0) {
    section.dataset.initialPage = String(topicIndex + 2);
  } else if (window.location.hash === '#conteudo') {
    section.dataset.initialPage = '2';
  }

  const pages = element('div', 'book');
  const counter = element('div', 'cont-pag', '1');
  counter.setAttribute('role', 'status');
  counter.setAttribute('aria-live', 'polite');
  counter.setAttribute('aria-atomic', 'true');
  counter.setAttribute('aria-label', 'Página atual do livro');
  pages.append(counter, createPaper(createCover(book, volume), createStudyGuide()));
  book.lessons.forEach((lesson, index) => pages.append(createLessonPaper(book, lesson, index)));

  section.append(
    createPageButton('prev', 'Página anterior', '←'),
    pages,
    createPageButton('next', 'Próxima página', '→'),
  );
  root.replaceChildren(navigation, section);
}

if (root && book) {
  renderBook(book);
  import('../sala_de_aula_com_livro/js/book_navigation.js');
} else if (root) {
  const notice = element('p', 'web-book-notice', 'Este livro não foi encontrado. ');
  notice.append(link('Voltar à coleção Web', './sala_de_aula_livro_web.html'));
  root.replaceChildren(notice);
}
