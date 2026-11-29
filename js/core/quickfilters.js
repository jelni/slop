export const QUICK_FILTERS = [
  { id: "open", label: "Open", query: "open" },
  { id: "done", label: "Shipped", query: "done" },
  { id: "today", label: "Due today", query: "due:today" },
  { id: "overdue", label: "Overdue", query: "due:overdue" },
  { id: "week", label: "This week", query: "due:week" },
  { id: "pinned", label: "Pinned", query: "pinned" },
  { id: "starred", label: "Starred", query: "starred" },
  { id: "untagged", label: "Untagged", query: "untagged" },
];

export function quickFilterById(id) {
  return QUICK_FILTERS.find((filter) => filter.id === id) || null;
}

export function quickFilterQuery(id) {
  return quickFilterById(id)?.query || "";
}
