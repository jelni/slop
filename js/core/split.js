export function splitTitle(title) {
  const parts = title
    .split(/\s*(?:,|;|\s+and\s+|\s+then\s+)\s*/i)
    .map((part) => part.trim().replace(/[,;]+$/, "").trim())
    .filter(Boolean);
  return parts.length > 1 ? parts : null;
}
