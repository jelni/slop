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
