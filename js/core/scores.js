export function recordGameScore(scores, game, score) {
  const value = Number(score);
  if (!Number.isFinite(value)) {
    return scores;
  }
  const best = scores[game];
  return { ...scores, [game]: Math.max(best || 0, value) };
}

export function bestFor(scores, game) {
  return scores[game] || 0;
}

export function totalGames(scores) {
  return Object.keys(scores).length;
}
