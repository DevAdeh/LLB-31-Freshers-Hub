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
  {
    title: "Take online classes seriously",
    text: "Most students relax during online classes, but the few hours you give them will help you a lot. Some lecturers will not teach it all again on campus, or will go less deeply because they already taught you online.",
  },
  {
    title: "Not every course is taught online",
    text: "Some courses may not be taught during the six weeks. You will start those fresh when you resume on campus, so do not be surprised.",
  },
  {
    title: "Live on the LMS first",
    text: "The LMS portal is the main way lecturers reach you. Class links and assignments are sent there. A Telegram group may help, but the LMS comes first, so get familiar with it.",
  },
  {
    title: "Do every assignment",
    text: "You never know which lecturer will ask for which assignment later. Do it and submit it, so you are not rushing under pressure when we resume.",
  },
  {
    title: "Join classes early",
    text: "A lecturer can set a limit on how many students enter a class. If you join late, it may say capacity full and you will miss the class.",
  },
  {
    title: "Respect your lecturers online",
    text: "Keep your mic muted and only unmute when you are given permission or asked to. Do not type your matric number or random messages in the chat by mistake.",
  },
  {
    title: "Use official sources",
    text: "Make the UI website your browser homepage and read the official platforms. Do not wait for someone to tell you what to do next.",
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
