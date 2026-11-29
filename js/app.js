(() => {
  const $ = id => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const state = { lang: "en", screen: "welcome", type: null, index: 0, answers: [], name: "", result: null, submitted: false };
  const screens = { welcome: $("welcomeScreen"), quiz: $("quizScreen"), completion: $("completionScreen"), results: $("resultsScreen") };
  const letters = ["A", "B", "C", "D"];
  const TOTAL = 5;

  function t(key) { return I18N[state.lang][key]; }

  function show(name, focusHeading = true) {
    Object.values(screens).forEach(s => s.classList.remove("active"));
    screens[name].classList.add("active");
    state.screen = name;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    if (focusHeading) {
      const h = screens[name].querySelector("h1, h2");
      if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    }
  }

  function applyLanguage() {
    const ar = state.lang === "ar";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (I18N[state.lang][key] !== undefined) el.innerHTML = I18N[state.lang][key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = I18N[state.lang][el.dataset.i18nPlaceholder]; });
    $("languageLabel").textContent = ar ? "English" : "العربية";
    $("languageToggle").setAttribute("aria-label", ar ? "Switch to English" : "التبديل إلى العربية");
    if (state.type) $("quizTypeLabel").textContent = state.type === "pre" ? t("preTitle") : t("postTitle");
    if (state.screen === "quiz") renderQuestion();
    if (state.screen === "results" && state.result) renderResults();
    $("nameError").textContent = "";
    $("participantName").classList.remove("invalid");
  }

  function toast(message) {
    const el = $("toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function start(type) {
    const input = $("participantName");
    const name = input.value.trim();
    if (!name) {
      input.classList.add("invalid");
      $("nameError").textContent = t("enterName");
      input.focus();
      toast(t("enterName"));
      return;
    }
    state.name = name; state.type = type; state.index = 0;
    state.answers = Array(TOTAL).fill(null); state.submitted = false; state.result = null;
    $("quizTypeLabel").textContent = type === "pre" ? t("preTitle") : t("postTitle");
    renderQuestion();
    show("quiz", false);
    $("questionText").focus({ preventScroll: true });
  }

  function renderQuestion(moveFocus = false) {
    const q = QUESTION_BANK[state.type][state.index];
    const data = state.lang === "ar" ? q.ar : q.en;
    const n = state.index + 1;
    $("progressNumber").textContent = String(n).padStart(2, "0");
    $("progressFill").style.width = (n / TOTAL * 100) + "%";
    $("progressTrack").setAttribute("aria-valuenow", n);
    $("questionCount").textContent = `${t("question")} ${String(n).padStart(2, "0")} ${t("of")} 05`;
    $("questionCategory").textContent = t("category")[q.category];
    $("questionIcon").textContent = q.icon;
    $("questionText").textContent = data.q;

    const list = $("answersList");
    list.innerHTML = "";
    data.a.forEach((answer, i) => {
      const selected = state.answers[state.index] === i;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "answer-option" + (selected ? " selected" : "");
      b.setAttribute("aria-pressed", selected ? "true" : "false");
      const letter = document.createElement("span");
      letter.className = "answer-letter"; letter.textContent = letters[i]; letter.setAttribute("aria-hidden", "true");
      const text = document.createElement("span");
      text.className = "answer-text"; text.textContent = answer;
      b.append(letter, text);
      b.addEventListener("click", () => {
        state.answers[state.index] = i;
        [...list.children].forEach((c, j) => {
          c.classList.toggle("selected", j === i);
          c.setAttribute("aria-pressed", j === i ? "true" : "false");
        });
        $("validationMessage").textContent = "";
      });
      list.appendChild(b);
    });

    $("previousQuestion").classList.toggle("hidden", state.index === 0);
    $("nextQuestion").classList.toggle("hidden", state.index === TOTAL - 1);
    $("submitQuiz").classList.toggle("hidden", state.index !== TOTAL - 1);
    $("validationMessage").textContent = "";
    if (moveFocus) $("questionText").focus({ preventScroll: true });
  }

  function next() {
    if (state.answers[state.index] === null) { $("validationMessage").textContent = t("answerRequired"); return; }
    state.index++;
    renderQuestion(true);
    $("quizScreen").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  function submit() {
    if (state.submitted) return;
    if (state.answers.some(a => a === null)) { $("validationMessage").textContent = t("allRequired"); return; }
    state.submitted = true;
    state.result = calculateResult(QUESTION_BANK[state.type], state.answers, state.name, state.type);
    try { localStorage.setItem("connect-last-result", JSON.stringify(state.result)); } catch (e) {}
    show("completion");
  }

  function renderResults() {
    const r = state.result; if (!r) return;
    const ar = state.lang === "ar";
    const pass = r.score > 50;
    $("resultType").textContent = r.type === "pre" ? t("preLabel") : t("postLabel");
    $("scoreValue").textContent = r.score + "%";
    $("scoreRing").style.background = `conic-gradient(#F28C28 ${r.score * 3.6}deg, #EAF2FC ${r.score * 3.6}deg 360deg)`;
    $("scoreRing").setAttribute("aria-label", `${t("yourScore")}: ${r.score}%`);
    $("resultName").textContent = r.name;
    $("resultDate").textContent = new Date(r.date).toLocaleDateString(ar ? "ar-EG" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
    $("correctCount").textContent = r.correct;
    $("incorrectCount").textContent = r.incorrect;
    $("totalCount").textContent = r.total;
    $("resultStatusText").textContent = pass ? t("passed") : t("keepGoing");
    $("resultStatus").classList.toggle("is-pass", pass);
    $("motivationText").textContent = pass ? t("excellent") : t("encourage");
    $("reportYear").textContent = new Date(r.date).getFullYear();
  }

  async function download() {
    if (!state.result) return;
    const blob = await createResultImage(state.result, state.lang);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `community-workshop-result-${state.result.type}.png`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    toast(t("imageSaved"));
  }

  $("startPre").addEventListener("click", () => start("pre"));
  $("startPost").addEventListener("click", () => start("post"));
  $("participantName").addEventListener("input", () => { $("participantName").classList.remove("invalid"); $("nameError").textContent = ""; });
  $("languageToggle").addEventListener("click", () => { state.lang = state.lang === "en" ? "ar" : "en"; applyLanguage(); });
  $("previousQuestion").addEventListener("click", () => { if (state.index > 0) { state.index--; renderQuestion(true); } });
  $("nextQuestion").addEventListener("click", next);
  $("submitQuiz").addEventListener("click", submit);
  $("backHome").addEventListener("click", () => show("welcome"));
  $("brandHome").addEventListener("click", e => { e.preventDefault(); show("welcome"); });
  $("viewResults").addEventListener("click", () => { renderResults(); show("results"); });
  $("resultsHome").addEventListener("click", () => show("welcome"));
  $("downloadImage").addEventListener("click", download);
  $("shareWhatsApp").addEventListener("click", async () => {
    if (!state.result) return;
    const status = await shareResult(state.result, state.lang);
    if (status === "fallback") toast(t("whatsAppFallback"));
    else if (status === "cancelled") { /* user dismissed the share sheet */ }
    else toast(state.lang === "ar" ? "تم فتح خيارات المشاركة." : "Sharing options opened.");
  });
  $("newAssessment").addEventListener("click", () => {
    if (!confirm(t("newConfirm"))) return;
    state.result = null; state.answers = []; state.type = null; state.submitted = false;
    $("participantName").value = "";
    show("welcome");
  });

  $("footerYear").textContent = new Date().getFullYear();
  applyLanguage();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
  }
})();
