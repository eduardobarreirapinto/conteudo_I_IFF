import lessons from './lessons.js';
import { initializeLessonPlayer } from '../../shared/lessonPlayer.js';

initializeLessonPlayer(lessons, {
    guidance: 'Os exemplos usam números didáticos. Em um problema real, declare as unidades, hipóteses, precisão e limites do modelo.',
});
