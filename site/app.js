(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    grid: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    share: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="5" y="2" width="14" height="20" rx="3"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
    film: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m10 9 5 3-5 3V9z"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
    images: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
    ext: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`
  };

  let activeCategory = "all";
  let activeExpId = data.experiences[0].id;
  let currentProjectList = [...data.projects];
  let currentProjectIdx = 0;
  let currentSlideIdx = 0;
  let lightboxImages = [];
  let lightboxIdx = 0;

  // Populate static copy
  document.getElementById("aboutBio").textContent = data.profile.bio;
  document.getElementById("closingBio").textContent = data.profile.closingBio;

  // Stats
  document.getElementById("statsGrid").innerHTML = data.profile.stats
    .map(s => `
      <div class="stat-card">
        <div class="stat-val">${s.value}</div>
        <div class="stat-lbl">${s.label}</div>
      </div>
    `)
    .join("");

  // Render Experience Tabs & Panel
  const expTabsEl = document.getElementById("expTabs");
  const expPanelEl = document.getElementById("expPanel");

  function renderExperience() {
    expTabsEl.innerHTML = data.experiences
      .map(exp => `
        <button class="exp-tab ${exp.id === activeExpId ? "active" : ""}" role="tab" aria-selected="${exp.id === activeExpId}" data-exp-id="${exp.id}">
          <span class="exp-tab-dot"></span>
          <span>
            <strong>${exp.role}</strong>
            <small>${exp.shortOrg} &bull; ${exp.period}</small>
          </span>
        </button>
      `)
      .join("");

    const exp = data.experiences.find(e => e.id === activeExpId);
    const relatedBtns = (exp.relatedProjectIds || [])
      .map(pid => data.projects.find(p => p.id === pid))
      .filter(Boolean)
      .map(p => `<button class="mini-btn" data-open-project="${p.id}">View ${p.type} →</button>`)
      .join("");

    expPanelEl.innerHTML = `
      <article class="exp-card">
        <figure class="exp-media" style="margin:0">
          <img src="${exp.image}" alt="${exp.imageCaption}" data-zoom-single="${exp.image}" data-zoom-cap="${exp.imageCaption}" />
          <figcaption>${exp.imageCaption}</figcaption>
        </figure>
        <div>
          <span class="exp-badge">${exp.badge}</span>
          <h3 class="exp-title">${exp.role}</h3>
          <div class="exp-meta">
            <span>${exp.organization}</span>
            <span>&bull; ${exp.period}</span>
          </div>
          <p class="exp-summary">${exp.summary}</p>
          <ul class="exp-list">
            ${exp.highlights.map(h => `<li>${h}</li>`).join("")}
          </ul>
          ${relatedBtns ? `<div class="exp-related">${relatedBtns}</div>` : ""}
        </div>
      </article>
    `;

    expTabsEl.querySelectorAll("[data-exp-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeExpId = btn.dataset.expId;
        renderExperience();
      });
    });

    expPanelEl.querySelectorAll("[data-open-project]").forEach(btn => {
      btn.addEventListener("click", () => openProjectById(btn.dataset.openProject));
    });

    expPanelEl.querySelectorAll("[data-zoom-single]").forEach(img => {
      img.addEventListener("click", () => {
        openLightbox([{ src: img.dataset.zoomSingle, caption: img.dataset.zoomCap }], 0);
      });
    });
  }

  // Render Category Filter Tabs
  const catTabsEl = document.getElementById("categoryTabs");
  const projectsGridEl = document.getElementById("projectsGrid");
  const projectsCountEl = document.getElementById("projectsCount");

  function getCategoryCount(catId) {
    if (catId === "all") return data.projects.length;
    return data.projects.filter(p => p.category === catId).length;
  }

  function renderCategories() {
    catTabsEl.innerHTML = data.categories
      .map(cat => `
        <button class="filter-tab ${cat.id === activeCategory ? "active" : ""}" role="tab" aria-selected="${cat.id === activeCategory}" data-cat="${cat.id}">
          ${ICONS[cat.icon] || ""}
          <span>${cat.label}</span>
          <span class="filter-count">${getCategoryCount(cat.id)}</span>
        </button>
      `)
      .join("");

    catTabsEl.querySelectorAll("[data-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderCategories();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    currentProjectList = activeCategory === "all"
      ? [...data.projects]
      : data.projects.filter(p => p.category === activeCategory);

    const activeCatLabel = data.categories.find(c => c.id === activeCategory)?.label || "All Work";
    projectsCountEl.textContent =
      activeCategory === "all"
        ? `Showing all ${currentProjectList.length} projects — click any card for full details`
        : `Showing ${currentProjectList.length} ${currentProjectList.length === 1 ? "project" : "projects"} in ${activeCatLabel}`;

    projectsGridEl.innerHTML = currentProjectList
      .map((p, i) => `
        <article class="project-card" role="button" tabindex="0" data-proj-idx="${i}" style="animation-delay:${i * 55}ms">
          <div class="card-media">
            <img src="${p.cover}" alt="${p.title}" loading="lazy" style="object-position:${p.coverPos || "center"}" />
            <span class="card-cat-badge">${p.categoryLabel}</span>
            <span class="card-photos-count">${ICONS.images} ${p.images.length}</span>
            <span class="card-hover-cta">Open Details →</span>
          </div>
          <div class="card-body">
            <div class="card-origin">${p.origin}</div>
            <h3 class="card-title">${p.title}</h3>
            ${p.khmerTitle ? `<div class="card-khmer">${p.khmerTitle}</div>` : ""}
            <p class="card-desc">${p.tagline}</p>
            <div class="card-footer">
              <span class="card-role">${p.role}</span>
              <span class="card-open-hint">Details →</span>
            </div>
          </div>
        </article>
      `)
      .join("");

    projectsGridEl.querySelectorAll(".project-card").forEach(card => {
      const open = () => openModal(Number(card.dataset.projIdx));
      card.addEventListener("click", open);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // Hero quick-jump category tags
  document.querySelectorAll("[data-jump-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.jumpCat;
      renderCategories();
      renderProjects();
      document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Render Tools & Soft Skills
  document.getElementById("toolsGrid").innerHTML = data.tools
    .map(t => `
      <div class="tool-chip">
        <div class="tool-icon" style="background:${t.color};${t.accent ? `color:${t.accent}` : ""}">${t.short}</div>
        <div>
          <strong>${t.name}</strong>
          <small>${t.group}</small>
        </div>
      </div>
    `)
    .join("");

  document.getElementById("softSkillsGrid").innerHTML = data.softSkills
    .map(s => `<span class="soft-pill">${s}</span>`)
    .join("");

  // Render Education Timeline
  document.getElementById("eduTimeline").innerHTML = data.education
    .map(ed => `
      <div class="timeline-item reveal">
        <div class="edu-top">
          <span class="edu-period">${ed.period}</span>
          <span class="edu-status">${ed.status}</span>
        </div>
        <h3>${ed.title}</h3>
        <div class="edu-inst">${ed.institution}</div>
        <p>${ed.description}</p>
      </div>
    `)
    .join("");

  // PROJECT DETAIL MODAL
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const carouselImg = document.getElementById("carouselImg");
  const carouselCaption = document.getElementById("carouselCaption");
  const carouselThumbs = document.getElementById("carouselThumbs");
  const carouselCounter = document.getElementById("carouselCounter");
  const carouselPrev = document.getElementById("carouselPrev");
  const carouselNext = document.getElementById("carouselNext");

  function openProjectById(id) {
    let idx = currentProjectList.findIndex(p => p.id === id);
    if (idx === -1) {
      activeCategory = "all";
      renderCategories();
      renderProjects();
      idx = currentProjectList.findIndex(p => p.id === id);
    }
    if (idx >= 0) openModal(idx);
  }

  function extractYouTubeId(url) {
    try {
      const parsed = new URL(url);
      if (parsed.hostname.includes("youtu.be")) {
        return parsed.pathname.slice(1).split("/")[0] || null;
      }
      if (parsed.hostname.includes("youtube.com")) {
        if (parsed.searchParams.get("v")) return parsed.searchParams.get("v");
        const parts = parsed.pathname.split("/").filter(Boolean);
        const embedIdx = parts.indexOf("embed");
        if (embedIdx >= 0 && parts[embedIdx + 1]) return parts[embedIdx + 1];
        const shortsIdx = parts.indexOf("shorts");
        if (shortsIdx >= 0 && parts[shortsIdx + 1]) return parts[shortsIdx + 1];
      }
    } catch {
      return null;
    }
    return null;
  }

  function renderModalVideo(project) {
    const videoSection = document.getElementById("modalVideoSection");
    const videoWrap = document.getElementById("modalVideoWrap");
    if (!videoSection || !videoWrap) return;

    const ytLink = (project.links || []).find(l => extractYouTubeId(l.url));
    const ytId = ytLink ? extractYouTubeId(ytLink.url) : null;

    if (!ytId) {
      videoWrap.innerHTML = "";
      videoSection.hidden = true;
      return;
    }

    videoWrap.innerHTML = `
      <iframe
        src="https://www.youtube-nocookie.com/embed/${ytId}?rel=0"
        title="${project.title} — YouTube video"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    `;
    videoSection.hidden = false;
  }

  function clearModalVideo() {
    const videoSection = document.getElementById("modalVideoSection");
    const videoWrap = document.getElementById("modalVideoWrap");
    if (videoWrap) videoWrap.innerHTML = "";
    if (videoSection) videoSection.hidden = true;
  }

  function openModal(idx) {
    currentProjectIdx = idx;
    currentSlideIdx = 0;
    const p = currentProjectList[idx];

    document.getElementById("modalCategory").textContent = p.categoryLabel;
    document.getElementById("modalOrigin").textContent = p.origin;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalKhmer").textContent = p.khmerTitle || "";
    document.getElementById("modalRole").textContent = p.role;
    document.getElementById("modalType").textContent = p.type;
    document.getElementById("modalYear").textContent = p.year;
    document.getElementById("modalDesc").textContent = p.description;
    document.getElementById("modalRoleDetails").textContent = p.roleDetails;
    document.getElementById("modalCredits").textContent = p.credits;
    renderModalVideo(p);

    document.getElementById("modalTags").innerHTML = p.tags
      .map(t => `<span class="modal-tag">#${t}</span>`)
      .join("");

    document.getElementById("modalLinks").innerHTML = (p.links || [])
      .map(l => `
        <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="ext-link-btn ${l.platform || ""}">
          <span>${l.label}</span>
          ${ICONS.ext}
        </a>
      `)
      .join("");

    // Prev / Next project buttons
    const prevIdx = (idx - 1 + currentProjectList.length) % currentProjectList.length;
    const nextIdx = (idx + 1) % currentProjectList.length;
    document.getElementById("prevProjectName").textContent = currentProjectList[prevIdx].title;
    document.getElementById("nextProjectName").textContent = currentProjectList[nextIdx].title;

    renderSlide();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    clearModalVideo();
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function renderSlide() {
    const p = currentProjectList[currentProjectIdx];
    const imgs = p.images;
    const cur = imgs[currentSlideIdx];

    carouselImg.style.opacity = "0";
    setTimeout(() => {
      carouselImg.src = cur.src;
      carouselImg.alt = cur.caption;
      carouselImg.style.opacity = "1";
    }, 90);

    carouselCaption.textContent = cur.caption;
    carouselCounter.textContent = `${currentSlideIdx + 1} / ${imgs.length}`;

    const single = imgs.length <= 1;
    carouselPrev.classList.toggle("hidden", single);
    carouselNext.classList.toggle("hidden", single);

    carouselThumbs.innerHTML = single
      ? ""
      : imgs
          .map((im, i) => `
            <button class="thumb-btn ${i === currentSlideIdx ? "active" : ""}" data-thumb="${i}" aria-label="View image ${i + 1}">
              <img src="${im.src}" alt="" />
            </button>
          `)
          .join("");

    carouselThumbs.querySelectorAll("[data-thumb]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentSlideIdx = Number(btn.dataset.thumb);
        renderSlide();
      });
    });
  }

  carouselPrev.addEventListener("click", () => {
    const imgs = currentProjectList[currentProjectIdx].images;
    currentSlideIdx = (currentSlideIdx - 1 + imgs.length) % imgs.length;
    renderSlide();
  });

  carouselNext.addEventListener("click", () => {
    const imgs = currentProjectList[currentProjectIdx].images;
    currentSlideIdx = (currentSlideIdx + 1) % imgs.length;
    renderSlide();
  });

  document.getElementById("prevProjectBtn").addEventListener("click", () => {
    const prevIdx = (currentProjectIdx - 1 + currentProjectList.length) % currentProjectList.length;
    openModal(prevIdx);
  });

  document.getElementById("nextProjectBtn").addEventListener("click", () => {
    const nextIdx = (currentProjectIdx + 1) % currentProjectList.length;
    openModal(nextIdx);
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  // LIGHTBOX
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");

  function openLightbox(imgs, startIdx = 0) {
    lightboxImages = imgs;
    lightboxIdx = startIdx;
    renderLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function renderLightbox() {
    const item = lightboxImages[lightboxIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "";
    lightboxCap.textContent = item.caption || "";
    const single = lightboxImages.length <= 1;
    lbPrev.classList.toggle("hidden", single);
    lbNext.classList.toggle("hidden", single);
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (!modal.classList.contains("open")) {
      document.body.classList.remove("modal-open");
    }
  }

  document.getElementById("openLightbox").addEventListener("click", () => {
    openLightbox(currentProjectList[currentProjectIdx].images, currentSlideIdx);
  });
  carouselImg.addEventListener("click", () => {
    openLightbox(currentProjectList[currentProjectIdx].images, currentSlideIdx);
  });
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
  lbPrev.addEventListener("click", () => {
    lightboxIdx = (lightboxIdx - 1 + lightboxImages.length) % lightboxImages.length;
    renderLightbox();
  });
  lbNext.addEventListener("click", () => {
    lightboxIdx = (lightboxIdx + 1) % lightboxImages.length;
    renderLightbox();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    if (lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lightboxImages.length > 1) lbPrev.click();
      if (e.key === "ArrowRight" && lightboxImages.length > 1) lbNext.click();
      return;
    }
    if (modal.classList.contains("open")) {
      if (e.key === "Escape") closeModal();
      const imgs = currentProjectList[currentProjectIdx].images;
      if (e.key === "ArrowLeft" && imgs.length > 1) carouselPrev.click();
      if (e.key === "ArrowRight" && imgs.length > 1) carouselNext.click();
    }
  });

  // Copy to clipboard + toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast(`Copied: ${btn.dataset.copy}`);
      } catch {
        showToast(`Select & copy: ${btn.dataset.copy}`);
      }
    });
  });

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll Progress + Active Navbar Highlight
  const scrollBar = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");
  const sections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...document.querySelectorAll(".nav-link")];

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : "0%";
    navbar.classList.toggle("scrolled", scrollTop > 40);

    let current = "home";
    for (const sec of sections) {
      if (scrollTop >= sec.offsetTop - 160) current = sec.id;
    }
    navItems.forEach(a => {
      a.classList.toggle("active", a.dataset.section === current);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Subtle Hero Mouse Parallax
  const vfCard = document.querySelector(".viewfinder-card");
  if (vfCard && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      vfCard.style.transform = `perspective(1000px) rotateY(${x * 0.6}deg) rotateX(${-y * 0.6}deg)`;
    }, { passive: true });
  }

  // Initial render
  renderExperience();
  renderCategories();
  renderProjects();

  // Scroll Reveal Observer
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
})();
