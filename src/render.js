import { updateClock } from "./util";

export function renderRules(data) {
    let html = "";
    let index = 0;
    for (const key in data) {
        html += `
        <label>
            <input type="radio" name="rules" value="${key}" ${index === 0 ? "checked" : ""}
            onchange="handleUpdate()"
            >
            ${data[key].title}
        </label>
        `;
        index++;
    }
    document.querySelector(".class").innerHTML = html;
}
export function renderClock() {
    const obj = updateClock();
    document.querySelector(".clock").innerHTML = `<h1>${obj.hours}:${obj.minutes}</h1>`;
}
export function renderInfo(info) {
    let html = ""
    if (info.type === 'óra') {
        html = `Jelenleg ${info.id}. óra van.<br>
            Vége: ${info.to}<br>
            Hátralévő idő: ${info.remaining} perc van.
        `
    }
    if (info.type === 'szünet') {
        html = `Jelenleg ${info.nextLesson}. szünet van.<br>
            Vége: ${info.nextStart}-kor kezdődik<br>
        `
    }
    else if (info.type === 'vége') {
        html= "A tanításnak vége"
    }
    document.querySelector(".info").innerHTML = html;

}