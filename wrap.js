const WRAP = {
  emojiChamps: [
    ["Zainabs", 1010],
    ["Ava", 984],
    ["Fiyin", 887],
    ["Shekinah", 877],
    ["Helen", 719],
  ],
  footballTalk: [
    ["Man U", 51],
    ["Chelsea", 31],
    ["Barça", 25],
    ["Madrid", 7],
    ["Arsenal", 5],
    ["Man City", 2],
  ],
  mostThankful: [
    ["Shekinah", 45],
    ["Ade", 38],
    ["Enoch", 38],
    ["Teejay", 32],
    ["Ghaniyuuu", 30],
  ],
  earlyBirds: [
    ["Zainabs", 47],
    ["Uthman", 44],
    ["Ava", 42],
    ["Ade", 30],
    ["Ghaniyuuu", 25],
  ],
  mostWanted: [
    ["Ava", 202],
    ["Ade", 150],
    ["Zainabs", 134],
    ["Enoch", 108],
    ["Ghaniyuuu", 107],
  ],
  comedyCourt: [
    { who: "ENOCH", date: "24 DEC", text: "“I can be your Shakespeare... So we shake the world together.”" },
    { who: "OMOLOLA", date: "25 DEC", text: "“You’re the writer of the writee writin’t you”" },
    { who: "ولي", date: "23 DEC", text: "“No one flexes a Mickey mouse trophy, bro 😂”" },
    { who: "GHANIYUUU", date: "24 DEC", text: "“You sound like being here is your only escape from books. 😂”" },
    { who: "ADESANYA", date: "27 DEC", text: "“Omo. Aura for aura.”" },
  ],
  wordWatch: [
    ["Zainabs", 29],
    ["Success", 29],
    ["Ade", 28],
    ["Ava", 19],
    ["Uthman", 15],
  ],
  awards: [
    { title: "CHIEF CROSS-EXAMINER", name: "Ava", note: "438 messages with a question mark" },
    { title: "LAUGH LORD", name: "Fiyin", note: "485 laughing messages" },
    { title: "MEDIA MOGUL", name: "Fiyin", note: "324 photos, stickers and other media" },
    { title: "NIGHT OWL", name: "Enoch", note: "67 messages between midnight and 5 AM" },
    { title: "LINK PLUG", name: "Ade", note: "31 messages with links" },
  ],
  essayWriters: [
    ["Ava", 507],
    ["Ade", 414],
    ["Faithfulness", 314],
    ["KẼ L Ly", 306],
    ["Abdulrazaq", 299],
  ],
  funnyRecords: [
    { title: "DESTROYER OF EVIDENCE", name: "Fiyin", note: "48 deleted messages" },
    { title: "SERIAL EDITOR", name: "Ava", note: "92 edited messages" },
    { title: "SENIOR ADVOCATE OF LONG TALK", name: "Ava", note: "one message of 507 words" },
    { title: "STRETCHERRRR OF WORDS", name: "Enoch", note: "71 messages with lettersss draggedddd" },
  ],
};

function renderBars(targetId, rows) {
  const root = document.getElementById(targetId);
  if (!root) return;
  const max = Math.max(...rows.map(r => r[1]));
  root.innerHTML = rows.map(([name, value]) => {
    const percent = Math.round((value / max) * 100);
    return `
      <div class="wrap-bar-row">
        <div class="wrap-bar-top">
          <span class="wrap-bar-name">${name}</span>
          <span class="wrap-bar-value">${value}</span>
        </div>
        <div class="wrap-bar-track">
          <div class="wrap-bar-fill" style="width:${percent}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderQuotes(targetId, rows) {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = rows.map(r => `
    <div class="wrap-quote-card">
      <p class="wrap-quote-meta">${r.who}, ${r.date}</p>
      <p class="wrap-quote-text">${r.text}</p>
    </div>
  `).join('');
}

function renderAwards(targetId, rows) {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = rows.map(r => `
    <div class="wrap-award-card">
      <p class="wrap-award-title">${r.title}</p>
      <p class="wrap-award-name">${r.name}</p>
      <p class="wrap-award-note">${r.note}</p>
    </div>
  `).join('');
}

renderBars("emojiChamps", WRAP.emojiChamps);
renderBars("footballTalk", WRAP.footballTalk);
renderBars("mostThankful", WRAP.mostThankful);
renderBars("earlyBirds", WRAP.earlyBirds);
renderBars("mostWanted", WRAP.mostWanted);
renderBars("wordWatch", WRAP.wordWatch);
renderBars("essayWriters", WRAP.essayWriters);
renderQuotes("comedyCourt", WRAP.comedyCourt);
renderAwards("awards", WRAP.awards);
renderAwards("funnyRecords", WRAP.funnyRecords);
