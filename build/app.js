const storageKey = "python-data-field-guide-progress";

const conceptCards = [...document.querySelectorAll(".concept-card")];
const progressInputs = [...document.querySelectorAll("[data-progress-id]")];
const progressValueEl = document.querySelector("#progress-value");
const progressBarEl = document.querySelector("#progress-bar");
const resetButton = document.querySelector("#reset-progress");
const expandAllButton = document.querySelector("#expand-all");
const collapseAllButton = document.querySelector("#collapse-all");
const tabs = [...document.querySelectorAll(".tab")];

let savedProgress = [];
try {
  savedProgress = JSON.parse(localStorage.getItem(storageKey) || "[]");
} catch (error) {
  savedProgress = [];
}

const progress = new Set(savedProgress);

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify([...progress]));
}

function updateProgress() {
  const done = progressInputs.filter((input) => progress.has(input.dataset.progressId)).length;
  const percent = progressInputs.length === 0 ? 0 : Math.round((done / progressInputs.length) * 100);
  progressValueEl.textContent = `${percent}%`;
  progressBarEl.style.width = `${percent}%`;
}

function syncProgressInputs() {
  progressInputs.forEach((input) => {
    input.checked = progress.has(input.dataset.progressId);
    input.closest(".concept-card").classList.toggle("is-complete", input.checked);
  });
}

function setFilter(filter) {
  conceptCards.forEach((card) => {
    const isVisible = filter === "all" || card.dataset.group === filter;
    card.classList.toggle("is-hidden", !isVisible);
  });
}

function attachTabs() {
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      setFilter(tab.dataset.filter);
    });
  });
}

function attachProgressHandler() {
  progressInputs.forEach((input) => {
    input.addEventListener("change", () => {
      if (input.checked) {
        progress.add(input.dataset.progressId);
      } else {
        progress.delete(input.dataset.progressId);
      }

      saveProgress();
      syncProgressInputs();
      updateProgress();
    });
  });
}

function attachLessonControls() {
  expandAllButton.addEventListener("click", () => {
    visibleCards().forEach((card) => {
      card.open = true;
    });
  });

  collapseAllButton.addEventListener("click", () => {
    visibleCards().forEach((card) => {
      card.open = false;
    });
  });
}

function attachReset() {
  resetButton.addEventListener("click", () => {
    progress.clear();
    saveProgress();
    syncProgressInputs();
    updateProgress();
  });
}

function visibleCards() {
  return conceptCards.filter((card) => !card.classList.contains("is-hidden"));
}

syncProgressInputs();
updateProgress();
attachTabs();
attachProgressHandler();
attachLessonControls();
attachReset();
