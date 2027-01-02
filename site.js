const SITE = {
  targets: {
    resumption: { label: "Physical resumption", date: "2027-02-08" },
    ramadan: { label: "Ramadan (approximate)", date: "2027-02-08" },
    christmas: { label: "Christmas Day", date: "2026-12-25" },
    newyear: { label: "New Year's Day", date: "2027-01-01" },
  },
  links: {
    portal: "https://mis.ui.edu.ng/hallmatric/",
    nameVote: "https://forms.gle/L34xkPfjetBg9n2RA",
    academicDiscussionGroup: "https://chat.whatsapp.com/JhNupEJIHfiLsoR0wAIO5i?s=cl&p=a&iam=2",
    opportunityDesk: "https://chat.whatsapp.com/LH2Gj4mSgVOIHxBV8Q931K?s=cl&p=i&iam=2",
    academicDesk: "https://chat.whatsapp.com/ISxTEdrsW8gCMpjJWEi9CW?s=cl&p=i&iam=2",
    telegramArchive: "https://t.me/+5skgudvc2fBjNjg0",
    github: "https://github.com/DevAdeh",
  },
  lastUpdated: "2027-1-2",
  session: "2026/2027",
  events: [
    { id: "gst111-week2-vc", title: "GST 111 Week 2 Video Conference", start: "2026-12-23", end: "2026-12-23", text: "Topic: Morphemes in English Grammar. Live via Zoom, 4:00–5:00 PM.", linkLabel: "Join Zoom", link: "https://us06web.zoom.us/meeting/register/lz9mAxTqTyGycNnX-2vpg" },
    { id: "pos103-week2-forum", title: "POS 103 Week 2 Forum due", start: "2026-12-24", end: "2026-12-24", text: "Forum topic: One Problem Government Should Fix. Due Thursday, 24 Dec 2026, 11:59 PM.", linkLabel: "Open LMS", link: "https://lms.ui.edu.ng" },
    { id: "phl105-weekly", title: "PHL 105 — every Monday 12:00–1:00 PM", start: "2026-12-20", end: "2027-01-29", text: "Introduction to Political Philosophy holds every Monday, 12:00–1:00 PM on Zoom.", linkLabel: "Join PHL 105 Zoom", link: "https://us06web.zoom.us/meetings/88628654678/invitations?signature=_7Iy7jDjUZ1iEDFvP5gGRKD23X9ETFq6yWKj2R5Rb04" },
    { id: "registration", title: "Virtual registration", start: "2026-12-07", end: "2026-12-07", text: "Virtual registration for new students started on 7 December 2026.", linkLabel: "Open the registration page", link: "https://mis.ui.edu.ng/hallmatric/" },
    { id: "orientation", title: "Virtual orientation", start: "2026-12-08", end: "2026-12-09", text: "Two days online where UI welcomed new students and explained how the university and the LMS work.", linkLabel: "Read the summary", link: "online.html#orientation" },
    { id: "lectures", title: "Online lectures", start: "2026-12-14", end: "2027-01-29", text: "Six weeks of online lectures for first year students, from 14 December 2026 to 29 January 2027.", linkLabel: "Read the online classes guide", link: "online.html" },
    { id: "pos103-conf", title: "POS 103 video conference", start: "2026-12-17", end: "2026-12-17", text: "Video conference from 9:00 to 10:00 AM.", linkLabel: "Register", link: "https://us06web.zoom.us/meeting/register/JpveAcqpRsW46WYMv0LqHA" },
    { id: "course-reg", title: "Course registration starts", start: "2027-01-25", end: "2027-01-25", text: "A separate step from the registration you do now. Watch official UI notices." },
    { id: "resumption", title: "Physical resumption", start: "2027-02-08", end: "2027-02-08", text: "This date comes from the class group’s countdown. Confirm it on official UI notices." },
    { id: "vote-done", title: "Class name vote closed — Culmen Juris chosen", start: "2026-12-19", end: "2026-12-19", text: "Culmen Juris won with 39% of the 77 votes." },
  ],
  maxims: [
    { latin: "Ignorantia juris non excusat", say: "ig-nuh-RAN-shee-uh JOOR-iss non eks-KYOO-sat", meaning: "Ignorance of the law is no excuse.", joke: "“I didn’t know there was a test” is not a defence." },
    { latin: "Audi alteram partem", say: "OW-dee AL-ter-am PAR-tem", meaning: "Hear the other side.", joke: "Listen to both sides before you judge who ate the last meat pie." },
    { latin: "Nemo judex in causa sua", say: "NEE-moh JOO-deks in KAW-zuh SOO-uh", meaning: "No one should be a judge in their own cause.", joke: "You cannot mark your own assignment and give yourself an A." },
    { latin: "Actus non facit reum nisi mens sit rea", say: "AK-tus non FAY-sit REE-um NY-sy menz sit REE-uh", meaning: "An act is not guilty unless the mind is guilty too.", joke: "Opening the fridge is not a crime. Eating Primus’s food with intent is another matter." },
    { latin: "Pacta sunt servanda", say: "PAK-tuh sunt ser-VAN-duh", meaning: "Agreements must be kept.", joke: "“I will start reading tomorrow” is a binding contract with yourself." },
    { latin: "Res ipsa loquitur", say: "reez IP-suh LOK-wih-ter", meaning: "The thing speaks for itself.", joke: "Your unopened textbook speaks for itself." },
    { latin: "Ubi jus ibi remedium", say: "YOO-bee jus IB-ee reh-MEE-dee-um", meaning: "Where there is a right, there is a remedy.", joke: "Where there is hunger, there is jollof." },
    { latin: "Stare decisis", say: "STAR-ee dih-SY-sis", meaning: "Stand by what has been decided.", joke: "The lecturer decided the deadline. The deadline stands." },
    { latin: "Volenti non fit injuria", say: "voh-LEN-tee non fit in-JOOR-ee-uh", meaning: "No wrong is done to one who consents.", joke: "You signed up for law. The reading list was part of the deal." },
    { latin: "Vigilantibus non dormientibus jura subveniunt", say: "vij-ih-lan-TEE-bus non dor-mee-en-TEE-bus JOOR-uh sub-veh-NEE-unt", meaning: "The law helps the vigilant, not those who sleep on their rights.", joke: "Sleep through the deadline and the law will not wake you." },
    { latin: "Nemo dat quod non habet", say: "NEE-moh dat kwod non HAY-bet", meaning: "No one gives what they do not have.", joke: "You cannot lend notes you never took." },
    { latin: "Fiat justitia ruat caelum", say: "FEE-at jus-TISH-ee-uh ROO-at SY-lum", meaning: "Let justice be done though the heavens fall.", joke: "Let the assignment be submitted though the network fails." },
    { latin: "Ei incumbit probatio qui dicit, non qui negat", say: "ay-ee in-KUM-bit pro-BAY-shee-oh kwee DEE-sit, non kwee NEH-gat", meaning: "He who asserts must prove, not he who denies.", joke: "Saying “I read it all” is an assertion. Prove it in the exam." },
    { latin: "Lex non cogit ad impossibilia", say: "leks non KOH-jit ad im-pos-ih-BIL-ee-uh", meaning: "The law does not compel the impossible.", joke: "Four textbooks in one night is impossible." },
    { latin: "Qui facit per alium facit per se", say: "kwee FAY-sit per AL-ee-um FAY-sit per say", meaning: "He who acts through another acts himself.", joke: "Asking a friend to answer “present” for you is still you doing it." },
    { latin: "Caveat emptor", say: "KAV-ee-at EMP-tor", meaning: "Let the buyer beware.", joke: "Check the details before you pay a stranger for an “original” textbook." },
    { latin: "De minimis non curat lex", say: "day MIN-ih-miss non KYOOR-at leks", meaning: "The law does not concern itself with trifles.", joke: "A small typo in the group chat is a trifle. In your assignment, it may not be." },
    { latin: "Lex posterior derogat priori", say: "leks pos-TEER-ee-or DEH-roh-gat PRY-or-eye", meaning: "A later law overrides an earlier one.", joke: "The newest group link replaces the old one." },
    { latin: "Expressio unius est exclusio alterius", say: "eks-PRESS-ee-oh oo-NEE-us est eks-KLOO-zee-oh al-TEER-ee-us", meaning: "To express one thing is to exclude the others.", joke: "If the lecturer says “bring a pen”, the snacks were not included." },
    { latin: "Ejusdem generis", say: "ay-YOOS-dem JEN-er-iss", meaning: "Of the same kind.", joke: "Jollof, fried rice and coconut rice are of the same kind. Amala is a separate argument." },
    { latin: "Prima facie", say: "PRY-muh FAY-shee", meaning: "At first sight.", joke: "Prima facie, a spotless notebook means you are not taking notes." },
    { latin: "Pro bono", say: "proh BOH-noh", meaning: "For the public good.", joke: "Free food at a freshers’ event is pro bono. Eat responsibly." },
    { latin: "Sub judice", say: "sub JOO-dih-see", meaning: "Under judgment; before the court.", joke: "Your result is sub judice until the portal loads." },
    { latin: "Ratio decidendi", say: "RAY-shee-oh dess-ih-DEN-dee", meaning: "The reason for the decision.", joke: "The main point is the ratio." },
    { latin: "Obiter dictum", say: "OB-it-er DIK-tum", meaning: "A remark made in passing.", joke: "Anything said while the lecturer wanders off topic is probably obiter." },
    { latin: "Quid pro quo", say: "kwid proh kwoh", meaning: "Something for something.", joke: "“I will share my notes if you share your snacks” is a valid quid pro quo." },
    { latin: "Ultra vires", say: "UL-truh VY-reez", meaning: "Beyond the powers.", joke: "A class rep deciding your exam dates would be ultra vires." },
    { latin: "Habeas corpus", say: "HAY-bee-us KOR-pus", meaning: "You shall have the body: produce the person.", joke: "Your lecturer, at the start of every class: habeas corpus. Bring yourself." },
    { latin: "Caveat venditor", say: "KAV-ee-at ven-DEE-tor", meaning: "Let the seller beware.", joke: "If you sell ‘original’ past questions, make sure they are original." },
    { latin: "In dubio pro reo", say: "in DOO-bee-oh pro RAY-oh", meaning: "When in doubt, favour the accused.", joke: "When in doubt about whether the lecturer will test that case, favour the ratio decidendi." },
    { latin: "Falsus in uno, falsus in omnibus", say: "FAL-sus in OO-noh, FAL-sus in OM-ni-bus", meaning: "False in one thing, false in everything.", joke: "If your citation is wrong in one case, the whole submission looks shaky." },
    { latin: "Nemo tenetur se ipsum accusare", say: "NEE-moh ten-AY-tur say IP-sum ak-koo-ZAH-ray", meaning: "No one is bound to accuse himself.", joke: "You are not required to explain why your notes are still blank." },
    { latin: "Res judicata pro veritate habetur", say: "rays joo-dih-KAH-tuh pro ver-ih-TAY-tay HAB-eh-tur", meaning: "A matter judged is taken as truth.", joke: "Once the lecturer marks it, the score is the truth." },
    { latin: "Qui tacet consentire videtur", say: "kwee TAH-ket kon-sen-TEE-ray vih-DAY-tur", meaning: "He who is silent is taken to consent.", joke: "Silence when the class rep asks ‘who has done the assignment?’ is consent to be questioned." },
    { latin: "Ubi societas, ibi jus", say: "OO-bee soh-SY-eh-tas, IB-ee jus", meaning: "Where there is society, there is law.", joke: "Where there is a class group, there is a constitution." },
    { latin: "Nemo judex sine lege", say: "NEE-moh JOO-deks SY-nee LEE-jee", meaning: "No judge without law.", joke: "No class rep without the class group’s approval." },
  ],
};
const TZ = "Africa/Lagos";

function formatDate(date) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: TZ,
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
  const here = location.href.split(/[?#]/)[0];
  const folder = here.replace(/[^/]*$/, "");
  document.querySelectorAll("[data-share]").forEach((link) => {
    const sharePage = link.hasAttribute("data-share-page");
    const text = link.dataset.shareText || "Culmen Juris LLB’31 Hub: countdown, key dates, checklist and courses.";
    const message = `${text}\n${sharePage ? here : folder}`;
    link.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener";
  });
}

function enhancePage() {
  if (!document.querySelector('link[href="update.css"]')) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "update.css";
    document.head.append(css);
  }

  const nav = document.querySelector(".site-nav");
  if (nav) {
    let anchor = nav.querySelector('a[href="index.html"]');
    [["steps.html", "Steps"], ["online.html", "Online"]].forEach(([href, label]) => {
      if (nav.querySelector(`a[href="${href}"]`)) return;
      const link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      if (anchor) anchor.after(link); else nav.prepend(link);
      anchor = link;
    });
  }

  const top = document.querySelector(".site-top");
  if (top && !document.querySelector(".updated-bar")) {
    const bar = document.createElement("p");
    bar.className = "updated-bar";
    bar.textContent = `Last updated: ${formatDate(dayStart(SITE.lastUpdated))}`;
    top.after(bar);
  }

  if (document.querySelector(".hero") && !document.getElementById("todayBanner")) {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const banner = document.createElement("div");
    banner.id = "todayBanner";
    banner.className = "today-banner";
    banner.innerHTML = `<div><strong>${greeting}, Learning Colleague</strong><span>${formatDate(new Date())}</span></div>`;
    const main = document.querySelector("main");
    if (main) main.prepend(banner);
  }

  if (!document.getElementById("backToTop")) {
    const btn = document.createElement("button");
    btn.id = "backToTop";
    btn.className = "back-to-top";
    btn.textContent = "↑";
    btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.append(btn);
    window.addEventListener("scroll", () => {
      btn.classList.toggle("show", window.scrollY > 400);
    });
  }
}

function setupVoteStatus() {
  const box = document.querySelector("[data-vote-status]");
  if (!box) return;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
  const daysLeft = Math.round((dayStart(SITE.vote.closes) - dayStart(today)) / 86400000);
  const closing = formatDate(dayStart(SITE.vote.closes));
  const countNote = SITE.vote.note ? ` ${SITE.vote.note}` : "";
  if (daysLeft < 0) box.textContent = "Voting has closed.";
  else if (daysLeft === 0) box.textContent = `Voting closes today (${closing}).${countNote}`;
  else if (daysLeft === 1) box.textContent = `Voting closes tomorrow (${closing}).${countNote}`;
  else box.textContent = `Voting closes in ${daysLeft} days (${closing}).${countNote}`;
}

function compactDate(dateString) { return dateString.replace(/-/g, ""); }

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
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function foldIcs(line) {
  const pieces = [];
  for (let i = 0; i < line.length; i += 60) pieces.push(line.slice(i, i + 60));
  return pieces.join("\r\n ");
}

function buildIcs(event) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//LLB31 Freshers Hub//EN", "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT", `UID:${event.id}@llb31-freshers-hub`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compactDate(event.start)}`, `DTEND;VALUE=DATE:${compactDate(nextDay(event.end))}`,
    foldIcs(`SUMMARY:${escapeIcs(event.title + " (UI LLB’31)")}`),
    foldIcs(`DESCRIPTION:${escapeIcs(event.text)}`),
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Reminder", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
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

function setupExpiry() {
  document.querySelectorAll("[data-hide-after]").forEach((el) => {
    if (dayEnd(el.dataset.hideAfter) < new Date()) el.hidden = true;
  });
}
/* Toast */
function showToast(message, type = "ok") {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    document.body.append(wrap);
  }
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  wrap.append(toast);
  setTimeout(() => toast.remove(), 3200);
}
window.showToast = showToast;

/* Share site button */
function setupShareSiteButton() {
  const header = document.querySelector(".site-header");
  if (!header || header.querySelector(".share-site-btn")) return;
  const btn = document.createElement("button");
  btn.className = "share-site-btn";
  btn.textContent = "Share site";
  btn.onclick = () => {
    const url = location.origin + "/index.html";
    window.open(`https://wa.me/?text=${encodeURIComponent("Culmen Juris LLB’31 Hub: " + url)}`, "_blank");
  };
  header.append(btn);
}

/* Maxim share */
function setupMaximShare() {
  const btn = document.getElementById("shareMaxim");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const m = maximOfTheDay();
    const text = `${m.latin} — ${m.meaning}\n${m.joke}\n\nFrom Culmen Juris LLB’31 Hub`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  });
}

/* Saved indicator for tasks */
function setupSavedNote() {
  const form = document.getElementById("taskForm");
  if (!form || document.getElementById("savedNote")) return;
  const note = document.createElement("p");
  note.id = "savedNote";
  note.className = "saved-note";
  note.textContent = "Saved on this phone.";
  form.after(note);
}

/* Unread dot on News nav */
function setupUnreadDot() {
  if (location.pathname.endsWith("news.html")) return;
  const nav = document.querySelector(".site-nav a[href='news.html']");
  if (!nav || nav.querySelector(".nav-dot")) return;
  const dot = document.createElement("span");
  dot.className = "nav-dot";
  nav.append(dot);
}
/* SW + Update banner */
(function () {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
  let banner;
  function showBanner() {
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "update-banner";
      banner.innerHTML = `<span>✨ New update available</span><button id="reloadForUpdate">Reload</button>`;
      document.body.append(banner);
      banner.querySelector("#reloadForUpdate").addEventListener("click", () => window.location.reload());
    }
    banner.classList.add("show");
  }
  navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data && event.data.type === "UPDATE_AVAILABLE") showBanner();
  });
  navigator.serviceWorker.ready.then((registration) => {
    registration.addEventListener("updatefound", () => {
      const newWorker = registration.installing;
      if (!newWorker) return;
      newWorker.addEventListener("statechange", () => {
        if (newWorker.state === "installed" && navigator.serviceWorker.controller) showBanner();
      });
    });
  });
})();

/* OneSignal */
window.OneSignalDeferred = window.OneSignalDeferred || [];
OneSignalDeferred.push(async function (OneSignal) {
  await OneSignal.init({ appId: "6393e5d0-e689-41d4-b6f8-3143bb060bf8" });
});
const notifBtn = document.getElementById("enableNotif");
if (notifBtn) {
  notifBtn.addEventListener("click", async () => {
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    OneSignalDeferred.push(async function (OneSignal) {
      await OneSignal.Notifications.requestPermission();
    });
  });
}
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    const client = createClient(
      "https://ep-aged-king-bov3i1mn.apirest.c-11.us-east-2.aws.neon.tech/neondb/rest/v1",
      "public-anon-key",
      {
        auth: {
          storageKey: "neon-auth-token",
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: true
        }
      }
    );
    await client.auth.signOut();
    window.location.href = "login.html";
  });
}

/* Footer maxim */
(function () {
  const footer = document.querySelector(".site-footer");
  if (!footer || typeof SITE === "undefined" || !SITE.maxims) return;
  if (footer.querySelector(".footer-maxim")) return;
  const el = document.createElement("p");
  el.className = "footer-maxim";
  const m = SITE.maxims[Math.floor(Date.now() / 86400000) % SITE.maxims.length];
  el.textContent = `${m.latin} — ${m.meaning}`;
  footer.insertBefore(el, footer.firstChild);
})();

setupShare();
enhancePage();
setupVoteStatus();
setupExpiry();
setupShareSiteButton();
setupMaximShare();
setupSavedNote();
setupUnreadDot();
/* Dark/light mode toggle */
(function setupThemeToggle() {
  const root = document.documentElement;
  const saved = localStorage.getItem("llb31-theme");
  if (saved === "dark") root.setAttribute("data-theme", "dark");

  const header = document.querySelector(".site-header");
  if (!header || header.querySelector(".theme-toggle")) return;

  const btn = document.createElement("button");
  btn.className = "theme-toggle";
  btn.type = "button";
  btn.setAttribute("aria-label", "Toggle dark mode");
  btn.textContent = root.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";

  btn.onclick = () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    if (isDark) {
      root.removeAttribute("data-theme");
      localStorage.setItem("llb31-theme", "light");
      btn.textContent = "🌙";
    } else {
      root.setAttribute("data-theme", "dark");
      localStorage.setItem("llb31-theme", "dark");
      btn.textContent = "☀️";
    }
  };

  header.append(btn);
})();
