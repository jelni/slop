const HIGH = /\b(urgent|asap|deadline|today|critical|immediately|now)\b/i;
const MEDIUM = /\b(soon|this week|important|review|send|pay)\b/i;

export function autoPriority(title) {
  if (HIGH.test(title)) {
    return "high";
  }
  if (MEDIUM.test(title)) {
    return "medium";
  }
  return "none";
}
