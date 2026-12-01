import lessons from './lessons.js';
import { initializeLessonPlayer } from '../../shared/lessonPlayer.js';

initializeLessonPlayer(lessons, {
    guidance: 'Os exemplos usam dados fictícios. As aulas ensinam uma base para construir projetos; antes de publicar um sistema real, revise segurança, privacidade, custos e limites do serviço escolhido.',
});
