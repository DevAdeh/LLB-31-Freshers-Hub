const NOTICES = [
  {
    date: "2026-12-07",
    pinned: true,
    title: "Committees are still being decided",
    text: "The class has not yet agreed on committees. Once it does, the committees, their group links and how to join will be posted here.",
  },
  {
    date: "2026-12-07",
    title: "Interim class reps",
    text: "Teejay is the interim class representative and Adeh is the interim assistant class representative. See how to reach them on the Who to ask page.",
    link: "contacts.html",
    linkLabel: "Who to ask",
  },
  {
    date: "2026-12-07",
    title: "Welcome to the Freshers Hub",
    text: "Use the checklist to track your documents, and the Dates page to see what is coming next.",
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
