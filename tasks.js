const TASKS_KEY = "llb31-tasks";
let tasks = [];
let filter = "All";

const DEFAULT_TASKS = [
    {
    id: "pos103-week2-quiz",
    title: "POS 103 Week 2 Quiz (1 attempt, 15 mins)",
    course: "POS 103",
    due: "31 Dec 2026 (11:59 PM)",
    done: false,
    link: "https://lms.ui.edu.ng/mod/quiz/view.php?id=26894"
  },
  {
    id: "pos103-week2-forum",
    title: "POS 103 Week 2 Forum: One Problem Government Should Fix",
    course: "POS 103",
    due: "24 Dec 2026 (11:59 PM)",
    done: false,
    link: "https://lms.ui.edu.ng/mod/forum/view.php?id=26407"
  },
  {
    id: "gst111-week2-forum",
    title: "GST 111 Week 2 Forum: Online Learning (Overdue)",
    course: "GST 111",
    due: "21 Dec 2026 (12:01 AM)",
    done: false,
    link: "https://lms.ui.edu.ng"
  },
  {
    id: "gst111-padlet-intro",
    title: "GST 111 Week 1 Activity 2C: Introduction Padlet",
    course: "GST 111",
    due: "",
    done: false,
    link: "https://padlet.com/ayotolaaremu/ui-2026-2027-ecoaches-padlet-s025zzoeg46ux4tjldwu"
  },
  {
    id: "gst111-week2-reading",
    title: "GST 111 Week 2 Activity 1: Read Morphemes notes & slides",
    course: "GST 111",
    due: "Before Wed 23 Dec class",
    done: false,
    link: "https://drive.google.com/drive/folders/0AGTxLMLDHItXUk9PVA"
  },
  {
    id: "pul-padlet",
    title: "PUL 101: Legal Aspiration Collage on Padlet",
    course: "PUL 101",
    due: "",
    done: false,
    link: "https://padlet.com/deborahdadeyemo/legal-aspiration-collage-s026hxzhdcnwcgjdnqvk"
  },
  {
    id: "gst111-why-ui",
    title: "GST 111 Week 1 Activity 2B: Why I Chose UI forum post",
    course: "GST 111",
    due: "",
    done: false,
    link: "https://lms.ui.edu.ng/mod/forum/view.php?id=26421"
  },
  {
    id: "pos103-week1-forum",
    title: "POS 103 Week 1 Forum: If I Ran the Country for a Day",
    course: "POS 103",
    due: "",
    done: false,
    link: "https://lms.ui.edu.ng"
  },
  {
    id: "ui-evaluation",
    title: "UI CETeL Student Evaluation Form (every course)",
    course: "All courses",
    due: "",
    done: false,
    link: "https://docs.google.com/forms/d/e/1FAIpQLSeQ6uv-YDSms9HudQY906dFQoOdvanO-tg_sOKQhDsqOaXg5w/viewform"
  }
];

function loadTasks() {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    tasks = raw ? JSON.parse(raw) : [...DEFAULT_TASKS];
  } catch {
    tasks = [...DEFAULT_TASKS];
  }
  saveTasks();
}

function saveTasks() {
  try { localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)); } catch {}
}

function updateTaskProgress() {
  const done = tasks.filter(t => t.done).length;
  const total = tasks.length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("taskProgress").textContent = `${done} of ${total} tasks done (${percent}%)`;
  document.getElementById("taskBar").style.width = `${percent}%`;
}

function renderFilters() {
  const bar = document.getElementById("taskFilters");
  bar.innerHTML = "";
  ["All", "Active", "Completed"].forEach(name => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = name === filter ? "pill active" : "pill";
    btn.textContent = name;
    btn.onclick = () => { filter = name; renderFilters(); renderTasks(); };
    bar.append(btn);
  });
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  const shown = tasks.filter(t => filter === "All" ? true : filter === "Active" ? !t.done : t.done);

  if (shown.length === 0) {
    const li = document.createElement("li");
    li.className = "course";
    li.textContent = "No tasks here yet.";
    list.append(li);
    return;
  }

  shown.forEach(task => {
    const li = document.createElement("li");
    li.className = "course";

    const label = document.createElement("label");
    label.className = "check";
    label.style.width = "100%";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = task.done;
    input.addEventListener("change", () => {
      task.done = input.checked;
      saveTasks();
      updateTaskProgress();
      renderTasks();
    });

    const textWrap = document.createElement("span");
    textWrap.innerHTML = `
      <strong>${task.link ? `<a href="${task.link}" target="_blank" rel="noopener">${task.title}</a>` : task.title}</strong><br>
      <span class="course-note">${task.course || ""} ${task.due ? "· Due: " + task.due : ""}</span>
    `;

    label.classList.toggle("checked", input.checked);
    label.append(input, textWrap);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "btn btn-ghost";
    del.style.padding = "6px 10px";
    del.style.fontSize = "0.8rem";
    del.textContent = "Delete";
    del.onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      updateTaskProgress();
      renderTasks();
    };

    li.append(label, del);
    list.append(li);
  });
}

document.getElementById("taskForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value.trim();
  const course = document.getElementById("taskCourse").value.trim();
  const due = document.getElementById("taskDue").value;
  if (!title) return;
  tasks.unshift({ id: Date.now().toString(), title, course, due, done: false });
  saveTasks();
  document.getElementById("taskForm").reset();
  updateTaskProgress();
  renderTasks();
});

document.getElementById("clearDone").addEventListener("click", () => {
  if (!window.confirm("Remove all completed tasks?")) return;
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  updateTaskProgress();
  renderTasks();
});

loadTasks();
renderFilters();
renderTasks();
updateTaskProgress();
