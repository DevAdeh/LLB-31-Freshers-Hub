function timeParts(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

function tick() {
  document.querySelectorAll("[data-countdown]").forEach((box) => {
    const target = SITE.targets[box.dataset.countdown];
    const diff = dayStart(target.date) - Date.now();

    if (diff <= 0) {
      box.textContent = box.dataset.done;
      box.classList.add("done");
      return;
    }

    const parts = timeParts(diff);
    box.querySelectorAll("[data-unit]").forEach((el) => {
      const unit = el.dataset.unit;
      el.textContent = unit === "days" ? String(parts[unit]) : String(parts[unit]).padStart(2, "0");
    });
  });
}

function fillTargetLabels() {
  document.querySelectorAll("[data-target-label]").forEach((el) => {
    const target = SITE.targets[el.dataset.targetLabel];
    el.textContent = formatDate(dayStart(target.date));
  });
}

function renderNextEvent() {
  const box = document.getElementById("nextEvent");
  const now = new Date();
  const upcoming = SITE.events
    .filter((event) => dayEnd(event.end) >= now)
    .sort((a, b) => dayStart(a.start) - dayStart(b.start))
    .slice(0, 3);

  box.innerHTML = "";

  if (upcoming.length === 0) {
    const done = document.createElement("p");
    done.textContent = "All the main dates have passed. See you in class!";
    box.append(done);
    return;
  }

  upcoming.forEach((event) => {
    const item = document.createElement("div");
    item.className = "next-item";

    const started = dayStart(event.start) <= now;

    const tag = document.createElement("span");
    tag.className = started ? "tag tag-now" : "tag";
    tag.textContent = started ? "Happening now" : "Coming up";

    const title = document.createElement("h3");
    title.textContent = event.title;

    const when = document.createElement("p");
    when.className = "when";
    when.textContent =
      event.start === event.end
        ? formatDate(dayStart(event.start))
        : `${formatDate(dayStart(event.start))} to ${formatDate(dayStart(event.end))}`;

    const text = document.createElement("p");
    text.textContent = event.text;

    item.append(tag, title, when, text);

    if (event.link) {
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

    box.append(item);
  });
}

fillTargetLabels();
renderNextEvent();
renderMaxim(document.getElementById("maximBox"), maximOfTheDay());

const resumptionEvent = SITE.events.find((event) => event.id === "resumption");
document.getElementById("heroActions").append(buildSaveButtons(resumptionEvent));
tick();
setInterval(tick, 1000);
