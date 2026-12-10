const NOTICES = [
    {
    date: "2026-12-10",
    pinned: true,
    title: "Virtual orientation: check your batch",
    text: "Batch 1 is Thursday 10 December at 4 PM. Batches 2 and 3 are Friday 11 December at 3 PM and 4 PM. Check your batch list and attend only your own batch.",
    link: "steps.html",
    linkLabel: "See batches and the Zoom link",
  },
  {
    date: "2026-12-10",
    title: "Online lectures start on 14 December",
    text: "Lectures run for six weeks, until 29 January 2027, and you do not need to be on campus. Finish your steps before the first lecture.",
    link: "steps.html",
    linkLabel: "See the steps",
  },
  {
    date: "2026-12-10",
    title: "Class name vote closes on 19 December",
    text: "Choose between Juris Prime, Culmen Juris, Astra Iuris and Lumen Iustitiae. One vote per person.",
    link: "law-freshers.html",
    linkLabel: "Open the vote",
  },
  {
    date: "2026-12-10",
    title: "Academic sessions on weekends",
    text: "Saturdays and Sundays, 9:00 to 10:00 PM, on WhatsApp or Google Meet. The details will be shared in the academic group.",
    link: "law-freshers.html",
    linkLabel: "Join the Academic Desk",
  },
    {
    date: "2026-12-10",
    title: "Study materials on Telegram",
    text: "Textbooks, slides and notes are shared in the LL.B ’31 Academic Archive group.",
    link: "law-freshers.html",
    linkLabel: "Join the group",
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
  if (!list) {
    return;
  }

  const sorted = [...NOTICES].sort((a, b) => {
    if (Boolean(b.pinned) !== Boolean(a.pinned)) {
      return b.pinned ? 1 : -1;
    }
    return dayStart(b.date) - dayStart(a.date);
  });

  sorted.slice(0, 5).forEach((notice) => {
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
      item.append(link);
    }

    list.append(item);
  });
}

renderNotices();
