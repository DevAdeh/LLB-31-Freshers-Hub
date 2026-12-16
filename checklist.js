const STORAGE_KEY = "llb31-checklist";

const SECTIONS = [
  {
    id: "now",
    title: "Do this now",
    note: "These steps are open right now. The Steps page explains each one.",
    items: [
      { id: "login", text: "Log in on the UI Fresh Student Page with your JAMB registration number and surname" },
      { id: "matric", text: "Check for your matric number, institutional email and LMS login" },
      { id: "email", text: "Activate your institutional email (@stu.ui.edu.ng) on your phone" },
      { id: "twostep", text: "Set up 2-step verification on your institutional email" },
      { id: "lms", text: "Log in to the LMS and open your course pages" },
      { id: "phl105", text: "Enrol for PHL 105, Introduction to Political Philosophy, on the LMS" },
      { id: "telegram", text: "Check your institutional email for the UI Telegram link and join" },
      { id: "community", text: "Join the UI WhatsApp Community when your invitation arrives" },
      { id: "academic", text: "Join the Freshmen Academic Desk group" },
      { id: "opportunity", text: "Join the Freshmen Opportunity Desk group" },
      { id: "vote", text: "Vote for the class name before 19 December" },
    ],
  },
  {
    id: "documents",
    title: "Documents for clearance",
    note: "Start gathering these now. Keep the originals safe.",
    items: [
      { id: "birth", text: "Birth certificate" },
      { id: "origin", text: "Certificate of state of origin" },
      { id: "jamb-letter", text: "JAMB admission letter" },
      { id: "jamb-result", text: "Original JAMB result slip" },
      { id: "olevel-result", text: "O’Level result slip" },
      { id: "scratch", text: "O’Level scratch card" },
      { id: "reference", text: "Reference or recommendation letter" },
      { id: "jamb-003", text: "JAMB 003 form (needed later, around resumption)" },
      { id: "photos", text: "Passport photographs, up to 20 copies, red and white backgrounds" },
    ],
  },
  {
    id: "fees",
    title: "Fees to budget for",
    note: "The acceptance fee is already paid, so it is not on this list. Confirm exact amounts on official UI notices.",
    items: [
      { id: "hostel", text: "UI hostel fee, ₦60,000 (only if you choose a university hostel)" },
      { id: "hall", text: "Hall dues" },
      { id: "faculty", text: "Faculty dues" },
      { id: "department", text: "Departmental dues" },
      { id: "school-fees", text: "School fees" },
      { id: "jaja", text: "Jaja fee" },
      { id: "medical", text: "X-ray and medical test fees" },
    ],
  },
  {
    id: "extra",
    title: "Extra prep (our own tips)",
    note: "These are not from UI. They just make life easier.",
    items: [
      { id: "folder", text: "Put every document in one folder and photograph each one as a backup" },
      { id: "logins", text: "Save your UI email and LMS login somewhere safe" },
      { id: "reading", text: "Start a small daily reading habit, even 30 minutes" },
      { id: "receipts", text: "Pay only through official channels and keep every receipt" },
      { id: "daily", text: "Check the LMS announcements and the class group every day" },
      { id: "homepage", text: "Make the UI website your browser homepage, as the orientation advised" },
    ],
  },
];

let saved = {};

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    saved = raw ? JSON.parse(raw) : {};
  } catch {
    saved = {};
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    return;
  }
}

function updateProgress() {
  let done = 0;
  let total = 0;

  SECTIONS.forEach((section) => {
    const sectionDone = section.items.filter((item) => saved[item.id]).length;
    done += sectionDone;
    total += section.items.length;

    document.getElementById(`count-${section.id}`).textContent = `${sectionDone} of ${section.items.length}`;
  });

  const percent = Math.round((done / total) * 100);
  document.getElementById("totalText").textContent = `${done} of ${total} done (${percent}%)`;
  document.getElementById("totalBar").style.width = `${percent}%`;
}

function renderChecklist() {
  const root = document.getElementById("sections");

  SECTIONS.forEach((section) => {
    const card = document.createElement("section");
    card.className = "panel";

    const head = document.createElement("div");
    head.className = "panel-head";

    const title = document.createElement("h2");
    title.textContent = section.title;

    const count = document.createElement("span");
    count.className = "count";
    count.id = `count-${section.id}`;

    head.append(title, count);

    const note = document.createElement("p");
    note.className = "muted";
    note.textContent = section.note;

    const list = document.createElement("ul");
    list.className = "checklist";

    section.items.forEach((item) => {
      const li = document.createElement("li");
      const label = document.createElement("label");
      label.className = "check";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = Boolean(saved[item.id]);

      const text = document.createElement("span");
      text.textContent = item.text;

      label.classList.toggle("checked", input.checked);

      input.addEventListener("change", () => {
        saved[item.id] = input.checked;
        label.classList.toggle("checked", input.checked);
        save();
        updateProgress();
      });

      label.append(input, text);
      li.append(label);
      list.append(li);
    });

    card.append(head, note, list);
    root.append(card);
  });
}

document.getElementById("resetBtn").addEventListener("click", () => {
  if (!window.confirm("Clear all ticks and start again?")) {
    return;
  }
  saved = {};
  save();
  document.getElementById("sections").innerHTML = "";
  renderChecklist();
  updateProgress();
});

loadSaved();
renderChecklist();
updateProgress();
