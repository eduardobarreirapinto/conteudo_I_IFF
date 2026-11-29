import lessons from './lessons.js';
import { initializeLessonPlayer } from '../../shared/lessonPlayer.js';

initializeLessonPlayer(lessons, {
    guidance: 'Os dados são simulados para aprendizagem. Antes de aplicar um cálculo em medições reais, confirme o mensurando, o modelo, as hipóteses e o procedimento aprovado pelo laboratório.',
});
