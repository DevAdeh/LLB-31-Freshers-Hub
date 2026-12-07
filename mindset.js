const TIPS = [
  {
    title: "You belong here",
    text: "You earned this admission. Feeling like you are not good enough is normal for a fresher, and it fades as you settle in.",
  },
  {
    title: "Law is a reading course",
    text: "Get used to long texts now. Read the news, read a short case or two, and practise saying what you read in your own words.",
  },
  {
    title: "Habits beat hype",
    text: "One steady hour every day does more than ten panicked hours before a test. Make your routine small enough to keep.",
  },
  {
    title: "Ask early",
    text: "Ask seniors, course mates and lecturers when you are confused. A small question today saves a big problem later.",
  },
  {
    title: "Expect to be wrong sometimes",
    text: "In class you will give wrong answers, and that is how learning happens. Speak up anyway.",
  },
  {
    title: "Guard your name",
    text: "Honesty matters more in law than in most courses. Be someone people can trust with their money, their secrets and their cases.",
  },
  {
    title: "Mind your circle",
    text: "Find people who study, encourage you and tell you the truth. Study with them, but don’t compare your progress to anyone else’s.",
  },
  {
    title: "Rest and health count",
    text: "Sleep, eat and take breaks. A tired mind reads a page three times and remembers nothing.",
  },
  {
    title: "Be money-smart",
    text: "Budget for dues early. Pay only through official channels, keep your receipts, and be careful of anyone who asks for your portal password.",
  },
];

function renderTips() {
  const grid = document.getElementById("tips");

  TIPS.forEach((tip, index) => {
    const card = document.createElement("article");
    card.className = "card";

    const number = document.createElement("span");
    number.className = "number";
    number.textContent = String(index + 1);

    const title = document.createElement("h3");
    title.textContent = tip.title;

    const text = document.createElement("p");
    text.textContent = tip.text;

    card.append(number, title, text);
    grid.append(card);
  });
}

function renderMaxims() {
  const grid = document.getElementById("maxims");

  SITE.maxims.forEach((maxim) => {
    const card = document.createElement("article");
    card.className = "card maxim-card";
    renderMaxim(card, maxim);
    grid.append(card);
  });
}

const spotlight = document.getElementById("maximBox");
renderMaxim(spotlight, maximOfTheDay());

document.getElementById("newMaxim").addEventListener("click", () => {
  renderMaxim(spotlight, randomItem(SITE.maxims));
});

renderTips();
renderMaxims();
