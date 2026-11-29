export function performanceReview({ shipped, open, streak }) {
  const total = shipped + open;
  const rate = total ? shipped / total : 0;
  let grade;
  let title;
  if (rate >= 0.9 && streak >= 7) {
    grade = "S";
    title = "Executive Material";
  } else if (rate >= 0.7) {
    grade = "A";
    title = "Solidly Buoyant";
  } else if (rate >= 0.5) {
    grade = "B";
    title = "Average Anchovy";
  } else if (rate >= 0.25) {
    grade = "C";
    title = "Needs More Plankton";
  } else {
    grade = "D";
    title = "The Dolphin Is Disappointed";
  }
  const text =
    `Shipped ${shipped} of ${total} tasks (${Math.round(rate * 100)}%), ` +
    `streak ${streak}. ` +
    (streak === 0
      ? "The streak is 0. The dolphin has seen this before and survived."
      : "The streak holds. Feed it.");
  return { grade, title, text };
}
