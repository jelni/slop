export function localDay(date = new Date()) {
  return date.toLocaleDateString("en-CA");
}

export function dateOffset(days, from = new Date()) {
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return localDay(date);
}

export function dayPlus(day, amount) {
  const date = new Date(day + "T12:00:00");
  date.setDate(date.getDate() + amount);
  return localDay(date);
}

export function monthPlus(day, amount = 1) {
  const [year, month, date] = day.split("-").map(Number);
  const first = new Date(Date.UTC(year, month - 1 + amount, 1));
  const daysInMonth = new Date(
    Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
  ).getUTCDate();
  first.setUTCDate(Math.min(date, daysInMonth));
  return first.toISOString().slice(0, 10);
}
