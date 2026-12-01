// রিনার Task Board: এই file তৈরি দেওয়া, বদলানোর দরকার নেই।
// সব logic তোমার ../src/task-manager.js-এর TaskManager class-এ। এখানে শুধু দেখানো আর বোতাম।

const STORE = "rina-tasks";
const METHODS = ["add", "list", "done", "edit", "remove", "stats", "all"];
const $ = (id) => document.getElementById(id);

let TaskManager;
let manager;
const view = { status: "all", priority: "", sort: "created", editing: null, confirming: null };

boot();

async function boot() {
  try {
    ({ TaskManager } = await import("../src/task-manager.js"));
  } catch (error) {
    return showBootError(
      "`src/task-manager.js` খোলা গেল না।",
      [
        "Page-টা Live Server দিয়ে খুলেছ তো? (`file://` দিয়ে খুললে module চলে না)",
        "`ui` folder-টা project-এর মূল folder-এ, `src`-এর পাশে আছে তো?",
        "task-manager.js-এ `node:fs` বা অন্য `node:` import থাকলে browser-এ চলে না। File-এ রাখার code `storage.js`-এ রাখো।",
      ],
      error,
    );
  }
  if (typeof TaskManager !== "function") {
    return showBootError("`TaskManager` পাওয়া যায়নি।", ["task-manager.js-এ `export class TaskManager { … }` লেখা আছে তো?"]);
  }
  try {
    manager = new TaskManager(load());
  } catch (error) {
    return showBootError("`new TaskManager(tasks)` চালাতে গিয়ে error।", ["constructor-এ আগের task-এর array নিতে পারে কি না দেখো।"], error);
  }
  renderContract();
  wire();
  $("app").hidden = false;
  render();
}

// ---------- data ----------
function load() {
  try {
    const raw = localStorage.getItem(STORE);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function save() {
  if (!has("all")) return;
  try {
    localStorage.setItem(STORE, JSON.stringify(manager.all()));
  } catch {
    // browser storage বন্ধ থাকলে শুধু এই tab-এ থাকে
  }
}

function has(name) {
  return typeof manager?.[name] === "function";
}

function call(name, ...args) {
  if (!has(name)) {
    toast(`এই কাজের জন্য TaskManager-এ \`${name}\` method লাগবে।`, "bad");
    return undefined;
  }
  try {
    const result = manager[name](...args);
    return result === undefined ? true : result;
  } catch (error) {
    toast(error?.message || String(error), "bad");
    return undefined;
  }
}

// ---------- render ----------
function render() {
  renderStats();
  const options = { status: view.status, sort: view.sort };
  if (view.priority) options.priority = view.priority;
  const tasks = has("list") ? safeList(options) : [];
  const ul = $("list");
  ul.replaceChildren(...tasks.map(row));
  $("empty").hidden = tasks.length > 0;
}

function safeList(options) {
  try {
    const result = manager.list(options);
    if (!Array.isArray(result)) {
      toast("`list()` একটা array return করার কথা।", "bad");
      return [];
    }
    return result;
  } catch (error) {
    toast(error?.message || String(error), "bad");
    return [];
  }
}

function renderStats() {
  let s = { total: 0, done: 0, open: 0, percent: 0, overdue: 0 };
  if (has("stats")) {
    // L21-এ today আসে "YYYY-MM-DD" লেখা হিসেবে; কেউ Date নিলে সেটাও চলে
    try {
      s = { ...s, ...manager.stats(todayText()) };
    } catch {
      try {
        s = { ...s, ...manager.stats(new Date()) };
      } catch (error) {
        toast(error?.message || String(error), "bad");
      }
    }
  }
  $("s-total").textContent = s.total;
  $("s-done").textContent = s.done;
  $("s-open").textContent = s.open;
  $("s-overdue").textContent = s.overdue;
  $("s-percent").textContent = `${s.percent}%`;
  $("s-bar").style.width = `${Math.max(0, Math.min(100, Number(s.percent) || 0))}%`;
  document.querySelector(".bar").setAttribute("aria-valuenow", String(s.percent));
}

function row(task) {
  const li = document.createElement("li");
  li.className = "item";
  if (task.done) li.classList.add("is-done");
  const late = isLate(task);
  if (late) li.classList.add("is-late");

  if (view.editing === task.id) return editRow(li, task);

  const check = document.createElement("button");
  check.className = "check";
  check.type = "button";
  check.setAttribute("aria-label", task.done ? `${task.title}: শেষ` : `${task.title}: শেষ চিহ্ন দাও`);
  check.disabled = Boolean(task.done);
  check.textContent = task.done ? "✓" : "";
  check.addEventListener("click", () => {
    if (call("done", task.id) !== undefined) {
      save();
      toast(`শেষ: ${task.title}`, "ok");
      render();
    }
  });

  const body = document.createElement("div");
  body.className = "body";
  const title = document.createElement("span");
  title.className = "title";
  title.textContent = task.title;
  const meta = document.createElement("div");
  meta.className = "meta";
  meta.append(chip(task.priority, `p-${task.priority}`), chip(`#${task.id}`, "id"));
  if (task.due) meta.append(chip(late ? `দেরি · ${task.due}` : `due ${task.due}`, late ? "late" : "due"));
  body.append(title, meta);

  const actions = document.createElement("div");
  actions.className = "actions";
  if (view.confirming === task.id) {
    const q = document.createElement("span");
    q.className = "ask";
    q.textContent = "মুছবে?";
    actions.append(
      q,
      button("হ্যাঁ, মুছো", "danger", () => {
        view.confirming = null;
        if (call("remove", task.id) !== undefined) {
          save();
          toast(`মোছা হলো: ${task.title}`, "ok");
        }
        render();
      }),
      button("না", "ghost", () => {
        view.confirming = null;
        render();
      }),
    );
  } else {
    actions.append(
      button("বদলাও", "ghost", () => {
        view.editing = task.id;
        render();
        document.querySelector(".item.is-editing input")?.focus();
      }),
      button("মুছো", "ghost danger", () => {
        view.confirming = task.id;
        render();
      }),
    );
  }

  li.append(check, body, actions);
  return li;
}

function editRow(li, task) {
  li.classList.add("is-editing");
  const form = document.createElement("form");
  form.className = "edit";
  form.noValidate = true;
  form.innerHTML = `
    <label class="grow"><span class="lab">Title</span><input name="title" /></label>
    <label><span class="lab">Priority</span>
      <select name="priority"><option>high</option><option>medium</option><option>low</option></select></label>
    <label><span class="lab">Due</span><input name="due" type="date" /></label>
    <div class="actions"></div>`;
  const f = form.elements;
  f.title.value = task.title;
  f.priority.value = task.priority;
  f.due.value = task.due ?? "";
  const actions = form.querySelector(".actions");
  actions.append(button("Save", "primary", null, "submit"), button("বাদ দাও", "ghost", () => {
    view.editing = null;
    render();
  }));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const changes = {};
    if (f.title.value !== task.title) changes.title = f.title.value;
    if (f.priority.value !== task.priority) changes.priority = f.priority.value;
    if (f.due.value && f.due.value !== task.due) changes.due = f.due.value;
    if (Object.keys(changes).length === 0) {
      view.editing = null;
      return render();
    }
    if (call("edit", task.id, changes) !== undefined) {
      save();
      view.editing = null;
      toast("বদলানো হলো", "ok");
    }
    render();
  });
  li.append(form);
  return li;
}

function chip(text, kind) {
  const span = document.createElement("span");
  span.className = `chip ${kind}`;
  span.textContent = text;
  return span;
}

function button(text, kind, onClick, type = "button") {
  const b = document.createElement("button");
  b.type = type;
  b.className = kind;
  b.textContent = text;
  if (onClick) b.addEventListener("click", onClick);
  return b;
}

function isLate(task) {
  return !task.done && Boolean(task.due) && task.due < todayText();
}

// আজকের তারিখ, এই computer-এর সময়ে (YYYY-MM-DD)
function todayText(date = new Date()) {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}

// ---------- events ----------
function wire() {
  $("add").addEventListener("submit", (event) => {
    event.preventDefault();
    const title = $("add-title").value;
    const options = { priority: $("add-priority").value };
    if ($("add-due").value) options.due = $("add-due").value;
    const task = call("add", title, options);
    if (task !== undefined) {
      save();
      $("add-title").value = "";
      $("add-due").value = "";
      toast(`যোগ হলো: ${task?.title ?? title.trim()}`, "ok");
      render();
    }
    $("add-title").focus();
  });

  document.querySelectorAll("[data-status]").forEach((b) =>
    b.addEventListener("click", () => {
      view.status = b.dataset.status;
      document.querySelectorAll("[data-status]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render();
    }),
  );
  $("f-priority").addEventListener("change", (e) => {
    view.priority = e.target.value;
    render();
  });
  $("f-sort").addEventListener("change", (e) => {
    view.sort = e.target.value;
    render();
  });

  $("export").addEventListener("click", () => {
    if (!has("all")) return toast("নামাতে TaskManager-এ `all()` method লাগবে।", "bad");
    const blob = new Blob([JSON.stringify(manager.all(), null, 2) + "\n"], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "tasks.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  $("import").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const tasks = JSON.parse(await file.text());
      if (!Array.isArray(tasks)) throw new Error("tasks.json-এ task-এর array থাকার কথা");
      manager = new TaskManager(tasks);
      save();
      toast(`${tasks.length}টা task খোলা হলো`, "ok");
      renderContract();
      render();
    } catch (error) {
      toast(`খোলা গেল না: ${error.message}`, "bad");
    }
  });

  $("reset").addEventListener("click", () => {
    const b = $("reset");
    if (b.dataset.armed !== "1") {
      b.dataset.armed = "1";
      b.textContent = "নিশ্চিত? আবার চাপো";
      setTimeout(() => {
        b.dataset.armed = "";
        b.textContent = "সব মুছে নতুন করে শুরু";
      }, 4000);
      return;
    }
    b.dataset.armed = "";
    b.textContent = "সব মুছে নতুন করে শুরু";
    manager = new TaskManager([]);
    save();
    toast("নতুন খাতা", "ok");
    render();
  });

  $("contract-toggle").addEventListener("click", () => {
    const box = $("contract");
    box.hidden = !box.hidden;
    $("contract-toggle").setAttribute("aria-expanded", String(!box.hidden));
  });
}

// ---------- contract ----------
function renderContract() {
  const missing = METHODS.filter((m) => !has(m));
  const box = $("contract");
  const items = METHODS.map((m) => `<li class="${has(m) ? "ok" : "no"}"><code>${m}()</code>${has(m) ? "" : " · নেই"}</li>`).join("");
  box.innerHTML = `
    <p><strong>${missing.length === 0 ? "সব method আছে ✓" : `${missing.length}টা method এখনো নেই`}</strong>
    UI এই method-গুলো ডাকে। নাম আর কী নেয়, capstone brief-এর "UI-এর চুক্তি"-তে আছে।</p>
    <ul>${items}</ul>`;
  const toggle = $("contract-toggle");
  toggle.textContent = missing.length === 0 ? "চুক্তি check ✓" : `চুক্তি check · ${missing.length}টা বাকি`;
  toggle.classList.toggle("warn", missing.length > 0);
  if (missing.length > 0) {
    box.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
  }
}

function showBootError(title, tips, error) {
  const box = $("boot-error");
  box.innerHTML = `<h2>${title}</h2><ul>${tips.map((t) => `<li>${t.replace(/`([^`]+)`/g, "<code>$1</code>")}</li>`).join("")}</ul>${
    error ? `<pre>${String(error.message || error).replace(/</g, "&lt;")}</pre>` : ""
  }`;
  box.hidden = false;
}

let toastTimer;
function toast(text, kind) {
  const t = $("toast");
  t.textContent = text;
  t.className = `toast ${kind}`;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), kind === "bad" ? 6000 : 2500);
}
