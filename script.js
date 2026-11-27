const ADMIN_PASS = "nikhil patel";

const initialSlots = [
  {
    id: 0,
    role: "System Lead & Architect (Leader)",
    desc: "System Strategy, Client Pipeline, Final Review & Operations Control",
    member: "Nikhil Patel (System Lead)",
    status: "lead",
    task: "Complete recruitment, run interviews, and manage live tracking.",
    deadline: "",
    taskStatus: "Active"
  },
  {
    id: 1,
    role: "Slot 1: Market Research + Frontend / UI",
    desc: "Chart & News Analysis + Web Interface & Visual Layout",
    member: "ANSH CHAUDHARI (Confirmed)",
    status: "filled",
    task: "Prepare daily market trend notes and UI components.",
    deadline: "",
    taskStatus: "In Progress"
  },
  {
    id: 2,
    role: "Slot 2: Trading / Risk + Backend / Logic",
    desc: "Risk Rules, Automation Scripts & Core System Logic",
    member: "Member #2 (Confirmed)",
    status: "filled",
    task: "Draft risk rules document and core logic scripts.",
    deadline: "",
    taskStatus: "In Progress"
  },
  {
    id: 3,
    role: "Slot 3: Data & Financial Tracking + Tools",
    desc: "P&L Data Management, Analytics & Dashboard Logic",
    member: "",
    status: "vacant",
    task: "Open Vacancy — Task will be assigned after interview.",
    deadline: "",
    taskStatus: "Pending"
  },
  {
    id: 4,
    role: "Slot 4: System Testing + Cybersecurity",
    desc: "Backtesting, Bug Hunting, Data Protection & Security Checks",
    member: "",
    status: "vacant",
    task: "Open Vacancy — Task will be assigned after interview.",
    deadline: "",
    taskStatus: "Pending"
  },
  {
    id: 5,
    role: "Slot 5: Team Coordination + Daily Review",
    desc: "Daily Update Tracking, Reporting & Execution Discipline",
    member: "",
    status: "vacant",
    task: "Open Vacancy — Task will be assigned after interview.",
    deadline: "",
    taskStatus: "Pending"
  }
];

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

let slots = loadState("g6_v3_slots", initialSlots);
let applications = loadState("g6_v3_apps", []);
let dailyLogs = loadState("g6_v3_logs", [
  {
    member: "Nikhil Patel (Lead)",
    work: "Grid Six portal ready for instant task & slot updates.",
    hours: "1.5 Hours",
    status: "Completed",
    time: "Today"
  }
]);

function persistState() {
  try {
    localStorage.setItem("g6_v3_slots", JSON.stringify(slots));
    localStorage.setItem("g6_v3_apps", JSON.stringify(applications));
    localStorage.setItem("g6_v3_logs", JSON.stringify(dailyLogs));
  } catch (e) {}
}

function esc(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtDate(val) {
  if (!val) return "";
  const d = new Date(val);
  if (isNaN(d.getTime())) return val;
  return (
    d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
    " • " +
    d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
  );
}

function openModal(id) {
  document.getElementById(id)?.classList.add("active");
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove("active");
}

function renderAll() {
  renderRoster();
  renderSelects();
  renderLogs();
  renderAdmin();
  persistState();
}

function renderRoster() {
  const grid = document.getElementById("rosterGrid");
  if (!grid) return;
  grid.innerHTML = "";

  let filled = 0;
  let vacant = 0;

  slots.forEach((s) => {
    if (s.status === "filled") filled++;
    if (s.status === "vacant") vacant++;

    const card = document.createElement("div");
    card.className = "slot-card " + s.status;

    let tag = "";
    let btn = "";

    if (s.status === "lead") {
      tag = `<span class="tag tag-lead">System Lead</span>`;
    } else if (s.status === "filled") {
      tag = `<span class="tag tag-filled">Slot Filled</span>`;
    } else {
      tag = `<span class="tag tag-open">Vacancy Open</span>`;
      btn = `<button type="button" class="btn btn-gold full-btn apply-slot-btn" data-role="${esc(s.role)}">Apply for This Slot</button>`;
    }

    const dl = s.deadline
      ? `<br><small style="color:var(--gold);"><strong>Deadline:</strong> ${esc(fmtDate(s.deadline))}</small>`
      : "";
    const st = s.taskStatus
      ? ` <span style="font-size:0.78rem;color:var(--muted);">[${esc(s.taskStatus)}]</span>`
      : "";

    card.innerHTML = `
      <div>
        <div class="slot-top">
          <span class="slot-member-name">${s.status === "vacant" ? "OPEN SEAT" : esc(s.member)}</span>
          ${tag}
        </div>
        <div class="slot-role">${esc(s.role)}</div>
        <div class="slot-desc">${esc(s.desc)}</div>
      </div>
      <div class="slot-task">
        <strong>Assigned Task:</strong> ${esc(s.task)}${st}${dl}
      </div>
      ${btn}
    `;
    grid.appendChild(card);
  });

  document.getElementById("filledCount").textContent = `${filled} / 5`;
  document.getElementById("vacantCount").textContent = `${vacant} ${vacant === 1 ? "Slot" : "Slots"}`;

  grid.querySelectorAll(".apply-slot-btn").forEach((b) => {
    b.addEventListener("click", () => openApplyModal(b.getAttribute("data-role")));
  });
}

function renderSelects() {
  const logSel = document.getElementById("logMemberSelect");
  if (logSel) {
    const prev = logSel.value;
    logSel.innerHTML = "";
    slots.forEach((s) => {
      if (s.status !== "vacant") {
        const opt = document.createElement("option");
        opt.value = String(s.id);
        opt.textContent = `${s.member || "Member"} — ${s.role}`;
        logSel.appendChild(opt);
      }
    });
    if (prev && Array.from(logSel.options).some((o) => o.value === prev)) logSel.value = prev;
  }

  const taskSel = document.getElementById("adminTaskTarget");
  if (taskSel) {
    const prev = taskSel.value;
    taskSel.innerHTML = "";
    slots.forEach((s) => {
      if (s.id !== 0) {
        const opt = document.createElement("option");
        opt.value = String(s.id);
        opt.textContent = `${s.role} (${s.member || "Vacant"})`;
        taskSel.appendChild(opt);
      }
    });
    if (prev && Array.from(taskSel.options).some((o) => o.value === prev)) taskSel.value = prev;
  }

  const appSel = document.getElementById("appRole");
  if (appSel) {
    const prev = appSel.value;
    const openOnes = slots.filter((s) => s.status === "vacant");
    const list = openOnes.length > 0 ? openOnes : slots.filter((s) => s.id !== 0);
    appSel.innerHTML = "";
    list.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.role;
      opt.textContent = s.role;
      appSel.appendChild(opt);
    });
    if (prev && Array.from(appSel.options).some((o) => o.value === prev)) appSel.value = prev;
  }
}

function renderLogs() {
  const tbody = document.getElementById("dailyLogsTable");
  if (!tbody) return;
  tbody.innerHTML = "";

  dailyLogs
    .slice()
    .reverse()
    .forEach((l) => {
      const tr = document.createElement("tr");
      const color = l.status === "Completed" ? "var(--green)" : "var(--gold)";
      tr.innerHTML = `
        <td><strong>${esc(l.member)}</strong></td>
        <td>${esc(l.work)}<br><small style="color:${color};font-weight:700;">Status: ${esc(l.status)}</small></td>
        <td><span style="color:var(--gold);font-weight:700;">${esc(l.hours)}</span><br><small style="color:var(--muted);">${esc(l.time)}</small></td>
      `;
      tbody.appendChild(tr);
    });
}

function renderAdmin() {
  const appBody = document.getElementById("applicationsTable");
  if (appBody) {
    appBody.innerHTML = "";
    if (applications.length === 0) {
      appBody.innerHTML = `<tr><td colspan="6" style="color:var(--muted);text-align:center;">No applications yet.</td></tr>`;
    } else {
      applications.forEach((a) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${esc(a.name)}</strong></td>
          <td>${esc(a.contact)}</td>
          <td>${esc(a.role)}</td>
          <td>${esc(a.mode)}</td>
          <td>${esc(a.skills)}</td>
          <td>
            ${
              a.status === "Pending Interview"
                ? `<button type="button" class="btn btn-gold approve-btn" data-id="${a.id}" style="padding:5px 10px;font-size:0.78rem;">Approve</button>
                   <button type="button" class="btn btn-danger reject-btn" data-id="${a.id}" style="padding:5px 10px;font-size:0.78rem;">Reject</button>`
                : `<strong style="color:var(--green);">${esc(a.status)}</strong>`
            }
          </td>
        `;
        appBody.appendChild(tr);
      });

      appBody.querySelectorAll(".approve-btn").forEach((b) => {
        b.addEventListener("click", () => approveApp(Number(b.getAttribute("data-id"))));
      });
      appBody.querySelectorAll(".reject-btn").forEach((b) => {
        b.addEventListener("click", () => rejectApp(Number(b.getAttribute("data-id"))));
      });
    }
  }

  const slotBody = document.getElementById("adminSlotsTable");
  if (slotBody) {
    slotBody.innerHTML = "";
    slots.forEach((s) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>#${s.id}</strong></td>
        <td>${esc(s.role)}</td>
        <td><input type="text" class="edit-name" data-id="${s.id}" value="${esc(s.member)}" placeholder="Vacant" style="padding:6px 8px;font-size:0.83rem;"></td>
        <td><input type="text" class="edit-task" data-id="${s.id}" value="${esc(s.task)}" style="padding:6px 8px;font-size:0.83rem;"></td>
        <td>
          <button type="button" class="btn btn-gold save-slot-btn" data-id="${s.id}" style="padding:6px 10px;font-size:0.78rem;">Save</button>
          ${s.id !== 0 && s.status === "filled" ? `<button type="button" class="btn btn-danger vacate-slot-btn" data-id="${s.id}" style="padding:6px 10px;font-size:0.78rem;">Vacate</button>` : ""}
        </td>
      `;
      slotBody.appendChild(tr);
    });

    slotBody.querySelectorAll(".save-slot-btn").forEach((b) => {
      b.addEventListener("click", () => saveSlot(Number(b.getAttribute("data-id"))));
    });
    slotBody.querySelectorAll(".vacate-slot-btn").forEach((b) => {
      b.addEventListener("click", () => vacateSlot(Number(b.getAttribute("data-id"))));
    });
  }
}

function openApplyModal(roleName) {
  renderSelects();
  if (roleName) {
    const sel = document.getElementById("appRole");
    if (sel) sel.value = roleName;
  }
  openModal("applyModal");
}

function approveApp(id) {
  const app = applications.find((x) => x.id === id);
  if (!app) return;
  const targetSlot =
    slots.find((s) => s.status === "vacant" && s.role === app.role) ||
    slots.find((s) => s.status === "vacant");
  if (!targetSlot) return;

  targetSlot.member = app.name;
  targetSlot.status = "filled";
  targetSlot.task = "Approved & Onboarded — Awaiting task.";
  targetSlot.taskStatus = "Pending";
  app.status = "Approved";
  renderAll();
}

function rejectApp(id) {
  applications = applications.filter((x) => x.id !== id);
  renderAll();
}

function saveSlot(id) {
  const s = slots.find((x) => x.id === id);
  if (!s) return;
  const nameEl = document.querySelector(`.edit-name[data-id="${id}"]`);
  const taskEl = document.querySelector(`.edit-task[data-id="${id}"]`);
  const nameVal = nameEl ? nameEl.value.trim() : s.member;
  const taskVal = taskEl ? taskEl.value.trim() : s.task;

  s.member = nameVal;
  s.task = taskVal;
  if (id !== 0) {
    s.status = nameVal ? "filled" : "vacant";
    if (!nameVal) {
      s.deadline = "";
      s.taskStatus = "Pending";
    }
  }
  renderAll();
}

function vacateSlot(id) {
  if (id === 0) return;
  const s = slots.find((x) => x.id === id);
  if (!s) return;
  s.member = "";
  s.status = "vacant";
  s.task = "Open Vacancy — Task will be assigned after interview.";
  s.deadline = "";
  s.taskStatus = "Pending";
  renderAll();
}

document.getElementById("btnOpenApply").addEventListener("click", () => openApplyModal());
document.getElementById("btnOpenAdmin").addEventListener("click", () => {
  const panel = document.getElementById("adminPanel");
  if (panel.classList.contains("unlocked")) {
    panel.scrollIntoView({ behavior: "smooth" });
    return;
  }
  const inp = document.getElementById("adminPassInput");
  inp.value = "";
  openModal("adminGateModal");
  setTimeout(() => inp.focus(), 40);
});

document.getElementById("btnLockAdmin").addEventListener("click", () => {
  document.getElementById("adminPanel").classList.remove("unlocked");
});

document.getElementById("btnVerifyPass").addEventListener("click", () => {
  const entered = document.getElementById("adminPassInput").value;
  closeModal("adminGateModal");
  if (entered === ADMIN_PASS) {
    const panel = document.getElementById("adminPanel");
    panel.classList.add("unlocked");
    panel.scrollIntoView({ behavior: "smooth" });
  } else {
    openModal("privModal");
  }
});

document.getElementById("adminPassInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    document.getElementById("btnVerifyPass").click();
  }
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal(backdrop.id);
  });
});

document.getElementById("vacancyForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("appName").value.trim();
  const contact = document.getElementById("appContact").value.trim();
  const role = document.getElementById("appRole").value;
  const mode = document.getElementById("appMode").value;
  const skills = document.getElementById("appSkills").value.trim();
  const agreed = document.getElementById("appAgree").checked;
  if (!agreed || !name || !contact || !skills) return;

  applications.unshift({
    id: Date.now(),
    name,
    contact,
    role,
    mode,
    skills,
    status: "Pending Interview"
  });
  e.target.reset();
  closeModal("applyModal");
  renderAll();
});

document.getElementById("dailyLogForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const slotId = parseInt(document.getElementById("logMemberSelect").value, 10);
  const status = document.getElementById("logTaskStatus").value;
  const hours = document.getElementById("logHours").value;
  const work = document.getElementById("logWorkText").value.trim();
  if (!work) return;

  const s = slots.find((x) => x.id === slotId);
  const memberLabel = s ? `${s.member || "Member"} (${s.role.split(":")[0]})` : "Member";
  if (s) s.taskStatus = status;

  const now = new Date();
  const time =
    now.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) +
    ", " +
    now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  dailyLogs.push({ member: memberLabel, work, hours, status, time });
  e.target.reset();
  renderAll();
});

document.getElementById("adminTaskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const slotId = parseInt(document.getElementById("adminTaskTarget").value, 10);
  const task = document.getElementById("adminTaskText").value.trim();
  const deadline = document.getElementById("adminTaskDeadline").value;
  if (!task) return;

  const s = slots.find((x) => x.id === slotId);
  if (!s) return;
  s.task = task;
  s.deadline = deadline;
  s.taskStatus = "Assigned";

  document.getElementById("adminTaskText").value = "";
  document.getElementById("adminTaskDeadline").value = "";
  renderAll();
});

renderAll();
