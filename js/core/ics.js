export function parseIcs(text) {
  const unfolded = text.replace(/\r?\n[ \t]/g, "");
  const events = [];
  for (const block of unfolded.split("BEGIN:VEVENT")) {
    if (!block.includes("END:VEVENT")) {
      continue;
    }
    const summary = /SUMMARY[^:]*:(.*)/.exec(block)?.[1]?.trim();
    const dtstart = /DTSTART[^:]*:(\d{8})(?:T\d{6}Z?)?/.exec(block)?.[1];
    if (!summary || !dtstart) {
      continue;
    }
    const rrule = /RRULE[^:]*:(.*)/.exec(block)?.[1] || "";
    let repeat = "none";
    const freq = /FREQ=(\w+)/.exec(rrule)?.[1]?.toUpperCase();
    if (freq === "DAILY") {
      repeat = "daily";
    } else if (freq === "WEEKLY") {
      repeat = "weekly";
    }
    events.push({
      title: summary.replace(/\\([,;])/g, "$1"),
      due: `${dtstart.slice(0, 4)}-${dtstart.slice(4, 6)}-${dtstart.slice(6, 8)}`,
      repeat,
    });
  }
  return events;
}
