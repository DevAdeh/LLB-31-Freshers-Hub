const CONTACTS = [
  {
    name: "Teejay",
    role: "Interim class representative",
    phone: "+234 706 784 3717",
  },
  {
    name: "Adeh",
    role: "Interim assistant class representative",
    phone: "+234 916 592 4915",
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
      `Hello ${person.name}, I am a LLB’31 fresher and I need help with: `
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

renderContacts();
