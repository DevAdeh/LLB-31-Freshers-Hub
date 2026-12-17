const WELFARE_KEY = "llb31-welfare";

const WELFARE_SECTIONS = [
  {
    id: "health-safety",
    title: "Health & safety",
    items: [
      { id: "mosquito-net", text: "Mosquito net / repellent cream", star: true },
      { id: "first-aid", text: "First-aid kit", star: true },
      { id: "padlock", text: "Padlock(s)", star: true },
      { id: "insecticide", text: "Insecticide" },
      { id: "umbrella", text: "Umbrella / raincoat" },
      { id: "glasses", text: "Anti-glare glasses (laptop users)" },
      { id: "sanitiser", text: "Hand sanitiser" },
    ],
  },
  {
    id: "power-lighting",
    title: "Power & lighting",
    items: [
      { id: "power-bank", text: "Power bank(s)", star: true },
      { id: "lamp", text: "Rechargeable lamp", star: true },
      { id: "extension", text: "Extension box", star: true },
      { id: "fan", text: "Portable fan" },
      { id: "cables", text: "Extra charging cables" },
    ],
  },
  {
    id: "kitchen-storage",
    title: "Kitchen & storage",
    items: [
      { id: "water-bottle", text: "Water bottle", star: true },
      { id: "plates", text: "Plates and cups" },
      { id: "cutlery", text: "Cutlery" },
      { id: "pots", text: "Pots and a pan" },
      { id: "turning-stick", text: "Turning stick" },
      { id: "ladles", text: "Ladles and serving spoons" },
      { id: "knife", text: "Kitchen knife" },
      { id: "strainer", text: "Strainer / perforated ladle" },
      { id: "bowls", text: "Bowls of varying sizes" },
      { id: "jars", text: "Storage jars and containers" },
      { id: "bucket", text: "Bucket (preferably with a cover)" },
      { id: "flask", text: "Food flask" },
      { id: "kettle", text: "Electric kettle (check hostel rules)" },
      { id: "blender", text: "Hand / rechargeable blender" },
      { id: "sponge", text: "Sponge" },
      { id: "liquid-soap", text: "Liquid soap" },
    ],
  },
  {
    id: "laundry-hygiene",
    title: "Laundry & hygiene",
    items: [
      { id: "detergent", text: "Detergent" },
      { id: "hangers", text: "Hangers" },
      { id: "pegs", text: "Pegs" },
      { id: "iron", text: "Iron (check hostel rules)" },
      { id: "towels", text: "Towel(s)" },
      { id: "toothbrush", text: "Toothbrush & toothpaste" },
      { id: "body-soap", text: "Body soap and sponge" },
      { id: "cream", text: "Body cream & skincare" },
      { id: "haircare", text: "Haircare" },
      { id: "sanitary", text: "Sanitary pads" },
      { id: "toilet-paper", text: "Toilet paper and/or wipes" },
      { id: "shaving", text: "Shaving sticks" },
    ],
  },
  {
    id: "study-stationery",
    title: "Study & stationery",
    items: [
      { id: "notebooks", text: "Notebooks" },
      { id: "pens", text: "Pens" },
      { id: "highlighters", text: "Highlighters" },
      { id: "ruler", text: "Ruler" },
      { id: "sticky-notes", text: "Sticky notes" },
      { id: "files", text: "Files (for documents)" },
      { id: "stapler", text: "Stapler (optional)" },
      { id: "tape", text: "Gum and/or cellotape" },
      { id: "flash-drive", text: "Flash drive" },
      { id: "headphones", text: "Headphones" },
    ],
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous",
    items: [
      { id: "bedding", text: "Bedding (sheets & pillows)", star: true },
      { id: "documents", text: "Documents & passport photos", star: true },
      { id: "slippers", text: "Slippers / flip-flops" },
      { id: "shoe-brush", text: "Shoe brush and polish" },
      { id: "mirror", text: "Mirror" },
      { id: "sewing", text: "Sewing kit & safety pins" },
      { id: "freshener", text: "Air freshener" },
      { id: "bags", text: "Bags (tote, school, travelling)" },
    ],
  },
];

let welfareSaved = {};

function loadWelfareSaved() {
  try {
    const raw = localStorage.getItem(WELFARE_KEY);
    welfareSaved = raw ? JSON.parse(raw) : {};
  } catch {
    welfareSaved = {};
  }
}

function saveWelfare() {
  try {
    localStorage.setItem(WELFARE_KEY, JSON.stringify(welfareSaved));
  } catch {
    return;
  }
}

function updateWelfareProgress() {
  let done = 0;
  let total = 0;

  WELFARE_SECTIONS.forEach((section) => {
    const sectionDone = section.items.filter((item) => welfareSaved[item.id]).length;
    done += sectionDone;
    total += section.items.length;

    const el = document.getElementById(`wcount-${section.id}`);
    if (el) {
      el.textContent = `${sectionDone} of ${section.items.length}`;
    }
  });

  const percent = total ? Math.round((done / total) * 100) : 0;
  const textEl = document.getElementById("welfareTotalText");
  const barEl = document.getElementById("welfareTotalBar");
  if (textEl) {
    textEl.textContent = `${done} of ${total} done (${percent}%)`;
  }
  if (barEl) {
    barEl.style.width = `${percent}%`;
  }
}

function renderWelfareChecklist() {
  const root = document.getElementById("welfareSections");
  if (!root) {
    return;
  }

  WELFARE_SECTIONS.forEach((section) => {
    const card = document.createElement("section");
    card.className = "panel";

    const head = document.createElement("div");
    head.className = "panel-head";

    const title = document.createElement("h2");
    title.textContent = section.title;

    const count = document.createElement("span");
    count.className = "count";
    count.id = `wcount-${section.id}`;

    head.append(title, count);

    const list = document.createElement("ul");
    list.className = "checklist";

    section.items.forEach((item) => {
      const li = document.createElement("li");
      const label = document.createElement("label");
      label.className = "check";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = Boolean(welfareSaved[item.id]);

      const text = document.createElement("span");
      text.textContent = item.star ? `★ ${item.text}` : item.text;

      label.classList.toggle("checked", input.checked);

      input.addEventListener("change", () => {
        welfareSaved[item.id] = input.checked;
        label.classList.toggle("checked", input.checked);
        saveWelfare();
        updateWelfareProgress();
      });

      label.append(input, text);
      li.append(label);
      list.append(li);
    });

    card.append(head, list);
    root.append(card);
  });
}

const resetBtn = document.getElementById("resetWelfareBtn");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (!window.confirm("Clear all ticks and start again?")) {
      return;
    }
    welfareSaved = {};
    saveWelfare();
    const root = document.getElementById("welfareSections");
    if (root) {
      root.innerHTML = "";
    }
    renderWelfareChecklist();
    updateWelfareProgress();
  });
}

loadWelfareSaved();
renderWelfareChecklist();
updateWelfareProgress();