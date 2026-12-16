const STEPS_KEY = "llb31-steps";

const STEPS = [
  {
    id: "register",
    title: "Complete your virtual registration",
    intro: "Virtual registration opened on 7 December 2026.",
    items: [
      "Open the UI registration page.",
      "Log in with your JAMB registration number and surname.",
    ],
    link: { label: "Open the registration page", href: "https://mis.ui.edu.ng/hallmatric/" },
  },
  {
    id: "info",
    title: "Open your Fresh Student Information Page",
    intro: "This page holds your login details.",
    items: [
      "Find your matric number.",
      "Find your institutional email, which ends with @stu.ui.edu.ng.",
      "Find your LMS username and password.",
      "Details can arrive in batches over 24 to 48 hours, so check again later if they are not there yet.",
    ],
    link: { label: "Open the Fresh Student page", href: "https://mis.ui.edu.ng/hallmatric/" },
  },
  {
    id: "email",
    title: "Activate your institutional email",
    intro: "Do this on your phone. Email password problems? Write to studentportal2@stu.ui.edu.ng.",
    ordered: true,
    items: [
      "Open Gmail with your personal Google account.",
      "Tap your profile picture, then Add another account.",
      "Choose Google.",
      "Type your full institutional email address, ending @stu.ui.edu.ng.",
      "Enter the initial password shown on your Fresh Student Information Page, exactly as written.",
      "If you see a security check, enter the password again. You will then be asked to change it. Choose at least eight characters and keep it safe.",
    ],
  },
  {
    id: "twostep",
    title: "Set up 2-step verification",
    intro: "Do not skip this. You will need it to recover a forgotten password.",
    ordered: true,
    items: [
      "Log in to your institutional email.",
      "Tap the Google icon (your profile picture) in the upper right corner to open your Google Account.",
      "On the navigation bar, choose Security.",
      "Ignore the message asking you to transfer your email and Google files to another account.",
      "Under Signing in to Google, choose 2-step verification, then Get started.",
      "Follow the on-screen steps.",
      "Keep your personal phone number active for future access.",
    ],
  },
  {
    id: "lms",
    title: "Log in to the LMS",
    intro: "The LMS is the main way lecturers will reach you. Class links and assignments are posted there.",
    items: [
      "Log in with the LMS username and password from your Fresh Student Information Page.",
      "Open your courses and enrol where asked. For PHL 105, enrol for Introduction to Political Philosophy, not Social and Political Philosophy.",
      "Check the UI website and the LMS announcements for class links.",
    ],
    link: { label: "Open the UI website", href: "https://ui.edu.ng" },
  },
  {
    id: "community",
    title: "Join the UI WhatsApp Community and Telegram",
    intro: "UI shares updates in more than one place.",
    items: [
      "Check WhatsApp on the number you registered during admission for the community invitation.",
      "UI will also send the UI Telegram link to your institutional email. Join it when it arrives.",
      "If nothing has come, ask in the class group or contact learner support.",
    ],
  },
  {
    id: "website",
    title: "Keep checking the UI website",
    intro: "UI will post updates there.",
    items: [
      "Watch for updates on fees and registration.",
      "Remember that you are not expected on campus during the online lecture period.",
    ],
    link: { label: "Open the UI website", href: "https://ui.edu.ng" },
  },
];

let doneSteps = {};

function loadDone() {
  try {
    const raw = localStorage.getItem(STEPS_KEY);
    doneSteps = raw ? JSON.parse(raw) : {};
  } catch {
    doneSteps = {};
  }
}

function saveDone() {
  try {
    localStorage.setItem(STEPS_KEY, JSON.stringify(doneSteps));
  } catch {
    return;
  }
}

function updateStepsProgress() {
  const total = STEPS.length;
  const done = STEPS.filter((step) => doneSteps[step.id]).length;
  const percent = Math.round((done / total) * 100);

  document.getElementById("stepsText").textContent = `${done} of ${total} steps done (${percent}%)`;
  document.getElementById("stepsBar").style.width = `${percent}%`;
}

function renderSteps() {
  const root = document.getElementById("stepList");
  root.innerHTML = "";

  STEPS.forEach((step, index) => {
    const card = document.createElement("section");
    card.className = "panel step-card";

    const head = document.createElement("div");
    head.className = "step-head";

    const number = document.createElement("span");
    number.className = "number";
    number.textContent = String(index + 1);

    const title = document.createElement("h2");
    title.textContent = step.title;

    head.append(number, title);

    const intro = document.createElement("p");
    intro.className = "muted";
    intro.textContent = step.intro;

    const list = document.createElement(step.ordered ? "ol" : "ul");
    list.className = "step-list";
    step.items.forEach((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      list.append(item);
    });

    card.append(head, intro, list);

    if (step.link) {
      const link = document.createElement("a");
      link.className = "btn";
      link.href = step.link.href;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = step.link.label;
      card.append(link);
    }

    const label = document.createElement("label");
    label.className = "check step-check";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = Boolean(doneSteps[step.id]);

    const text = document.createElement("span");
    text.textContent = "I have done this";

    label.classList.toggle("checked", input.checked);

    input.addEventListener("change", () => {
      doneSteps[step.id] = input.checked;
      label.classList.toggle("checked", input.checked);
      saveDone();
      updateStepsProgress();
    });

    label.append(input, text);
    card.append(label);
    root.append(card);
  });
}

document.getElementById("resetSteps").addEventListener("click", () => {
  if (!window.confirm("Clear all ticks and start again?")) {
    return;
  }
  doneSteps = {};
  saveDone();
  renderSteps();
  updateStepsProgress();
});

loadDone();
renderSteps();
updateStepsProgress();
