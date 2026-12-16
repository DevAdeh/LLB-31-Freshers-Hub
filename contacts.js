const CONTACTS = [
  {
    short: "Teejay",
    display: "Teejay (Tijani Mubarak)",
    role: "Temporary class representative",
    phone: "+234 706 784 3717",
  },
  {
    short: "Adeh",
    display: "Adeola Ejikunle (Adeh)",
    role: "Temporary assistant class representative",
    phone: "+234 916 592 4915",
  },
];

const STAKEHOLDERS = [
  {
    display: "Boluwatife",
    role: "Stakeholders Chairperson",
    phone: "09018628240",
  },
  {
    display: "Damola",
    role: "Deputy Stakeholders Chairperson",
    phone: "0911 893 2778",
  },
];

const HELPDESKS = [
  {
    title: "Email password and related issues",
    detail: "studentportal2@stu.ui.edu.ng",
    href: "mailto:studentportal2@stu.ui.edu.ng",
    action: "Send an email",
  },
  {
    title: "Cannot access online learning resources",
    detail: "admissions.ui.edu.ng",
    href: "https://admissions.ui.edu.ng",
    action: "Open the site",
  },
  {
    title: "Learner support: email",
    detail: "learnersupport@stu.ui.edu.ng",
    href: "mailto:learnersupport@stu.ui.edu.ng",
    action: "Send an email",
  },
  {
    title: "Learner support: phone",
    detail: "08020928000",
    href: "tel:+2348020928000",
    action: "Call",
  },
  {
    title: "Learner support: phone",
    detail: "07044881719",
    href: "tel:+2347044881719",
    action: "Call",
  },
];

function toInternational(raw) {
  let digits = String(raw).replace(/\D/g, "");
  if (digits.startsWith("0")) {
    digits = "234" + digits.slice(1);
  }
  return digits;
}

function renderContacts() {
  const grid = document.getElementById("contactGrid");
  if (!grid) {
    return;
  }

  CONTACTS.forEach((person) => {
    const number = toInternational(person.phone);

    const card = document.createElement("article");
    card.className = "card";

    const name = document.createElement("h3");
    name.textContent = person.display;

    const role = document.createElement("p");
    role.className = "role";
    role.textContent = person.role;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const chat = document.createElement("a");
    chat.className = "btn";
    chat.target = "_blank";
    chat.rel = "noopener";
    chat.textContent = "Message on WhatsApp";
    chat.href = `https://wa.me/${number}?text=${encodeURIComponent(
      `Hello ${person.short}, I am a LLB’31 fresher and I need help with: `
    )}`;

    const call = document.createElement("a");
    call.className = "btn btn-ghost";
    call.textContent = "Call";
    call.href = `tel:+${number}`;

    actions.append(chat, call);
    card.append(name, role, actions);
    grid.append(card);
  });
}

function renderStakeholders() {
  const grid = document.getElementById("stakeGrid");
  if (!grid) {
    return;
  }

  STAKEHOLDERS.forEach((person) => {
    const number = toInternational(person.phone);

    const card = document.createElement("article");
    card.className = "card";

    const name = document.createElement("h3");
    name.textContent = person.display;

    const role = document.createElement("p");
    role.className = "role";
    role.textContent = person.role;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const chat = document.createElement("a");
    chat.className = "btn";
    chat.target = "_blank";
    chat.rel = "noopener";
    chat.textContent = "Message on WhatsApp";
    chat.href = `https://wa.me/${number}?text=${encodeURIComponent(
      "Hello, I would like to indicate my interest in contesting for the position of "
    )}`;

    const call = document.createElement("a");
    call.className = "btn btn-ghost";
    call.textContent = "Call";
    call.href = `tel:+${number}`;

    actions.append(chat, call);
    card.append(name, role, actions);
    grid.append(card);
  });
}

function renderHelpdesks() {
  const grid = document.getElementById("helpGrid");
  if (!grid) {
    return;
  }

  HELPDESKS.forEach((desk) => {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = desk.title;

    const detail = document.createElement("p");
    detail.className = "role";
    detail.textContent = desk.detail;

    const link = document.createElement("a");
    link.className = "btn btn-ghost";
    link.href = desk.href;
    link.textContent = desk.action;
    if (desk.href.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener";
    }

    card.append(title, detail, link);
    grid.append(card);
  });
}

function renderRepsPreview() {
  const grid = document.getElementById("repsPreview");
  if (!grid) {
    return;
  }

  CONTACTS.forEach((person) => {
    const card = document.createElement("article");
    card.className = "card";

    const name = document.createElement("h3");
    name.textContent = person.display;

    const role = document.createElement("p");
    role.className = "role";
    role.textContent = person.role;

    card.append(name, role);
    grid.append(card);
  });
}

renderContacts();
renderStakeholders();
renderHelpdesks();
renderRepsPreview();
