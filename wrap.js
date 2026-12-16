const WRAP = {
  headline: [
    { value: "20,351", label: "messages" },
    { value: "107", label: "people" },
    { value: "~190k", label: "words typed" },
    { value: "2,226", label: "media files" },
    { value: "77", label: "active days" },
    { value: "10 PM", label: "peak hour" },
  ],
  weekdays: [
    ["Mon", 2139],
    ["Tue", 2413],
    ["Wed", 3102],
    ["Thu", 4200],
    ["Fri", 3356],
    ["Sat", 3061],
    ["Sun", 2080],
  ],
  themes: [
    ["Courses and classes", 681],
    ["Thanks and greetings", 663],
    ["Law content", 632],
    ["Gist and jokes", 446],
    ["Portal and fees", 431],
    ["Notes and assignments", 264],
    ["Hostel", 194],
    ["Money and data", 191],
    ["Exams and results", 179],
    ["News and updates", 101],
  ],
  slang: [
    ["dey", 933],
    ["na", 695],
    ["sha", 544],
    ["una", 268],
    ["sef", 243],
    ["abi", 163],
    ["omo", 136],
    ["abeg", 128],
  ],
  phrases: [
    ["happy birthday", 151],
    ["class rep", 85],
    ["never walk alone", 66],
    ["LMS portal", 50],
    ["legal methods", 38],
    ["acceptance fee", 34],
    ["legal writing", 34],
    ["matric number", 30],
  ],
  emojis: [
    ["😂", "2,642"],
    ["😭", "808"],
    ["😹", "645"],
    ["🥲", "464"],
    ["🌚", "320"],
  ],
  days: [
    ["11 Dec", "1,543", "the record: movies, romance debates and birthdays"],
    ["3 Dec", "1,479", "class polls, votes and names"],
    ["5 Dec", "1,208", ""],
    ["1 Dec", "1,048", ""],
  ],
  months: [
    ["October: the launch", "7,921 messages and active on all 31 days. The peak day was 14 October with 1,019 messages."],
    ["November: the quiet month", "3,105 messages. The peak day was 2 November with 464 messages."],
    ["December: the explosion", "9,324 messages in just 16 days. The peak day was 11 December with 1,543 messages."],
  ],
  words: ["dey", "sha", "law", "class", "school", "people", "thank"],
};

function addHeading(parent, text) {
  const h = document.createElement("h2");
  h.textContent = text;
  parent.append(h);
}

function renderStats() {
  const grid = document.getElementById("statGrid");
  WRAP.headline.forEach((item) => {
    const box = document.createElement("div");
    box.className = "stat";

    const value = document.createElement("strong");
    value.textContent = item.value;

    const label = document.createElement("span");
    label.textContent = item.label;

    box.append(value, label);
    grid.append(box);
  });
}

function renderBars(targetId, rows) {
  const root = document.getElementById(targetId);
  const max = Math.max(...rows.map((row) => row[1]));

  rows.forEach(([label, value]) => {
    const row = document.createElement("div");
    row.className = "rank-row";

    const name = document.createElement("span");
    name.className = "rank-label";
    name.textContent = label;

    const track = document.createElement("div");
    track.className = "bar";

    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = `${Math.round((value / max) * 100)}%`;
    track.append(fill);

    const number = document.createElement("span");
    number.className = "rank-value";
    number.textContent = value.toLocaleString("en-US");

    row.append(name, track, number);
    root.append(row);
  });
}

function renderEmojis() {
  const root = document.getElementById("emojiRow");
  WRAP.emojis.forEach(([emoji, count]) => {
    const box = document.createElement("div");
    box.className = "emoji-box";

    const big = document.createElement("span");
    big.className = "emoji";
    big.textContent = emoji;

    const small = document.createElement("small");
    small.textContent = count;

    box.append(big, small);
    root.append(box);
  });
}

function renderDays() {
  const root = document.getElementById("dayList");
  WRAP.days.forEach(([day, count, note]) => {
    const item = document.createElement("li");
    const strong = document.createElement("strong");
    strong.textContent = `${day}: ${count} messages`;
    item.append(strong);
    if (note) {
      item.append(document.createTextNode(` (${note})`));
    }
    root.append(item);
  });
}

function renderMonths() {
  const root = document.getElementById("monthList");
  WRAP.months.forEach(([title, text]) => {
    const card = document.createElement("article");
    card.className = "card";

    const h = document.createElement("h3");
    h.textContent = title;

    const p = document.createElement("p");
    p.textContent = text;

    card.append(h, p);
    root.append(card);
  });
}

function renderWords() {
  const root = document.getElementById("wordRow");
  WRAP.words.forEach((word) => {
    const chip = document.createElement("span");
    chip.className = "chip-word";
    chip.textContent = word;
    root.append(chip);
  });
}

renderStats();
renderBars("weekdayBars", WRAP.weekdays);
renderBars("themeBars", WRAP.themes);
renderBars("slangBars", WRAP.slang);
renderBars("phraseBars", WRAP.phrases);
renderEmojis();
renderDays();
renderMonths();
renderWords();
