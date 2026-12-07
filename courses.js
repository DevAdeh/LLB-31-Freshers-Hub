const COURSE_INFO = {
  session: "2023/2024",
  note: "This list is based on the 100 Level sheet UI’s Faculty of Law published for the 2023/2024 session. Our own list may differ, so update this file when course registration opens.",
  resource: {
    title: "100L First Semester Focused Reading Pack",
    text: "A shared Google Drive folder with reading material for the first semester.",
    link: "https://drive.google.com/drive/folders/1BrjmEOL61KWoQmeSb0Xzst1PuvDCVmCf",
  },
};

const COURSES = [
  { code: "GES 101", title: "Use of English", units: 2, status: "Compulsory" },
  { code: "LAW 101", title: "Legal Methods I", units: 2, status: "Compulsory" },
  { code: "LAW 102", title: "Legal Methods II", units: 2, status: "Compulsory" },
  { code: "LAW 103", title: "Basic Computer for Legal Studies", units: 3, status: "Compulsory" },
  { code: "PHI 101", title: "Introduction to Philosophy", units: 3, status: "Compulsory" },
  { code: "PHI 102", title: "Arguments and Critical Thinking", units: 3, status: "Compulsory" },
  { code: "ANT 115", title: "Introduction to Cultural Anthropology", units: 3, status: "Compulsory" },
  { code: "ENG 116", title: "Introduction to Poetry in English", units: 3, status: "Compulsory" },
  { code: "ENG 117", title: "Introduction to Drama in English", units: 3, status: "Compulsory" },
  { code: "ENG 118", title: "Introduction to Prose", units: 3, status: "Compulsory" },
  { code: "GES 108", title: "Introduction to French", units: 2, status: "Required" },
  { code: "GES 107", title: "Reproductive Health: STIs and HIV", units: 2, status: "Required" },
  { code: "POS 113", title: "The Organisation of Government", units: 3, status: "Elective" },
  { code: "POS 114", title: "The Citizen and the State", units: 3, status: "Elective" },
  { code: "SOC 102", title: "Peoples and Culture of Nigeria", units: 3, status: "Elective" },
  { code: "SOC 104", title: "Introduction to Population Studies", units: 3, status: "Elective" },
  { code: "CLL 103", title: "Introduction to Latin for Lawyers I", units: 3, status: "Elective" },
];

const FILTERS = ["All", "Compulsory", "Required", "Elective"];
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
