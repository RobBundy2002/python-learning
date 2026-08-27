const storageKey = "python-data-field-guide-progress";

const pathBlocks = [
  {
    time: "Block 1",
    title: "Mental model and setup",
    summary: "Make Python feel like a predictable tool instead of a magic language.",
    items: [
      "A program is a recipe the computer follows from top to bottom.",
      "A file contains code; the terminal runs that file; errors point to the line Python could not handle.",
      "Use print, comments, and small examples to see what each line is doing."
    ]
  },
  {
    time: "Block 2",
    title: "Python building blocks",
    summary: "Learn the pieces that every data script uses before pandas enters the picture.",
    items: [
      "Values have types: text, numbers, booleans, missing values, lists, and dictionaries.",
      "Conditionals make decisions; loops repeat work; functions name reusable logic.",
      "Reading errors is part of programming, not a sign that the code is ruined."
    ]
  },
  {
    time: "Block 3",
    title: "Data analysis workflow",
    summary: "Turn rows into answers through inspection, cleaning, metrics, grouping, and charts.",
    items: [
      "Load a dataset, inspect the shape, and check whether the columns mean what you think.",
      "Clean data before calculating metrics so the answer is not quietly wrong.",
      "Explain every chart with a finding, a caveat, and a useful next question."
    ]
  }
];

const concepts = [
  {
    id: "setup-terminal",
    group: "setup",
    title: "Files, terminal, and running Python",
    short: "Python code lives in files. The terminal is how you tell your computer to run those files.",
    why: "A data analyst has to rerun work. If he understands where files live and how commands run, notebooks and scripts become much less intimidating.",
    explanation: [
      "A folder is the workspace. A Python file usually ends in .py. A notebook usually ends in .ipynb.",
      "The terminal runs commands from a current folder. If the terminal is in the wrong folder, Python may not find the file or dataset.",
      "The command python3 script.py means: use Python 3 to execute the file named script.py."
    ],
    steps: [
      "Create one folder for the weekend.",
      "Put code files and data files in predictable subfolders.",
      "Run the smallest possible file first, then add more code."
    ],
    example: "print(\"Python is running\")\n\nname = \"Jordan\"\nprint(\"Analyst:\", name)",
    mistakes: [
      "Running a command from the wrong folder.",
      "Naming a file python.py or pandas.py, which can confuse imports.",
      "Changing many lines before checking whether the first line runs."
    ],
    check: "Can he explain the difference between a folder, a file, a command, and program output?"
  },
  {
    id: "values-variables",
    group: "python",
    title: "Values and variables",
    short: "A value is a piece of data. A variable is a name that points to a value.",
    why: "Every analysis is built from named pieces: file paths, column names, totals, filters, and final metrics.",
    explanation: [
      "A string is text, like \"East\" or \"complete\". An integer is a whole number. A float is a decimal number.",
      "The equals sign assigns a value to a name. It does not mean the same thing as equality in math.",
      "Good variable names explain intent: revenue is clearer than x."
    ],
    steps: [
      "Name the input value.",
      "Transform it into another value.",
      "Print the result so the learner can see what changed."
    ],
    example: "price = 24.50\nquantity = 3\nrevenue = price * quantity\n\nprint(revenue)",
    mistakes: [
      "Putting quotes around numbers that need math.",
      "Using vague names like data, thing, or final.",
      "Forgetting that variable names are case-sensitive."
    ],
    check: "Can he point to the value, the variable name, and the assignment in price = 24.50?"
  },
  {
    id: "types",
    group: "python",
    title: "Core data types",
    short: "A type tells Python what kind of thing a value is and what operations make sense.",
    why: "Most beginner data bugs are type bugs: a number is actually text, a date is not parsed, or a missing value is treated like real data.",
    explanation: [
      "Strings hold text. Integers and floats hold numbers. Booleans hold True or False.",
      "None means no value. It is different from zero, empty text, or False.",
      "Use type(value) when you are unsure what Python thinks a value is."
    ],
    steps: [
      "Inspect the type before doing math.",
      "Convert text to numbers only when the text is clean enough.",
      "Treat missing values as a data-quality question, not just a coding issue."
    ],
    example: "salary_text = \"72000\"\nsalary = int(salary_text)\n\nprint(type(salary_text))\nprint(type(salary))",
    mistakes: [
      "Trying to add a string number to a real number.",
      "Assuming blank text means zero.",
      "Forgetting that True and False must be capitalized."
    ],
    check: "Can he explain why \"10\" + \"5\" gives text behavior instead of normal addition?"
  },
  {
    id: "lists",
    group: "python",
    title: "Lists",
    short: "A list stores multiple values in order.",
    why: "Columns, rows, filenames, and repeated results often start as lists before they become a table.",
    explanation: [
      "Lists use square brackets. Items stay in order and can be accessed by position.",
      "Python positions start at zero. The first item is items[0], not items[1].",
      "Lists can grow as your program discovers or calculates more values."
    ],
    steps: [
      "Create a list with a few values.",
      "Access one item by index.",
      "Loop through the list when you need to do the same thing to every item."
    ],
    example: "salaries = [68000, 72000, 74000]\n\nprint(salaries[0])\nprint(sum(salaries) / len(salaries))",
    mistakes: [
      "Using index 1 when he means the first item.",
      "Mixing unrelated types in the same list.",
      "Editing a list while looping through it without a reason."
    ],
    check: "Can he explain what salaries[0] returns and why?"
  },
  {
    id: "dictionaries",
    group: "python",
    title: "Dictionaries",
    short: "A dictionary stores labeled values as key-value pairs.",
    why: "A row of data is naturally dictionary-shaped: column name to cell value.",
    explanation: [
      "Dictionaries use curly braces. Each key points to a value.",
      "Keys should be stable labels like \"region\", \"status\", or \"revenue\".",
      "Use dictionary access when the label matters more than the order."
    ],
    steps: [
      "Create one dictionary that represents one row.",
      "Read a value using its key.",
      "Use dictionaries for records and lookup tables."
    ],
    example: "order = {\n    \"region\": \"East\",\n    \"price\": 24.50,\n    \"quantity\": 3\n}\n\nprint(order[\"region\"])\nprint(order[\"price\"] * order[\"quantity\"])",
    mistakes: [
      "Misspelling a key and getting a KeyError.",
      "Using a list when labels would make the code clearer.",
      "Assuming dictionaries are good for duplicate keys; each key appears once."
    ],
    check: "Can he describe how a spreadsheet row maps to a Python dictionary?"
  },
  {
    id: "comparisons-conditionals",
    group: "flow",
    title: "Comparisons and conditionals",
    short: "Comparisons ask a true-or-false question. Conditionals choose what code runs next.",
    why: "Analysts constantly encode rules: high-value customer, late order, missing salary, active subscription, qualified lead.",
    explanation: [
      "Comparison operators include ==, !=, >, >=, <, and <=.",
      "Use if for the first rule, elif for additional rules, and else for the fallback.",
      "Boolean logic uses and, or, and not to combine questions."
    ],
    steps: [
      "Write the rule in plain English.",
      "Turn each part into a true-or-false comparison.",
      "Test one example that should pass and one that should fail."
    ],
    example: "revenue = 1250\norders = 12\n\nif revenue >= 1000 and orders >= 10:\n    segment = \"priority\"\nelse:\n    segment = \"standard\"\n\nprint(segment)",
    mistakes: [
      "Using = instead of == for comparison.",
      "Making overlapping rules where the order changes the result.",
      "Forgetting that strings must match exactly unless you clean them first."
    ],
    check: "Can he explain why and is stricter than or in a business rule?"
  },
  {
    id: "loops",
    group: "flow",
    title: "Loops",
    short: "A loop repeats the same logic for every item in a collection.",
    why: "Data work means doing the same operation to many rows. Loops are the mental model behind filtering, cleaning, and aggregation.",
    explanation: [
      "A for loop takes one item at a time from a list or other collection.",
      "The loop variable is a temporary name for the current item.",
      "An accumulator is a variable that collects a result, like a count or total."
    ],
    steps: [
      "Start with three values so the loop is easy to trace.",
      "Print inside the loop once to see each item.",
      "Move from printing each item to calculating a total, count, or new list."
    ],
    example: "revenues = [120, 85, 310]\ntotal = 0\n\nfor revenue in revenues:\n    total = total + revenue\n\nprint(total)",
    mistakes: [
      "Forgetting to initialize the accumulator before the loop.",
      "Indenting code incorrectly so it runs inside or outside the loop by accident.",
      "Using a loop when a built-in like sum is clearer after the concept is understood."
    ],
    check: "Can he trace total after each pass through the loop?"
  },
  {
    id: "functions",
    group: "flow",
    title: "Functions",
    short: "A function gives a name to reusable logic.",
    why: "Functions make analysis easier to check because one idea lives in one place with a clear name.",
    explanation: [
      "A function can take inputs called parameters.",
      "A function can return an output to be used later.",
      "A good function does one understandable job."
    ],
    steps: [
      "Find repeated logic.",
      "Give it a name that says what it calculates.",
      "Test it with normal, edge, and weird inputs."
    ],
    example: "def conversion_rate(applications, interviews):\n    if applications == 0:\n        return 0\n    return interviews / applications\n\nprint(conversion_rate(120, 18))",
    mistakes: [
      "Printing inside a function when returning a value would be more useful.",
      "Making one giant function that does loading, cleaning, charting, and writing.",
      "Ignoring edge cases like dividing by zero."
    ],
    check: "Can he explain the difference between print and return?"
  },
  {
    id: "errors-debugging",
    group: "setup",
    title: "Errors and debugging",
    short: "An error is Python telling you where it got confused.",
    why: "Beginners lose time because they read errors emotionally instead of mechanically.",
    explanation: [
      "The last line of an error usually names the error type and message.",
      "The traceback shows the path Python took before failing.",
      "Debugging means reducing the problem until the broken assumption is visible."
    ],
    steps: [
      "Read the last line first.",
      "Find the file and line number.",
      "Print the value and type of the variable involved."
    ],
    example: "value = \"72,000\"\nprint(value)\nprint(type(value))\n\n# int(value) would fail until the comma is cleaned.",
    mistakes: [
      "Changing random code without understanding the error.",
      "Only looking at the first line of a traceback.",
      "Assuming the computer is wrong before checking the input value."
    ],
    check: "Can he find the error type, message, and line number in a traceback?"
  },
  {
    id: "files-csv",
    group: "data",
    title: "Files and CSVs",
    short: "A CSV is a plain-text table where commas separate columns.",
    why: "Many analyst tasks start with exported CSV files from spreadsheets, databases, CRMs, or business tools.",
    explanation: [
      "CSV stands for comma-separated values. The first row often contains headers.",
      "Raw files are just text until Python parses them into rows and columns.",
      "File paths matter. A script can only read a file if the path points to the right place."
    ],
    steps: [
      "Open the file and inspect the first few rows.",
      "Check headers before assuming column names.",
      "Count rows and look for blanks, weird separators, and unexpected text."
    ],
    example: "import csv\n\nwith open(\"sales.csv\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n    rows = list(reader)\n\nprint(len(rows))\nprint(rows[0])",
    mistakes: [
      "Assuming every CSV uses commas cleanly.",
      "Ignoring the difference between text \"100\" and number 100.",
      "Forgetting newline=\"\" when using Python's csv module."
    ],
    check: "Can he explain what a header row is and why DictReader uses it?"
  },
  {
    id: "rows-columns",
    group: "data",
    title: "Rows, columns, and observations",
    short: "A row is one observation. A column is one attribute recorded for every observation.",
    why: "If the learner cannot identify what one row represents, every metric is shaky.",
    explanation: [
      "One row might mean one order, one customer, one job application, one support ticket, or one day.",
      "Columns describe each row: date, source, status, price, quantity, salary, or region.",
      "The same column name can mean different things in different datasets, so definitions matter."
    ],
    steps: [
      "Ask what one row represents.",
      "List the columns and define each one in plain English.",
      "Identify which columns are categories, numbers, dates, and identifiers."
    ],
    example: "order = {\n    \"order_id\": 1001,\n    \"region\": \"East\",\n    \"status\": \"Shipped\",\n    \"price\": 24.50\n}",
    mistakes: [
      "Counting rows before knowing what a row means.",
      "Treating an ID number like a numeric measurement.",
      "Mixing row-level data with already summarized data."
    ],
    check: "Can he say what one row represents before writing code?"
  },
  {
    id: "pandas-dataframes",
    group: "pandas",
    title: "pandas and DataFrames",
    short: "pandas is a Python library for tabular data. A DataFrame is its table object.",
    why: "Most entry-level Python analyst work uses pandas to inspect, clean, summarize, and export tables.",
    explanation: [
      "A DataFrame has rows and columns, similar to a spreadsheet or SQL result.",
      "pandas gives you methods like head, info, describe, value_counts, and groupby.",
      "The goal is not to memorize every method. The goal is to know what question each method answers."
    ],
    steps: [
      "Load the data.",
      "Inspect shape, columns, types, and missing values.",
      "Only then calculate metrics or make charts."
    ],
    example: "import pandas as pd\n\ndf = pd.read_csv(\"sales.csv\")\nprint(df.head())\nprint(df.shape)\nprint(df.info())",
    mistakes: [
      "Jumping straight to charts before inspecting the data.",
      "Confusing a DataFrame with a plain Python list.",
      "Ignoring dtype output from info."
    ],
    check: "Can he explain what df.head(), df.shape, and df.info() each tell him?"
  },
  {
    id: "select-filter",
    group: "pandas",
    title: "Selecting and filtering",
    short: "Selecting chooses columns. Filtering chooses rows.",
    why: "Almost every business question starts by narrowing data to the relevant columns and rows.",
    explanation: [
      "Use df[\"column\"] to select one column.",
      "Use a boolean condition to keep rows that match a rule.",
      "Use loc when you want to filter rows and choose columns clearly in one expression."
    ],
    steps: [
      "Choose the columns needed for the question.",
      "Write the row condition in plain English.",
      "Check the filtered row count before trusting the result."
    ],
    example: "high_value = df.loc[df[\"revenue\"] >= 1000, [\"customer\", \"region\", \"revenue\"]]\nprint(high_value.head())\nprint(len(high_value))",
    mistakes: [
      "Filtering on the wrong column because names look similar.",
      "Forgetting parentheses when combining multiple conditions.",
      "Not checking whether the filter returned zero rows."
    ],
    check: "Can he explain the difference between selecting columns and filtering rows?"
  },
  {
    id: "cleaning",
    group: "pandas",
    title: "Cleaning data",
    short: "Cleaning data means making messy inputs consistent enough to analyze honestly.",
    why: "Clean code over dirty data still produces unreliable answers.",
    explanation: [
      "Common issues include missing values, duplicate rows, inconsistent categories, bad dates, and numbers stored as text.",
      "Cleaning should be documented because each choice can change the metric.",
      "Never delete data just because it is inconvenient. Decide based on the question."
    ],
    steps: [
      "Standardize column names.",
      "Check missing values and duplicates.",
      "Convert dates and numbers intentionally."
    ],
    example: "df.columns = df.columns.str.lower().str.replace(\" \", \"_\")\ndf = df.drop_duplicates()\ndf[\"order_date\"] = pd.to_datetime(df[\"order_date\"], errors=\"coerce\")\ndf[\"price\"] = pd.to_numeric(df[\"price\"], errors=\"coerce\")",
    mistakes: [
      "Dropping rows without saying why.",
      "Filling missing numeric values with zero when zero has a business meaning.",
      "Cleaning categories after grouping instead of before."
    ],
    check: "Can he explain one cleaning choice and how it could change the final result?"
  },
  {
    id: "missing-values",
    group: "pandas",
    title: "Missing values",
    short: "A missing value means the dataset does not contain a usable value for that cell.",
    why: "Missing data affects totals, averages, rates, filters, and charts.",
    explanation: [
      "Missing does not automatically mean zero. It usually means unknown, not recorded, not applicable, or lost.",
      "Use isna to find missing values and sum to count them by column.",
      "Common choices are drop, fill, flag, or leave missing depending on the question."
    ],
    steps: [
      "Count missing values by column.",
      "Ask what missing means in the business process.",
      "Choose a treatment and state the tradeoff."
    ],
    example: "missing = df.isna().sum().sort_values(ascending=False)\nprint(missing)\n\ndf[\"has_missing_salary\"] = df[\"salary\"].isna()",
    mistakes: [
      "Replacing every missing value with zero.",
      "Dropping rows before checking how many you lose.",
      "Averaging a column without knowing how pandas handles missing values."
    ],
    check: "Can he explain why missing salary is not the same thing as salary of zero?"
  },
  {
    id: "grouping-aggregation",
    group: "pandas",
    title: "Grouping and aggregation",
    short: "Grouping splits rows into categories. Aggregation calculates one result per group.",
    why: "Business users usually need comparisons: revenue by region, applications by source, churn by plan, tickets by priority.",
    explanation: [
      "groupby chooses the category column.",
      "Aggregation chooses the metric calculation: count, sum, mean, min, max, or a custom function.",
      "Sorting the grouped result helps reveal what matters most."
    ],
    steps: [
      "Pick the grouping column.",
      "Pick the metric and aggregation rule.",
      "Sort and read the largest or smallest groups."
    ],
    example: "summary = (\n    df.groupby(\"region\")\n      .agg(orders=(\"order_id\", \"count\"), revenue=(\"revenue\", \"sum\"))\n      .sort_values(\"revenue\", ascending=False)\n)\nprint(summary)",
    mistakes: [
      "Counting a column that contains missing values when row count is intended.",
      "Using average when total would answer the question better.",
      "Comparing groups with very different sample sizes without mentioning it."
    ],
    check: "Can he say what groupby, agg, and sort_values each contribute?"
  },
  {
    id: "joins",
    group: "pandas",
    title: "Joining tables",
    short: "A join combines tables using a shared key.",
    why: "Analyst work often requires combining orders with customers, applications with recruiters, or tickets with accounts.",
    explanation: [
      "The shared key should identify the same thing in both tables, like customer_id.",
      "A left join keeps every row from the left table and adds matching data from the right table.",
      "An inner join keeps only rows that match in both tables."
    ],
    steps: [
      "Identify the key column in both tables.",
      "Check whether keys are unique where they should be unique.",
      "Count rows before and after the merge."
    ],
    example: "merged = orders.merge(customers, on=\"customer_id\", how=\"left\")\nprint(len(orders), len(merged))\nprint(merged[\"customer_name\"].isna().sum())",
    mistakes: [
      "Joining on names instead of stable IDs.",
      "Not checking whether the merge duplicated rows.",
      "Using inner join and accidentally dropping unmatched records."
    ],
    check: "Can he explain which rows a left join keeps?"
  },
  {
    id: "charts",
    group: "data",
    title: "Charts and communication",
    short: "A chart is a visual answer to a specific question.",
    why: "A chart without a question is decoration. An analyst chart should make comparison easier.",
    explanation: [
      "Use bar charts for comparing categories.",
      "Use line charts for trends over time.",
      "Use scatter plots for relationships between two numeric variables."
    ],
    steps: [
      "Write the question the chart answers.",
      "Choose the chart type that makes comparison easiest.",
      "Add a title and labels that describe the metric."
    ],
    example: "ax = summary[\"revenue\"].head(8).plot(kind=\"bar\", title=\"Revenue by region\")\nax.set_xlabel(\"Region\")\nax.set_ylabel(\"Revenue\")",
    mistakes: [
      "Choosing a pie chart when there are too many categories.",
      "Forgetting axis labels.",
      "Showing a chart without saying the takeaway."
    ],
    check: "Can he explain what question a chart answers before making it?"
  },
  {
    id: "business-takeaways",
    group: "data",
    title: "Business takeaways",
    short: "A takeaway connects the number to a decision.",
    why: "Getting an analyst job is not only about code. It is about using code to support judgment.",
    explanation: [
      "A finding says what happened in the data.",
      "A caveat says what could limit the finding.",
      "A recommendation says what someone should investigate, change, or measure next."
    ],
    steps: [
      "State the metric and comparison.",
      "Explain the likely business meaning.",
      "Recommend a next action or question."
    ],
    example: "finding = \"The West region produced 38% of revenue but only 21% of orders.\"\ncaveat = \"This may reflect larger order sizes, not more customers.\"\nnext_step = \"Compare average order value by region before changing sales strategy.\"",
    mistakes: [
      "Reporting numbers with no interpretation.",
      "Overclaiming causation from a simple comparison.",
      "Ignoring data quality caveats."
    ],
    check: "Can he turn a grouped table into one finding, one caveat, and one next step?"
  }
];

const reviewQuestions = [
  ["Python", "What is the difference between a value and a variable?"],
  ["Python", "Why does type matter before doing math on a column?"],
  ["Python", "When would you use a list instead of a dictionary?"],
  ["Python", "How does a for loop process a list one item at a time?"],
  ["Python", "What is an accumulator in a loop?"],
  ["Python", "What is the difference between print and return?"],
  ["Python", "What should you read first in an error message?"],
  ["Data", "What does one row represent in a dataset?"],
  ["Data", "Why can a missing value be different from zero?"],
  ["Data", "What is a metric definition?"],
  ["pandas", "What does df.head() show?"],
  ["pandas", "What does df.info() reveal that df.head() does not?"],
  ["pandas", "What is the difference between selecting columns and filtering rows?"],
  ["pandas", "Why should you count rows before and after a merge?"],
  ["pandas", "What does groupby do before aggregation happens?"],
  ["Charts", "When is a bar chart the right choice?"],
  ["Charts", "Why should every chart have a takeaway?"],
  ["Business", "What is the difference between a finding and a recommendation?"],
  ["Business", "What is one caveat you would mention before trusting a result?"],
  ["Workflow", "How would you explain your analysis so someone else can rerun it?"]
];

let savedProgress = [];
try {
  savedProgress = JSON.parse(localStorage.getItem(storageKey) || "[]");
} catch (error) {
  savedProgress = [];
}

const progress = new Set(savedProgress);

const pathListEl = document.querySelector("#path-list");
const conceptListEl = document.querySelector("#concept-list");
const reviewBoardEl = document.querySelector("#review-board");
const progressValueEl = document.querySelector("#progress-value");
const progressBarEl = document.querySelector("#progress-bar");
const resetButton = document.querySelector("#reset-progress");
const tabs = [...document.querySelectorAll(".tab")];

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify([...progress]));
}

function updateProgress() {
  const done = concepts.filter((concept) => progress.has(concept.id)).length;
  const percent = Math.round((done / concepts.length) * 100);
  progressValueEl.textContent = `${percent}%`;
  progressBarEl.style.width = `${percent}%`;
}

function renderPath() {
  pathListEl.innerHTML = pathBlocks.map((block) => `
    <article class="timeline-item">
      <time>${block.time}</time>
      <h3>${block.title}</h3>
      <p>${block.summary}</p>
      <ul>${block.items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderConcepts(filter = "all") {
  conceptListEl.innerHTML = concepts.map((concept, index) => {
    const hidden = filter !== "all" && filter !== concept.group ? "is-hidden" : "";
    const complete = progress.has(concept.id) ? "is-complete" : "";

    return `
      <article class="concept-card ${hidden} ${complete}" data-group="${concept.group}">
        <header class="concept-header">
          <div>
            <span class="concept-number">${String(index + 1).padStart(2, "0")}</span>
            <h3>${concept.title}</h3>
            <p>${concept.short}</p>
          </div>
          <label class="understood-control">
            <input type="checkbox" data-progress-id="${concept.id}" ${progress.has(concept.id) ? "checked" : ""}>
            <span>Understood</span>
          </label>
        </header>

        <div class="concept-body">
          <section>
            <h4>Why It Matters</h4>
            <p>${concept.why}</p>
          </section>
          <section>
            <h4>Explanation</h4>
            <ul>${concept.explanation.map((item) => `<li>${item}</li>`).join("")}</ul>
          </section>
          <section>
            <h4>How To Teach It</h4>
            <ol>${concept.steps.map((item) => `<li>${item}</li>`).join("")}</ol>
          </section>
          <section>
            <h4>Common Mistakes</h4>
            <ul>${concept.mistakes.map((item) => `<li>${item}</li>`).join("")}</ul>
          </section>
        </div>

        <div class="code-panel">
          <div>
            <h4>Example</h4>
            <pre><code>${escapeHtml(concept.example)}</code></pre>
          </div>
          <div class="check-card">
            <h4>Check For Understanding</h4>
            <p>${concept.check}</p>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderReview() {
  reviewBoardEl.innerHTML = reviewQuestions.map(([category, prompt]) => `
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
    renderConcepts(document.querySelector(".tab.active").dataset.filter);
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
      renderConcepts(tab.dataset.filter);
    });
  });
}

function attachReset() {
  resetButton.addEventListener("click", () => {
    progress.clear();
    saveProgress();
    renderConcepts(document.querySelector(".tab.active").dataset.filter);
    updateProgress();
  });
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

renderPath();
renderConcepts();
renderReview();
updateProgress();
attachTabs();
attachProgressHandler();
attachReset();
