export const BOSS_MIN_SUBTASKS = 3;

export function bossState(task) {
  const subtasks = task.subtasks || [];
  if (subtasks.length < BOSS_MIN_SUBTASKS) {
    return { isBoss: false, hp: 0, max: 0, defeated: false };
  }
  const hp = subtasks.filter((subtask) => !subtask.done).length;
  return {
    isBoss: true,
    hp,
    max: subtasks.length,
    defeated: hp === 0,
  };
}
