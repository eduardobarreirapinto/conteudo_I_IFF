import lessons from './data_lessons.js';
import { initializeLessonPlayer } from '../../shared/lessonPlayer.js';
import { mountDataLab } from './dataLabs.js';

initializeLessonPlayer(lessons, {
    guidance: 'Execute o exemplo em um ambiente Python com as bibliotecas indicadas e compare o resultado com a referência.',
});

const container = document.querySelector('#conteudo-container');
if (container) {
    const mountCurrentLab = () => {
        const lessonId = new URLSearchParams(window.location.search).get('aula');
        const lessonPage = container.querySelector('.lesson-page');
        mountDataLab(lessonPage, lessonId);
    };

    mountCurrentLab();
    // The shared player replaces the whole lesson and updates its URL synchronously.
    const observer = new MutationObserver(mountCurrentLab);
    observer.observe(container, { childList: true });
}
