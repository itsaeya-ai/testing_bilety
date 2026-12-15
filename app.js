(() => {
  const allTickets = [
    ...(window.TICKETS_1_15 || []),
    ...(window.TICKETS_16_30 || [])
  ].sort((a, b) => a.number - b.number);

  const allTerms = window.TERMS_DATA || [];

  const STORAGE_SEEN = "qa_seen_tickets_v1";
  const STORAGE_THEME = "qa_theme_v1";

  let currentTicketNumber = null;
  let returnTicketNumber = null;
  let seenTickets = new Set(JSON.parse(localStorage.getItem(STORAGE_SEEN) || "[]"));
  let unvisitedPool = [];
  let activeTermCategory = "Все";

  // Tabs
  const tabTickets = document.getElementById("tabTickets");
  const tabTerms = document.getElementById("tabTerms");
  const tabPractice = document.getElementById("tabPractice");
  const ticketsSection = document.getElementById("ticketsSection");
  const termsSection = document.getElementById("termsSection");
  const practiceSection = document.getElementById("practiceSection");

  // Tickets UI
  const drawTicketBtn = document.getElementById("drawTicketBtn");
  const emptyDrawBtn = document.getElementById("emptyDrawBtn");
  const prevTicketBtn = document.getElementById("prevTicketBtn");
  const nextTicketBtn = document.getElementById("nextTicketBtn");
  const selfCheckToggle = document.getElementById("selfCheckToggle");
  const searchInput = document.getElementById("searchInput");
  const toggleAllBtn = document.getElementById("toggleAllBtn");
  const ticketsDrawer = document.getElementById("ticketsDrawer");
  const ticketsGrid = document.getElementById("ticketsGrid");
  const drawerCount = document.getElementById("drawerCount");
  const resetProgressBtn = document.getElementById("resetProgressBtn");
  const progressPill = document.getElementById("progressPill");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const emptyState = document.getElementById("emptyState");
  const ticketView = document.getElementById("ticketView");
  const ticketNumberHeading = document.getElementById("ticketNumberHeading");
  const q1Text = document.getElementById("q1Text");
  const q2Text = document.getElementById("q2Text");
  const q3Text = document.getElementById("q3Text");
  const a1Content = document.getElementById("a1Content");
  const a2Content = document.getElementById("a2Content");
  const a3Content = document.getElementById("a3Content");
  const revealBtns = document.querySelectorAll(".reveal-btn");

  // Terms UI
  const termSearchInput = document.getElementById("termSearchInput");
  const termCategories = document.getElementById("termCategories");
  const termsList = document.getElementById("termsList");
  const termsCountPill = document.getElementById("termsCountPill");
  const termsBackBar = document.getElementById("termsBackBar");
  const termsBackLabel = document.getElementById("termsBackLabel");
  const backToTicketBtn = document.getElementById("backToTicketBtn");

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    themeIcon.textContent = saved === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_THEME, next);
    themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
  }

  function switchTab(tabName) {
    tabTickets.classList.toggle("active", tabName === "tickets");
    tabTerms.classList.toggle("active", tabName === "terms");
    tabPractice.classList.toggle("active", tabName === "practice");

    ticketsSection.classList.toggle("hidden", tabName !== "tickets");
    termsSection.classList.toggle("hidden", tabName !== "terms");
    practiceSection.classList.toggle("hidden", tabName !== "practice");
  }

  function refillPool() {
    unvisitedPool = allTickets
      .map((t) => t.number)
      .filter((num) => num !== currentTicketNumber);
  }

  function drawRandomTicket() {
    if (allTickets.length === 0) return;

    drawTicketBtn.classList.remove("rolling");
    void drawTicketBtn.offsetWidth;
    drawTicketBtn.classList.add("rolling");

    if (unvisitedPool.length === 0) {
      refillPool();
    }
    const idx = Math.floor(Math.random() * unvisitedPool.length);
    const chosenNumber = unvisitedPool.splice(idx, 1)[0];
    showTicket(chosenNumber);
  }

  function showTicket(number) {
    const ticket = allTickets.find((t) => t.number === number);
    if (!ticket) return;

    currentTicketNumber = ticket.number;
    seenTickets.add(ticket.number);
    localStorage.setItem(STORAGE_SEEN, JSON.stringify([...seenTickets]));

    emptyState.classList.add("hidden");
    ticketView.classList.remove("hidden");

    ticketNumberHeading.textContent = `БИЛЕТ № ${ticket.number}`;
    q1Text.innerHTML = ticket.q1;
    q2Text.innerHTML = ticket.q2;
    q3Text.innerHTML = ticket.q3;
    a1Content.innerHTML = ticket.a1;
    a2Content.innerHTML = ticket.a2;
    a3Content.innerHTML = ticket.a3;

    applySelfCheckMode();
    updateNavButtons();
    updateProgress();
    renderTicketsGrid(searchInput.value);

    ticketView.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function applySelfCheckMode() {
    const hide = selfCheckToggle.checked;
    [a1Content, a2Content, a3Content].forEach((el) => {
      el.classList.toggle("blurred", hide);
    });
    revealBtns.forEach((btn) => {
      btn.classList.toggle("hidden", !hide);
    });
  }

  function updateNavButtons() {
    if (currentTicketNumber === null) {
      prevTicketBtn.disabled = true;
      nextTicketBtn.disabled = true;
      return;
    }
    prevTicketBtn.disabled = currentTicketNumber <= 1;
    nextTicketBtn.disabled = currentTicketNumber >= allTickets.length;
  }

  function updateProgress() {
    progressPill.textContent = `Просмотрено: ${seenTickets.size} / ${allTickets.length}`;
  }

  function stripTags(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || "").toLowerCase();
  }

  function renderTicketsGrid(query = "") {
    const q = query.trim().toLowerCase();
    const filtered = allTickets.filter((t) => {
      if (!q) return true;
      if (String(t.number) === q || `билет ${t.number}`.includes(q)) return true;
      return (
        stripTags(t.q1).includes(q) ||
        stripTags(t.q2).includes(q) ||
        stripTags(t.q3).includes(q) ||
        stripTags(t.a1).includes(q) ||
        stripTags(t.a2).includes(q) ||
        stripTags(t.a3).includes(q)
      );
    });

    drawerCount.textContent = q
      ? `Найдено билетов: ${filtered.length} из ${allTickets.length}`
      : `Все билеты (${allTickets.length})`;

    ticketsGrid.innerHTML = "";
    filtered.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ticket-chip";
      if (seenTickets.has(t.number)) btn.classList.add("seen");
      if (t.number === currentTicketNumber) btn.classList.add("active");
      btn.textContent = t.number;
      btn.title = `Билет №${t.number}: ${stripTags(t.q1)}`;
      btn.addEventListener("click", () => showTicket(t.number));
      ticketsGrid.appendChild(btn);
    });
  }

  // ===== Terms Dictionary =====
  function renderTermCategories() {
    const cats = ["Все", ...new Set(allTerms.map((t) => t.category))];
    termCategories.innerHTML = "";
    cats.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-chip" + (cat === activeTermCategory ? " active" : "");
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeTermCategory = cat;
        renderTermCategories();
        renderTerms(termSearchInput.value);
      });
      termCategories.appendChild(btn);
    });
  }

  function renderTerms(query = "", highlightId = null) {
    const q = query.trim().toLowerCase();
    const filtered = allTerms.filter((item) => {
      const matchCat = activeTermCategory === "Все" || item.category === activeTermCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.simple.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      );
    });

    termsCountPill.textContent = `${filtered.length} из ${allTerms.length}`;
    termsList.innerHTML = "";

    if (filtered.length === 0) {
      termsList.innerHTML = `<div class="empty-card"><p>Термин не найден. Попробуйте другой запрос.</p></div>`;
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "term-card";
      card.id = `term-${item.id}`;
      if (highlightId && item.id === highlightId) {
        card.classList.add("highlighted");
      }

      card.innerHTML = `
        <div class="term-card-top">
          <h3 class="term-title">${item.term}</h3>
          <span class="term-cat-badge">${item.category}</span>
        </div>
        <p class="term-simple">${item.simple}</p>
        <p class="term-example"><strong>Пример:</strong> ${item.example}</p>
      `;
      termsList.appendChild(card);
    });
  }

  function openTermFromTicket(termId) {
    returnTicketNumber = currentTicketNumber;
    if (returnTicketNumber) {
      termsBackLabel.textContent = `Вы перешли из Билета № ${returnTicketNumber}`;
      termsBackBar.classList.remove("hidden");
    } else {
      termsBackBar.classList.add("hidden");
    }

    activeTermCategory = "Все";
    termSearchInput.value = "";
    renderTermCategories();
    renderTerms("", termId);
    switchTab("terms");

    requestAnimationFrame(() => {
      const target = document.getElementById(`term-${termId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => target.classList.remove("highlighted"), 2600);
      }
    });
  }

  // Event delegation for clickable terms inside tickets
  document.addEventListener("click", (e) => {
    const link = e.target.closest(".term-link");
    if (!link) return;
    const termId = link.dataset.term;
    if (termId) {
      openTermFromTicket(termId);
    }
  });

  backToTicketBtn.addEventListener("click", () => {
    switchTab("tickets");
    if (returnTicketNumber) {
      showTicket(returnTicketNumber);
    }
  });

  tabTickets.addEventListener("click", () => switchTab("tickets"));
  tabTerms.addEventListener("click", () => {
    if (!currentTicketNumber) {
      termsBackBar.classList.add("hidden");
    }
    switchTab("terms");
  });
  tabPractice.addEventListener("click", () => switchTab("practice"));

  drawTicketBtn.addEventListener("click", drawRandomTicket);
  emptyDrawBtn.addEventListener("click", drawRandomTicket);

  prevTicketBtn.addEventListener("click", () => {
    if (currentTicketNumber > 1) showTicket(currentTicketNumber - 1);
  });

  nextTicketBtn.addEventListener("click", () => {
    if (currentTicketNumber < allTickets.length) showTicket(currentTicketNumber + 1);
  });

  selfCheckToggle.addEventListener("change", applySelfCheckMode);

  revealBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) {
        target.classList.remove("blurred");
        btn.classList.add("hidden");
      }
    });
  });

  toggleAllBtn.addEventListener("click", () => {
    const isHidden = ticketsDrawer.classList.toggle("hidden");
    toggleAllBtn.textContent = isHidden ? "Все 30 билетов ▾" : "Скрыть список ▴";
  });

  searchInput.addEventListener("input", () => {
    if (searchInput.value.trim() && ticketsDrawer.classList.contains("hidden")) {
      ticketsDrawer.classList.remove("hidden");
      toggleAllBtn.textContent = "Скрыть список ▴";
    }
    renderTicketsGrid(searchInput.value);
  });

  termSearchInput.addEventListener("input", () => {
    renderTerms(termSearchInput.value);
  });

  resetProgressBtn.addEventListener("click", () => {
    seenTickets.clear();
    localStorage.removeItem(STORAGE_SEEN);
    unvisitedPool = [];
    updateProgress();
    renderTicketsGrid(searchInput.value);
  });

  themeToggle.addEventListener("click", toggleTheme);

  initTheme();
  updateProgress();
  renderTicketsGrid();
  renderTermCategories();
  renderTerms();
})();
