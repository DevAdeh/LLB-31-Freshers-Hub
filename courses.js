const COURSE_INFO = {
  session: "2026/2027",
  note: "These are the eight first semester courses our class is focusing on. Confirm everything on the LMS and official UI notices.",
  resource: {
    title: "100L First Semester Focused Reading Pack",
    text: "A shared Google Drive folder with reading material for the first semester.",
    link: "https://drive.google.com/drive/folders/1BrjmEOL61KWoQmeSb0Xzst1PuvDCVmCf",
  },
};

const COURSES = [
  { code: "LAW 101", title: "English for Legal Writing", units: 2, status: "Compulsory" },
  { code: "GST 111", title: "Communication in English I", units: 2, status: "Compulsory" },
  {
    code: "GST 112",
    title: "Nigerian Peoples and Culture",
    units: 2,
    status: "Compulsory",
    note: "Taught by Dr. Kadishi Oliseh. Online classes hold on Thursdays, 9:00 to 10:00 AM. Weekly course outline and recaps are on the LMS.",
  },
  {
    code: "POS 103",
    title: "Organisation of Government",
    units: 2,
    status: "Compulsory",
    note: "Taught by Afolabi Oladejo. Week 1 (14 to 18 December): watch the welcome videos, join the forum discussion, and check the LMS announcement page for the schedule of the video session with the lecturer. See the class summary on the Online page.",
  },
    {
    code: "PUL 101",
    title: "Legal Methods I",
    units: 4,
    status: "Compulsory",
    note: "Taught by Prof. Dr Adeyemo. Interactive class. Legal Method teaches how to think like a lawyer. See the class summary on the Online page and the Introduction Padlet.",
    link: { href: "https://padlet.com/deborahdadeyemo/legal-aspiration-collage-s026hxzhdcnwcgjdnqvk", label: "Open PUL 101 Padlet" },
  },
    {
    code: "PHL 105",
    title: "Introduction to Political Philosophy",
    units: 2,
    status: "Compulsory",
    note: "Classes start 20 December, every Monday 12:00–1:00 PM on Zoom. Enrol on LMS first. See the combined class summary on the Online page.",
    link: { href: "https://lms.ui.edu.ng/course/view.php?id=242", label: "Enrol on the LMS" },
  },
  { code: "PSY 101", title: "Introduction to Psychology", units: 2, status: "Elective" },
  { code: "CLL 103", title: "Introduction to Latin for Lawyers", units: 2, status: "Elective" },
];

const FILTERS = ["All", "Compulsory", "Elective"];
let activeFilter = "All";

function renderFilters() {
  const bar = document.getElementById("filters");
  bar.innerHTML = "";

  FILTERS.forEach((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = name === activeFilter ? "pill active" : "pill";
    button.textContent = name;
    button.addEventListener("click", () => {
      activeFilter = name;
      renderFilters();
      renderCourses();
    });
    bar.append(button);
  });
}

function renderCourses() {
  const list = document.getElementById("courseList");
  list.innerHTML = "";

  const shown = COURSES.filter((course) => activeFilter === "All" || course.status === activeFilter);
  const units = shown.reduce((sum, course) => sum + course.units, 0);

  shown.forEach((course) => {
    const row = document.createElement("li");
    row.className = "course";

    const code = document.createElement("span");
    code.className = "course-code";
    code.textContent = course.code;

    const title = document.createElement("span");
    title.className = "course-title";
    title.textContent = course.title;

    const meta = document.createElement("span");
    meta.className = "course-meta";

    const status = document.createElement("span");
    status.className = `badge badge-${course.status.toLowerCase()}`;
    status.textContent = course.status;

    const unit = document.createElement("span");
    unit.className = "course-units";
    unit.textContent = `${course.units} units`;

    meta.append(status, unit);
    row.append(code, title, meta);

    if (course.note) {
      const note = document.createElement("span");
      note.className = "course-note";
      note.textContent = course.note;
      row.append(note);
    }

    if (course.link) {
      const link = document.createElement("a");
      link.className = "btn course-link";
      link.href = course.link.href;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = course.link.label;
      row.append(link);
    }

    list.append(row);
  });

  document.getElementById("courseSummary").textContent = `${shown.length} courses, ${units} units`;
}

function renderResource() {
  const box = document.getElementById("resource");
  const heading = document.createElement("h3");
  heading.textContent = COURSE_INFO.resource.title;

  const text = document.createElement("p");
  text.textContent = COURSE_INFO.resource.text;

  const link = document.createElement("a");
  link.className = "btn";
  link.href = COURSE_INFO.resource.link;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Open the folder";

  box.append(heading, text, link);
}

document.getElementById("sessionNote").textContent = COURSE_INFO.note;
renderResource();
renderFilters();
renderCourses();