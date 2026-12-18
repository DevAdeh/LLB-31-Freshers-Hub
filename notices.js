const NOTICES = [
    {
    date: "2026-12-19",
    pinned: true,
    title: "Class name winner announced today (19 Dec)",
    text: "The final vote for our class name closes tomorrow, and the winning name will be announced today. If you haven't voted yet, do it now.",
    link: "law-freshers.html",
    linkLabel: "Vote now",
  },
  {
    date: "2026-12-19",
    pinned: true,
    title: "LMS is down — check UI Telegram & WhatsApp groups",
    text: "As the LMS is down, check the official UI freshers Telegram group for class updates. A timetable will be drafted from this week's classes and updated with time.",
    link: "https://t.me/+AXyUkmJjQchlOGQ0",
    linkLabel: "Join UI Telegram group",
  },
  {
    date: "2026-12-19",
    pinned: true,
    title: "PUL 101 class summary & Introduction Padlet",
    text: "Prof. Dr Adeyemo's interactive class on why we chose UI/Law and Legal Method. Use the Padlet link to submit your introduction/legal aspiration collage.",
    link: "https://padlet.com/deborahdadeyemo/legal-aspiration-collage-s026hxzhdcnwcgjdnqvk",
    linkLabel: "Open PUL 101 Padlet",
  },
  {
    date: "2026-12-19",
    pinned: true,
    title: "UI Student Evaluation Form — complete for every course",
    text: "CETeL (Prof. Adesola C. Odole) wants your feedback on the six-week virtual lectures. Please complete the form for every course you take.",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSeQ6uv-YDSms9HudQY906dFQoOdvanO-tg_sOKQhDsqOaXg5w/viewform",
    linkLabel: "Open evaluation form",
  },
  {
    date: "2026-12-19",
    pinned: false,
    title: "Join the Philosophy WhatsApp group for freshers",
    text: "For incoming freshers taking Philosophy: join the WhatsApp group via the link below.",
    link: "https://chat.whatsapp.com/C68ZClQ8jfKAJi5ZdRIfbt?s=sw&p=a&iam=2",
    linkLabel: "Join Philosophy group",
  },
    {
    date: "2026-12-18",
    pinned: true,
    title: "PUL 101: Introduction Padlet Link",
    text: "From today's PUL 101 class. Use the link to fill in your introduction / legal aspiration collage on Padlet.",
    link: "https://padlet.com/deborahdadeyemo/legal-aspiration-collage-s026hxzhdcnwcgjdnqvk",
    linkLabel: "Open the Padlet",
  },
  {
    date: "2026-12-16",
    pinned: true,
    expires: "2026-12-17",
    title: "POS 103 video conference tomorrow, 9:00 to 10:00 AM",
    text: "The POS 103 section on the LMS announces a video conference tomorrow morning. Please register with the link and join.",
    link: "https://us06web.zoom.us/meeting/register/JpveAcqpRsW46WYMv0LqHA",
    linkLabel: "Register for the conference",
  },
  {
    date: "2026-12-16",
    pinned: true,
    expires: "2026-12-19",
    title: "Class name vote closes 19 December",
    text: "Four finalists are left: Juris Prime, Culmen Juris, Astra Iuris and Lumen Iustitiae. 72 votes so far — cast your vote before it closes.",
    link: "law-freshers.html",
    linkLabel: "Go to the vote",
  },
  {
    date: "2026-12-16",
    pinned: true,
    title: "Back-to-campus essentials list from Welfare",
    text: "The Welfare Team (Shekinah) prepared a checklist of essentials to get before you arrive on campus, in addition to clothes and food. Tick items as you buy them.",
    link: "welfare.html",
    linkLabel: "Open the essentials list",
  },
  {
    date: "2026-12-16",
    pinned: true,
    title: "POS 103 and GST 112 class summaries",
    text: "Read the summaries from the latest POS 103 and GST 112 online classes, including lecturers, schedules and LMS tasks.",
    link: "online.html#class-summaries",
    linkLabel: "Read the summaries",
  },
  {
    date: "2026-12-13",
    pinned: true,
    title: "PHL 105: enrol for the right course",
    text: "On the portal the course is called Introduction to Political Philosophy, not Social and Political Philosophy. Use the new link to enrol. Virtual classes start on 20 December.",
    link: "https://lms.ui.edu.ng/course/view.php?id=242",
    linkLabel: "Enrol on the LMS",
  },
  {
    date: "2026-12-16",
    title: "Discussion task: Why I Chose UI",
    text: "Write the reasons why you chose UI in the discussion forum on the LMS, the same way as the POS 103 discussion.",
    link: "https://lms.ui.edu.ng/mod/forum/view.php?id=26421",
    linkLabel: "Open the forum",
  },
  {
    date: "2026-12-16",
    title: "GST 111 has started",
    text: "Our first GST 111 Communication in English class held on 16 December. Read the course overview and note the attendance rule.",
    link: "online.html#gst111",
    linkLabel: "GST 111 at a glance",
  },
  {
    date: "2026-12-16",
    title: "Thinking of contesting for a leadership position?",
    text: "Anyone who plans to contest for a leadership position on campus next session should tell the Stakeholders Council as soon as possible.",
    link: "contacts.html#stakeholders",
    linkLabel: "See who to tell",
  },
  {
    date: "2026-12-13",
    title: "Check announcements every day",
    text: "Important information is shared on the LMS and in the class group. Missing an assignment notice can cost you marks, so check both daily.",
  },
  {
    date: "2026-12-13",
    title: "New group links",
    text: "The academic group for class discussions has a new link, and the Welfare team has opened a new group after the WhatsApp suspension. Both are on the Law Freshers page.",
    link: "law-freshers.html",
    linkLabel: "Get the links",
  },
  {
    date: "2026-12-10",
    title: "Committees are still being decided",
    text: "The class has not yet agreed on committees. Once it does, the committees, their group links and how to join will be posted here.",
  },
  {
    date: "2026-12-10",
    title: "Temporary class reps",
    text: "Teejay (Tijani Mubarak) is the temporary class representative and Adeola Ejikunle (Adeh) is the temporary assistant class representative.",
    link: "contacts.html",
    linkLabel: "Who to ask",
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

  const live = NOTICES.filter((notice) => !notice.expires || dayEnd(notice.expires) >= new Date());

  const sorted = live.sort((a, b) => {
    if (Boolean(b.pinned) !== Boolean(a.pinned)) {
      return b.pinned ? 1 : -1;
    }
    return dayStart(b.date) - dayStart(a.date);
  });

  sorted.slice(0, 7).forEach((notice) => {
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