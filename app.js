/* Rendering only. Edit site-content.js to change the website's content. */
(() => {
  "use strict";
  const data = window.SITE_CONTENT;
  if (!data || !data.copy) return;
  let saved = null;
  try { saved = localStorage.getItem("ai4geo-language"); } catch (_) { /* Private browsing can disable storage. */ }
  let language = data.copy[saved] ? saved : (data.copy[data.defaultLanguage] ? data.defaultLanguage : "en");
  const byId = id => document.getElementById(id);
  const local = value => typeof value === "string" ? value : value?.[language] || value?.en || "";
  const node = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const setText = (id, text) => { const el = byId(id); if (el) el.textContent = text; };
  const validLink = (value, email = false) => {
    if (typeof value !== "string" || !value.trim()) return "";
    const url = value.trim();
    if (email) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(url) ? "mailto:" + url : "";
    if (/^https?:\/\//i.test(url) || /^(?:\.\/)?assets\/[\w\-./%]+$/i.test(url)) return url;
    return "";
  };
  const link = (label, href, className = "text-link") => {
    const el = node("a", className, label);
    el.href = href;
    if (/^https?:\/\//i.test(href)) { el.target = "_blank"; el.rel = "noopener noreferrer"; }
    return el;
  };
  const icons = {
    traces: '<path d="M5 5v6l-3 3 6 4-3 3v6M16 5v3l-4 4 8 5-4 5v5M27 5v7l-4 3 6 4-2 3v5"/>',
    contours: '<path d="M3 16c0-9 9-13 17-10s13 16 3 20S3 26 3 16Z"/><path d="M8 16c0-6 5-8 10-6s8 10 2 12-12 0-12-6Z"/><path d="M13 16c0-2 2-3 4-2s3 4 0 4-4 0-4-2Z"/>',
    layers: '<path d="m3 10 13-6 13 6-13 6-13-6Zm0 7 13 6 13-6M3 24l13 6 13-6"/>'
  };
  function renderResearch(copy) {
    const list = byId("research-list"); list.replaceChildren();
    (data.research || []).forEach(item => {
      const article = node("article", "research-item");
      const top = node("div", "research-top");
      const icon = node("div", "research-icon"); icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = '<svg viewBox="0 0 32 34" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + (icons[item.icon] || icons.traces) + '</svg>';
      const heading = node("div"); heading.append(node("h3", "", local(item.title)));
      const tags = node("div", "tags"); (item.tags || []).forEach(tag => tags.append(node("span", "tag", local(tag)))); heading.append(tags);
      top.append(icon, heading, node("p", "research-description", local(item.description))); article.append(top);
      const questions = item.questions?.[language] || item.questions?.en || [];
      if (questions.length) {
        const details = node("details", "research-details"); details.append(node("summary", "", copy.researchExpand));
        const ul = node("ul"); questions.forEach(question => ul.append(node("li", "", question))); details.append(ul); article.append(details);
      }
      list.append(article);
    });
  }
  function renderCollection(key, copy) {
    const items = Array.isArray(data[key]) ? data[key].filter(item => local(item.title)) : [];
    const section = byId(key); section.hidden = items.length === 0;
    const list = byId(key + "-list"); list.replaceChildren();
    items.forEach(item => {
      const article = node("article", key === "publications" ? "publication" : "collection-card");
      if (item.tag) article.append(node("span", "tag", local(item.tag)));
      article.append(node("h3", "", local(item.title)));
      const text = key === "publications" ? [local(item.authors), local(item.venue), local(item.year)].filter(Boolean).join(" · ") : local(item.description);
      if (text) article.append(node("p", "", text));
      const href = validLink(item.url);
      if (href) article.append(link(key === "publications" ? copy.publicationLink : copy.openItem, href));
      list.append(article);
    });
    return items.length > 0;
  }
  function renderContact(copy) {
    const profile = data.profile || {};
    const links = [
      [copy.emailLabel, validLink(profile.email, true)],
      ["GitHub", validLink(profile.github)],
      ["Google Scholar", validLink(profile.scholar)],
      ["ORCID", validLink(profile.orcid)],
      [copy.cvLabel, validLink(profile.cv)]
    ].filter(([, href]) => href);
    const container = byId("contact-links"); container.replaceChildren();
    links.forEach(([label, href]) => container.append(link(label, href, "")));
    byId("contact").hidden = links.length === 0;
    return links.length > 0;
  }
  function render() {
    const copy = data.copy[language];
    document.documentElement.lang = language;
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]').content = copy.metaDescription;
    document.querySelector(".skip-link").textContent = copy.skipLabel;
    const mapping = {
      "hero-eyebrow":"heroEyebrow", "hero-description":"heroDescription", "hero-primary":"heroPrimary", "hero-secondary":"heroSecondary", "hero-signature":"heroSignature",
      "figure-label":"figureLabel", "figure-caption":"figureCaption", "research-eyebrow":"researchEyebrow", "research-title":"researchTitle", "research-description":"researchDescription",
      "about-eyebrow":"aboutEyebrow", "about-title":"aboutTitle", "about-body":"aboutBody", "about-detail":"aboutDetail",
      "projects-eyebrow":"projectsEyebrow", "projects-title":"projectsTitle", "publications-eyebrow":"publicationsEyebrow", "publications-title":"publicationsTitle", "notes-eyebrow":"notesEyebrow", "notes-title":"notesTitle",
      "contact-eyebrow":"contactEyebrow", "contact-title":"contactTitle", "contact-description":"contactDescription", "footer-description":"footerDescription"
    };
    Object.entries(mapping).forEach(([id, key]) => setText(id, copy[key]));
    const title = byId("hero-title"); title.replaceChildren();
    const accentAt = copy.heroAccent ? copy.heroTitle.indexOf(copy.heroAccent) : -1;
    if (accentAt >= 0) {
      title.append(document.createTextNode(copy.heroTitle.slice(0, accentAt)), node("em", "", copy.heroAccent), document.createTextNode(copy.heroTitle.slice(accentAt + copy.heroAccent.length)));
    } else title.textContent = copy.heroTitle;
    byId("hero-art").alt = copy.figureAlt;
    const disciplines = byId("disciplines"); disciplines.replaceChildren(); copy.disciplines.forEach(text => disciplines.append(node("span", "", text)));
    const topics = byId("about-topics"); topics.replaceChildren(); copy.aboutTopics.forEach(text => topics.append(node("span", "", text)));
    const name = data.profile?.name?.trim() || "";
    setText("about-name", name); byId("about-name").hidden = !name;
    renderResearch(copy);
    const sections = ["research", "about"];
    ["projects", "publications", "notes"].forEach(key => { if (renderCollection(key, copy)) sections.push(key); });
    if (renderContact(copy)) sections.push("contact");
    const nav = byId("main-nav"); nav.replaceChildren(); nav.setAttribute("aria-label", copy.navLabel);
    sections.forEach(key => { const anchor = node("a", "", copy.nav[key]); anchor.href = "#" + key; nav.append(anchor); });
    const toggle = byId("language-toggle"); toggle.textContent = language === "en" ? "中文" : "EN"; toggle.setAttribute("aria-label", copy.languageLabel);
    setText("footer-domain", data.profile?.domain || "ai4geophysics.my");
    setText("footer-copyright", "© " + new Date().getFullYear() + " " + (name || "AI4Geophysics"));
  }
  byId("language-toggle").addEventListener("click", () => {
    language = language === "en" ? "zh" : "en";
    try { localStorage.setItem("ai4geo-language", language); } catch (_) { /* The toggle still works without persistence. */ }
    render();
  });
  render();
})();
