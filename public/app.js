const storageKey = "python-data-weekend-progress";

const timeline = [
  {
    time: "Friday night",
    title: "Setup and Python survival basics",
    summary: "Get his machine ready and make the first scripts feel predictable.",
    items: [
      "Install Python, VS Code, Git, and Jupyter.",
      "Run variables, strings, numbers, lists, dictionaries, loops, and functions.",
      "Finish with a tiny CSV row counter so file input feels real."
    ]
  },
  {
    time: "Saturday",
    title: "Data analysis muscle",
    summary: "Move from syntax to the daily work of a junior analyst.",
    items: [
      "Use pandas to load, inspect, filter, sort, group, and join data.",
      "Handle missing values, messy dates, duplicate rows, and bad column names.",
      "Create charts and explain what changed, what matters, and what to do next."
    ]
  },
  {
    time: "Sunday",
    title: "Portfolio and interview polish",
    summary: "Turn the work into proof someone can evaluate quickly.",
    items: [
      "Build one notebook around a business question.",
      "Write a clean README with findings, charts, and next steps.",
      "Practice explaining tradeoffs, bugs, and business impact out loud."
    ]
  }
];

const labs = [
  {
    id: "lab-setup",
    group: "python",
    title: "Environment Check",
    tags: ["setup", "terminal"],
    outcome: "Run Python, install packages, open a notebook, and save work in Git.",
    command: "python3 --version"
  },
  {
    id: "lab-types",
    group: "python",
    title: "Types and Control Flow",
    tags: ["syntax", "logic"],
    outcome: "Use variables, lists, dictionaries, if statements, loops, and functions.",
    command: "def clean_name(name):"
  },
  {
    id: "lab-files",
    group: "python",
    title: "Files and CSV Basics",
    tags: ["files", "csv"],
    outcome: "Open a CSV, count rows, print headers, and spot obvious data quality issues.",
    command: "import csv"
  },
  {
    id: "lab-pandas-load",
    group: "pandas",
    title: "Load and Inspect Data",
    tags: ["pandas", "eda"],
    outcome: "Use head, shape, info, describe, value_counts, and sample without guessing.",
    command: "df.info()"
  },
  {
    id: "lab-cleaning",
    group: "pandas",
    title: "Clean Messy Data",
    tags: ["cleaning", "quality"],
    outcome: "Fix names, missing values, dates, duplicates, and obvious type problems.",
    command: "df.drop_duplicates()"
  },
  {
    id: "lab-filter",
    group: "pandas",
    title: "Filter and Sort",
    tags: ["query", "segments"],
    outcome: "Answer focused questions by filtering rows and sorting by useful metrics.",
    command: "df[df.region == 'West']"
  },
  {
    id: "lab-groupby",
    group: "pandas",
    title: "Group and Aggregate",
    tags: ["groupby", "metrics"],
    outcome: "Calculate totals, averages, counts, rates, and top categories.",
    command: "df.groupby('category').agg(...)"
  },
  {
    id: "lab-join",
    group: "pandas",
    title: "Join Two Tables",
    tags: ["joins", "sql"],
    outcome: "Merge lookup data and explain inner, left, and unmatched rows.",
    command: "orders.merge(customers)"
  },
  {
    id: "lab-charts",
    group: "pandas",
    title: "Chart the Finding",
    tags: ["charts", "story"],
    outcome: "Make simple bar, line, and scatter plots that answer specific questions.",
    command: "df.plot(kind='bar')"
  },
  {
    id: "lab-notebook",
    group: "project",
    title: "Notebook Story",
    tags: ["notebook", "writing"],
    outcome: "Structure the notebook with question, method, chart, takeaway, and caveat.",
    command: "# Finding 1"
  },
  {
    id: "lab-readme",
    group: "project",
    title: "README for Recruiters",
    tags: ["github", "portfolio"],
    outcome: "Write the project summary, data source, tools, findings, and next steps.",
    command: "## Key findings"
  },
  {
    id: "lab-interview",
    group: "project",
    title: "Explain the Project",
    tags: ["interview", "practice"],
    outcome: "Walk through the project in three minutes with clear tradeoffs and impact.",
    command: "problem -> method -> result"
  }
];

const deliverables = [
  {
    id: "deliver-data",
    title: "Clean dataset",
    text: "A CSV or notebook cell showing the original shape, cleaned shape, and rules used."
  },
  {
    id: "deliver-notebook",
    title: "Analysis notebook",
    text: "A readable notebook with markdown sections, code cells, outputs, and charts."
  },
  {
    id: "deliver-readme",
    title: "GitHub README",
    text: "A short write-up with the business question, process, findings, and limitations."
  },
  {
    id: "deliver-demo",
    title: "Three-minute walkthrough",
    text: "A practiced explanation of what was analyzed, how it was cleaned, and why it matters."
  }
];

const drills = [
  ["Python", "What is the difference between a list, tuple, dictionary, and set?"],
  ["Python", "How would you debug a script that returns the wrong total?"],
  ["Python", "When would you write a function instead of repeating code?"],
  ["Python", "How do you open a file safely and make sure it gets closed?"],
  ["pandas", "How do you find missing values and decide what to do with them?"],
  ["pandas", "Explain groupby to someone who knows Excel pivot tables."],
  ["pandas", "What is the difference between loc and iloc?"],
  ["pandas", "How would you check whether duplicate rows changed your answer?"],
  ["SQL", "What is the difference between an inner join and a left join?"],
  ["SQL", "How would you explain a WHERE clause versus a HAVING clause?"],
  ["Charts", "When would you use a line chart instead of a bar chart?"],
  ["Charts", "What makes a chart misleading even when the data is correct?"],
  ["Business", "What action should the business take from your top finding?"],
  ["Business", "Which metric would you track next and why?"],
  ["Portfolio", "What was the hardest bug in your project and how did you fix it?"],
  ["Portfolio", "What would you improve if you had one more day?"],
  ["Statistics", "How would you explain average versus median salary?"],
  ["Statistics", "What would make you distrust a correlation?"],
  ["Workflow", "How do Git commits help an analyst project?"],
  ["Workflow", "How would you make your notebook easier for someone else to rerun?"]
];

let savedProgress = [];
try {
  savedProgress = JSON.parse(localStorage.getItem(storageKey) || "[]");
} catch (error) {
  savedProgress = [];
}

const progress = new Set(savedProgress);

const timelineEl = document.querySelector("#timeline");
const labGridEl = document.querySelector("#lab-grid");
const deliverableListEl = document.querySelector("#deliverable-list");
const drillBoardEl = document.querySelector("#drill-board");
const progressValueEl = document.querySelector("#progress-value");
const progressBarEl = document.querySelector("#progress-bar");
const resetButton = document.querySelector("#reset-progress");
const tabs = [...document.querySelectorAll(".tab")];

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify([...progress]));
}

function updateProgress() {
  const total = labs.length + deliverables.length;
  const done = [...progress].filter((id) => id.startsWith("lab-") || id.startsWith("deliver-")).length;
  const percent = Math.round((done / total) * 100);
  progressValueEl.textContent = `${percent}%`;
  progressBarEl.style.width = `${percent}%`;
}

function renderTimeline() {
  timelineEl.innerHTML = timeline.map((block) => `
    <article class="timeline-item">
      <time>${block.time}</time>
      <h3>${block.title}</h3>
      <p>${block.summary}</p>
      <ul>${block.items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function makeCheckbox(id, className) {
  const checked = progress.has(id) ? "checked" : "";
  return `<input class="${className}" type="checkbox" data-progress-id="${id}" ${checked} aria-label="Mark complete">`;
}

function renderLabs(filter = "all") {
  labGridEl.innerHTML = labs.map((lab) => {
    const hidden = filter !== "all" && filter !== lab.group ? "is-hidden" : "";
    const complete = progress.has(lab.id) ? "is-complete" : "";

    return `
      <article class="lab-card ${hidden} ${complete}" data-group="${lab.group}">
        ${makeCheckbox(lab.id, "lab-check")}
        <div>
          <h3>${lab.title}</h3>
          <div class="tag-row">${lab.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
          <p>${lab.outcome}</p>
          <code>${lab.command}</code>
        </div>
      </article>
    `;
  }).join("");
}

function renderDeliverables() {
  deliverableListEl.innerHTML = deliverables.map((item) => {
    const complete = progress.has(item.id) ? "is-complete" : "";

    return `
      <article class="deliverable ${complete}">
        ${makeCheckbox(item.id, "deliverable-check")}
        <div>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>
      </article>
    `;
  }).join("");
}

function renderDrills() {
  drillBoardEl.innerHTML = drills.map(([category, prompt]) => `
    <article class="drill-card">
      <span>${category}</span>
      <p>${prompt}</p>
    </article>
  `).join("");
}

function attachProgressHandler() {
  document.addEventListener("change", (event) => {
    const target = event.target;
    const id = target.dataset ? target.dataset.progressId : null;
    if (!id) return;

    if (target.checked) {
      progress.add(id);
    } else {
      progress.delete(id);
    }

    saveProgress();
    renderLabs(document.querySelector(".tab.active").dataset.filter);
    renderDeliverables();
    updateProgress();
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
      renderLabs(tab.dataset.filter);
    });
  });
}

function attachReset() {
  resetButton.addEventListener("click", () => {
    progress.clear();
    saveProgress();
    renderLabs(document.querySelector(".tab.active").dataset.filter);
    renderDeliverables();
    updateProgress();
  });
}

renderTimeline();
renderLabs();
renderDeliverables();
renderDrills();
updateProgress();
attachTabs();
attachProgressHandler();
attachReset();
