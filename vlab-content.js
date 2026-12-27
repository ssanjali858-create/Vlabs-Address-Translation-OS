document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".sidebar-link");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll(".vlabs-section");
  const crumbSep = document.getElementById("crumb-sep");
  const crumbActive = document.getElementById("crumb-active");
  const workspaceRow = document.getElementById("vlabs-workspace-row");
  const toggleBtn = document.getElementById("sidebar-toggle");
  const mobileModal = document.getElementById("mobileNavModal");
  const mobileModalClose = document.getElementById("mobile-modal-close");

  const isMobileViewport = () => window.innerWidth <= 780;

  function openSection(targetId) {
    navLinks.forEach((btn) => btn.classList.toggle("active", btn.dataset.target === targetId));
    mobileLinks.forEach((btn) => btn.classList.toggle("active", btn.dataset.target === targetId));
    sections.forEach((sec) => sec.classList.toggle("active", sec.id === targetId));

    const activeBtn = document.querySelector(`.sidebar-link[data-target="${targetId}"]`);
    const label = activeBtn ? activeBtn.textContent.trim() : "";
    if (crumbSep && crumbActive) {
      if (targetId === "aim") {
        crumbSep.classList.add("d-none");
        crumbActive.textContent = "";
      } else {
        crumbSep.classList.remove("d-none");
        crumbActive.textContent = label;
      }
    }
  }

  function closeMobileModal() {
    if (mobileModal) mobileModal.classList.add("d-none");
    if (toggleBtn && isMobileViewport()) toggleBtn.setAttribute("aria-expanded", "false");
  }

  function openMobileModal() {
    if (mobileModal) mobileModal.classList.remove("d-none");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
  }

  navLinks.forEach((btn) => btn.addEventListener("click", () => openSection(btn.dataset.target)));
  mobileLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      openSection(btn.dataset.target);
      closeMobileModal();
    });
  });

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openSection(el.dataset.nav);
      closeMobileModal();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (isMobileViewport()) {
        const isClosed = mobileModal && mobileModal.classList.contains("d-none");
        if (isClosed) openMobileModal();
        else closeMobileModal();
      } else if (workspaceRow) {
        const willClose = !workspaceRow.classList.contains("sidebar-closed");
        workspaceRow.classList.toggle("sidebar-closed", willClose);
        toggleBtn.setAttribute("aria-expanded", String(!willClose));
      }
    });
  }

  if (mobileModalClose) mobileModalClose.addEventListener("click", closeMobileModal);
  if (mobileModal) {
    mobileModal.addEventListener("click", (e) => {
      if (e.target === mobileModal) closeMobileModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileModal();
  });

  window.addEventListener("resize", () => {
    if (!isMobileViewport()) closeMobileModal();
  });

  const stars = document.querySelectorAll(".star-icon");
  let selectedStars = 3;

  function renderStars(count) {
    stars.forEach((btn) => {
      const val = Number(btn.dataset.star);
      btn.innerHTML = val <= count ? "&#9733;" : "&#9734;";
    });
  }

  stars.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedStars = Number(btn.dataset.star);
      renderStars(selectedStars);
    });
  });

  const rateBtn = document.getElementById("rate-me-btn");
  if (rateBtn) {
    rateBtn.addEventListener("click", () => {
      openSection("feedback");
      alert(`Selected rating: ${selectedStars}/5. Add any comments in the Feedback section.`);
    });
  }

  function openBugFeedback() {
    openSection("feedback");
    const box = document.getElementById("fb-comments");
    if (box && !box.value) box.value = "[Bug Report] ";
  }

  const bugBtn = document.getElementById("report-bug-btn");
  if (bugBtn) bugBtn.addEventListener("click", openBugFeedback);

  const fabBugBtn = document.getElementById("floating-bug-btn");
  if (fabBugBtn) fabBugBtn.addEventListener("click", openBugFeedback);

  initQuiz("pretest-container", pretestQuestions, "pre");
  initQuiz("posttest-container", posttestQuestions, "post");
  initFeedbackForm();
  initAddressTranslationSimulator();
});

const optionLetters = ["a", "b", "c", "d"];

const pretestQuestions = [
  {
    q: "1. In a 32-bit paged virtual address space with 4 KB (2^12 byte) pages, how many bits form the offset?",
    options: ["10 bits", "12 bits", "20 bits", "22 bits"],
    answer: 1,
    explanation: "Offset width equals log2(Page Size) = log2(4096) = 12 bits."
  },
  {
    q: "2. Which MMU structure caches recent virtual-to-physical translations for associative lookup?",
    options: ["PCB", "TLB", "Interrupt Vector Table", "Inode Table"],
    answer: 1,
    explanation: "The Translation Lookaside Buffer (TLB) reduces memory-reference overhead."
  },
  {
    q: "3. Which check raises a hardware fault during segmentation?",
    options: ["Offset >= segment limit", "Base is even", "TLB hit ratio > 0.5", "Page size is power of 2"],
    answer: 0,
    explanation: "Valid segment offsets must satisfy 0 <= offset < limit."
  },
  {
    q: "4. What does a valid/present bit of 0 in a Page Table Entry indicate?",
    options: ["Read-only frame", "Non-resident page (page fault)", "DMA lock", "Invalid TLB tag"],
    answer: 1,
    explanation: "A clear valid bit signals that the page is not currently resident in physical memory."
  },
  {
    q: "5. Without a TLB, how many main-memory reads occur in single-level paging per data access?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "One access fetches the PTE; the second reads or writes the target byte."
  }
];

const posttestQuestions = [
  {
    q: "1. With m = 100 ns, TLB lookup t = 10 ns, 1-level paging, and hit ratio h = 0.8, what is EAT?",
    options: ["110 ns", "130 ns", "190 ns", "210 ns"],
    answer: 1,
    explanation: "EAT = 0.8*(10 + 100) + 0.2*(10 + 200) = 130 ns."
  },
  {
    q: "2. For 16-bit logical address 0x0345 with 256-byte pages, what are p and d?",
    options: ["p = 0x03, d = 0x45", "p = 0x34, d = 0x05", "p = 0x00, d = 0x345", "p = 0x034, d = 0x5"],
    answer: 0,
    explanation: "256 B = 2^8 B -> lower 8 bits are offset 0x45; upper bits are page 0x03."
  },
  {
    q: "3. What happens if a valid PTE specifies frame 20 on a 16-frame physical memory?",
    options: ["TLB hit", "Out-of-range frame error", "Compaction", "Automatic TLB flush"],
    answer: 1,
    explanation: "Physical frame numbers must lie in [0, frameCount - 1]."
  },
  {
    q: "4. How does segmented paging mitigate external fragmentation?",
    options: ["Merges segments", "Pages each segment into fixed-size frames", "Disables limit checks", "Drops offsets"],
    answer: 1,
    explanation: "Paging segments allows non-contiguous physical frame allocation."
  },
  {
    q: "5. Which entry does LRU evict on a full TLB miss?",
    options: ["Most recently used", "Smallest frame ID", "Least recently used", "Highest valid bit"],
    answer: 2,
    explanation: "LRU evicts the entry unused for the longest time."
  }
];

function formatChoiceLabel(idx, text) {
  return `(${optionLetters[idx] || idx + 1}) ${text}`;
}

function initQuiz(containerId, items, prefix) {
  const host = document.getElementById(containerId);
  if (!host) return;

  host.innerHTML = `
    <form id="${prefix}-quiz-form">
      ${items.map((item, idx) => `
        <div class="quiz-item">
          <div class="quiz-q">${item.q}</div>
          ${item.options.map((opt, oIdx) => `
            <label class="quiz-opt">
              <input type="radio" name="${prefix}-q${idx}" value="${oIdx}" />
              <span class="quiz-opt-letter">${optionLetters[oIdx]})</span>
              <span>${opt}</span>
            </label>
          `).join("")}
          <div class="quiz-fb" id="${prefix}-fb-${idx}"></div>
        </div>
      `).join("")}
      <div class="quiz-actions">
        <button type="submit" class="vlabs-pill-btn">Submit</button>
        <button type="button" class="btn-secondary-flat" id="${prefix}-reset">Reset</button>
        <span class="quiz-score" id="${prefix}-score"></span>
      </div>
    </form>
  `;

  const form = document.getElementById(`${prefix}-quiz-form`);
  const resetBtn = document.getElementById(`${prefix}-reset`);
  const scoreEl = document.getElementById(`${prefix}-score`);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let score = 0;
    items.forEach((item, idx) => {
      const picked = form.querySelector(`input[name="${prefix}-q${idx}"]:checked`);
      const fb = document.getElementById(`${prefix}-fb-${idx}`);
      fb.className = "quiz-fb";
      const ansFormatted = formatChoiceLabel(item.answer, item.options[item.answer]);

      if (!picked) {
        fb.classList.add("err");
        fb.textContent = `Not answered. Correct answer: ${ansFormatted}. ${item.explanation}`;
      } else if (Number(picked.value) === item.answer) {
        score++;
        fb.classList.add("ok");
        fb.textContent = `Correct! ${item.explanation}`;
      } else {
        fb.classList.add("err");
        fb.textContent = `Incorrect. Correct answer: ${ansFormatted}. ${item.explanation}`;
      }
    });
    scoreEl.textContent = `Score: ${score} / ${items.length}`;
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    scoreEl.textContent = "";
    items.forEach((_, idx) => {
      const fb = document.getElementById(`${prefix}-fb-${idx}`);
      fb.className = "quiz-fb";
      fb.textContent = "";
    });
  });
}

function initFeedbackForm() {
  const form = document.getElementById("vlab-feedback-form");
  const status = document.getElementById("fb-status");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fb-name").value.trim();
    const record = {
      name,
      email: document.getElementById("fb-email").value.trim(),
      comments: document.getElementById("fb-comments").value.trim(),
      submittedAt: new Date().toISOString()
    };
    const key = "vlabs_os_addr_feedback_entries";
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    list.push(record);
    localStorage.setItem(key, JSON.stringify(list));

    status.className = "fb-status show";
    status.textContent = `Thank you, ${name}. Your feedback has been recorded.`;
    form.reset();
  });
}

function initAddressTranslationSimulator() {
  const container = document.getElementById("simulator-container");
  if (!container) return;

  const state = {
    mode: "seg_paging",
    addrWidth: 16,
    pageSize: 256,
    frameCount: 16,
    tlbCapacity: 4,
    segBits: 2,
    logicalAddr: 0x0542,
    tlbHitTime: 15,
    memTime: 100,
    faultPenalty: 5000,
    tlb: [],
    segments: [
      { id: 0, base: 0, limit: 2048, valid: true },
      { id: 1, base: 2048, limit: 1536, valid: true },
      { id: 2, base: 4096, limit: 1024, valid: true },
      { id: 3, base: 0, limit: 512, valid: false }
    ],
    pageTables: {},
    stats: { total: 0, tlbHits: 0, tlbMisses: 0, pageFaults: 0, segFaults: 0, frameErrors: 0, accumulatedNs: 0 },
    lastResult: null
  };

  function initTables() {
    state.pageTables = {};
    const segCount = state.mode === "seg_paging" ? (1 << state.segBits) : 1;
    const offsetBits = Math.max(1, Math.round(Math.log2(state.pageSize)));
    const pageBits = Math.max(1, state.addrWidth - (state.mode === "seg_paging" ? state.segBits : 0) - offsetBits);
    const pageCount = Math.min(1 << pageBits, 16);
    for (let s = 0; s < segCount; s++) {
      for (let p = 0; p < pageCount; p++) {
        state.pageTables[`${s}:${p}`] = {
          frame: (s * 3 + p * 2 + 1) % state.frameCount,
          valid: !((s === 0 && p === 3) || (s === 1 && p === 2))
        };
      }
    }
  }

  function parseAddr(raw) {
    const c = String(raw).trim().toLowerCase();
    if (c.startsWith("0x")) return parseInt(c.slice(2), 16);
    if (c.startsWith("0b")) return parseInt(c.slice(2), 2);
    return Number(c);
  }

  function decompose(addr) {
    const offsetBits = Math.max(1, Math.round(Math.log2(state.pageSize)));
    const offset = addr & ((1 << offsetBits) - 1);
    if (state.mode === "seg_paging") {
      const segBits = Math.min(state.segBits, Math.max(1, state.addrWidth - offsetBits - 1));
      const pageBits = Math.max(1, state.addrWidth - segBits - offsetBits);
      return {
        seg: (addr >>> (offsetBits + pageBits)) & ((1 << segBits) - 1),
        page: (addr >>> offsetBits) & ((1 << pageBits) - 1),
        offset,
        segBits,
        pageBits,
        offsetBits
      };
    }
    const pageBits = Math.max(1, state.addrWidth - offsetBits);
    return {
      seg: 0,
      page: (addr >>> offsetBits) & ((1 << pageBits) - 1),
      offset,
      segBits: 0,
      pageBits,
      offsetBits
    };
  }

  function insertTlb(seg, page, frame, tick) {
    if (state.tlbCapacity <= 0) return;
    const i = state.tlb.findIndex((e) => e.seg === seg && e.page === page);
    if (i >= 0) {
      state.tlb[i].frame = frame;
      state.tlb[i].lastUsed = tick;
      return;
    }
    if (state.tlb.length >= state.tlbCapacity) {
      state.tlb.sort((a, b) => a.lastUsed - b.lastUsed);
      state.tlb.shift();
    }
    state.tlb.push({ seg, page, frame, lastUsed: tick });
  }

  function translate(addr, record = true) {
    const maxAddr = Math.pow(2, state.addrWidth);
    const fields = decompose(addr);
    const tick = state.stats.total + 1;
    const trace = [];

    if (!Number.isInteger(addr) || addr < 0 || addr >= maxAddr) {
      if (record) state.stats.total++;
      return {
        status: "FAULT",
        reason: `Address out of ${state.addrWidth}-bit range [0, ${maxAddr - 1}]`,
        fields,
        physAddr: null,
        trace: [`Logical address ${addr} exceeds ${state.addrWidth}-bit address space.`]
      };
    }

    trace.push(
      `Decomposed 0x${addr.toString(16).toUpperCase()} into ` +
      (state.mode === "seg_paging" ? `seg s=${fields.seg} (${fields.segBits}b), ` : "") +
      `page p=${fields.page} (${fields.pageBits}b), offset d=${fields.offset} (${fields.offsetBits}b).`
    );

    const hit = state.tlb.find((e) => e.seg === fields.seg && e.page === fields.page);
    if (hit && hit.frame < state.frameCount) {
      hit.lastUsed = tick;
      const physAddr = hit.frame * state.pageSize + fields.offset;
      trace.push(`TLB HIT: (${fields.seg}, ${fields.page}) -> frame ${hit.frame}.`);
      trace.push(`Physical Address = ${hit.frame} * ${state.pageSize} + ${fields.offset} = ${physAddr}.`);
      if (record) {
        state.stats.total++;
        state.stats.tlbHits++;
        state.stats.accumulatedNs += state.tlbHitTime + state.memTime;
      }
      return { status: "TLB HIT", reason: "Served from TLB", fields, physAddr, trace };
    }

    trace.push(`TLB MISS for (${fields.seg}, ${fields.page}).`);
    let latency = state.tlbHitTime + state.memTime;

    if (state.mode === "seg_paging") {
      const segDesc = state.segments[fields.seg];
      if (!segDesc || !segDesc.valid) {
        if (record) {
          state.stats.total++;
          state.stats.tlbMisses++;
          state.stats.segFaults++;
          state.stats.accumulatedNs += latency;
        }
        return { status: "SEG FAULT", reason: `Segment ${fields.seg} invalid`, fields, physAddr: null, trace: [...trace, "Segment descriptor invalid."] };
      }
      const segOffset = fields.page * state.pageSize + fields.offset;
      if (segOffset >= segDesc.limit) {
        if (record) {
          state.stats.total++;
          state.stats.tlbMisses++;
          state.stats.segFaults++;
          state.stats.accumulatedNs += latency;
        }
        return { status: "SEG FAULT", reason: `Limit violation (${segOffset} >= ${segDesc.limit})`, fields, physAddr: null, trace: [...trace, "Segment limit check failed."] };
      }
      latency += state.memTime;
      trace.push(`Segment ${fields.seg} limit check passed (${segOffset} < ${segDesc.limit}).`);
    }

    const key = `${fields.seg}:${fields.page}`;
    const pte = state.pageTables[key] || { frame: fields.page % state.frameCount, valid: true };
    latency += state.memTime;

    if (!pte.valid) {
      if (record) {
        state.stats.total++;
        state.stats.tlbMisses++;
        state.stats.pageFaults++;
        state.stats.accumulatedNs += latency + state.faultPenalty;
      }
      return { status: "PAGE FAULT", reason: `PTE[${key}] valid = 0 (non-resident)`, fields, physAddr: null, trace: [...trace, `Page fault on ${key}.`] };
    }

    if (pte.frame < 0 || pte.frame >= state.frameCount) {
      if (record) {
        state.stats.total++;
        state.stats.tlbMisses++;
        state.stats.frameErrors++;
        state.stats.accumulatedNs += latency;
      }
      return { status: "FRAME ERROR", reason: `Frame ${pte.frame} out of range`, fields, physAddr: null, trace: [...trace, "Frame index out of bounds."] };
    }

    insertTlb(fields.seg, fields.page, pte.frame, tick);
    const physAddr = pte.frame * state.pageSize + fields.offset;
    trace.push(`PTE[${key}] -> frame ${pte.frame} (cached in TLB). Physical Address = ${physAddr}.`);
    if (record) {
      state.stats.total++;
      state.stats.tlbMisses++;
      state.stats.accumulatedNs += latency;
    }
    return { status: "TLB MISS -> OK", reason: "Translated via page table", fields, physAddr, trace };
  }

  function render() {
    const res = state.lastResult || translate(state.logicalAddr, false);
    const h = state.stats.total ? state.stats.tlbHits / state.stats.total : 0;
    const levels = state.mode === "seg_paging" ? 2 : 1;
    const eatTlb = h * (state.tlbHitTime + state.memTime) + (1 - h) * (state.tlbHitTime + (levels + 1) * state.memTime);
    const eatNoTlb = (levels + 1) * state.memTime;
    const obsAvg = state.stats.total ? state.stats.accumulatedNs / state.stats.total : eatNoTlb;
    const segCount = state.mode === "seg_paging" ? (1 << state.segBits) : 1;
    const pageKeys = Object.keys(state.pageTables).filter((k) => Number(k.split(":")[0]) < segCount).slice(0, 12);
    const badge = res.status.includes("HIT") || res.status.includes("OK") ? "status-ok" : res.status.includes("MISS") ? "status-warn" : "status-err";

    container.innerHTML = `
      <div class="sim-card">
        <h4>1. Hardware &amp; Timing Configuration</h4>
        <div class="sim-grid-4">
          <div class="sim-field"><label for="sim-mode">Scheme</label>
            <select id="sim-mode">
              <option value="seg_paging" ${state.mode === "seg_paging" ? "selected" : ""}>Segmented Paging + TLB</option>
              <option value="paging" ${state.mode === "paging" ? "selected" : ""}>Paging + TLB</option>
            </select>
          </div>
          <div class="sim-field"><label for="sim-width">Address Width</label>
            <select id="sim-width">${[12, 16, 20, 24].map((w) => `<option value="${w}" ${state.addrWidth === w ? "selected" : ""}>${w}-bit</option>`).join("")}</select>
          </div>
          <div class="sim-field"><label for="sim-page-size">Page Size</label>
            <select id="sim-page-size">${[64, 128, 256, 512, 1024, 4096].map((p) => `<option value="${p}" ${state.pageSize === p ? "selected" : ""}>${p} B</option>`).join("")}</select>
          </div>
          <div class="sim-field"><label for="sim-frames">Frame Count</label>
            <input id="sim-frames" type="number" min="2" max="128" value="${state.frameCount}" />
          </div>
          <div class="sim-field"><label for="sim-tlb-cap">TLB Capacity</label>
            <input id="sim-tlb-cap" type="number" min="0" max="16" value="${state.tlbCapacity}" />
          </div>
          <div class="sim-field"><label for="sim-tlb-time">TLB Time (ns)</label>
            <input id="sim-tlb-time" type="number" min="1" max="500" value="${state.tlbHitTime}" />
          </div>
          <div class="sim-field"><label for="sim-mem-time">Memory Time (ns)</label>
            <input id="sim-mem-time" type="number" min="10" max="2000" value="${state.memTime}" />
          </div>
          <div class="sim-field"><label for="sim-fault-time">Fault Penalty (ns)</label>
            <input id="sim-fault-time" type="number" min="0" max="100000" value="${state.faultPenalty}" />
          </div>
        </div>
        <div class="sim-grid-4">
          <div class="sim-field"><label for="sim-addr">Logical Address</label>
            <input id="sim-addr" type="text" value="0x${state.logicalAddr.toString(16).toUpperCase()}" />
          </div>
        </div>
        <div class="sim-btn-row">
          <button type="button" class="vlabs-pill-btn" id="sim-translate-btn">Translate Address</button>
          <button type="button" class="btn-secondary-flat" id="sim-workload-btn">Run Sample Workload</button>
          <button type="button" class="btn-secondary-flat" id="sim-reset-btn">Clear TLB &amp; Stats</button>
        </div>
      </div>

      <div class="sim-card">
        <h4>2. Decomposition &amp; Translation Trace</h4>
        <p><span class="status-badge ${badge}">${res.status}</span> <strong>${res.reason}</strong>${res.physAddr !== null ? ` | Physical: <code>${res.physAddr} (0x${res.physAddr.toString(16).toUpperCase()})</code>` : ""}</p>
        <div class="bit-strip">
          ${state.mode === "seg_paging" ? `<div class="bit-box seg"><div class="bit-box-title">Seg (${res.fields.segBits}b)</div><div class="bit-box-val">${res.fields.seg}</div></div>` : ""}
          <div class="bit-box page"><div class="bit-box-title">Page (${res.fields.pageBits}b)</div><div class="bit-box-val">${res.fields.page}</div></div>
          <div class="bit-box off"><div class="bit-box-title">Offset (${res.fields.offsetBits}b)</div><div class="bit-box-val">${res.fields.offset}</div></div>
        </div>
        <ul class="trace-list">${res.trace.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>

      <div class="sim-card">
        <h4>3. TLB Statistics &amp; Effective Access Time</h4>
        <div class="eat-kpi-grid">
          <div class="kpi-box"><div class="kpi-label">Accesses</div><div class="kpi-val">${state.stats.total}</div></div>
          <div class="kpi-box"><div class="kpi-label">TLB Hit Ratio</div><div class="kpi-val">${(h * 100).toFixed(1)}%</div></div>
          <div class="kpi-box"><div class="kpi-label">Page / Seg Faults</div><div class="kpi-val">${state.stats.pageFaults} / ${state.stats.segFaults}</div></div>
          <div class="kpi-box"><div class="kpi-label">EAT (TLB)</div><div class="kpi-val">${eatTlb.toFixed(1)} ns</div></div>
          <div class="kpi-box"><div class="kpi-label">EAT (No TLB)</div><div class="kpi-val">${eatNoTlb.toFixed(1)} ns</div></div>
          <div class="kpi-box"><div class="kpi-label">Observed Avg</div><div class="kpi-val">${obsAvg.toFixed(1)} ns</div></div>
        </div>
      </div>

      <div class="sim-tables-grid">
        <div class="sim-card">
          <h4>TLB (LRU)</h4>
          <table><thead><tr><th>Seg</th><th>Page</th><th>Frame</th><th>Tick</th></tr></thead><tbody>
            ${state.tlb.length ? state.tlb.map((e) => `<tr><td>${e.seg}</td><td>${e.page}</td><td>${e.frame}</td><td>${e.lastUsed}</td></tr>`).join("") : `<tr><td colspan="4">Empty</td></tr>`}
          </tbody></table>
          ${state.mode === "seg_paging" ? `
            <h4>Segment Table</h4>
            <table><thead><tr><th>Seg</th><th>Base</th><th>Limit</th><th>Valid</th></tr></thead><tbody>
              ${state.segments.map((s) => `<tr><td>${s.id}</td><td>${s.base}</td><td><input class="mini-input seg-limit" data-seg="${s.id}" type="number" value="${s.limit}" /></td><td><input type="checkbox" class="seg-valid" data-seg="${s.id}" ${s.valid ? "checked" : ""} /></td></tr>`).join("")}
            </tbody></table>` : ""}
        </div>
        <div class="sim-card">
          <h4>Page Table</h4>
          <table><thead><tr><th>Entry</th><th>Frame</th><th>Valid</th></tr></thead><tbody>
            ${pageKeys.map((k) => {
              const pte = state.pageTables[k];
              return `<tr><td><code>${k}</code></td><td><input class="mini-input pte-frame" data-key="${k}" type="number" value="${pte.frame}" /></td><td><input type="checkbox" class="pte-valid" data-key="${k}" ${pte.valid ? "checked" : ""} /></td></tr>`;
            }).join("")}
          </tbody></table>
        </div>
      </div>
    `;

    document.getElementById("sim-mode").onchange = (e) => { state.mode = e.target.value; state.tlb = []; initTables(); render(); };
    document.getElementById("sim-width").onchange = (e) => { state.addrWidth = Number(e.target.value); state.tlb = []; initTables(); render(); };
    document.getElementById("sim-page-size").onchange = (e) => { state.pageSize = Number(e.target.value); state.tlb = []; initTables(); render(); };
    document.getElementById("sim-frames").onchange = (e) => { state.frameCount = Math.max(2, Number(e.target.value) || 16); render(); };
    document.getElementById("sim-tlb-cap").onchange = (e) => { state.tlbCapacity = Math.max(0, Number(e.target.value) || 0); state.tlb = state.tlb.slice(-state.tlbCapacity); render(); };
    document.getElementById("sim-tlb-time").onchange = (e) => { state.tlbHitTime = Math.max(1, Number(e.target.value) || 15); render(); };
    document.getElementById("sim-mem-time").onchange = (e) => { state.memTime = Math.max(1, Number(e.target.value) || 100); render(); };
    document.getElementById("sim-fault-time").onchange = (e) => { state.faultPenalty = Math.max(0, Number(e.target.value) || 0); render(); };

    document.getElementById("sim-translate-btn").onclick = () => {
      const parsed = parseAddr(document.getElementById("sim-addr").value);
      state.logicalAddr = Number.isNaN(parsed) ? 0 : parsed;
      state.lastResult = translate(state.logicalAddr, true);
      render();
    };
    document.getElementById("sim-workload-btn").onclick = () => {
      [0x0104, 0x0120, 0x0340, 0x0150, 0x0510, 0x0344, 0x2210, 0x0108].forEach((a) => {
        state.logicalAddr = a;
        state.lastResult = translate(a, true);
      });
      render();
    };
    document.getElementById("sim-reset-btn").onclick = () => {
      state.tlb = [];
      state.stats = { total: 0, tlbHits: 0, tlbMisses: 0, pageFaults: 0, segFaults: 0, frameErrors: 0, accumulatedNs: 0 };
      state.lastResult = null;
      render();
    };

    document.querySelectorAll(".seg-limit").forEach((inp) => {
      inp.onchange = (e) => { const s = state.segments[Number(e.target.dataset.seg)]; if (s) s.limit = Math.max(0, Number(e.target.value) || 0); };
    });
    document.querySelectorAll(".seg-valid").forEach((chk) => {
      chk.onchange = (e) => { const s = state.segments[Number(e.target.dataset.seg)]; if (s) s.valid = e.target.checked; };
    });
    document.querySelectorAll(".pte-frame").forEach((inp) => {
      inp.onchange = (e) => { const pte = state.pageTables[e.target.dataset.key]; if (pte) pte.frame = Number(e.target.value) || 0; };
    });
    document.querySelectorAll(".pte-valid").forEach((chk) => {
      chk.onchange = (e) => { const pte = state.pageTables[e.target.dataset.key]; if (pte) pte.valid = e.target.checked; };
    });
  }

  initTables();
  render();
}