const profile = {
  name: "Your Name",
  initials: "YN",
  title: "Ph.D. Student / Researcher in Your Field",
  affiliation: "Department / Lab / University",
  location: "City, Country",
  email: "your.email@example.com",
  avatar: "assets/profile-placeholder.svg",
  links: [
    { label: "Email", href: "mailto:your.email@example.com", primary: true },
    { label: "Google Scholar", href: "https://scholar.google.com/" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "ORCID", href: "https://orcid.org/" },
    { label: "CV", href: "assets/cv-placeholder.pdf" }
  ]
};

const news = [
  {
    date: "2026.05",
    title: "New homepage launched",
    text: "This academic homepage is ready for GitHub Pages deployment."
  },
  {
    date: "2026.03",
    title: "Paper accepted",
    text: "One paper was accepted by a top-tier conference. Replace this item with your latest update."
  },
  {
    date: "2025.12",
    title: "Research visit",
    text: "Started a research collaboration on trustworthy multimodal learning."
  }
];

const interests = [
  {
    title: "Trustworthy AI",
    text: "Robust evaluation, uncertainty estimation, alignment, and reliable deployment."
  },
  {
    title: "Multimodal Learning",
    text: "Vision-language reasoning, representation learning, and cross-modal retrieval."
  },
  {
    title: "Efficient Systems",
    text: "Scalable training, model compression, and practical open-source tools."
  },
  {
    title: "Scientific Discovery",
    text: "AI methods for data-driven discovery in science and engineering."
  }
];

const publications = [
  {
    id: "conf-1",
    type: "conference",
    year: "2026",
    venue: "NeurIPS 2026",
    title: "Adaptive Evaluation for Reliable Multimodal Foundation Models",
    authors: "Your Name, Collaborator A, Collaborator B",
    summary:
      "We propose an adaptive benchmark protocol that identifies model weaknesses under realistic distribution shifts while keeping evaluation cost manageable.",
    tags: ["Multimodal", "Evaluation", "Trustworthy AI"],
    links: {
      PDF: "assets/papers/paper-placeholder.pdf",
      Project: "https://example.com/project",
      Code: "https://github.com/yourname/project"
    }
  },
  {
    id: "conf-2",
    type: "conference",
    year: "2025",
    venue: "ICML 2025",
    title: "Data-Centric Training Signals for Efficient Model Adaptation",
    authors: "Your Name, Collaborator C",
    summary:
      "This work studies how data quality signals can guide lightweight adaptation of large models in low-resource settings.",
    tags: ["Efficient AI", "Data-Centric ML"],
    links: {
      PDF: "assets/papers/paper-placeholder.pdf",
      Code: "https://github.com/yourname/adaptation"
    }
  },
  {
    id: "journal-1",
    type: "journal",
    year: "2026",
    venue: "IEEE TPAMI",
    title: "A Survey of Robust Evaluation for Vision-Language Systems",
    authors: "Your Name, Collaborator D, Collaborator E",
    summary:
      "A structured review of benchmark design, failure modes, and evaluation methodology for modern vision-language systems.",
    tags: ["Survey", "Vision-Language", "Robustness"],
    links: {
      PDF: "assets/papers/paper-placeholder.pdf",
      Homepage: "https://example.com/journal-paper"
    }
  },
  {
    id: "journal-2",
    type: "journal",
    year: "2024",
    venue: "ACM Computing Surveys",
    title: "Open Infrastructure for Reproducible Machine Learning Research",
    authors: "Your Name, Collaborator F",
    summary:
      "We discuss practical infrastructure patterns that improve reproducibility, artifact sharing, and long-term maintainability in ML research.",
    tags: ["Reproducibility", "Open Source"],
    links: {
      Homepage: "https://example.com/reproducibility"
    }
  }
];

const education = [
  {
    date: "2024 - Present",
    title: "Ph.D. in Computer Science",
    text: "University Name, Advisor: Prof. Advisor Name"
  },
  {
    date: "2021 - 2024",
    title: "M.S. in Computer Science",
    text: "University Name, Thesis: Your thesis title"
  },
  {
    date: "2017 - 2021",
    title: "B.Eng. in Software Engineering",
    text: "University Name"
  }
];

const awards = [
  {
    year: "2026",
    title: "Outstanding Graduate Student Award",
    text: "Awarded by University Name."
  },
  {
    year: "2025",
    title: "Best Paper Nomination",
    text: "Conference or workshop name."
  },
  {
    year: "2024",
    title: "National Scholarship",
    text: "Recognized for academic excellence and research potential."
  }
];

const service = [
  "Reviewer: NeurIPS, ICML, ICLR, CVPR",
  "Program Committee Member: Workshop Name 2026",
  "Organizer: Reading Group on Trustworthy AI"
];

const teaching = [
  "Teaching Assistant: Machine Learning, Spring 2026",
  "Teaching Assistant: Data Structures, Fall 2025",
  "Guest Lecture: Reliable Evaluation for Foundation Models"
];

const resources = [
  { label: "Lab Website", href: "https://example.com/lab" },
  { label: "Research Group", href: "https://example.com/group" },
  { label: "Dataset / Benchmark", href: "https://example.com/dataset" }
];

const state = {
  activeFilter: "all"
};

const selectors = {
  brandMark: ".brand-mark",
  brandText: ".brand-text",
  heroName: ".hero-copy h1",
  heroSubtitle: ".subtitle",
  profileImage: ".photo-frame img",
  profileName: ".profile-meta h2",
  profileInfo: ".profile-meta",
  heroActions: "#hero-actions",
  contactGrid: "#contact-grid",
  footerContactActions: "#footer-contact-actions",
  newsList: "#news-list",
  interestGrid: "#interest-grid",
  conferencePublications: "#conference-publications",
  journalPublications: "#journal-publications",
  educationList: "#education-list",
  awardGrid: "#award-grid",
  serviceList: "#service-list",
  teachingList: "#teaching-list",
  resourceList: "#resource-list"
};

const createElement = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
};

const createLink = ({ label, href, primary }) => {
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.textContent = label;
  if (primary) anchor.classList.add("primary");
  if (!href.startsWith("mailto:") && !href.startsWith("#")) {
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
  }
  return anchor;
};

function renderProfile() {
  document.title = `${profile.name} | Academic Homepage`;
  document.querySelector(selectors.brandMark).textContent = profile.initials;
  document.querySelector(selectors.brandText).textContent = profile.name;
  document.querySelector(selectors.heroName).textContent = profile.name;
  document.querySelector(selectors.heroSubtitle).textContent = profile.title;
  document.querySelector(selectors.profileImage).src = profile.avatar;
  document.querySelector(selectors.profileImage).alt = `${profile.name} profile photo`;
  document.querySelector(selectors.profileName).textContent = profile.name;

  const profileInfo = document.querySelector(selectors.profileInfo);
  profileInfo.querySelectorAll("p").forEach((node) => node.remove());
  [profile.affiliation, profile.location].forEach((item) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = item;
    profileInfo.append(paragraph);
  });

  const heroActions = document.querySelector(selectors.heroActions);
  const footerActions = document.querySelector(selectors.footerContactActions);
  const contactGrid = document.querySelector(selectors.contactGrid);
  heroActions.replaceChildren();
  footerActions.replaceChildren();
  contactGrid.replaceChildren();

  profile.links.slice(0, 3).forEach((link) => heroActions.append(createLink(link)));
  profile.links.forEach((link) => contactGrid.append(createLink(link)));
  profile.links.slice(0, 4).forEach((link) => footerActions.append(createLink(link)));
}

function renderTimeline(targetSelector, items) {
  const container = document.querySelector(targetSelector);
  container.replaceChildren();

  items.forEach((item) => {
    const card = createElement("article", "timeline-item");
    const date = createElement("div", "timeline-date", item.date);
    const content = document.createElement("div");
    content.append(createElement("h3", "", item.title), createElement("p", "", item.text));
    card.append(date, content);
    container.append(card);
  });
}

function renderInterests() {
  const container = document.querySelector(selectors.interestGrid);
  container.replaceChildren();

  interests.forEach((item) => {
    const card = createElement("article", "interest-card");
    card.append(createElement("h3", "", item.title), createElement("p", "", item.text));
    container.append(card);
  });
}

function renderAwards() {
  const container = document.querySelector(selectors.awardGrid);
  container.replaceChildren();

  awards.forEach((item) => {
    const card = createElement("article", "award-card");
    card.append(
      createElement("span", "award-year", item.year),
      createElement("h3", "", item.title),
      createElement("p", "", item.text)
    );
    container.append(card);
  });
}

function renderCompactList(targetSelector, items) {
  const container = document.querySelector(targetSelector);
  container.replaceChildren();

  items.forEach((item) => {
    const listItem = document.createElement("li");
    if (typeof item === "string") {
      listItem.textContent = item;
    } else {
      listItem.append(createLink(item));
    }
    container.append(listItem);
  });
}

function renderPublications() {
  const conferenceContainer = document.querySelector(selectors.conferencePublications);
  const journalContainer = document.querySelector(selectors.journalPublications);
  conferenceContainer.replaceChildren();
  journalContainer.replaceChildren();

  publications.forEach((publication) => {
    const shouldShow = state.activeFilter === "all" || state.activeFilter === publication.type;
    const card = createPublicationCard(publication);
    card.hidden = !shouldShow;

    if (publication.type === "conference") {
      conferenceContainer.append(card);
    } else {
      journalContainer.append(card);
    }
  });
}

function createPublicationCard(publication) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "publication-card";
  card.dataset.publicationId = publication.id;

  const venueRow = createElement("div", "venue-row");
  venueRow.append(
    createElement("span", "", publication.venue),
    createElement("span", "year-badge", publication.year)
  );

  const tagRow = createElement("div", "tag-row");
  publication.tags.forEach((tag) => tagRow.append(createElement("span", "tag", tag)));

  card.append(
    venueRow,
    createElement("h3", "", publication.title),
    createElement("p", "author-line", publication.authors),
    createElement("p", "", publication.summary),
    tagRow
  );

  card.addEventListener("click", () => openPublicationModal(publication.id));
  return card;
}

function openPublicationModal(publicationId) {
  const publication = publications.find((item) => item.id === publicationId);
  if (!publication) return;

  const modal = document.querySelector("#publication-modal");
  document.querySelector("#modal-venue").textContent = `${publication.venue} · ${publication.year}`;
  document.querySelector("#modal-title").textContent = publication.title;
  document.querySelector("#modal-authors").textContent = publication.authors;
  document.querySelector("#modal-summary").textContent = publication.summary;

  const tagContainer = document.querySelector("#modal-tags");
  tagContainer.replaceChildren();
  publication.tags.forEach((tag) => tagContainer.append(createElement("span", "tag", tag)));

  const linkContainer = document.querySelector("#modal-links");
  linkContainer.replaceChildren();
  Object.entries(publication.links || {}).forEach(([label, href]) => {
    if (!href) return;
    linkContainer.append(createLink({ label, href }));
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closePublicationModal() {
  const modal = document.querySelector("#publication-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function setupInteractions() {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeFilter = button.dataset.filter;
      document
        .querySelectorAll(".tab-button")
        .forEach((item) => item.classList.toggle("active", item === button));
      renderPublications();
    });
  });

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("#site-menu");
  navToggle.addEventListener("click", () => {
    const nextState = !navLinks.classList.contains("open");
    navLinks.classList.toggle("open", nextState);
    navToggle.setAttribute("aria-expanded", String(nextState));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  const modal = document.querySelector("#publication-modal");
  modal.querySelector(".modal-close").addEventListener("click", closePublicationModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closePublicationModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closePublicationModal();
    }
  });
}

function initialize() {
  renderProfile();
  renderTimeline(selectors.newsList, news);
  renderInterests();
  renderPublications();
  renderTimeline(selectors.educationList, education);
  renderAwards();
  renderCompactList(selectors.serviceList, service);
  renderCompactList(selectors.teachingList, teaching);
  renderCompactList(selectors.resourceList, resources);
  setupInteractions();
  document.querySelector("#year").textContent = new Date().getFullYear();
}

initialize();
