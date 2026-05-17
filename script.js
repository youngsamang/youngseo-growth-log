const scrollButtons = document.querySelectorAll("[data-scroll-target]");
const filterButtons = document.querySelectorAll("[data-filter]");
const growthFeed = document.querySelector("#growthFeed");
const emptyState = document.querySelector("#emptyState");

let growthEntries = [];
let activeFilter = "All";

function scrollToTarget(selector) {
  const target = document.querySelector(selector);
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${value}T00:00:00`));
}

function createPill(label, className) {
  const pill = document.createElement("span");
  pill.className = className;
  pill.textContent = label;
  return pill;
}

function createMiniList(label, items) {
  const list = document.createElement("ul");
  list.className = "mini-list";

  const firstItem = document.createElement("li");
  const strong = document.createElement("strong");
  strong.textContent = `${label}: `;
  firstItem.append(strong, items.join(", "));
  list.append(firstItem);

  return list;
}

function createFeedCard(entry) {
  const card = document.createElement("article");
  card.className = "feed-card";

  const header = document.createElement("header");
  const date = document.createElement("time");
  date.dateTime = entry.date;
  date.textContent = formatDate(entry.date);
  const mood = document.createElement("span");
  mood.className = "mood";
  mood.textContent = entry.mood;
  header.append(date, mood);

  const title = document.createElement("h3");
  title.textContent = entry.title;

  const summary = document.createElement("p");
  summary.textContent = entry.summary;

  const built = createMiniList("Built", entry.built);
  const learned = createMiniList("Learned", entry.learned);

  const tagRow = document.createElement("div");
  tagRow.className = "tag-row";
  entry.tags.forEach((tag) => tagRow.append(createPill(tag, "tag")));

  const toolRow = document.createElement("div");
  toolRow.className = "tool-row";
  entry.tools.forEach((tool) => toolRow.append(createPill(tool, "tool")));

  card.append(header, title, summary, built, learned, tagRow, toolRow);

  if (entry.artifacts?.length) {
    const artifactRow = document.createElement("div");
    artifactRow.className = "artifact-row";
    entry.artifacts.forEach((artifact) => {
      const link = document.createElement("a");
      link.href = artifact.href;
      link.textContent = artifact.label;
      artifactRow.append(link);
    });
    card.append(artifactRow);
  }

  return card;
}

function renderFeed() {
  const visibleEntries = activeFilter === "All"
    ? growthEntries
    : growthEntries.filter((entry) => entry.tags.includes(activeFilter));

  growthFeed.replaceChildren();
  visibleEntries.forEach((entry) => growthFeed.append(createFeedCard(entry)));

  emptyState.hidden = visibleEntries.length > 0;
}

async function loadGrowthLog() {
  try {
    const response = await fetch("data/growth-log.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Could not load growth log: ${response.status}`);
    }

    growthEntries = await response.json();
    renderFeed();
  } catch (error) {
    growthEntries = [];
    emptyState.textContent = "No public entries loaded yet. If you opened this as a file, try the localhost preview so the JSON feed can load.";
    renderFeed();
    console.warn(error);
  }
}

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => scrollToTarget(button.dataset.scrollTarget));
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderFeed();
  });
});

loadGrowthLog();
