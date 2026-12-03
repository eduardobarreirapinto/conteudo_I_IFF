import { statisticsLessons, statisticsExercises } from "./statistics_lessons.js";
import { mountStatisticsInteractives } from "./statistics_interactives.js";

const courseName = "Estatística Básica";
const query = new URLSearchParams(window.location.search);
const selectedTopic = query.get("tema");
const lesson = Object.hasOwn(statisticsLessons, selectedTopic) ? statisticsLessons[selectedTopic] : null;
const showExercises = query.get("exercicios") === "1";
const container = document.querySelector("#conteudo-container");

document.body.dataset.courseTitle = courseName;

function renderExercises(topic, title) {
    document.body.classList.add("stat-practice");
    document.title = "Exercícios · " + title + " · " + courseName;
    const panel = document.createElement("section");
    panel.className = "stat-lesson-page stat-practice-panel";
    const heading = document.createElement("h1");
    heading.textContent = "Exercícios · " + title;
    const hint = document.createElement("p");
    hint.textContent = "Tente resolver cada questão. Abra o sinal de mais para comparar seu raciocínio com a resolução.";
    panel.append(heading, hint);

    statisticsExercises[topic].forEach(([question, solution], index) => {
        const item = document.createElement("details");
        item.className = "stat-practice-item";
        const key = document.createElement("summary");
        const number = document.createElement("span");
        number.className = "stat-practice-number";
        number.textContent = String(index + 1).padStart(2, "0");
        const prompt = document.createElement("span");
        prompt.textContent = question;
        const icon = document.createElement("span");
        icon.className = "stat-practice-toggle";
        icon.setAttribute("aria-hidden", "true");
        key.append(number, prompt, icon);
        const answer = document.createElement("p");
        const label = document.createElement("strong");
        label.textContent = "Resolução comentada";
        answer.append(label, document.createTextNode(solution));
        item.append(key, answer);
        panel.append(item);
    });
    container.replaceChildren(panel);
}

if (!container || !lesson) {
    if (container) {
        container.innerHTML = "<section class=\"stat-lesson-page\"><p class=\"stat-eyebrow\">TÓPICO NÃO ENCONTRADO</p><h1>Escolha uma aula no livro.</h1><p>Volte ao sumário de Estatística e abra um dos tópicos.</p></section>";
    }
} else if (showExercises) {
    renderExercises(selectedTopic, lesson.title);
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
        if (index === lesson.pages.length - 1) {
            const practiceLink = document.createElement("a");
            practiceLink.className = "stat-practice-link";
            practiceLink.href = "?" + new URLSearchParams({ tema: selectedTopic, exercicios: "1" });
            practiceLink.textContent = "Exercícios";
            panel.querySelector(".stat-lesson-body").append(practiceLink);
        }
        container.appendChild(panel);
    });
}

/* Reuse the same blue progress keys and Voltar/Continuar controller as Python. */
await import("../../Curso_Interativo/js/lesson_navigation.js");
if (container && !showExercises) mountStatisticsInteractives(container);
