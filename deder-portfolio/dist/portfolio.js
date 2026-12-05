const projects = [
  {
    name: "JuchuAgent / LabPartnerAI", category: "professional", field: "Document automation", role: "Team Lead",
    summary: "An order-processing platform that reads incoming PDF orders and brings their data into internal workflows.",
    contribution: "I designed the OCR pipeline and used scikit-learn to classify document layouts. I built backend order-processing logic and integrated AWS services for storage, document processing, and deployment. I also guided technical design, reviewed code, and mentored engineers.",
    tools: ["Python", "FastAPI", "AWS Bedrock", "Celery", "PostgreSQL", "Elasticsearch", "scikit-learn"]
  },
  {
    name: "SCM-BIO", category: "professional", field: "Supply chain", role: "Team Lead",
    summary: "Order and shipping software connecting dealers and manufacturers of bio-research products.",
    contribution: "I developed backend features and APIs in Laravel and Python, using PostgreSQL for storage and Elasticsearch for search. I implemented an automated deployment pipeline and helped engineers resolve issues through design discussions and code reviews.",
    tools: ["Laravel", "PHP", "Python", "Flask", "PostgreSQL", "Elasticsearch", "AWS S3"]
  },
  {
    name: "LDB", category: "professional", field: "Research data", role: "Full-stack Engineer",
    summary: "A searchable research database spanning 11,000+ institutions, 70,000 laboratories, and 150,000 researchers.",
    contribution: "I maintained and extended the database application and refactored its code to improve data search, processing, and maintainability.",
    tools: ["PHP", "PostgreSQL", "JavaScript", "jQuery", "Bootstrap"]
  },
  {
    name: "MorphoMeaningRetrieval", category: "personal", field: "Language tools", role: "Personal project",
    summary: "A Japanese text analysis API that returns meaningful words, English definitions, and hiragana readings.",
    contribution: "I used Sudachi to tokenize Japanese text and the Jisho Dictionary API to look up each word. I added registration and login, with JWT authentication for the text-analysis endpoints.",
    tools: ["Python", "Flask", "SudachiPy", "Jisho API", "JWT"],
    repo: "https://github.com/deder26/MorphoMeaningRetrieval"
  },
  {
    name: "Work Tracker", category: "personal", field: "Work management", role: "Personal project",
    summary: "A web application for tracking work hours, managing reports, and reviewing employee activity.",
    contribution: "I built the interface with Vue.js, organized navigation with Vue Router, and used Pinia to manage application state across views.",
    tools: ["Vue.js", "Pinia", "Vue Router", "Bootstrap"],
    repo: "https://github.com/deder26/worktracker"
  }
];

const grid = document.getElementById("projects");
const detail = document.getElementById("detail");
const detailContent = document.getElementById("detail-content");

function element(type, className, value) {
  const node = document.createElement(type);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}
function artwork(index) {
  const canvas = element("canvas", "project-image");
  canvas.setAttribute("aria-hidden", "true");
  projectArt(canvas, index);
  return canvas;
}

function showProject(project, index) {
  const body = element("div", "detail-body");
  const heading = element("h2", "", project.name);
  heading.id = "detail-title";
  const context = project.category === "professional" ? "SAGBRAIN · " + project.role : project.role;
  body.append(element("div", "project-type", context), heading, element("p", "", project.summary),
    element("h3", "", "My contribution"), element("p", "", project.contribution), element("h3", "", "Technology"));
  const tags = element("div", "tags");
  project.tools.forEach(tool => tags.append(element("span", "tag", tool)));
  body.append(tags);
  if (project.repo) {
    const link = element("a", "button primary", "View on GitHub");
    link.href = project.repo;
    body.append(link);
  }
  detailContent.replaceChildren(artwork(index), body);
  detail.showModal();
  detail.scrollTop = 0;
}
for (const [index, project] of projects.entries()) {
  const card = element("article", "project-card");
  card.dataset.category = project.category;
  const body = element("div", "project-content");
  const action = element("div", "card-action");
  const open = element("button", "project-open", "Project details");
  open.type = "button";
  open.setAttribute("aria-label", "Project details for " + project.name);
  open.addEventListener("click", () => showProject(project, index));
  action.append(open);
  body.append(element("div", "project-type", project.field), element("h3", "", project.name), element("p", "", project.summary), action);
  card.append(artwork(index), body);
  grid.append(card);
}
const filters = document.querySelectorAll("[data-filter]");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(other => other.setAttribute("aria-pressed", String(other === button)));
  const kind = button.dataset.filter;
  for (const card of grid.children) card.hidden = kind !== "all" && card.dataset.category !== kind;
  const count = grid.querySelectorAll("article:not([hidden])").length;
  document.getElementById("filter-status").textContent = count + " projects shown.";
}));
detail.querySelector(".close").addEventListener("click", () => detail.close());
detail.addEventListener("click", event => {
  if (event.target !== detail) return;
  const rect = detail.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) detail.close();
});
