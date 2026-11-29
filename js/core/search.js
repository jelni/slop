export function fuzzyMatch(query, text) {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (!q) {
    return 0;
  }
  let score = 0;
  let ti = 0;
  let streak = 0;
  for (const qc of q) {
    let found = -1;
    for (let i = ti; i < t.length; i++) {
      if (t[i] === qc) {
        found = i;
        break;
      }
    }
    if (found < 0) {
      return -1;
    }
    streak = found === ti ? streak + 1 : 1;
    score += found - ti + (streak > 1 ? 0 : 2);
    ti = found + 1;
  }
  return score;
}

export function textMatches(query, text) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return true;
  }
  const t = text.toLowerCase();
  if (t.includes(q)) {
    return true;
  }
  return fuzzyMatch(q, t) >= 0;
}
