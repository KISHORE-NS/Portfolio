/* ============================================================
   1. PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE
      (see google-apps-script.gs for the setup steps)
   ============================================================ */
const SHEETS_URL = "https://script.google.com/macros/s/AKfycbxFuew0BRdaaeCeqOllXY5Pp8CNCMAIMnLBc1APOpPSERgTovKjqZYBTzxXy-14yrE0gQ/exec";

// Add or edit projects here; image and link fields can stay empty until ready.
const PROJECTS = [
  {
    id: "reclaim",
    title: "Reclaim – A Searching Tool",
    summary: "A lost-item recovery web application built with Java, Spring Boot, React, and JavaScript.",
    highlights: [
      "Integrated frontend components with backend APIs in collaboration with team members.",
      "Built item-reporting forms, navigation, and search pages that send and display data from the server.",
      "Designed responsive user pages using HTML, CSS, and JavaScript for desktop and mobile screens."
    ],
    image: "assets/img/reclaim-missing.png",
    liveUrl: "https://reclaim-project-delta.vercel.app/",
    sourceUrl: "https://github.com/Reclaim",
    tags: ["Java", "Spring Boot", "React", "JavaScript"]
  },
  {
    id: "task-management",
    title: "Task Management",
    summary: "A web application for organizing tasks with a simple frontend and backend workflow.",
    highlights: [
      "Built task-management interfaces using HTML, CSS, and JavaScript.",
      "Implemented backend logic with Java for handling application operations.",
      "Organized the project into a clear full-stack structure for extending task features."
    ],
    image: "assets/img/task_management.png",
    liveUrl: "",
    sourceUrl: "https://github.com/KISHORE-NS/Task_Management",
    tags: ["Java", "JavaScript", "HTML", "CSS"]
  },
  {
    id: "deccan-craft",
    title: "Deccan Craft",
    summary: "A carpenter portfolio website designed to showcase projects and furniture designs to attract clients.",
    highlights: [
      "Created a polished portfolio experience for a carpenter and their design work.",
      "Built responsive project and showcase sections with TypeScript and CSS.",
      "Deployed the website on Vercel for easy sharing with prospective clients."
    ],
    image: "assets/img/furniture.png",
    liveUrl: "https://deccan-craft.vercel.app",
    sourceUrl: "https://github.com/KISHORE-NS/deccan-craft",
    tags: ["TypeScript", "JavaScript", "HTML", "CSS"]
  },
  {
    id: "news-api",
    title: "News API",
    summary: "A news application that fetches current news articles from a free news API.",
    highlights: [
      "Built a TypeScript news interface that presents articles from an external API.",
      "Handled API-driven content with reusable JavaScript components and responsive styles.",
      "Designed article displays for a clear and accessible browsing experience."
    ],
    image: "assets/img/news_api.png",
    liveUrl: "",
    sourceUrl: "https://github.com/KISHORE-NS/News_Api",
    tags: ["TypeScript", "JavaScript", "HTML", "CSS", "REST API"]
  },
  {
    id: "ecommerce",
    title: "E-Commerce Web Application",
    summary: "A full-stack online shopping application built with React, Spring Boot, REST APIs, and SQL.",
    highlights: [
      "Developed a full-stack e-commerce application using React for the frontend and Spring Boot for the backend.",
      "Implemented REST APIs for user signup, product listing, add-to-cart, and other core shopping features.",
      "Designed an SQL database to store and manage user, product, and cart data through Spring Boot."
    ],
    image: "",
    liveUrl: "",
    sourceUrl: "",
    tags: ["React", "Spring Boot", "REST APIs", "SQL"]
  },
  {
    id: "banking-management-api",
    title: "Banking Management System API",
    summary: "A backend-only banking application built with Java 17, Spring Boot, Spring Security, JWT, Spring Data JPA, and MySQL.",
    highlights: [
      "Built a banking backend API using Java 17 and Spring Boot for user registration, account creation, deposits, withdrawals, and fund transfers.",
      "Secured the APIs with Spring Security and JWT-based authentication.",
      "Stored accounts and transaction history in MySQL using Spring Data JPA, and documented the APIs with Swagger."
    ],
    image: "",
    liveUrl: "",
    sourceUrl: "",
    tags: ["Java 17", "Spring Boot", "Spring Security", "JWT", "Spring Data JPA", "MySQL", "Maven", "Swagger"]
  }
];

function createProjectImage(project, className) {
  const container = document.createElement("div");
  container.className = className;

  if (!project.image) {
    container.classList.add("image-placeholder");
    container.textContent = "Add a project image";
    return container;
  }

  const image = document.createElement("img");
  image.src = project.image;
  image.alt = project.title + " project preview";
  image.addEventListener("error", () => {
    container.classList.add("image-placeholder");
    container.textContent = "Project image unavailable";
  }, { once: true });
  container.appendChild(image);
  return container;
}

function addProjectLink(container, href, label, className, external) {
  if (!href) return;

  const link = document.createElement("a");
  link.href = href;
  link.className = className;
  link.textContent = label;
  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  container.appendChild(link);
}

function renderProjectCards(track, projects) {
  projects.forEach(project => {
    const card = document.createElement("article");
    card.className = project.soon ? "card soon" : "card";

    const detailsLink = document.createElement("a");
    detailsLink.className = "project-card-content";
    detailsLink.href = "project.html?project=" + encodeURIComponent(project.id);
    detailsLink.setAttribute("aria-label", "View details for " + project.title);
    detailsLink.appendChild(createProjectImage(project, "thumb"));

    const title = document.createElement("h3");
    title.textContent = project.title;
    detailsLink.appendChild(title);

    const summary = document.createElement("p");
    summary.textContent = project.summary;
    detailsLink.appendChild(summary);

    const tags = document.createElement("div");
    tags.className = "tags";
    project.tags.forEach(label => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = label;
      tags.appendChild(tag);
    });
    detailsLink.appendChild(tags);
    card.appendChild(detailsLink);

    const links = document.createElement("div");
    links.className = "links";
    addProjectLink(links, project.liveUrl, "Live project", "", true);
    addProjectLink(links, project.sourceUrl, "Source", "", true);
    card.appendChild(links);
    track.appendChild(card);
  });
}

function renderProjectDetails(container, projectId) {
  container.replaceChildren();
  const project = PROJECTS.find(item => item.id === projectId);

  if (!project) {
    container.classList.add("project-not-found");
    const heading = document.createElement("h1");
    heading.textContent = "Project not found";
    const message = document.createElement("p");
    message.textContent = "This project could not be found. Return to the portfolio to browse available projects.";
    container.append(heading, message);
    return;
  }

  document.title = project.title + " | Kishore N S";

  const heading = document.createElement("h1");
  heading.textContent = project.title;
  const summary = document.createElement("p");
  summary.className = "project-summary";
  summary.textContent = project.summary;
  container.append(heading, summary, createProjectImage(project, "detail-image"));

  const overview = document.createElement("section");
  overview.className = "project-overview";
  const overviewHeading = document.createElement("h2");
  overviewHeading.textContent = "Project overview";
  const highlights = document.createElement("ul");
  highlights.className = "project-highlights";
  project.highlights.forEach(text => {
    const item = document.createElement("li");
    item.textContent = text;
    highlights.appendChild(item);
  });
  overview.append(overviewHeading, highlights);
  container.appendChild(overview);

  const technologiesHeading = document.createElement("h2");
  technologiesHeading.className = "project-technologies-heading";
  technologiesHeading.textContent = "Technologies";
  const tags = document.createElement("div");
  tags.className = "tags project-tags";
  project.tags.forEach(label => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = label;
    tags.appendChild(tag);
  });
  container.append(technologiesHeading, tags);

  const actions = document.createElement("div");
  actions.className = "project-actions";
  addProjectLink(actions, project.liveUrl, "View live project", "btn btn-primary", true);
  addProjectLink(actions, project.sourceUrl, "View source code", "btn btn-outline", true);
  container.appendChild(actions);
}

document.addEventListener("DOMContentLoaded", () => {
  /* Footer year */
  const year = document.getElementById("yr");
  if (year) year.textContent = new Date().getFullYear();

  /* Scroll reveal */
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        reveal.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));

  const projectDetail = document.getElementById("project-detail");
  if (projectDetail) {
    const projectId = new URLSearchParams(window.location.search).get("project");
    renderProjectDetails(projectDetail, projectId);
    return;
  }

  /* Render every project together as a browsable catalog */
  const track = document.getElementById("track");
  if (track) {
    const projectLimit = Number(track.dataset.projectLimit);
    const projects = projectLimit > 0 ? PROJECTS.slice(0, projectLimit) : PROJECTS;
    renderProjectCards(track, projects);
  }

  /* Highlight the nav link of the section in view */
  const links = [...document.querySelectorAll("nav a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["home", "projects", "about", "certifications", "contact"].forEach(id => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  /* Contact form -> Google Sheets */
  const form = document.getElementById("form");
  if (!form) return;

  const status = document.getElementById("status");
  const btn = document.getElementById("send");

  const setStatus = (text, type) => {
    status.textContent = text;
    status.className = "status " + (type || "");
  };

  form.addEventListener("submit", async e => {
    e.preventDefault();

    // Basic validation
    let valid = true;
    form.querySelectorAll("[required]").forEach(field => {
      const bad = !field.value.trim() || (field.type === "email" && !field.checkValidity());
      field.classList.toggle("invalid", bad);
      if (bad) valid = false;
    });
    if (!valid) return setStatus("Please fill in all fields with a valid email.", "err");

    // Spam trap: bots fill the hidden field
    if (form.website.value) return;

    if (SHEETS_URL.includes("PASTE_YOUR")) {
      return setStatus("Form is not connected yet. Add your Web App URL in script.js.", "err");
    }

    btn.disabled = true;
    btn.textContent = "Sending…";
    setStatus("");

    try {
      // no-cors: Google Apps Script does not send CORS headers, so the
      // response is opaque. A resolved request means it was delivered.
      await fetch(SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({
          name: form.name.value.trim(),
          email: form.email.value.trim(),
          message: form.message.value.trim()
        })
      });
      form.reset();
      setStatus("Thanks! Your message has been sent.", "ok");
    } catch (err) {
      setStatus("Could not send your message. Please try again or email me directly.", "err");
    } finally {
      btn.disabled = false;
      btn.textContent = "Send message";
    }
  });

  form.addEventListener("input", e => e.target.classList.remove("invalid"));
});
