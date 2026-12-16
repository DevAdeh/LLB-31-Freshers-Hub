function daysUntil(date) {
  return Math.ceil((date - Date.now()) / 86400000);
}

function renderTimeline() {
  const list = document.getElementById("timeline");
  const doneList = document.getElementById("doneList");
  const doneBox = document.getElementById("doneBox");
  const now = new Date();
  let doneCount = 0;

  SITE.events.forEach((event) => {
    const start = dayStart(event.start);
    const end = dayEnd(event.end);

    let status = "upcoming";
    const days = daysUntil(start);
    let statusText = days === 1 ? "Tomorrow" : `In ${days} days`;
    if (end < now) {
      status = "past";
      statusText = "Done";
    } else if (start <= now) {
      status = "now";
      statusText = "Happening now";
    }

    const item = document.createElement("li");
    item.className = `event ${status}`;

    const tag = document.createElement("span");
    tag.className = status === "now" ? "tag tag-now" : "tag";
    tag.textContent = statusText;

    const title = document.createElement("h3");
    title.textContent = event.title;

    const when = document.createElement("p");
    when.className = "when";
    when.textContent =
      event.start === event.end
        ? formatDate(start)
        : `${formatDate(start)} to ${formatDate(dayStart(event.end))}`;

    const text = document.createElement("p");
    text.textContent = event.text;

    item.append(tag, title, when, text);

    if (event.link && status !== "past") {
      const link = document.createElement("a");
      link.className = "btn";
      link.href = event.link;
      link.textContent = event.linkLabel;
      if (event.link.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener";
      }
      item.append(link);
    }

    if (status === "past") {
      doneList.append(item);
      doneCount += 1;
    } else {
      item.append(buildSaveButtons(event));
      list.append(item);
    }
  });

  if (doneCount === 0) {
    doneBox.hidden = true;
  }
}

renderTimeline();
