export const FOCUS_PRESETS = [
  { id: "sprint", name: "Sprint · 15/3", work: 15 * 60, break: 3 * 60 },
  { id: "pomodoro", name: "Pomodoro · 25/5", work: 25 * 60, break: 5 * 60 },
  { id: "deep", name: "Deep work · 50/10", work: 50 * 60, break: 10 * 60 },
];

export function presetById(id) {
  return FOCUS_PRESETS.find((preset) => preset.id === id) || FOCUS_PRESETS[1];
}

export function newFocusState(presetId) {
  const preset = presetById(presetId);
  return {
    preset: preset.id,
    phase: "work",
    remaining: preset.work,
    running: false,
    cycles: 0,
  };
}

export function focusTick(state) {
  if (!state.running) {
    return { state, event: null };
  }
  if (state.remaining > 1) {
    return {
      state: { ...state, remaining: state.remaining - 1 },
      event: null,
    };
  }
  const preset = presetById(state.preset);
  const phase = state.phase === "work" ? "break" : "work";
  return {
    state: {
      ...state,
      phase,
      remaining: phase === "break" ? preset.break : preset.work,
      cycles: state.phase === "work" ? state.cycles + 1 : state.cycles,
    },
    event: phase,
  };
}

export function formatClock(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return (
    String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0")
  );
}

export function focusProgress(state) {
  const preset = presetById(state.preset);
  const total = state.phase === "work" ? preset.work : preset.break;
  return Math.min(1, Math.max(0, 1 - state.remaining / total));
}

export function focusLabel(state) {
  return (
    (state.phase === "work" ? "Focus" : "Break") +
    " · " +
    formatClock(state.remaining)
  );
}
