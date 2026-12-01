import { statisticsLessons } from "./statistics_lessons.js";
import { mountStatisticsInteractives } from "./statistics_interactives.js";

const courseName = "Estatística Básica";
const selectedTopic = new URLSearchParams(window.location.search).get("tema");
const lesson = statisticsLessons[selectedTopic];
const container = document.querySelector("#conteudo-container");

document.body.dataset.courseTitle = courseName;

if (!container || !lesson) {
    if (container) {
        container.innerHTML = "<section class=\"stat-lesson-page\"><p class=\"stat-eyebrow\">TÓPICO NÃO ENCONTRADO</p><h1>Escolha uma aula no livro.</h1><p>Volte ao sumário de Estatística e abra um dos tópicos.</p></section>";
    }
} else {
    document.title = lesson.title + " · " + courseName;
    container.replaceChildren();

    lesson.pages.forEach((page, index) => {
        const panel = document.createElement("section");
        panel.id = "conteudo" + (index + 1);
        panel.className = "stat-lesson-page";
        panel.setAttribute("aria-labelledby", "stat-page-title-" + (index + 1));
        panel.innerHTML =
            '<p class="stat-eyebrow">' + page.eyebrow + '</p>' +
            '<h1 id="stat-page-title-' + (index + 1) + '">' + page.title + '</h1>' +
            '<div class="stat-lesson-body">' + page.html + '</div>' +
            '<p class="stat-page-number">' + page.number + ' / ' + page.total + '</p>';
        container.appendChild(panel);
    });
}

/* Reuse the same blue progress keys and Voltar/Continuar controller as Python. */
await import("../../Curso_Interativo/js/lesson_navigation.js");
if (container) mountStatisticsInteractives(container);
