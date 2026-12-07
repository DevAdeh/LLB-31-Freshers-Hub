function daysUntil(date) {
  return Math.ceil((date - Date.now()) / 86400000);
}

function renderTimeline() {
  const list = document.getElementById("timeline");
  const now = new Date();

  SITE.events.forEach((event) => {
    const start = dayStart(event.start);
    const end = dayEnd(event.end);

    let status = "upcoming";
    let statusText = `In ${daysUntil(start)} days`;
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

    if (event.link) {
      const link = document.createElement("a");
      link.className = "btn";
      link.href = event.link;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = event.linkLabel;
      item.append(link);
    }

    if (status !== "past") {
      item.append(buildSaveButtons(event));
    }

    list.append(item);
  });
}

renderTimeline();
