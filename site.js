(() => {
  "use strict";
  const data = window.homepageContent;
  if (!data) return;
  const el = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const safeLink = (label, value) => {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value, document.baseURI);
      if (!["https:", "http:", "mailto:"].includes(url.protocol)) return null;
      const link = el("a", "", label);
      link.href = url.href;
      return link;
    } catch { return null; }
  };
  document.getElementById("name").textContent = data.name;
  document.getElementById("chinese-name").textContent = data.chineseName || "";
  document.getElementById("footer-name").textContent = data.name;
  document.getElementById("updates").hidden = data.showUpdates !== true;
  document.getElementById("updates-nav").hidden = data.showUpdates !== true;
  data.introduction.forEach(content => {
    const paragraph = el("p", "");
    const segments = Array.isArray(content) ? content : [{ text: content }];
    segments.forEach(segment => {
      const node = safeLink(segment.text, segment.url) || document.createTextNode(segment.text);
      if (segment.strong) {
        const strong = el("strong");
        strong.append(node);
        paragraph.append(strong);
      } else {
        paragraph.append(node);
      }
    });
    document.getElementById("introduction").append(paragraph);
  });
  if (data.photo) {
    const image = el("img", "portrait-image");
    image.src = data.photo;
    image.alt = data.photoAlt || `Portrait of ${data.name}`;
    document.getElementById("portrait").replaceWith(image);
  }
  const qrContact = ({ label, qrCode }) => {
    const dialog = el("dialog", "contact-dialog");
    if (!dialog.showModal) return safeLink(label, qrCode);

    const trigger = el("button", "contact-trigger", label);
    trigger.type = "button";
    trigger.setAttribute("aria-haspopup", "dialog");
    dialog.setAttribute("aria-label", label);
    const header = el("div", "contact-header");
    const close = el("button", "contact-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    header.append(el("h2", "", label), close);
    const image = el("img", "contact-code");
    image.alt = `Scan this QR code to add ${data.name} on ${label}`;
    dialog.append(header, image);
    document.body.append(dialog);

    trigger.addEventListener("click", () => {
      if (!image.src) image.src = qrCode;
      dialog.showModal();
    });
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
    return trigger;
  };
  const profileLinks = document.getElementById("profile-links");
  data.links.filter(item => item.hidden !== true).forEach((item, index) => {
    if (index) profileLinks.append(el("span", "separator", "/"));
    const link = item.qrCode ? qrContact(item) : safeLink(item.label, item.url);
    profileLinks.append(link || el("span", "pending-link", item.label));
  });
  const citationButton = (paper, copy) => {
    const button = el("button", "copy-citation", "BibTeX");
    button.type = "button";
    button.title = "Copy BibTeX";
    button.setAttribute("aria-label", `Copy BibTeX for ${paper.title}`);
    const status = el("span", "sr-only");
    status.setAttribute("role", "status");
    copy.append(status);
    let reset;
    let manualCopy;
    button.addEventListener("click", async () => {
      if (manualCopy) {
        manualCopy.remove();
        manualCopy = null;
        button.textContent = "BibTeX";
        button.setAttribute("aria-label", `Copy BibTeX for ${paper.title}`);
        return;
      }
      try {
        await navigator.clipboard.writeText(paper.bibtex);
        clearTimeout(reset);
        button.textContent = "Copied!";
        status.textContent = "BibTeX copied to clipboard.";
        reset = setTimeout(() => {
          button.textContent = "BibTeX";
          status.textContent = "";
        }, 2000);
      } catch {
        manualCopy = el("textarea", "citation-text");
        manualCopy.readOnly = true;
        manualCopy.rows = 7;
        manualCopy.value = paper.bibtex;
        manualCopy.setAttribute("aria-label", "Select and copy the BibTeX citation");
        copy.append(manualCopy);
        button.textContent = "Hide BibTeX";
        button.setAttribute("aria-label", "Hide BibTeX");
        manualCopy.focus();
        manualCopy.select();
      }
    });
    return button;
  };
  const viewer = document.getElementById("figure-viewer");
  const stage = document.getElementById("figure-stage");
  const detail = document.getElementById("figure-detail");
  const film = document.getElementById("figure-film");
  const zoom = document.getElementById("figure-zoom");
  const fitFigure = () => {
    detail.style.removeProperty("width");
    detail.classList.remove("zoomed");
    zoom.textContent = "Zoom in";
  };
  const zoomFigure = event => {
    if (detail.classList.contains("zoomed")) return fitFigure();
    const rect = detail.getBoundingClientRect();
    if (!rect.width) return;
    const x = event.target === detail ? (event.clientX - rect.left) / rect.width : 0.5;
    const y = event.target === detail ? (event.clientY - rect.top) / rect.height : 0.5;
    detail.classList.add("zoomed");
    detail.style.width = `${rect.width * 2.5}px`;
    stage.scrollLeft = detail.clientWidth * x - stage.clientWidth / 2;
    stage.scrollTop = detail.clientHeight * y - stage.clientHeight / 2;
    zoom.textContent = "Fit to screen";
  };
  zoom.addEventListener("click", zoomFigure);
  detail.addEventListener("click", zoomFigure);
  document.getElementById("figure-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer || event.target === stage) viewer.close();
  });
  viewer.addEventListener("close", () => {
    detail.removeAttribute("src");
    if (film.hasAttribute("src")) {
      film.pause();
      film.removeAttribute("src");
      film.load();
    }
    fitFigure();
  });

  const openFigure = paper => {
    const isFilm = Boolean(paper.video);
    document.getElementById("figure-title").textContent = paper.title;
    document.getElementById("film-speed").hidden = !isFilm;
    detail.hidden = zoom.hidden = isFilm;
    film.hidden = !isFilm;
    if (isFilm) {
      film.poster = paper.image;
      film.src = paper.video.original;
      film.setAttribute("aria-label", paper.imageAlt);
    } else {
      detail.alt = paper.imageAlt || paper.title;
      detail.src = paper.image;
    }
    viewer.showModal();
    if (isFilm) film.play().catch(() => {}); // Native controls remain available.
  };

  const addPreview = (paper, figure, link) => {
    const clip = el("video", "paper-preview");
    if (!clip.canPlayType("video/mp4")) return;
    clip.muted = clip.defaultMuted = clip.playsInline = clip.loop = true;
    clip.setAttribute("aria-hidden", "true");
    clip.poster = paper.image;
    clip.preload = "none";
    const toggle = el("button", "preview-toggle", `${paper.video.speed}×`);
    toggle.type = "button";
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let stopped = motion.matches || Boolean(navigator.connection?.saveData);
    let visible = false;
    const setLabel = () => {
      const action = clip.paused ? "Play" : "Pause";
      toggle.classList.toggle("paused", clip.paused);
      toggle.title = `${action} preview at ${paper.video.speed}× speed`;
      toggle.setAttribute("aria-label", toggle.title);
    };
    const syncClip = () => {
      if (stopped || !visible || document.hidden || document.querySelector("dialog[open]")) {
        clip.pause();
      } else {
        if (!clip.src) clip.src = paper.video.preview;
        clip.play().catch(setLabel);
      }
    };
    toggle.addEventListener("click", () => {
      stopped = !clip.paused;
      syncClip();
    });
    clip.addEventListener("play", setLabel);
    clip.addEventListener("pause", setLabel);
    clip.addEventListener("error", () => {
      stopped = true;
      clip.remove();
      toggle.remove();
    });
    setLabel();
    link.append(clip);
    figure.append(toggle);
    motion.addEventListener("change", () => {
      if (motion.matches) { stopped = true; syncClip(); }
    });
    document.addEventListener("visibilitychange", syncClip);
    // Suspend the animation under the figure viewer or WeChat dialog.
    const modalObserver = new MutationObserver(syncClip);
    document.querySelectorAll("dialog").forEach(dialog => {
      modalObserver.observe(dialog, { attributeFilter: ["open"] });
    });
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncClip();
    }).observe(figure);
  };

  const paperFigure = paper => {
    const figure = el("div", "research-figure");
    const link = safeLink("", paper.video?.original || paper.image);
    const image = el("img", "research-image");
    image.src = paper.image;
    image.alt = paper.imageAlt || paper.title;
    image.loading = paper.featured ? "eager" : "lazy";
    if (paper.imageSize) [image.width, image.height] = paper.imageSize;
    if (!link) return image;
    const action = paper.video ? "Watch at normal speed" : "Enlarge figure";
    link.className = "figure-link";
    link.setAttribute("aria-label", `${action} — ${paper.title}`);
    link.append(image);
    figure.append(link);
    if (paper.video) addPreview(paper, figure, link);
    if (viewer.showModal) {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openFigure(paper);
      });
    }
    return figure;
  };
  const paperCard = paper => {
    const article = el("article", "research-item");
    if (paper.featured) article.classList.add("featured");
    const copy = el("div", "research-copy");
    const title = el("h3", "");
    title.append(safeLink(paper.title, paper.url) || document.createTextNode(paper.title));
    const authors = el("p", "authors");
    paper.authors.split(data.name).forEach((part, index) => {
      if (index) authors.append(el("strong", "", data.name));
      authors.append(document.createTextNode(part));
    });
    copy.append(title, authors, el("p", "venue", paper.venue), el("p", "project-description", paper.description));
    const projectLinks = el("div", "project-links");
    (paper.links || []).forEach(item => {
      const link = safeLink(item.label, item.url);
      if (!link) return;
      if (item.highlight) {
        link.className = "demo-link";
        const arrow = el("span", "", "↗");
        arrow.setAttribute("aria-hidden", "true");
        link.append(arrow);
      }
      projectLinks.append(link);
    });
    if (paper.bibtex) projectLinks.append(citationButton(paper, copy));
    if (projectLinks.childElementCount) copy.append(projectLinks);
    if (paper.placeholder) copy.append(el("div", "placeholder-note", "Placeholder · 待替换为真实论文"));
    article.append(paperFigure(paper), copy);
    return article;
  };
  const renderPapers = (papers, sectionId) => {
    document.getElementById(sectionId).hidden = papers.length === 0;
    document.getElementById(`${sectionId}-nav`).hidden = papers.length === 0;
    document.getElementById(`${sectionId}-contribution-note`).hidden = !papers.some(paper => paper.equalContribution);
    const list = document.getElementById(`${sectionId}-list`);
    papers.forEach(paper => list.append(paperCard(paper)));
  };
  renderPapers(data.publications || [], "publications");
  renderPapers(data.preprints || [], "preprints");
  data.updates.forEach(update => {
    const item = el("li", "update");
    item.append(el("span", "update-date", update.date));
    const copy = el("span", "");
    copy.append(safeLink(update.text, update.url) || document.createTextNode(update.text));
    item.append(copy);
    document.getElementById("updates-list").append(item);
  });
  const navLinks = Array.from(document.querySelectorAll("nav a")).filter(link => !link.hidden);
  const setActive = id => navLinks.forEach(link => {
    if (link.hash === `#${id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  navLinks.forEach(link => link.addEventListener("click", () => setActive(link.hash.slice(1))));
  const syncNavigation = () => {
    const hash = window.location.hash;
    const current = navLinks.find(link => link.hash === hash);
    setActive(current ? current.hash.slice(1) : "home");
  };
  window.addEventListener("hashchange", syncNavigation);
  syncNavigation();
})();
