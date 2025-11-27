// Notes
const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const clearNotesBtn = document.getElementById("clearNotesBtn");
const notesList = document.getElementById("notesList");

addNoteBtn.addEventListener("click", () => {
    if (noteInput.value.trim() !== "") {
        const li = document.createElement("li");
        li.textContent = noteInput.value;
        notesList.appendChild(li);
        noteInput.value = "";
    }
});

clearNotesBtn.addEventListener("click", () => {
    notesList.innerHTML = "";
});

const scribbleArea = document.getElementById("scribbleArea");
const clearScribbleBtn = document.getElementById("clearScribbleBtn");

scribbleArea.addEventListener("input", () => {
    localStorage.setItem("scribbleContent", scribbleArea.value);
});

clearScribbleBtn.addEventListener("click", () => {
    scribbleArea.value = "";
    localStorage.removeItem("scribbleContent");
});

window.addEventListener("load", () => {
    const saved = localStorage.getItem("scribbleContent");
    if (saved) {
        scribbleArea.value = saved;
    }
});

const listInput = document.getElementById("listInput");
const addListBtn = document.getElementById("addListBtn");
const clearListBtn = document.getElementById("clearListBtn");
const listArea = document.getElementById("listArea");

addListBtn.addEventListener("click", () => {
    if (listInput.value.trim() !== "") {
        const li = document.createElement("li");
        li.textContent = listInput.value;
        listArea.appendChild(li);
        listInput.value = "";
    }
});

clearListBtn.addEventListener("click", () => {
    listArea.innerHTML = "";
});