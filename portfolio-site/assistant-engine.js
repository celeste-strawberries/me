(function attachChloeAssistant(root, factory) {
  const assistant = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = assistant;
  } else {
    root.ChloeAssistant = assistant;
  }
}(typeof globalThis === "undefined" ? window : globalThis, function createChloeAssistant() {
  "use strict";

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9+#\s-]/g, " ")
      .replace(/-/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function includesPhrase(question, phrase) {
    const normalizedPhrase = normalize(phrase);
    return Boolean(normalizedPhrase) && ` ${question} `.includes(` ${normalizedPhrase} `);
  }

  function matchesAny(question, phrases) {
    return phrases.some((phrase) => includesPhrase(question, phrase));
  }

  function findProject(question, projects) {
    return projects.find((project) =>
      [project.cardTitle, project.title, project.id]
        .filter(Boolean)
        .some((phrase) => includesPhrase(question, phrase))
    );
  }

  function answer(question, content, previousProjectId = null) {
    const q = normalize(question);
    const assistant = content.assistant;
    const projects = content.work.cases;
    const groups = content.skills.groups;

    if (!q) {
      return { text: assistant.messages.empty, projectId: null };
    }

    if (/^(hi|hello|hey|good morning|good afternoon|good evening)( chloe)?$/.test(q)) {
      return { text: assistant.messages.greeting, projectId: null };
    }

    if (matchesAny(q, ["thanks", "thank you", "thank you chloe"])) {
      return { text: assistant.messages.thanks, projectId: null };
    }

    if (matchesAny(q, ["cv", "resume", "curriculum vitae"])) {
      return {
        text: `Download the CV: ${content.cv.filename}.`,
        projectId: null,
      };
    }

    if (matchesAny(q, ["email", "contact", "reach", "get in touch"])) {
      return {
        text: `Contact Ahmed at ${content.contact.email}. GitHub: ${content.contact.github.url}. LinkedIn: ${content.contact.linkedin.url}`,
        projectId: null,
      };
    }

    if (
      matchesAny(q, ["education", "study", "studies", "university", "school", "college"]) ||
      /\bstud(?:y|ies|ying|ied)\b|\buniversit(?:y|ies)\b/.test(q)
    ) {
      const education = content.experience.steps
        .filter((step) => /\bstud(?:y|ies|ying|ied)\b|\beducation\b|\bdegree\b/i.test(`${step.title} ${step.org}`))
        .map((step) => `${step.when}: ${step.title} at ${step.org}`)
        .join("; ");
      return { text: education || assistant.messages.fallback, projectId: null };
    }

    if (matchesAny(q, ["language", "languages", "programming language", "human language"])) {
      const languages = content.cv.languages
        .map((language) => `${language.name} (${language.level})`)
        .join(", ");
      return { text: `Languages: ${languages}.`, projectId: null };
    }

    if (matchesAny(q, ["certification", "certifications", "certificate", "certificates"])) {
      const certifications = content.certifications.items || [];
      const text = certifications.length
        ? certifications.map((item) => `${item.name} from ${item.issuer}`).join("; ")
        : content.certifications.emptyText;
      return { text, projectId: null };
    }

    let project = findProject(q, projects);
    const projectFollowUp = matchesAny(q, [
      "stack", "technology", "technologies", "built with", "challenge",
      "problem", "approach", "result", "status", "finished",
    ]);

    if (!project && previousProjectId && projectFollowUp) {
      project = projects.find((item) => item.id === previousProjectId);
    }

    if (project) {
      if (matchesAny(q, ["stack", "technology", "technologies", "built with", "tools"])) {
        return {
          text: `${project.title} uses ${project.stack}.`,
          projectId: project.id,
        };
      }

      if (matchesAny(q, ["challenge", "problem", "approach", "how"])) {
        return {
          text: `${project.problem} ${project.approach.join(" ")}`,
          projectId: project.id,
        };
      }

      if (matchesAny(q, ["result", "status", "finished", "outcome"])) {
        return {
          text: `${project.result} Status: ${project.stamp}.`,
          projectId: project.id,
        };
      }

      return {
        text: `${project.title}: ${project.summary} ${project.sub}`,
        projectId: project.id,
      };
    }

    const matchingSkill = groups
      .flatMap((group) => group.tags.map((tag) => ({ group, tag })))
      .find(({ tag }) => includesPhrase(q, tag));
    if (matchingSkill) {
      return {
        text: `${matchingSkill.tag} is listed under ${matchingSkill.group.title}.`,
        projectId: null,
      };
    }

    const matchingGroup = groups.find((group) => includesPhrase(q, group.title));
    if (matchingGroup) {
      return {
        text: `${matchingGroup.title}: ${matchingGroup.tags.join(", ")}.`,
        projectId: null,
      };
    }

    if (matchesAny(q, ["skill", "skills", "stack", "technology", "technologies", "tools"])) {
      const overview = groups
        .map((group) => `${group.title}: ${group.tags.slice(0, 4).join(", ")}`)
        .join("; ");
      return { text: overview, projectId: null };
    }

    if (matchesAny(q, ["project", "projects", "work", "portfolio"])) {
      const overview = projects
        .map((item) => `${item.cardTitle}: ${item.summary}`)
        .join(" ");
      return { text: overview, projectId: null };
    }

    if (matchesAny(q, ["about", "who", "background", "experience"])) {
      return { text: content.home.about.paragraphs.join(" "), projectId: null };
    }

    return { text: assistant.messages.fallback, projectId: null };
  }

  return { answer, normalize };
}));
