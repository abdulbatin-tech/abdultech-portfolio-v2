const storageKey = "abdul-training-sessions";
const trainingForm = document.querySelector("#training-form");
const sessionList = document.querySelector("#session-list");
const sessionCount = document.querySelector("#session-count");
const totalMinutes = document.querySelector("#total-minutes");

let sessions = JSON.parse(localStorage.getItem(storageKey) || "[]");

function saveSessions() {
    localStorage.setItem(storageKey, JSON.stringify(sessions));
}

function renderSessions() {
    sessionCount.textContent = sessions.length;
    totalMinutes.textContent = sessions.reduce((total, session) => total + session.duration, 0);

    if (sessions.length === 0) {
        sessionList.innerHTML = '<p class="empty-state">No sessions yet. Add your first training session.</p>';
        return;
    }

    sessionList.innerHTML = sessions.map((session) => `
        <article class="session-item">
            <button class="delete-session" type="button" data-id="${session.id}">Delete</button>
            <h3>${escapeHtml(session.drill)}</h3>
            <p>${escapeHtml(session.notes || "No notes added.")}</p>
            <span class="session-meta">${session.duration} minutes · ${session.date}</span>
        </article>
    `).join("");
}

function escapeHtml(value) {
    return value.replace(/[&<>'"]/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;"
    })[character]);
}

trainingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(trainingForm);

    sessions.unshift({
        id: Date.now(),
        drill: formData.get("drill").trim(),
        duration: Number(formData.get("duration")),
        notes: formData.get("notes").trim(),
        date: new Date().toLocaleDateString()
    });

    saveSessions();
    renderSessions();
    trainingForm.reset();
});

sessionList.addEventListener("click", (event) => {
    if (!event.target.matches(".delete-session")) {
        return;
    }

    const sessionId = Number(event.target.dataset.id);
    sessions = sessions.filter((session) => session.id !== sessionId);
    saveSessions();
    renderSessions();
});

renderSessions();
