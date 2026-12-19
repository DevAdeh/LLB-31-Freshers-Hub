const NOTICES = [
  {
    date: "2026-12-19",
    pinned: true,
    title: "🏆 Our class name is Culmen Juris LLB’31",
    text: "Culmen Juris — 'Peak of the Law' won the final vote with 39%. Congratulations, LLB’31!",
  },
  {
    date: "2026-12-19",
    pinned: true,
    title: "LMS is back — still check UI Telegram for updates",
    text: "The LMS is back up. Please still check the official UI freshers Telegram group for class updates and timetable changes.",
    link: "https://t.me/+AXyUkmJjQchlOGQ0",
    linkLabel: "Join UI Telegram group",
  },
  {
    date: "2026-12-19",
    pinned: true,
    title: "Check Tasks for latest assignments",
    text: "Latest tasks are now in the Task Tracker: PUL 101 Padlet (Legal Aspiration Collage) and GST 111 'Why I Chose UI' forum post.",
    link: "tasks.html",
    linkLabel: "Open Task Tracker",
  },
  {
    date: "2026-12-16",
    pinned: false,
    title: "Thinking of contesting for a leadership position?",
    text: "Anyone who plans to contest for a leadership position on campus next session should tell the Stakeholders Council as soon as possible.",
    link: "contacts.html#stakeholders",
    linkLabel: "See who to tell",
  },
  {
    date: "2026-12-13",
    pinned: false,
    title: "Check announcements every day",
    text: "Important information is shared on the LMS and in the class group. Missing an assignment notice can cost you marks, so check both daily.",
  },
];

function formatShort(date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: TZ,
  }).format(date);
}

function renderNotices() {
  const list = document.getElementById("noticeList");
  if (!list) return;

  const live = NOTICES.filter(n => !n.expires || dayEnd(n.expires) >= new Date());
  const sorted = live.sort((a, b) => {
    if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
    return dayStart(b.date) - dayStart(a.date);
  });

  sorted.slice(0, 7).forEach(notice => {
    const item = document.createElement("li");
    item.className = notice.pinned ? "notice-item pinned" : "notice-item";

    const meta = document.createElement("p");
    meta.className = "notice-meta";
    meta.textContent = notice.pinned
      ? `Pinned · ${formatShort(dayStart(notice.date))}`
      : formatShort(dayStart(notice.date));

    const title = document.createElement("h3");
    title.textContent = notice.title;

    const text = document.createElement("p");
    text.textContent = notice.text;

    item.append(meta, title, text);

    if (notice.link) {
      const link = document.createElement("a");
      link.href = notice.link;
      link.textContent = `${notice.linkLabel} →`;
      if (notice.link.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener";
      }
      item.append(link);
    }

    list.append(item);
  });
}

renderNotices();
