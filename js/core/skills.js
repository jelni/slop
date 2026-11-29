export const SKILLS = [
  {
    id: "focus1",
    branch: "Focus",
    minLevel: 2,
    name: "Deep Reef Focus",
    desc: "+10% XP from completions",
  },
  {
    id: "focus2",
    branch: "Focus",
    minLevel: 8,
    name: "Abyssal Calm",
    desc: "Combo meter decays 25% slower",
  },
  {
    id: "habit1",
    branch: "Habits",
    minLevel: 3,
    name: "Kelp Routine",
    desc: "Recurring tasks spawn instantly",
  },
  {
    id: "habit2",
    branch: "Habits",
    minLevel: 12,
    name: "Tide Caller",
    desc: "Streak milestones pay double coins",
  },
  {
    id: "speed1",
    branch: "Speed",
    minLevel: 5,
    name: "Current Rush",
    desc: "+5 coins per completion",
  },
  {
    id: "speed2",
    branch: "Speed",
    minLevel: 15,
    name: "Jet Stream",
    desc: "Arcade games award +25% XP",
  },
];

export function unlockedSkills(level) {
  return SKILLS.filter((skill) => level >= skill.minLevel);
}

export function lockedSkills(level) {
  return SKILLS.filter((skill) => level < skill.minLevel);
}

export function skillBranches(level) {
  const branches = {};
  for (const skill of SKILLS) {
    branches[skill.branch] = branches[skill.branch] || {
      unlocked: 0,
      total: 0,
    };
    branches[skill.branch].total++;
    if (level >= skill.minLevel) {
      branches[skill.branch].unlocked++;
    }
  }
  return branches;
}
