const COURSE_INFO = {
  session: "2025/2026",
  note: "These are the seven first semester courses our class is focusing on, taken from a 2025/2026 course registration sheet. Confirm everything when course registration opens.",
  resource: {
    title: "100L First Semester Focused Reading Pack",
    text: "A shared Google Drive folder with reading material for the first semester.",
    link: "https://drive.google.com/drive/folders/1BrjmEOL61KWoQmeSb0Xzst1PuvDCVmCf",
  },
};

const COURSES = [
  { code: "LAW 101", title: "English for Legal Writing", units: 2, status: "Compulsory" },
  { code: "PUL 101", title: "Legal Methods I", units: 4, status: "Compulsory" },
  { code: "GST 111", title: "Communication in English I", units: 2, status: "Compulsory" },
  { code: "GST 112", title: "Nigerian Peoples and Culture", units: 2, status: "Compulsory" },
  { code: "POS 103", title: "Organisation of Government", units: 2, status: "Compulsory" },
  { code: "PSY 101", title: "Introduction to Psychology", units: 2, status: "Elective" },
  { code: "CLL 103", title: "Introduction to Latin for Lawyers", units: 2, status: "Elective" },
  { code: "PHL 105", title: "Introduction to Social and Political Philosophy", units: 2, status: "Compulsory" },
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