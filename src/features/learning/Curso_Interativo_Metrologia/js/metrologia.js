import lessons from './lessons.js';
import { initializeLessonPlayer } from '../../shared/lessonPlayer.js';
import { mountMetrologyLab } from './metrologyLabs.js';

initializeLessonPlayer(lessons, {
    guidance: 'Os dados são simulados para aprendizagem. Antes de aplicar um cálculo em medições reais, confirme o mensurando, o modelo, as hipóteses e o procedimento aprovado pelo laboratório.',
});

const container = document.querySelector('#conteudo-container');
if (container) {
    const lessonStatus = document.querySelector('#metrology-lesson-status');
    const lessonCount = document.querySelector('.lesson-count');
    let previousLessonPage;
    const mountCurrentLab = () => {
        const lessonPage = container.querySelector('.lesson-page');
        if (!lessonPage || lessonPage === previousLessonPage) return;
        const lessonId = new URLSearchParams(window.location.search).get('aula');
        mountMetrologyLab(lessonPage, lessonId);
        if (previousLessonPage && lessonStatus) {
            const title = lessonPage.querySelector('h1')?.textContent;
            lessonStatus.textContent = `Etapa ${lessonCount?.textContent}. ${title}`;
        }
        previousLessonPage = lessonPage;
    };

    mountCurrentLab();
    // O player substitui a aula e atualiza o parâmetro da URL no mesmo turno.
    new MutationObserver(mountCurrentLab).observe(container, { childList: true });
}
