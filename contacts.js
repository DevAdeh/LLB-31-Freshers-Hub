const CONTACTS = [
  {
    name: "Teejay (Tijani Mubarak)",
    greet: "Teejay",
    role: "Temporary class representative",
    phone: "+234 706 784 3717",
  },
  {
    name: "Adeh (Adeola Ejikunle)",
    greet: "Adeh",
    role: "Temporary assistant class representative",
    phone: "+234 916 592 4915",
  },
];

const HELP_DESKS = [
  {
    name: "Email and password problems",
    text: "Trouble with your UI email password or signing in.",
    email: "studentportal2@stu.ui.edu.ng",
  },
  {
    name: "Admissions Office",
    text: "You cannot access your online learning resources.",
    link: "https://admissions.ui.edu.ng",
    linkLabel: "Open admissions.ui.edu.ng",
  },
  {
    name: "Learner support (email)",
    text: "Help with the virtual lectures.",
    email: "learnersupport@stu.ui.edu.ng",
  },
  {
    name: "Learner support (call)",
    text: "Call 08020928000.",
    phone: "08020928000",
  },
  {
    name: "Learner support (second line)",
    text: "Call 07044881719.",
    phone: "07044881719",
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

  CONTACTS.forEach((person) => {
    const number = toInternational(person.phone);

    const card = document.createElement("article");
    card.className = "card";

    const name = document.createElement("h3");
    name.textContent = person.name;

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
      `Hello ${person.greet}, I am a LLB’31 fresher and I need help with: `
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

function renderHelpDesks() {
  const grid = document.getElementById("helpGrid");
  if (!grid) {
    return;
  }

  HELP_DESKS.forEach((desk) => {
    const card = document.createElement("article");
    card.className = "card";

    const name = document.createElement("h3");
    name.textContent = desk.name;

    const text = document.createElement("p");
    text.textContent = desk.text;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    if (desk.email) {
      const mail = document.createElement("a");
      mail.className = "btn";
      mail.href = `mailto:${desk.email}`;
      mail.textContent = `Email ${desk.email}`;
      actions.append(mail);
    }

    if (desk.phone) {
      const call = document.createElement("a");
      call.className = "btn";
      call.href = `tel:+${toInternational(desk.phone)}`;
      call.textContent = `Call ${desk.phone}`;
      actions.append(call);
    }

    if (desk.link) {
      const open = document.createElement("a");
      open.className = "btn";
      open.href = desk.link;
      open.target = "_blank";
      open.rel = "noopener";
      open.textContent = desk.linkLabel;
      actions.append(open);
    }

    card.append(name, text, actions);
    grid.append(card);
  });
}

renderContacts();
renderHelpDesks();