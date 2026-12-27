const NOTICES = [
            {
    date: "2026-12-26",
    pinned: true,
    title: "🎁 Happy Boxing Day from Culmen Juris LLB’31",
    text: "Christmas finishes, but the celebrations linger on. The gifts and bells may jingle as Christmas celebrations culminate, but they also jingle with love and gratitude in our hearts. And now we can start unboxing the gift boxes, and all that comes with Boxing Day. Happy Boxing Day from all of us in LLB’31 to the general public! — Media and Publicity Committee, Culmen Juris ‘31",
    image: "boxing-day.png",
  },
          {
    date: "2026-12-25",
    pinned: true,
    title: "🎄 Merry Christmas, Culmen Juris LLB’31!",
    text: "Wishing every one of you a joyful, restful and peaceful Christmas with the people you love. It's been a busy few weeks — thank you for being such an active class. Take today to rest and recharge, because we have a lot to look forward to. Merry Christmas and happy holidays! — Teejay and Adeh",
    image: "christmas-2026.png",
  },
      {
    date: "2026-12-23",
    pinned: true,
    title: "🚀 Culmen Juris LLB’31 is now online!",
    text: "Our class social media platforms are officially LIVE. Follow us on TikTok, X, Instagram and Substack for law content, trends and pressing issues. Let's make Culmen Juris known across campus and beyond!",
    link: "law-freshers.html#socials",
    linkLabel: "Follow all platforms",
  },
            {
    date: "2026-12-26",
    pinned: true,
    title: "📢 LSS Website Registration Guide",
    text: "LAW STUDENTS' SOCIETY, UNIVERSITY OF IBADAN — OFFICE OF THE ASSISTANT GENERAL SECRETARY, in collaboration with the FRESHMEN HELP DESK. INFORMATION RELEASE: REGISTRATION GUIDE FOR THE LSS WEBSITE. As members of the Faculty commence registration on the newly launched LSS website, kindly follow these steps to create and activate your account: 1. Visit uilss.com. 2. Click Sign Up. 3. Fill in your First Name, Surname, and Other Name(s). 4. Enter your Matriculation Number. 5. Select your Level (Freshmen should select 100 Level). 6. Choose your Mode of Admission. 7. If you are not in 100 Level, select your Chamber. 8. Enter your Phone Number, Email Address, and create a Password. 9. A 6-digit verification code will be sent to your email address. 10. Enter the verification code to confirm your email and activate your account. Important: Ensure your details are accurate, especially your matriculation number and email address. Keep your password safe. For assistance, reach out through the appropriate channels. Thank you. — David ONYEJI, Assistant General Secretary, Law Students' Society, University of Ibadan.",
    link: "https://uilss.com",
    linkLabel: "Visit uilss.com",
  },
  {
    date: "2026-12-23",
    pinned: true,
    title: "GST 111 Class Summary: Morphology & The Morpheme",
    text: "Dr. Morakinyo Tella taught the definition of morpheme, free and bound morphemes, inflectional vs derivational morphemes, and additive/replacive/zero types. Read the full notes on the Online page.",
    link: "online.html#class-summaries",
    linkLabel: "Read GST 111 notes",
  },
    {
    date: "2026-12-21",
    pinned: true,
    title: "GST 111 Week 2: Morphemes + Online Learning forum",
    text: "Week 2 Activity 1: read the Morphemes notes/slides. Activity 2 forum (Online Learning) was due 21 Dec 12:01 AM — post if you haven't. Live Zoom class: Wed 23 Dec, 4–5 PM.",
    link: "https://drive.google.com/drive/folders/0AGTxLMLDHItXUk9PVA",
    linkLabel: "Open GST 111 Week 2 notes",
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
            
                if (notice.image) {
      const img = document.createElement("img");
      img.src = notice.image;
      img.alt = notice.title;
      img.style.width = "100%";
      img.style.borderRadius = "12px";
      img.style.marginTop = "10px";
      item.append(img);
                }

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
