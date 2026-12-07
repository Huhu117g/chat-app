import { categories, quotes } from "./study-data.js";

const storageKey = "study-dashboard-state-v1";
const allTips = categories.flatMap((category) =>
  category.tips.map((tip) => ({ ...tip, categoryId: category.id, categoryName: category.name, categoryIcon: category.icon }))
);
const tipsById = new Map(allTips.map((tip) => [tip.id, tip]));
const categoriesById = new Map(categories.map((category) => [category.id, category]));
const today = new Date();
const todayKey = formatDate(today);
const dayNumber = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
const tipOfDay = allTips[dayNumber % allTips.length];

const savedState = JSON.parse(localStorage.getItem(storageKey) || "{}");
const state = {
  saved: savedState.saved || {},
  completed: savedState.completed || {},
  recentlyViewed: savedState.recentlyViewed || [],
  challengeDoneDate: savedState.challengeDoneDate || "",
  weekly: savedState.weekly || {}
};

const thisWeek = weekKey(today);
if (state.weekly.key !== thisWeek) {
  state.weekly = { key: thisWeek, categories: {} };
}

function formatDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function weekKey(date) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return formatDate(monday);
}

function persist() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderCategoryCards(container) {
  container.innerHTML = categories.map((category) => `
    <button class="category-card" type="button" data-category="${category.id}">
      <span class="category-icon" aria-hidden="true">${category.icon}</span>
      <span class="category-name">${category.name}</span>
      <span class="category-count">${category.tips.length} practical tips</span>
    </button>
  `).join("");
}

function renderTipCards(container, tips) {
  if (!tips.length) {
    container.innerHTML = '<div class="empty-state">No tips here yet. Try another category or search term.</div>';
    return;
  }

  container.innerHTML = tips.map((tip) => {
    const isSaved = Boolean(state.saved[tip.id]);
    const isComplete = Boolean(state.completed[tip.id]);
    return `
      <article class="study-tip">
        <div class="study-tip-top">
          <span class="study-tip-category">${escapeHtml(tip.categoryName)}</span>
          <button class="icon-button" type="button" data-action="save" data-tip-id="${tip.id}"
            aria-label="${isSaved ? "Remove from saved" : "Save"}: ${escapeHtml(tip.title)}"
            aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
        </div>
        <h3>${escapeHtml(tip.title)}</h3>
        <p>${escapeHtml(tip.explanation)}</p>
        <div class="tip-actions">
          <button class="button" type="button" data-action="details" data-tip-id="${tip.id}">View steps</button>
          <button class="button complete ${isComplete ? "" : "primary"}" type="button"
            data-action="complete" data-tip-id="${tip.id}" aria-pressed="${isComplete}">
            ${isComplete ? "✓ Completed" : "Mark complete"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.hidden = screen.id !== screenId;
  });
  const activeNavScreen = screenId === "category-screen" ? "explore-screen" : screenId;
  document.querySelectorAll(".nav-item").forEach((button) => {
    if (button.dataset.screen === activeNavScreen) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  renderTipCards(document.getElementById("popular-tips"), allTips.filter((tip) => tip.popular).slice(0, 6));

  const recentlyAdded = allTips
    .filter((tip) => tip.addedDays)
    .sort((left, right) => left.addedDays - right.addedDays)
    .slice(0, 6);
  renderTipCards(document.getElementById("recently-added-tips"), recentlyAdded);

  const recentlyViewed = state.recentlyViewed
    .map((id) => tipsById.get(id))
    .filter(Boolean)
    .slice(0, 4);
  renderTipCards(document.getElementById("recently-viewed-tips"), recentlyViewed);
  document.getElementById("recently-viewed-section").hidden = recentlyViewed.length === 0;
  renderCategoryCards(document.getElementById("home-categories"));
}

function renderExplore() {
  renderCategoryCards(document.getElementById("explore-categories"));
}

function renderSaved() {
  const savedTips = Object.keys(state.saved)
    .map((id) => tipsById.get(id))
    .filter(Boolean);
  const completedTips = Object.keys(state.completed)
    .map((id) => tipsById.get(id))
    .filter(Boolean);
  renderTipCards(document.getElementById("saved-tips"), savedTips);
  renderTipCards(document.getElementById("completed-tips"), completedTips);
  document.getElementById("saved-count").textContent = savedTips.length;
}

function renderGoals() {
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  monday.setHours(0, 0, 0, 0);
  const start = monday.getTime();
  const isThisWeek = (timestamp) => Number(timestamp) >= start;
  const completedCount = Object.values(state.completed).filter(isThisWeek).length;
  const savedCount = Object.values(state.saved).filter(isThisWeek).length;
  const categoryCount = Object.values(state.weekly.categories).filter(isThisWeek).length;
  const goals = [
    { title: "Complete 5 study tips", description: "Turn a practical idea into a finished action.", count: completedCount, target: 5 },
    { title: "Save 3 useful tips", description: "Build a short list for your next revision session.", count: savedCount, target: 3 },
    { title: "Explore 3 categories", description: "Try techniques from more than one subject area.", count: categoryCount, target: 3 }
  ];

  document.getElementById("weekly-goals").innerHTML = goals.map((goal) => {
    const progress = Math.min(goal.count / goal.target, 1) * 100;
    const done = goal.count >= goal.target;
    return `
      <article class="goal-card">
        <h3>${goal.title}</h3>
        <p>${goal.description}</p>
        <span class="goal-count ${done ? "goal-done" : ""}">${done ? "Goal complete" : `${goal.count} of ${goal.target}`}</span>
        <div class="progress-track" role="progressbar" aria-label="${goal.title}" aria-valuenow="${Math.min(goal.count, goal.target)}" aria-valuemin="0" aria-valuemax="${goal.target}">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
      </article>
    `;
  }).join("");
}

function renderSearch(query) {
  const normalized = query.trim().toLocaleLowerCase();
  const results = normalized
    ? allTips.filter((tip) => [
      tip.title,
      tip.explanation,
      tip.steps.join(" "),
      tip.example,
      tip.categoryName
    ].join(" ").toLocaleLowerCase().includes(normalized))
    : [];
  document.getElementById("private-chat-search-result").hidden = !normalized.includes("private chat");
  document.getElementById("explore-categories").hidden = Boolean(normalized);
  document.getElementById("search-results-section").hidden = !normalized;
  document.getElementById("search-results-title").textContent = normalized ? `Results for “${query.trim()}”` : "";
  renderTipCards(document.getElementById("search-results"), results);
}

function openCategory(categoryId) {
  const category = categoriesById.get(categoryId);
  if (!category) return;

  state.weekly.categories[categoryId] = Date.now();
  persist();
  document.getElementById("category-title").textContent = category.name;
  document.getElementById("category-description").textContent = category.description;
  renderTipCards(document.getElementById("category-tips"), category.tips.map((tip) => ({
    ...tip,
    categoryId: category.id,
    categoryName: category.name,
    categoryIcon: category.icon
  })));
  showScreen("category-screen");
  renderGoals();
}

function openTip(tipId) {
  const tip = tipsById.get(tipId);
  if (!tip) return;

  state.recentlyViewed = [tipId, ...state.recentlyViewed.filter((id) => id !== tipId)].slice(0, 8);
  persist();
  renderHome();

  renderTipDialog(tipId);
  document.getElementById("tip-dialog").showModal();
}

function renderTipDialog(tipId) {
  const tip = tipsById.get(tipId);
  if (!tip) return;

  document.getElementById("tip-dialog-content").innerHTML = `
    <div class="dialog-top">
      <div>
        <div class="eyebrow">${escapeHtml(tip.categoryName)}</div>
        <h2 id="tip-dialog-title">${escapeHtml(tip.title)}</h2>
      </div>
      <button class="icon-button" type="button" data-action="close-dialog" aria-label="Close tip">✕</button>
    </div>
    <p>${escapeHtml(tip.explanation)}</p>
    <h3>How to apply it</h3>
    <ol>${tip.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
    <h3>Example</h3>
    <div class="example-box">${escapeHtml(tip.example)}</div>
    <div class="dialog-actions">
      <button class="button ${state.saved[tipId] ? "" : "primary"}" type="button" data-action="save" data-tip-id="${tipId}" aria-pressed="${Boolean(state.saved[tipId])}">
        ${state.saved[tipId] ? "♥ Saved" : "♡ Save tip"}
      </button>
      <button class="button complete ${state.completed[tipId] ? "" : "primary"}" type="button" data-action="complete" data-tip-id="${tipId}" aria-pressed="${Boolean(state.completed[tipId])}">
        ${state.completed[tipId] ? "✓ Completed" : "Mark complete"}
      </button>
    </div>
  `;
}

function refreshContent() {
  renderHome();
  renderExplore();
  renderSaved();
  renderGoals();
}

document.getElementById("welcome-date").textContent = today.toLocaleDateString(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric"
});

const quote = quotes[dayNumber % quotes.length];
document.getElementById("daily-quote").textContent = `“${quote.text}”`;
document.getElementById("quote-author").textContent = `— ${quote.author}`;
document.getElementById("tip-of-day-title").textContent = tipOfDay.title;
document.getElementById("tip-of-day-copy").textContent = tipOfDay.explanation;
document.getElementById("daily-challenge-tip").textContent = tipOfDay.title;

const challengeButton = document.getElementById("daily-challenge-action");
function renderDailyChallenge() {
  const done = state.challengeDoneDate === todayKey;
  challengeButton.textContent = done ? "✓ Completed today" : "Mark challenge complete";
  challengeButton.disabled = done;
  challengeButton.classList.toggle("complete", done);
}

document.addEventListener("click", (event) => {
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    openCategory(categoryButton.dataset.category);
    return;
  }

  const navButton = event.target.closest(".nav-item");
  if (navButton) {
    const search = document.getElementById("study-search");
    search.value = "";
    renderSearch("");
    showScreen(navButton.dataset.screen);
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const { action, tipId } = actionButton.dataset;
  if (action === "details") {
    openTip(tipId);
  } else if (action === "save") {
    if (state.saved[tipId]) {
      delete state.saved[tipId];
    } else {
      state.saved[tipId] = Date.now();
    }
    persist();
    refreshContent();
    if (document.getElementById("tip-dialog").open) renderTipDialog(tipId);
  } else if (action === "complete") {
    if (state.completed[tipId]) {
      delete state.completed[tipId];
    } else {
      state.completed[tipId] = Date.now();
    }
    persist();
    refreshContent();
    if (document.getElementById("tip-dialog").open) renderTipDialog(tipId);
  } else if (action === "close-dialog") {
    document.getElementById("tip-dialog").close();
  }
});

document.getElementById("study-search").addEventListener("input", (event) => {
  showScreen("explore-screen");
  renderSearch(event.target.value);
});

document.getElementById("browse-categories").addEventListener("click", () => {
  showScreen("explore-screen");
});

document.getElementById("back-to-explore").addEventListener("click", () => {
  showScreen("explore-screen");
});

document.getElementById("daily-tip-details").addEventListener("click", () => openTip(tipOfDay.id));

document.getElementById("unlock-private-chat").addEventListener("click", () => {
  const privateChat = document.getElementById("private-chat");
  document.getElementById("private-chat-link").hidden = false;
  privateChat.hidden = false;
  document.getElementById("open-chat").setAttribute("aria-expanded", "true");
  document.getElementById("setup").hidden = false;
  document.getElementById("chat-area").hidden = true;
  showScreen("profile-screen");
  privateChat.scrollIntoView({ behavior: "smooth", block: "start" });
});

challengeButton.addEventListener("click", () => {
  state.challengeDoneDate = todayKey;
  state.completed[tipOfDay.id] = Date.now();
  persist();
  renderDailyChallenge();
  refreshContent();
});

document.getElementById("open-chat").addEventListener("click", () => {
  const privateChat = document.getElementById("private-chat");
  privateChat.hidden = !privateChat.hidden;
  document.getElementById("open-chat").setAttribute("aria-expanded", String(!privateChat.hidden));
  if (!privateChat.hidden) {
    document.getElementById("setup").hidden = false;
    document.getElementById("chat-area").hidden = true;
    privateChat.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

renderDailyChallenge();
refreshContent();
