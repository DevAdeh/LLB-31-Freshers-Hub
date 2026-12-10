const STEPS_KEY = "llb31-steps";

const STEPS = [
  {
    id: "virtual-registration",
    title: "Complete your virtual registration",
    text: "Virtual registration started on 7 December. Finish it before online lectures begin on 14 December.",
  },
  {
    id: "info-page",
    title: "Open the Fresh Student Information Page",
    text: "Log in with your JAMB registration number and surname. The page shows your matric number, your institutional email (it ends with @stu.ui.edu.ng) and your LMS login. Details can take 24 to 48 hours to show.",
    link: { href: "https://mis.ui.edu.ng/hallmatric/", label: "Open the UI page" },
  },
  {
    id: "activate-email",
    title: "Activate your institutional email",
    text: "On your phone, open Gmail, tap Add another account, then choose Google. Type your full institutional email. Use the initial password shown on your information page and change it when you are asked. The new password must have at least eight characters.",
  },
  {
    id: "two-step",
    title: "Set up 2-step verification",
    text: "Sign in to your institutional email, tap the Google icon in the top corner, choose Security, then 2-step verification, then Get started. Follow the screens. Do not skip this, because you will need it to recover a forgotten password. Keep your personal phone number active.",
  },
  {
    id: "lms-login",
    title: "Log in to the LMS",
    text: "Use the LMS username and password shown on your information page. Only students cleared by the Admissions Office can join the virtual classes. If you cannot reach the online resources, contact the Admissions Office.",
    link: { href: "https://admissions.ui.edu.ng", label: "Open admissions.ui.edu.ng" },
  },
  {
    id: "whatsapp-community",
    title: "Watch for the UI WhatsApp Community invitation",
    text: "UI sends the invitation to the mobile number you registered during admission. The community is for updates about the virtual lectures. Only join through the invitation sent to you.",
  },
  {
    id: "website-updates",
    title: "Check the UI website for updates",
    text: "Visit the UI website often for the link to join online lectures, fees and registration news. For help, call 08020928000 or 07044881719, or email learnersupport@stu.ui.edu.ng.",
    link: { href: "contacts.html", label: "See all help contacts", internal: true },
  },
];

let savedSteps = {};

function loadSteps() {
  try {
    const raw = localStorage.getItem(STEPS_KEY);
    savedSteps = raw ? JSON.parse(raw) : {};
  } catch {
    savedSteps = {};
  }
}

function saveSteps() {
  try {
    localStorage.setItem(STEPS_KEY, JSON.stringify(savedSteps));
  } catch {
    return;
  }
}

function updateStepsProgress() {
  const done = STEPS.filter((step) => savedSteps[step.id]).length;
  const percent = Math.round((done / STEPS.length) * 100);
  document.getElementById("stepsText").textContent = `${done} of ${STEPS.length} steps done (${percent}%)`;
  document.getElementById("stepsBar").style.width = `${percent}%`;
}

function renderSteps() {
  const list = document.getElementById("stepList");
  list.innerHTML = "";

  STEPS.forEach((step, index) => {
    const li = document.createElement("li");

    const label = document.createElement("label");
    label.className = "check";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = Boolean(savedSteps[step.id]);

    const body = document.createElement("span");

    const title = document.createElement("span");
    title.className = "step-title";
    title.textContent = `${index + 1}. ${step.title}`;

    const text = document.createElement("span");
    text.className = "step-text";
    text.textContent = step.text;

    body.append(title, text);
    label.classList.toggle("checked", input.checked);

    input.addEventListener("change", () => {
      savedSteps[step.id] = input.checked;
      label.classList.toggle("checked", input.checked);
      saveSteps();
      updateStepsProgress();
    });

    label.append(input, body);
    li.append(label);

    if (step.link) {
      const link = document.createElement("a");
      link.className = "btn btn-ghost step-link";
      link.href = step.link.href;
      link.textContent = step.link.label;
      if (!step.link.internal) {
        link.target = "_blank";
        link.rel = "noopener";
      }
      li.append(link);
    }

    list.append(li);
  });
}

function setupStepsShare() {
  const page = location.href.split(/[?#]/)[0];
  const message = `Getting ready for UI online lectures? Follow these steps for your institutional email, LMS and 2-step verification:\n${page}`;
  document.querySelectorAll("[data-share-steps]").forEach((link) => {
    link.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener";
  });
}

document.getElementById("stepsReset").addEventListener("click", () => {
  if (!window.confirm("Clear all ticks and start again?")) {
    return;
  }
  savedSteps = {};
  saveSteps();
  renderSteps();
  updateStepsProgress();
});

loadSteps();
renderSteps();
updateStepsProgress();
setupStepsShare();