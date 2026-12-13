const NOTICES = [
  {
    date: "2026-12-10",
    pinned: true,
    title: "Committees are still being decided",
    text: "The class has not yet agreed on committees. Once it does, the committees, their group links and how to join will be posted here.",
  },
  {
    date: "2026-12-13",
    title: "Enrol for PHL 105 on the LMS",
    text: "The course is called Introduction to Political Philosophy on the portal. Enrol with the link on the Courses page. Virtual classes start on 20 December.",
    link: "courses.html",
    linkLabel: "Open the Courses page",
  },
  {
    date: "2026-12-13",
    title: "Check the group and the announcements daily",
    text: "Teejay and Adeh will pass on important information in the group and the LMS announcement sections. Check both often, because a missed assignment can cost you marks.",
  },
  {
    date: "2026-12-13",
    title: "Opportunity Desk has a new group",
    text: "The old WhatsApp group was suspended. Join the new group for training sessions on opportunities.",
    link: "law-freshers.html",
    linkLabel: "Join the group",
  },
  {
    date: "2026-12-10",
    title: "Class name vote closes on 19 December",
    text: "Choose between Juris Prime, Culmen Juris, Astra Iuris and Lumen Iustitiae. One vote per person.",
    link: "law-freshers.html",
    linkLabel: "Open the vote",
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
