const SITE = {
    lastUpdated: "10 December 2026",
  voteCloses: "2026-12-19",
  targets: {
    resumption: { label: "Physical resumption", date: "2027-02-08" },
    ramadan: { label: "Ramadan (approximate)", date: "2027-02-08" },
  },

  links: {
    portal: "https://mis.ui.edu.ng/hallmatric/",
    nameVote: "https://forms.gle/L34xkPfjetBg9n2RA",
    academicDesk: "https://chat.whatsapp.com/ISxTEdrsW8gCMpjJWEi9CW?s=cl&p=a&iam=2",
    opportunityDesk: "https://chat.whatsapp.com/E0G2ODzo6iM0LSiuHBoRnw?s=cl&p=a&iam=2",
    github: "https://github.com/DevAdeh",
  },

    events: [
    {
      id: "registration",
      title: "Virtual registration",
      start: "2026-12-07",
      end: "2026-12-13",
      text: "Virtual registration started on 7 December. Log in on the UI Fresh Student Information Page with your JAMB registration number and surname to find your matric number, UI email and LMS login. Finish before online lectures begin on 14 December. This is not course registration, and you do not need to come to campus.",
      linkLabel: "Open the Fresh Student page",
      link: "https://mis.ui.edu.ng/hallmatric/",
    },
        {
      id: "orientation",
      title: "Virtual teaching orientation",
      start: "2026-12-10",
      end: "2026-12-11",
      text: "Orientation for fresh undergraduates is on Zoom, in three batches. Batch 1: Thursday 10 December, 4:00 to 5:00 PM. Batch 2: Friday 11 December, 3:00 to 4:00 PM. Batch 3: Friday 11 December, 4:00 to 5:00 PM. Attend only your own batch. Put your JAMB registration number before your surname when you register.",
      linkLabel: "Register on Zoom",
      link: "https://us06web.zoom.us/meeting/register/2tdkctriQR28UHnqWNAl5A",
    },
    {
      id: "lectures",
      title: "Online lectures",
      start: "2026-12-14",
      end: "2027-01-29",
      text: "Six weeks of online lectures for first year students. Join through the learning management system and check the UI website for the link. Only students cleared by the Admissions Office can join. You are not expected on campus during this period.",
      linkLabel: "How to get ready",
      link: "steps.html",
    },
    {
      id: "name-vote",
      title: "Class name vote closes",
      start: "2026-12-19",
      end: "2026-12-19",
      text: "Last day to vote for our class name. The four finalists are Juris Prime, Culmen Juris, Astra Iuris and Lumen Iustitiae.",
      linkLabel: "Open the vote form",
      link: "https://forms.gle/L34xkPfjetBg9n2RA",
    },
    {
      id: "course-reg",
      title: "Course registration starts",
      start: "2027-01-25",
      end: "2027-01-25",
      text: "This is a separate step from the registration you do now. Watch official UI notices for how it will work.",
    },
    {
      id: "resumption",
      title: "Physical resumption",
      start: "2027-02-08",
      end: "2027-02-08",
      text: "This date comes from the class group’s countdown. Confirm it on official UI notices.",
    },
  ],

  maxims: [
    {
      latin: "Ignorantia juris non excusat",
      say: "ig-nuh-RAN-shee-uh JOOR-iss non eks-KYOO-sat",
      meaning: "Ignorance of the law is no excuse.",
      joke: "“I didn’t know there was a test” is not a defence.",
    },
    {
      latin: "Audi alteram partem",
      say: "OW-dee AL-ter-am PAR-tem",
      meaning: "Hear the other side.",
      joke: "Listen to both sides before you judge who ate the last meat pie.",
    },
    {
      latin: "Nemo judex in causa sua",
      say: "NEE-moh JOO-deks in KAW-zuh SOO-uh",
      meaning: "No one should be a judge in their own cause.",
      joke: "You cannot mark your own assignment and give yourself an A.",
    },
    {
      latin: "Actus non facit reum nisi mens sit rea",
      say: "AK-tus non FAY-sit REE-um NY-sy menz sit REE-uh",
      meaning: "An act is not guilty unless the mind is guilty too.",
      joke: "Opening the fridge is not a crime. Eating Primus’s food with intent is another matter.",
    },
    {
      latin: "Pacta sunt servanda",
      say: "PAK-tuh sunt ser-VAN-duh",
      meaning: "Agreements must be kept.",
      joke: "“I will start reading tomorrow” is a binding contract with yourself.",
    },
    {
      latin: "Res ipsa loquitur",
      say: "reez IP-suh LOK-wih-ter",
      meaning: "The thing speaks for itself.",
      joke: "Your unopened textbook speaks for itself.",
    },
    {
      latin: "Ubi jus ibi remedium",
      say: "YOO-bee jus IB-ee reh-MEE-dee-um",
      meaning: "Where there is a right, there is a remedy.",
      joke: "Where there is hunger, there is jollof.",
    },
    {
      latin: "Stare decisis",
      say: "STAR-ee dih-SY-sis",
      meaning: "Stand by what has been decided.",
      joke: "The lecturer decided the deadline. The deadline stands.",
    },
    {
      latin: "Volenti non fit injuria",
      say: "voh-LEN-tee non fit in-JOOR-ee-uh",
      meaning: "No wrong is done to one who consents.",
      joke: "You signed up for law. The reading list was part of the deal.",
    },
    {
      latin: "Vigilantibus non dormientibus jura subveniunt",
      say: "vij-ih-lan-TEE-bus non dor-mee-en-TEE-bus JOOR-uh sub-veh-NEE-unt",
      meaning: "The law helps the vigilant, not those who sleep on their rights.",
      joke: "Sleep through the deadline and the law will not wake you.",
    },
    {
      latin: "Nemo dat quod non habet",
      say: "NEE-moh dat kwod non HAY-bet",
      meaning: "No one gives what they do not have.",
      joke: "You cannot lend notes you never took.",
    },
    {
      latin: "Fiat justitia ruat caelum",
      say: "FEE-at jus-TISH-ee-uh ROO-at SY-lum",
      meaning: "Let justice be done though the heavens fall.",
      joke: "Let the assignment be submitted though the network fails.",
    },
  ],
};

const TZ = "Africa/Lagos";

function formatDate(date) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).format(date);
}

function dayStart(dateString) {
  return new Date(`${dateString}T00:00:00+01:00`);
}

function dayEnd(dateString) {
  return new Date(`${dateString}T23:59:59+01:00`);
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function renderMaxim(target, maxim) {
  target.innerHTML = "";

  const latin = document.createElement("p");
  latin.className = "maxim-latin";
  latin.textContent = maxim.latin;

  const say = document.createElement("p");
  say.className = "maxim-say";
  say.textContent = `Say it: ${maxim.say}`;

  const meaning = document.createElement("p");
  meaning.className = "maxim-meaning";
  meaning.textContent = maxim.meaning;

  const joke = document.createElement("p");
  joke.className = "maxim-joke";
  joke.textContent = maxim.joke;

  target.append(latin, say, meaning, joke);
}

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

function maximOfTheDay() {
  const dayNumber = Math.floor((Date.now() + 3600000) / 86400000);
  return SITE.maxims[dayNumber % SITE.maxims.length];
}

function setupShare() {
  const base = location.href.split(/[?#]/)[0].replace(/[^/]*$/, "");
  const message = `UI LLB’31 Freshers Hub: countdown, key dates, checklist and courses.\n${base}`;

  document.querySelectorAll("[data-share]").forEach((link) => {
    link.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener";
  });
}

function compactDate(dateString) {
  return dateString.replace(/-/g, "");
}

function nextDay(dateString) {
  const noon = new Date(`${dateString}T12:00:00+01:00`);
  const following = new Date(noon.getTime() + 86400000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(following);
}

function googleCalendarLink(event) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} (UI LLB’31)`,
    dates: `${compactDate(event.start)}/${compactDate(nextDay(event.end))}`,
    details: event.text,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcs(text) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function foldIcs(line) {
  const pieces = [];
  for (let i = 0; i < line.length; i += 60) {
    pieces.push(line.slice(i, i + 60));
  }
  return pieces.join("\r\n ");
}

function buildIcs(event) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LLB31 Freshers Hub//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.id}@llb31-freshers-hub`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compactDate(event.start)}`,
    `DTEND;VALUE=DATE:${compactDate(nextDay(event.end))}`,
    foldIcs(`SUMMARY:${escapeIcs(event.title + " (UI LLB’31)")}`),
    foldIcs(`DESCRIPTION:${escapeIcs(event.text)}`),
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Reminder",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

function buildSaveButtons(event) {
  const row = document.createElement("div");
  row.className = "save-row";

  const google = document.createElement("a");
  google.className = "btn btn-ghost";
  google.href = googleCalendarLink(event);
  google.target = "_blank";
  google.rel = "noopener";
  google.textContent = "Save the date";

  const file = document.createElement("a");
  file.className = "btn btn-ghost";
  file.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(buildIcs(event))}`;
  file.download = `${event.id}.ics`;
  file.textContent = "Calendar file";

  row.append(google, file);
  return row;
}

setupShare();
function addStepsLink() {
  const nav = document.querySelector(".site-nav");
  if (!nav || nav.querySelector('a[href="steps.html"]')) {
    return;
  }
  const link = document.createElement("a");
  link.href = "steps.html";
  link.textContent = "Steps";
  const dates = nav.querySelector('a[href="calendar.html"]');
  if (dates) {
    dates.after(link);
  } else {
    nav.append(link);
  }
}

function addLastUpdated() {
  const main = document.querySelector("main.container");
  if (!main) {
    return;
  }
  const note = document.createElement("p");
  note.className = "updated";
  note.textContent = `Last updated: ${SITE.lastUpdated}`;
  main.prepend(note);
}

function setupVoteCountdown() {
  document.querySelectorAll("[data-vote-countdown]").forEach((el) => {
    const now = new Date();
    const date = formatDate(dayStart(SITE.voteCloses));

    if (now > dayEnd(SITE.voteCloses)) {
      el.textContent = "The vote has closed.";
    } else if (now >= dayStart(SITE.voteCloses)) {
      el.textContent = `Closes today, ${date}.`;
    } else {
      const days = Math.ceil((dayStart(SITE.voteCloses) - now) / 86400000);
      const left = days === 1 ? "1 day left" : `${days} days left`;
      el.textContent = `Closes ${date} · ${left}`;
    }
  });
}

addStepsLink();
addLastUpdated();
setupVoteCountdown();