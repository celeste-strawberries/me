const fallbackLoadError = {{SITE_LOAD_ERROR}};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}[character]));

const safeHref = (value) => {
  const href = String(value || "");
  const allowed = /^(https:\/\/|mailto:|#[\w-]+$|cv\.pdf$|(?:\.\/)?[\w-]+(?:\/[\w-]+)*\.[a-z0-9]+$)/i;
  return allowed.test(href) ? escapeHtml(href) : "#";
};

const safeGradient = (value) => {
  const art = String(value || "");
  return /^linear-gradient\([a-zA-Z0-9#(),.%\s-]+\)$/.test(art) ? art : "linear-gradient(140deg,#28353b,#9b7954)";
};

const icon = (name, extraClass = "") =>
  `<span class="lis i-${escapeHtml(name || "spark")}${extraClass ? ` ${extraClass}` : ""}" aria-hidden="true"></span>`;

const kicker = (label, glyph) =>
  `<div class="kicker-row">${icon(glyph)}<p class="kicker">${escapeHtml(label)}</p></div>`;

const actionLinks = (buttons, cv) => buttons.map((button) => {
  const href = button.cv ? cv.filename : button.href;
  const download = button.cv ? ` download="${escapeHtml(cv.downloadName)}"` : "";
  const solid = button.solid ? " solid" : "";
  return `<a class="btn${solid}" href="${safeHref(href)}"${download}>${icon(button.icon)}${escapeHtml(button.label)}</a>`;
}).join("");

function renderHome(data) {
  const { profile, home } = data;
  const nameParts = profile.name.split(/\s+/).map((part, index) =>
    `<span style="--i:${index}">${escapeHtml(part)}</span>`).join("");
  return `<section class="page enter" id="home" aria-labelledby="hero-title">
    <div class="hero-grid">
      <div class="hero">
        ${kicker(home.kicker, home.kickerIcon)}
        <h1 id="hero-title">${nameParts}</h1>
        <p class="role">${escapeHtml(home.role.before)} <span>${escapeHtml(home.role.highlight)}</span> ${escapeHtml(home.role.after)}</p>
        <p class="hero-note">${escapeHtml(home.note)}</p>
        <div class="btns">${actionLinks(home.buttons, data.cv)}</div>
      </div>
      <figure class="pola" style="--r:3deg">
        <div class="photo" style="--art:${safeGradient(profile.portrait.art)}">
          <img src="${safeHref(profile.portrait.src)}" alt="${escapeHtml(profile.portrait.alt)}">
        </div>
        <figcaption class="cap">${icon("spark")}${escapeHtml(profile.portrait.caption)}</figcaption>
      </figure>
    </div>
    <div class="about-grid">
      <div class="about">
        ${kicker(home.about.kicker, home.about.kickerIcon)}
        <h2>${escapeHtml(home.about.title)}</h2>
        ${home.about.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
        <div class="stats">${home.about.stats.map((stat) =>
          `<div><b>${escapeHtml(stat.value)}</b><span>${escapeHtml(stat.label)}</span></div>`).join("")}</div>
      </div>
      <aside class="sticky">
        <strong>${escapeHtml(home.principles.title)}</strong>
        <ul>${home.principles.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </aside>
    </div>
  </section>`;
}

function renderWork(data) {
  const work = data.work;
  const projects = work.cases.map((project) => `
    <button class="card" type="button" data-project="${escapeHtml(project.id)}" aria-label="${escapeHtml(work.labels.open)} ${escapeHtml(project.title)} ${escapeHtml(work.labels.detailSuffix)}">
      <span class="pola" style="--r:var(--tilt)">
        <span class="photo" style="--art:${safeGradient(project.art)}">${icon(project.icon)}</span>
        <span class="cap">${escapeHtml(project.cardTitle)}</span>
      </span>
      <span class="meta"><span class="meta-title">${escapeHtml(project.title)}</span><span class="meta-copy">${escapeHtml(project.summary)}</span></span>
      <span class="tags">${project.tags.map((tag) => `<i>${escapeHtml(tag)}</i>`).join("")}</span>
    </button>`).join("");
  const dialogs = work.cases.map((project) => `
    <dialog class="file" id="project-${escapeHtml(project.id)}" aria-labelledby="title-${escapeHtml(project.id)}">
      <button class="close" type="button" aria-label="${escapeHtml(work.labels.close)}">×</button>
      <div class="file-inner">
        <span class="stamp">${escapeHtml(project.stamp)}</span>
        <h3 id="title-${escapeHtml(project.id)}">${escapeHtml(project.title)}</h3>
        <p class="sub">${escapeHtml(project.sub)}</p>
        <h4>${escapeHtml(work.labels.problem)}</h4><p>${escapeHtml(project.problem)}</p>
        <h4>${escapeHtml(work.labels.approach)}</h4><ul>${project.approach.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        <h4>${escapeHtml(work.labels.result)}</h4><p class="result">${escapeHtml(project.result)}</p>
        <h4>${escapeHtml(work.labels.stack)}</h4><p>${escapeHtml(project.stack)}</p>
        ${project.different ? `<h4>${escapeHtml(work.labels.different)}</h4><p>${escapeHtml(project.different)}</p>` : ""}
        <p class="ask"><a class="btn" href="${safeHref(project.githubUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(work.labels.github)}</a></p>
      </div>
    </dialog>`).join("");

  return `<section class="page" id="work" aria-labelledby="work-title">
    <div class="work-head">${kicker(work.kicker, work.kickerIcon)}<h2 id="work-title">${escapeHtml(work.title)}</h2><p class="lede">${escapeHtml(work.lede)}</p></div>
    <div class="grid">${projects}</div>${dialogs}
  </section>`;
}

function renderExperience(data) {
  const section = data.experience;
  return `<section class="page" id="experience" aria-labelledby="experience-title">
    ${kicker(section.kicker, section.kickerIcon)}<h2 id="experience-title">${escapeHtml(section.title)}</h2><p class="lede">${escapeHtml(section.lede)}</p>
    <div class="timeline">${section.steps.map((step) => `
      <article class="step"><time>${escapeHtml(step.when)}</time><div><h3>${escapeHtml(step.title)}</h3><p class="org">${escapeHtml(step.org)}</p>
      ${step.bullets.length ? `<ul>${step.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}</ul>` : ""}
      </div></article>`).join("")}</div>
  </section>`;
}

function renderSkills(data) {
  const section = data.skills;
  return `<section class="page" id="skills" aria-labelledby="skills-title">
    ${kicker(section.kicker, section.kickerIcon)}<h2 id="skills-title">${escapeHtml(section.title)}</h2>
    <div class="skill-groups">${section.groups.map((group) => `
      <article><h3>${icon(group.icon)}${escapeHtml(group.title)}</h3>
      <div class="tape-row">${group.tags.map((tag, index) => `<span class="tape" style="--k:${(index % 5) - 2}">${escapeHtml(tag)}</span>`).join("")}</div></article>`).join("")}</div>
  </section>`;
}

function renderFrames(data) {
  const section = data.frames;
  return `<section class="page" id="frames" aria-labelledby="frames-title">
    ${kicker(section.kicker, section.kickerIcon)}<h2 id="frames-title">${escapeHtml(section.title)}</h2><p class="lede">${escapeHtml(section.lede)}</p>
    <div class="strip-wrap"><div class="strip">${section.items.map((item) =>
      `<div class="frame" style="--f:${safeGradient(item.art)}"><span>${escapeHtml(item.caption)}</span></div>`).join("")}</div></div>
    <p class="photo-note">${escapeHtml(section.note)}</p>
  </section>`;
}

function renderContact(data) {
  const contact = data.contact;
  return `<section class="page" id="contact" aria-labelledby="contact-title">
    ${kicker(contact.kicker, contact.kickerIcon)}<h2 id="contact-title">${escapeHtml(contact.title)}</h2><p class="lede">${escapeHtml(contact.lede)}</p>
    <div class="contact-card"><div><a class="mail" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>
    <div class="btns"><a class="btn solid" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.emailButtonLabel)}</a><a class="btn" href="${safeHref(contact.githubUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(contact.githubLabel)}</a></div></div>
    <aside class="note-card">${escapeHtml(contact.note.text)}<small>${escapeHtml(contact.note.small)}</small></aside></div>
  </section>`;
}

function configureTheme(content) {
  const button = document.querySelector(".theme-btn");
  const root = document.documentElement;
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    button.dataset.mode = theme;
    const label = theme === "dark" ? content.site.themeLight : content.site.themeDark;
    button.setAttribute("aria-label", `${content.site.themeAriaPrefix} ${label.toLowerCase()} ${content.site.themeAriaSuffix}`);
    button.querySelector(".txt").textContent = label;
  };
  setTheme(root.dataset.theme === "light" ? "light" : "dark");
  button.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
}

function configureProjects() {
  document.querySelectorAll("[data-project]").forEach((card) => {
    const dialog = document.getElementById(`project-${card.dataset.project}`);
    const close = dialog.querySelector(".close");
    card.addEventListener("click", () => dialog.showModal());
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
}

async function loadPortfolio() {
  const root = document.getElementById("app");
  try {
    const response = await fetch("./content.json");
    if (!response.ok) throw new Error(`Content request failed (${response.status})`);
    const data = await response.json();
    root.innerHTML = [
      renderHome(data),
      renderWork(data),
      renderExperience(data),
      renderSkills(data),
      renderFrames(data),
      renderContact(data),
    ].join("");

    document.title = `${data.site.name} | ${data.site.titleSuffix}`;
    document.querySelector('meta[name="description"]').content = data.site.description;
    document.querySelector(".links").innerHTML = data.site.nav.map((item) =>
      `<a href="#${escapeHtml(item.route)}">${escapeHtml(item.label)}</a>`).join("");
    document.querySelector(".links").setAttribute("aria-label", data.site.navAriaLabel);
    document.querySelector(".brand").setAttribute("aria-label", data.site.brandLabel);
    document.querySelector(".brand .lis").className = `lis i-${data.site.brandIcon}`;
    document.querySelector(".footer-copy").innerHTML = `${icon(data.site.footer.icon)} ${escapeHtml(data.site.footer.tagline)}`;
    document.querySelector(".rewind-btn").innerHTML = `${icon(data.site.footer.rewindIcon)}${escapeHtml(data.site.footer.rewindLabel)}`;
    configureTheme(data);
    configureProjects();

    document.querySelectorAll(".links a").forEach((link) => {
      link.addEventListener("click", () => {
        document.querySelectorAll(".links a").forEach((item) => item.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "page");
      });
    });
    document.addEventListener("pointermove", (event) => {
      const glow = document.querySelector(".glow");
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
      glow.classList.add("on");
    }, { passive: true });
  } catch (error) {
    console.error("Unable to load portfolio content:", error);
    root.innerHTML = `<p class="load-msg" role="alert">${escapeHtml(fallbackLoadError)}</p>`;
  }
}

loadPortfolio();
